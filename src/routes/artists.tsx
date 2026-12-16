import { pageUrl } from "@/lib/salon-seo";
import { createFileRoute, Link } from "@tanstack/react-router";
import vaskenAsset from "@/assets/vasken-demirjian-at-work.jpg.asset.json";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { BookButton } from "@/components/site/BookButton";
import { ArtMotion } from "@/components/site/ArtMotion";
import { ARTIST_PORTRAITS, SALON_INTERIOR } from "@/lib/salon-media";
import { ARTISTS } from "@/lib/salon";

const { island } = SALON_INTERIOR;

export const Route = createFileRoute("/artists")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "The Artists — Colorists & Master Stylists | Vasken Salon" },
      {
        name: "description",
        content:
          "Meet Vasken Salon's colorists and master stylists: Alinda, Arta, Aysen, Lisa, Mauro and Unal, led by master colorist Vasken Demirjian.",
      },
      { property: "og:title", content: "The Artists of Vasken Salon" },
      {
        property: "og:description",
        content: 
          "Meet the colorists and master stylists of Vasken Salon in White Plains and choose the artist for your color, cut or styling appointment.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: pageUrl("/artists") },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: pageUrl("/artists") }],
  }),
  component: ArtistsPage,
});

function ArtistsPage() {
  return (
    <>
      <PageHero
        eyebrow="The Artists"
        title="Our colorists & master stylists."
        image={island}
        alt="The styling floor at Vasken Salon"
      >
        <p className="text-lg text-cream/85">Specialists, by hand.</p>
      </PageHero>

      <section className="artist-art art-layer relative overflow-hidden bg-ink">
        <ArtMotion />
        <div className="mx-auto grid max-w-[1600px] gap-12 px-6 py-24 md:grid-cols-12 md:px-10 md:py-32">
          <Reveal variant="image" className="overflow-hidden md:col-span-5">
            <img
              src={vaskenAsset.url}
              alt="Vasken Demirjian at work"
              loading="lazy"
              className="aspect-[4/5] w-full object-cover object-[55%_center] artist-portrait"
            />
          </Reveal>
          <div className="flex flex-col justify-end bg-artist-glass p-8 md:col-span-6 md:col-start-7">
            <Reveal>
              <p className="eyebrow tick-label text-primary">Founder · Master Colorist</p>
              <h2 className="display-lg mt-6 text-cream">Vasken Demirjian</h2>
              <p className="prose-luxe mt-8 max-w-lg text-cream/80">
                The first American awarded the L'Oréal Color Specialist Degree. A former antiquities
                dealer whose eye for color was shaped by travels across the world — specializing in
                hair color and hair health.
              </p>
              <div className="mt-10 flex flex-wrap gap-6">
                <BookButton label="Book with Vasken" />
                <Link to="/vasken" className="link-luxe self-center text-cream">
                  His story
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="artist-art art-layer relative overflow-hidden bg-background">
        <ArtMotion />
        <div className="mx-auto max-w-[1600px] px-6 py-24 md:px-10 md:py-32">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {ARTISTS.map((a, i) => (
              <Reveal
                key={a.slug}
                delay={(i % 3) * 100}
                className="group flex min-h-[26rem] flex-col justify-between bg-artist-glass p-8 transition-transform duration-700 hover:-translate-y-2 md:p-10"
              >
                {ARTIST_PORTRAITS[a.slug] && (
                  <Link to="/artists/$slug" params={{ slug: a.slug }}>
                    <img
                      src={ARTIST_PORTRAITS[a.slug]}
                      alt={`${a.name} at Vasken Salon`}
                      loading="lazy"
                      className="artist-portrait mb-8 aspect-[4/5] w-full object-cover"
                    />
                  </Link>
                )}
                <div className="flex items-start justify-between">
                  <span className="eyebrow text-cream-dim">{String(i + 1).padStart(2, "0")}</span>
                  <span className="font-serif text-7xl font-light leading-none text-primary/70 transition-colors duration-700 group-hover:text-primary">
                    {a.name[0]}
                  </span>
                </div>
                <div>
                  <h3 className="display-md text-cream">
                    <Link to="/artists/$slug" params={{ slug: a.slug }}>
                      {a.name}
                    </Link>
                  </h3>
                  <p className="eyebrow mt-3 text-primary">{a.role}</p>
                  <p className="mt-4 text-cream/75">{a.specialty}</p>
                  <Link
                    to="/artists/$slug"
                    params={{ slug: a.slug }}
                    className="link-luxe mt-6 text-primary"
                  >
                    View artist
                  </Link>
                  {a.days.length > 0 && (
                    <ul className="mt-6 space-y-1 border-t border-hairline pt-4 text-sm text-cream-dim">
                      {a.days.map((d) => (
                        <li key={d.days} className="flex justify-between gap-4">
                          <span>{d.days}</span>
                          <span>{d.hours}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-16 flex justify-center">
            <BookButton />
          </Reveal>
        </div>
      </section>
    </>
  );
}
