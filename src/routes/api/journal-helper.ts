import { createFileRoute } from "@tanstack/react-router";

// Called only by the reading assistant on Journal articles; it reads published articles only.
export const Route = createFileRoute("/api/journal-helper")({
  staticData: { sitemap: false },
  server: {
    handlers: {
      POST: async ({ request }) => {
        const { handleJournalHelper } = await import("@/lib/service-helper.server");
        return handleJournalHelper(request);
      },
    },
  },
});
