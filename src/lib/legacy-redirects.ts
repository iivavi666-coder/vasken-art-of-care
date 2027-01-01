import { ARTISTS } from "@/lib/salon";

// Addresses from the previous vaskensalon.com site that search engines and listings still link to.
export type LegacyTarget =
  | { to: "/artists" }
  | { to: "/vasken" }
  | { to: "/salon" }
  | { to: "/artists/$slug"; params: { slug: string } };

export function legacyTeamTarget(slug: string | undefined): LegacyTarget {
  const clean = (slug ?? "").toLowerCase().replace(/\/+$/, "");
  if (clean === "vasken" || clean === "vasken-demirjian") return { to: "/vasken" };
  const artist = ARTISTS.find((a) => a.slug === clean);
  return artist ? { to: "/artists/$slug", params: { slug: artist.slug } } : { to: "/artists" };
}

// Server answer for an old address, with or without a trailing slash, in one permanent step.
export function permanentRedirect(target: LegacyTarget): Response {
  const location =
    "params" in target ? `/artists/${encodeURIComponent(target.params.slug)}` : target.to;
  return new Response(null, { status: 301, headers: { location } });
}
