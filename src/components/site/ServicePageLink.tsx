import { Link } from "@tanstack/react-router";

/** Links to the page that covers a service; highlights have their own address. */
export function ServicePageLink({ slug, className, children }: { slug: string; className?: string; children: React.ReactNode }) {
  return slug === "highlights" ? (
    <Link to="/highlights" className={className}>
      {children}
    </Link>
  ) : (
    <Link to="/$service" params={{ service: slug }} className={className}>
      {children}
    </Link>
  );
}
