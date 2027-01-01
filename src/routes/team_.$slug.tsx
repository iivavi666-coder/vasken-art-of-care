import { createFileRoute, redirect } from "@tanstack/react-router";
import { legacyTeamTarget, permanentRedirect } from "@/lib/legacy-redirects";

// Old vaskensalon.com team profile address kept as a permanent redirect to the new artist profile.
export const Route = createFileRoute("/team_/$slug")({
  staticData: { sitemap: false },
  server: {
    handlers: {
      // Answers the trailing-slash form directly instead of through a temporary redirect.
      GET: ({ params }) => permanentRedirect(legacyTeamTarget(params.slug)),
    },
  },
  beforeLoad: ({ params }) => {
    throw redirect({ ...legacyTeamTarget(params.slug), statusCode: 301 });
  },
});
