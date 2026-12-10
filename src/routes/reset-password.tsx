import { createFileRoute, redirect } from "@tanstack/react-router";

// Keep old account links usable without offering member access.
export const Route = createFileRoute("/reset-password")({
  staticData: { sitemap: false },
  beforeLoad: () => {
    throw redirect({ to: "/", statusCode: 301 });
  },
});
