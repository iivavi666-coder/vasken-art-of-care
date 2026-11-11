import { createFileRoute } from "@tanstack/react-router";
import reception from "@/assets/salon-reception.jpg";
import pendant from "@/assets/salon-red-pendant.jpg";
import station from "@/assets/salon-station.jpg";
import shampoo from "@/assets/salon-shampoo-ritual.jpg";
import island from "@/assets/salon-island.jpg";
import floorReverse from "@/assets/salon-floor-reverse.jpg";
import linenLight from "@/assets/salon-linen-and-light.jpg";
import corianStillLife from "@/assets/salon-corian-still-life.jpg";
import colorRitual from "@/assets/salon-color-ritual.jpg";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { BookButton } from "@/components/site/BookButton";
import { ADDRESS_LINE_1, ADDRESS_LINE_2, GUEST_REVIEWS, HOURS_DISPLAY, MAPS_EMBED, MAPS_URL, PARKING, PHONE_DISPLAY, PHONE_HREF } from "@/lib/salon";

export const Route = createFileRoute("/salon")({
  head: () => ({
    meta: [
      { title: "The Salon & Visit — 12 City Place, White Plains | Vasken Salon" },
      { name: "description", content: "A salon designed as a clean white sheet of paper. Find Vasken Salon at 12 City Place, White Plains, NY — hours, valet and garage parking, and directions." },
      { property: "og:title", content: "The Salon — Vasken Salon, White Plains" },
      { property: "og:description", content: "Architecture, hours, parking and directions." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SalonPage,
});

const DETAILS = [
  { n: "01", title: "The ceiling", text: "An installation of thousands of tubular lampshades disperses sound through its openings — a quiet buffer against the usual salon noise." },
  { n: "02", title: "The red", text: "Oversized Valentino-red cylinders of imported linen hang above each station — the accent that runs through every part of the brand." },
  { n: "03", title: "The surfaces", text: "Custom stations, reception and cubes in white Corian with red accents, on Spanish porcelain tiles that read as a metallic grid." },
];

function SalonPage() {
  return (
    <>
      <PageHero eyebrow="The Salon" title="An ultimate workshop for the artistry of hair." image={floorReverse} alt="The styling floor at Vasken Salon looking toward City Place" />

      <section className="bg-night">
        <div className="mx-auto grid max-w-[1600px] gap-12 px-6 py-28 md:grid-cols-12 md:px-10 md:py-36">
          <Reveal className="md:col-span-4"><p className="eyebrow text-primary">Design by Katerina Soukhopalova<br />Architecture by Maren Sostmann</p></Reveal>
          <div className="md:col-span-8">
            <Reveal><p className="statement text-cream">“I love architecture, so the salon is very sleek and clean, with the feeling of a fresh palette. It's the perfect backdrop to showcase our work.”</p></Reveal>
            <Reveal delay={150}><p className="eyebrow mt-8 text-cream-dim">— Vasken Demirjian</p></Reveal>
          </div>
        </div>
      </section>

      <section className="bg-background">
        <div className="mx-auto grid max-w-[1600px] gap-6 px-6 pb-24 md:grid-cols-12 md:px-10 md:pb-32">
          <Reveal variant="image" className="overflow-hidden md:col-span-7 md:row-span-2">
            <img src={reception} alt="Reception wall and white Corian desk" loading="lazy" className="img-grade h-full w-full object-cover" />
          </Reveal>
          <Reveal variant="image" delay={150} className="overflow-hidden md:col-span-5">
            <img src={pendant} alt="Red linen drum pendant detail" loading="lazy" className="img-grade aspect-[4/3] w-full object-cover" />
          </Reveal>
          <Reveal variant="image" delay={250} className="overflow-hidden md:col-span-5">
            <img src={station} alt="A styling station with calla lily" loading="lazy" className="img-grade aspect-[4/3] w-full object-cover" />
          </Reveal>
          <Reveal variant="image" className="overflow-hidden md:col-span-4">
            <img src={island} alt="Freestanding styling island" loading="lazy" className="img-grade aspect-[4/5] w-full object-cover" />
          </Reveal>
          <Reveal variant="image" delay={150} className="overflow-hidden md:col-span-8">
            <img src={shampoo} alt="The shampoo lounge" loading="lazy" className="img-grade h-full w-full object-cover" />
          </Reveal>
          <Reveal variant="image" className="overflow-hidden md:col-span-4">
            <img src={linenLight} alt="Woven red linen and sculptural white ceiling lights" loading="lazy" className="img-grade aspect-[4/5] w-full object-cover" />
          </Reveal>
          <Reveal variant="image" delay={120} className="overflow-hidden md:col-span-4">
            <img src={corianStillLife} alt="Calla lily and white Corian in afternoon light" loading="lazy" className="img-grade aspect-[4/5] w-full object-cover" />
          </Reveal>
          <Reveal variant="image" delay={240} className="overflow-hidden md:col-span-4">
            <img src={colorRitual} alt="A colorist mixing a brunette formula at a white Corian station" loading="lazy" className="img-grade aspect-[4/5] w-full object-cover" />
          </Reveal>
        </div>

        <div className="mx-auto grid max-w-[1600px] gap-px border-t border-hairline bg-hairline md:grid-cols-3">
          {DETAILS.map((d, i) => (
            <Reveal key={d.n} delay={i * 100} className="bg-background p-10 md:p-14">
              <span className="eyebrow text-primary">{d.n}</span>
              <h3 className="display-md mt-6 text-cream">{d.title}</h3>
              <p className="mt-5 text-cream/75">{d.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="visit" className="bg-paper text-primary">
        <div className="mx-auto grid max-w-[1600px] gap-16 px-6 py-24 md:grid-cols-12 md:px-10 md:py-32">
          <div className="md:col-span-5">
            <Reveal>
              <p className="eyebrow">Visit</p>
              <h2 className="display-lg mt-6">City Center,<br />White Plains.</h2>
              <a href={MAPS_URL} target="_blank" rel="noreferrer" className="mt-10 block font-serif text-2xl leading-snug hover:underline">{ADDRESS_LINE_1}<br />{ADDRESS_LINE_2}</a>
              <a href={PHONE_HREF} className="mt-4 block font-serif text-2xl hover:underline">{PHONE_DISPLAY}</a>
            </Reveal>
            <Reveal delay={100} className="mt-12">
              <p className="eyebrow">Hours</p>
              <ul className="mt-4 border-t border-primary/25">
                {HOURS_DISPLAY.map((h) => (
                  <li key={h.days} className="flex justify-between border-b border-primary/25 py-3 font-serif text-lg"><span>{h.days}</span><span>{h.hours}</span></li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={200} className="mt-12">
              <p className="eyebrow">Parking</p>
              <ul className="mt-4 space-y-1 font-serif text-lg">{PARKING.map((p) => <li key={p}>{p}</li>)}</ul>
            </Reveal>
            <Reveal delay={300} className="mt-12"><BookButton /></Reveal>
          </div>
          <Reveal className="min-h-[28rem] overflow-hidden md:col-span-7">
            <iframe src={MAPS_EMBED} title="Map to Vasken Salon, 12 City Place, White Plains" loading="lazy" className="map-tint h-full min-h-[28rem] w-full border-0" referrerPolicy="no-referrer-when-downgrade" />
          </Reveal>
        </div>
      </section>

      <section className="bg-night">
        <div className="mx-auto max-w-[1600px] px-6 py-24 md:px-10 md:py-32">
          <Reveal>
            <p className="eyebrow text-primary">Guest reviews</p>
            <h2 className="display-lg mt-6 text-cream">In their own words.</h2>
          </Reveal>
          <div className="mt-14 grid gap-px bg-hairline lg:grid-cols-3">
            {GUEST_REVIEWS.map((review, index) => (
              <Reveal as="article" key={review.name} delay={index * 100} className="flex h-full flex-col justify-between bg-night p-8 md:p-10">
                <div>
                  <p className="eyebrow text-primary">{review.rating}</p>
                  <p className="mt-8 font-serif text-2xl font-light leading-relaxed text-cream">{review.quote}</p>
                </div>
                <footer className="mt-10 border-t border-hairline pt-5">
                  <p className="eyebrow text-cream-dim">{review.name}</p>
                </footer>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
