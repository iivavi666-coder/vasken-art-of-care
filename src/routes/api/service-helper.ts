import { createFileRoute } from "@tanstack/react-router";

// Called only by the question helper on the service pages; it answers from the salon's own
// published information and reads nothing private.
export const Route = createFileRoute("/api/service-helper")({
  staticData: { sitemap: false },
  server: {
    handlers: {
      POST: async ({ request }) => {
        const { handleServiceHelper } = await import("@/lib/service-helper.server");
        return handleServiceHelper(request);
      },
    },
  },
});
