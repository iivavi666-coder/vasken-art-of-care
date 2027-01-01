import { createFileRoute, redirect } from "@tanstack/react-router";
import { permanentRedirect } from "@/lib/legacy-redirects";

// Old "About the Salon" address (salon description and parking) kept as a permanent redirect to the salon page.
export const Route = createFileRoute("/about")({
  staticData: { sitemap: false },
  server: {
    handlers: {
      // Answers /about/ directly; the router alone would first send a temporary redirect to /about.
      GET: () => permanentRedirect({ to: "/salon" }),
    },
  },
  beforeLoad: () => {
    throw redirect({ to: "/salon", statusCode: 301 });
  },
});
