import { createFileRoute, redirect } from "@tanstack/react-router";

// Old vaskensalon.com address kept as a permanent redirect so existing links keep working.
export const Route = createFileRoute("/product-lines")({
  staticData: { sitemap: false },
  beforeLoad: () => {
    throw redirect({ to: "/products", statusCode: 301 });
  },
});
