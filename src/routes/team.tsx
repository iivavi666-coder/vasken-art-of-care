import { createFileRoute, redirect } from "@tanstack/react-router";

// Old vaskensalon.com address kept as a permanent redirect so existing links keep working.
export const Route = createFileRoute("/team")({
  staticData: { sitemap: false },
  beforeLoad: () => {
    throw redirect({ to: "/artists", statusCode: 301 });
  },
});
