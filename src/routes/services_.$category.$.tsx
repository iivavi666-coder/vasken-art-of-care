import { createFileRoute, redirect } from "@tanstack/react-router";
import { oldServiceTarget } from "@/lib/old-service-links";

// Old vaskensalon.com single-service pages: a permanent redirect to the page that covers that service today.
export const Route = createFileRoute("/services_/$category/$")({
  staticData: { sitemap: false },
  beforeLoad: ({ params }) => {
    throw redirect({ ...oldServiceTarget(params._splat), statusCode: 301 });
  },
});
