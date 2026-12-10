import { createFileRoute, redirect } from "@tanstack/react-router";
import { legacyTeamTarget } from "@/lib/legacy-redirects";

// Old vaskensalon.com team profile address kept as a permanent redirect to the new artist profile.
export const Route = createFileRoute("/team_/$slug")({
  staticData: { sitemap: false },
  beforeLoad: ({ params }) => {
    throw redirect({ ...legacyTeamTarget(params.slug), statusCode: 301 });
  },
});
