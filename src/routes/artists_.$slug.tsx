import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ARTISTS } from "@/lib/salon";
import { NOT_FOUND_META, pageUrl } from "@/lib/salon-seo";
import { ARTIST_PORTRAITS } from "@/lib/salon-media";
import { BookButton } from "@/components/site/BookButton";
import { ArtMotion } from "@/components/site/ArtMotion";
export const Route = createFileRoute("/artists_/$slug")({
  staticData: { sitemap: true },
  loader: ({ params }) => {
    const artist = ARTISTS.find((a) => a.slug === params.slug);
    if (!artist) throw notFound();
    return { artist };
  },
  head: ({ loaderData }) => {
    const a = loaderData?.artist;
    if (!a) return { meta: NOT_FOUND_META };
    const title = `${a.name} — ${a.role} | Vasken Salon`;
    const description = `${a.name} at Vasken Salon, specializing in ${a.specialty.toLowerCase()}. Explore availability and reserve your appointment.`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: `${a.name}, ${a.role} at Vasken Salon` },
        {
          property: "og:description",
          content: `Meet ${a.name}, ${a.role} at Vasken Salon in White Plains, specializing in ${a.specialty.toLowerCase()}.`,
        },
        { property: "og:type", content: "profile" },
        { property: "og:url", content: pageUrl(`/artists/${a.slug}`) },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [{ rel: "canonical", href: pageUrl(`/artists/${a.slug}`) }],
    };
  },
  component: ArtistPage,
});
function ArtistPage() {
  const { artist: a } = Route.useLoaderData();
  const portrait = ARTIST_PORTRAITS[a.slug];
  return (
    <section className="artist-art art-layer relative overflow-hidden bg-ink">
      <ArtMotion />
      <div className="mx-auto grid min-h-[90svh] max-w-[1400px] items-center gap-12 px-6 pb-24 pt-36 md:grid-cols-2 md:px-10">
        <div>
          {portrait ? (
            <img
              src={portrait}
              alt={`${a.name}, ${a.role} at Vasken Salon`}
              className="artist-portrait aspect-[4/5] w-full object-cover"
            />
          ) : (
            <div className="flex aspect-[4/5] items-center justify-center border border-hairline">
              <span className="font-serif text-9xl text-primary">{a.name[0]}</span>
            </div>
          )}
        </div>
        <div className="bg-artist-glass p-8">
          <Link to="/artists" className="link-luxe text-cream-dim">
            ← All artists
          </Link>
          <p className="eyebrow mt-12 text-primary">{a.role}</p>
          <h1 className="display-lg mt-6">{a.name}</h1>
          <p className="mt-8 font-serif text-2xl">{a.specialty}</p>
          {a.days.length > 0 ? (
            <div className="mt-10">
              <p className="eyebrow tick-label text-primary">At the salon</p>
              <ul className="mt-4">
                {a.days.map((d) => (
                  <li
                    key={d.days}
                    className="flex flex-wrap justify-between gap-3 border-b border-hairline py-3"
                  >
                    <span>{d.days}</span>
                    <span>{d.hours}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <p className="mt-10 text-cream-dim">Contact the salon for availability.</p>
          )}
          <BookButton className="mt-10" label={`Book with ${a.name}`} />
        </div>
      </div>
    </section>
  );
}
