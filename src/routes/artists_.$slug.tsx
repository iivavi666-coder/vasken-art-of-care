import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import alinda from "@/assets/alinda.webp.asset.json";
import arta from "@/assets/arta.webp.asset.json";
import aysen from "@/assets/aysen.webp.asset.json";
import lisa from "@/assets/lisa.webp.asset.json";
import mauro from "@/assets/mauro.webp.asset.json";
import unal from "@/assets/unal.webp.asset.json";
import { Reveal } from "@/components/site/Reveal";
import { BookButton } from "@/components/site/BookButton";
import { ARTISTS, PHONE_DISPLAY, PHONE_HREF, type Artist } from "@/lib/salon";

export const Route = createFileRoute("/artists_/$slug")({
  loader: ({ params }) => {
    const artist = ARTISTS.find((item) => item.slug === params.slug);
    if (!artist) throw notFound();
    return { artist };
  },
  head: ({ loaderData }) => {
    const artist = loaderData?.artist;
    return {
      meta: [
        { title: artist ? `${artist.name} — ${artist.role} | Vasken Salon` : "Artist | Vasken Salon" },
        { name: "description", content: artist ? `${artist.portfolio} View ${artist.name}’s specialties, salon days and booking details.` : "Meet the artists of Vasken Salon." },
        { property: "og:title", content: artist ? `${artist.name} at Vasken Salon` : "Vasken Salon Artist" },
        { property: "og:description", content: artist?.specialty ?? "Colorists and master stylists in White Plains, New York." },
        { property: "og:type", content: "profile" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: ArtistPortfolio,
});

const PORTRAITS: Record<string, { src: string; alt: string; position?: string }> = {
  alinda: { src: alinda.url, alt: "Alinda applying hair color at Vasken Salon", position: "center 30%" },
  arta: { src: arta.url, alt: "Arta highlighting a client’s hair at Vasken Salon", position: "center 30%" },
  aysen: { src: aysen.url, alt: "Aysen precision-cutting a client’s hair", position: "center 25%" },
  lisa: { src: lisa.url, alt: "Lisa styling a client at Vasken Salon", position: "center 25%" },
  mauro: { src: mauro.url, alt: "Mauro cutting a client’s hair", position: "center 25%" },
  unal: { src: unal.url, alt: "The abstract crimson artwork featured on Unal’s official salon profile" },
};

function nextArtist(current: Artist) {
  const index = ARTISTS.findIndex((artist) => artist.slug === current.slug);
  return ARTISTS[(index + 1) % ARTISTS.length]!;
}

function ArtistPortfolio() {
  const { artist } = Route.useLoaderData();
  const portrait = PORTRAITS[artist.slug]!;
  const next = nextArtist(artist);

  return (
    <>
      <section className="grain relative overflow-hidden bg-oxblood pt-28">
        <div className="grid-lines pointer-events-none absolute inset-0 opacity-40" />
        <div className="relative mx-auto grid min-h-[calc(100svh-7rem)] max-w-[1600px] items-end gap-12 px-6 pb-12 md:grid-cols-12 md:px-10">
          <div className="flex flex-col justify-end pb-4 md:col-span-6 md:pb-16">
            <p className="eyebrow animate-rise text-cream">The Artists · {artist.role}</p>
            <h1 className="display-xl animate-rise mt-8 text-cream" style={{ animationDelay: "120ms" }}>{artist.name}</h1>
            <p className="statement animate-rise mt-8 max-w-xl text-cream/85" style={{ animationDelay: "240ms" }}>{artist.specialty}</p>
            <div className="animate-rise mt-10 flex flex-wrap items-center gap-7" style={{ animationDelay: "360ms" }}>
              <BookButton label={`Book with ${artist.name}`} />
              <Link to="/artists" className="link-luxe text-cream">All artists</Link>
            </div>
          </div>
          <div className="animate-rise overflow-hidden md:col-span-5 md:col-start-8" style={{ animationDelay: "200ms" }}>
            <img src={portrait.src} alt={portrait.alt} className="max-h-[72vh] min-h-[28rem] w-full object-cover object-center shadow-deep [filter:saturate(0.8)_contrast(1.05)_brightness(0.88)]" style={{ objectPosition: portrait.position }} />
          </div>
        </div>
      </section>

      <section className="bg-night">
        <div className="mx-auto grid max-w-[1600px] gap-16 px-6 py-24 md:grid-cols-12 md:px-10 md:py-32">
          <div className="md:col-span-7">
            <Reveal>
              <p className="eyebrow text-primary">The practice</p>
              <p className="statement mt-8 text-cream">{artist.portfolio}</p>
            </Reveal>
            <ul className="mt-14 grid gap-px bg-hairline sm:grid-cols-3">
              {artist.services.map((service, index) => (
                <Reveal as="li" key={service} delay={index * 90} className="bg-ink p-6">
                  <span className="eyebrow text-primary">0{index + 1}</span>
                  <p className="mt-5 font-serif text-xl text-cream">{service}</p>
                </Reveal>
              ))}
            </ul>
          </div>
          <Reveal delay={140} className="md:col-span-4 md:col-start-9">
            <p className="eyebrow text-primary">At the salon</p>
            {artist.days.length ? (
              <ul className="mt-6 border-t border-hairline">
                {artist.days.map((day) => (
                  <li key={day.days} className="flex justify-between gap-5 border-b border-hairline py-4 text-cream/80"><span>{day.days}</span><span>{day.hours}</span></li>
                ))}
              </ul>
            ) : (
              <p className="mt-6 border-y border-hairline py-5 font-serif text-xl text-cream">Appointments by arrangement.</p>
            )}
            <p className="mt-8 text-cream-dim">For a specific service or time, call <a href={PHONE_HREF} className="text-cream underline underline-offset-4">{PHONE_DISPLAY}</a>.</p>
            <BookButton className="mt-8" tone="outline" label="Request an appointment" />
          </Reveal>
        </div>
      </section>

      <section className="bg-paper text-primary">
        <Link to="/artists/$slug" params={{ slug: next.slug }} className="group mx-auto flex max-w-[1600px] items-end justify-between gap-8 px-6 py-20 md:px-10 md:py-28">
          <div>
            <p className="eyebrow">Next artist</p>
            <p className="display-lg mt-5 transition-transform duration-700 group-hover:translate-x-3">{next.name}</p>
          </div>
          <span className="eyebrow mb-2 hidden md:inline">{next.role}</span>
        </Link>
      </section>
    </>
  );
}
