import { createFileRoute } from "@tanstack/react-router";

// RankYak delivers finished articles here. The handler verifies the shared secret before
// reading anything; article addresses come from SITE_URL, never from the request.
async function handle(request: Request): Promise<Response> {
  const { handleRankyakWebhook } = await import("@/lib/rankyak.server");
  return handleRankyakWebhook(request, {
    secret: process.env["RANKYAK_WEBHOOK_SECRET"],
    upsert: async (row) => {
      const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
      const { error } = await supabaseAdmin.from("articles").upsert(row, { onConflict: "id" });
      if (error) throw new Error(`Could not save the article: ${error.message}`);
    },
    notify: async ({ subject, text, key }) => {
      const { notifyOwner } = await import("@lovable.dev/email-js");
      const result = await notifyOwner(
        { subject, text },
        { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: key },
      );
      console.log("owner notification", JSON.stringify(result));
    },
  });
}

const respond = ({ request }: { request: Request }) => handle(request);

export const Route = createFileRoute("/api/public/rankyak-webhook")({
  staticData: { sitemap: false },
  server: {
    handlers: {
      POST: respond,
      GET: respond,
      PUT: respond,
      PATCH: respond,
      DELETE: respond,
      OPTIONS: respond,
    },
  },
});
