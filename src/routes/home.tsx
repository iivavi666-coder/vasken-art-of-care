import { createFileRoute, redirect } from "@tanstack/react-router";

// Old vaskensalon.com homepage address kept as a permanent redirect to the homepage.
export const Route = createFileRoute("/home")({
  staticData: { sitemap: false },
  beforeLoad: () => {
    throw redirect({ to: "/", statusCode: 301 });
  },
});
