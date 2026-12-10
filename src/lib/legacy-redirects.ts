import { ARTISTS } from "@/lib/salon";

// Addresses from the previous vaskensalon.com site that search engines and listings still link to.
export type LegacyTarget =
  | { to: "/artists" }
  | { to: "/vasken" }
  | { to: "/artists/$slug"; params: { slug: string } };

export function legacyTeamTarget(slug: string | undefined): LegacyTarget {
  const clean = (slug ?? "").toLowerCase().replace(/\/+$/, "");
  if (clean === "vasken") return { to: "/vasken" };
  const artist = ARTISTS.find((a) => a.slug === clean);
  return artist ? { to: "/artists/$slug", params: { slug: artist.slug } } : { to: "/artists" };
}
