import { createFileRoute, Link } from "@tanstack/react-router";
import island from "@/assets/salon-island.jpg";
import vaskenAsset from "@/assets/vasken-demirjian-at-work.jpg.asset.json";
import alinda from "@/assets/alinda.webp.asset.json";
import arta from "@/assets/arta.webp.asset.json";
import aysen from "@/assets/aysen.webp.asset.json";
import lisa from "@/assets/lisa.webp.asset.json";
import mauro from "@/assets/mauro.webp.asset.json";
import unal from "@/assets/unal.webp.asset.json";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { BookButton } from "@/components/site/BookButton";
import { ARTISTS } from "@/lib/salon";

export const Route = createFileRoute("/artists")({
  head: () => ({
    meta: [
      { title: "The Artists — Colorists & Master Stylists | Vasken Salon" },
      { name: "description", content: "Meet Vasken Salon's complete team: Vasken Demirjian, Alinda, Arta, Aysen, Lisa, Mauro and Unal. Explore each artist's specialties and salon days." },
      { property: "og:title", content: "The Artists of Vasken Salon" },
      { property: "og:description", content: "Individual portfolios of our colorists and master stylists in White Plains, New York." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ArtistsPage,
});

const PORTRAITS: Record<string, { src: string; alt: string }> = {
  alinda: { src: alinda.url, alt: "Alinda applying color in the salon" },
  arta: { src: arta.url, alt: "Arta creating highlights in the salon" },
  aysen: { src: aysen.url, alt: "Aysen precision-cutting hair" },
  lisa: { src: lisa.url, alt: "Lisa styling a client’s hair" },
  mauro: { src: mauro.url, alt: "Mauro cutting a client’s hair" },
  unal: { src: unal.url, alt: "Crimson abstract artwork from Unal’s official salon profile" },
};

function ArtistsPage() {
  return (
    <>
      <PageHero eyebrow="The Artists" title="Specialists, by hand." image={island} alt="The styling floor at Vasken Salon">
        <p className="text-lg text-cream/85">Seven distinct practices, one shared standard of care. Discover the artist whose work speaks to you.</p>
      </PageHero>

      <section className="bg-night">
        <div className="mx-auto grid max-w-[1600px] gap-12 px-6 py-24 md:grid-cols-12 md:px-10 md:py-32">
          <Reveal variant="image" className="overflow-hidden md:col-span-5">
            <img src={vaskenAsset.url} alt="Vasken Demirjian at work" loading="lazy" className="aspect-[4/5] w-full object-cover object-[55%_center] [filter:grayscale(0.3)_contrast(1.05)_brightness(0.85)_sepia(0.12)]" />
          </Reveal>
          <div className="flex flex-col justify-end md:col-span-6 md:col-start-7">
            <Reveal>
              <p className="eyebrow text-primary">Founder · Master Colorist</p>
              <h2 className="display-lg mt-6 text-cream">Vasken Demirjian</h2>
              <p className="prose-luxe mt-8 max-w-lg text-cream/80">The first American awarded the L'Oréal Colour Specialist Degree. A former antiquities dealer whose eye for color was shaped by travels across the world — specialising in hair color and hair health.</p>
              <div className="mt-10 flex flex-wrap gap-6">
                <BookButton label="Book with Vasken" />
                <Link to="/vasken" className="link-luxe self-center text-cream">His story</Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-background">
        <div className="mx-auto max-w-[1600px] px-6 py-24 md:px-10 md:py-32">
          <Reveal className="flex items-end justify-between gap-6 border-b border-hairline pb-8">
            <p className="eyebrow text-primary">The collective · 06</p>
            <p className="hidden max-w-sm text-right text-cream-dim md:block">Select a portrait to enter each artist’s portfolio.</p>
          </Reveal>
          <div className="grid gap-px bg-hairline md:grid-cols-2 lg:grid-cols-3">
            {ARTISTS.map((artist, index) => {
              const portrait = PORTRAITS[artist.slug]!;
              return (
                <Reveal key={artist.slug} delay={(index % 3) * 100} className="group bg-background">
                  <Link to="/artists/$slug" params={{ slug: artist.slug }} className="flex h-full flex-col">
                    <div className="relative overflow-hidden bg-oxblood">
                      <img src={portrait.src} alt={portrait.alt} loading="lazy" className="aspect-[4/5] w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.045] [filter:saturate(0.72)_contrast(1.06)_brightness(0.84)]" />
                      <span className="eyebrow absolute left-5 top-5 text-cream">0{index + 1}</span>
                      <span className="eyebrow absolute bottom-5 right-5 border border-cream/45 bg-ink/30 px-4 py-2 text-cream backdrop-blur-sm">View portfolio</span>
                    </div>
                    <div className="flex flex-1 flex-col p-7 transition-colors duration-700 group-hover:bg-oxblood md:p-8">
                      <h3 className="display-md text-cream">{artist.name}</h3>
                      <p className="eyebrow mt-3 text-primary">{artist.role}</p>
                      <p className="mt-5 text-cream/70">{artist.specialty}</p>
                      <p className="mt-auto pt-8 text-sm text-cream-dim">{artist.days.length ? `${artist.days[0]!.days} · ${artist.days[0]!.hours}` : "Appointments by arrangement"}</p>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
          <Reveal className="mt-16 flex justify-center"><BookButton /></Reveal>
        </div>
      </section>
    </>
  );
}
