import { pageUrl } from "@/lib/salon-seo";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Answers } from "@/components/site/Answers";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { VisitAndReviews } from "@/components/site/VisitAndReviews";
import { VISIT_FAQ } from "@/lib/salon";
import { SALON_INTERIOR } from "@/lib/salon-media";

const { hero, island, reception, pendant, station, shampoo } = SALON_INTERIOR;

export const Route = createFileRoute("/salon")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "The Salon & Visit — 12 City Place, White Plains | Vasken Salon" },
      {
        name: "description",
        content:
          "A salon designed as a clean white sheet of paper. Find Vasken Salon at 12 City Place, White Plains, NY — hours, valet and garage parking, and directions.",
      },
      { property: "og:title", content: "The Salon — Vasken Salon, White Plains" },
      {
        property: "og:description",
        content:
          "Plan your visit to Vasken Salon at 12 City Place in White Plains: explore the salon, opening hours, valet and garage parking, directions and client reviews.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: pageUrl("/salon") },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: pageUrl("/salon") }],
  }),
  component: SalonPage,
});

const DETAILS = [
  {
    n: "01",
    title: "The ceiling",
    text: "An installation of thousands of tubular lampshades disperses sound through its openings — a quiet buffer against the usual salon noise.",
  },
  {
    n: "02",
    title: "The red",
    text: "Oversized Valentino-red cylinders of imported linen hang above each station — the accent that runs through every part of the brand.",
  },
  {
    n: "03",
    title: "The surfaces",
    text: "Custom stations, reception and cubes in white Corian with red accents, on Spanish porcelain tiles that read as a metallic grid.",
  },
];

function SalonPage() {
  return (
    <>
      <PageHero
        eyebrow="The Salon"
        title="Visit Vasken Salon in White Plains."
        image={hero}
        alt="The long styling floor at Vasken Salon"
      >
        <p className="text-lg text-cream/85">An ultimate workshop for the artistry of hair.</p>
      </PageHero>

      <section className="fresh-surface backdrop-surface">
        <div className="mx-auto grid max-w-[1600px] gap-12 px-6 py-28 md:grid-cols-12 md:px-10 md:py-36">
          <Reveal className="md:col-span-4">
            <p className="eyebrow tick-label text-primary">
              The art of the space
            </p>
          </Reveal>
          <div className="md:col-span-8">
            <Reveal>
              <p className="statement text-cream">
                “I love architecture, so the salon is very sleek and clean, with the feeling of a
                fresh palette. It's the perfect backdrop to showcase our work.”
              </p>
            </Reveal>
            <Reveal delay={150}>
              <p className="eyebrow mt-8 text-cream-dim">— Vasken Demirjian</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="fresh-surface">
        <div className="mx-auto grid max-w-[1600px] gap-6 px-6 pb-24 md:grid-cols-12 md:px-10 md:pb-32">
          <Reveal variant="image" className="overflow-hidden md:col-span-7 md:row-span-2">
            <img
              src={reception}
              alt="Reception wall and white Corian desk"
              loading="lazy"
              className="img-grade h-full w-full object-cover"
            />
          </Reveal>
          <Reveal variant="image" delay={150} className="overflow-hidden md:col-span-5">
            <img
              src={pendant}
              alt="Red linen drum pendant detail"
              loading="lazy"
              className="img-grade aspect-[4/3] w-full object-cover"
            />
          </Reveal>
          <Reveal variant="image" delay={250} className="overflow-hidden md:col-span-5">
            <img
              src={station}
              alt="A styling station with calla lily"
              loading="lazy"
              className="img-grade aspect-[4/3] w-full object-cover"
            />
          </Reveal>
          <Reveal variant="image" className="overflow-hidden md:col-span-4">
            <img
              src={island}
              alt="Freestanding styling island"
              loading="lazy"
              className="img-grade aspect-[4/5] w-full object-cover"
            />
          </Reveal>
          <Reveal variant="image" delay={150} className="overflow-hidden md:col-span-8">
            <img
              src={shampoo}
              alt="The shampoo lounge"
              loading="lazy"
              className="img-grade h-full w-full object-cover"
            />
          </Reveal>
        </div>

        <div className="mx-auto grid max-w-[1600px] gap-px border-t border-hairline bg-hairline md:grid-cols-3">
          {DETAILS.map((d, i) => (
            <Reveal key={d.n} delay={i * 100} className="bg-paper p-10 md:p-14">
              <span className="eyebrow text-primary">{d.n}</span>
              <h3 className="display-md mt-6 text-cream">{d.title}</h3>
              <p className="mt-5 text-cream/75">{d.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <Answers id="salon-questions" title="Choosing your salon, answered." items={VISIT_FAQ}>
        <Link to="/artists" className="link-luxe mt-8 inline-block text-primary">
          Meet the artists
        </Link>
      </Answers>
      <VisitAndReviews />
      <section className="bg-background px-6 py-16 md:px-10"><div className="mx-auto max-w-[1600px]"><p className="eyebrow tick-label text-primary">The vision behind the space</p><p className="mt-5 font-serif text-xl">Design by Katerina Soukhopalova · Architecture by Maren Sostmann</p></div></section>
    </>
  );
}
