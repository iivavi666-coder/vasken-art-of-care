import { createFileRoute, redirect } from "@tanstack/react-router";
import { oldServiceTarget } from "@/lib/old-service-links";

// Old vaskensalon.com service sub-pages kept as permanent redirects. This parent runs before the
// splat child, so it reads the rest of the address itself and picks the page for that service.
export const Route = createFileRoute("/services_/$category")({
  staticData: { sitemap: false },
  beforeLoad: ({ location }) => {
    const rest = location.pathname.split("/").filter(Boolean).slice(2).join("/");
    throw redirect({ ...oldServiceTarget(rest), statusCode: 301 });
  },
});
