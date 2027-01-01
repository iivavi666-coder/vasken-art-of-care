import { createFileRoute } from "@tanstack/react-router";

// Called only by the service finder on Services and First Visit; it reads nothing private.
export const Route = createFileRoute("/api/service-finder")({
  staticData: { sitemap: false },
  server: {
    handlers: {
      POST: async ({ request }) => {
        const { handleServiceFinder } = await import("@/lib/service-finder.server");
        return handleServiceFinder(request);
      },
    },
  },
});
