import { createFileRoute, redirect } from "@tanstack/react-router";

// Old vaskensalon.com service sub-pages kept as a permanent redirect to the single services page.
export const Route = createFileRoute("/services_/$category/$")({
  staticData: { sitemap: false },
  beforeLoad: () => {
    throw redirect({ to: "/services", statusCode: 301 });
  },
});
