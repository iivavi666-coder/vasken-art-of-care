import { createFileRoute } from "@tanstack/react-router";
import shampoo from "@/assets/salon-shampoo-ritual.jpg";
import handsAsset from "@/assets/hands-original.jpeg.asset.json";
const colorist = handsAsset.url;
import combAsset from "@/assets/hair-golden.jpeg.asset.json";
const comb = combAsset.url;
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { BookButton } from "@/components/site/BookButton";
import { MediaBackdrop } from "@/components/site/MediaBackdrop";
import { EDITORIAL_FILMS } from "@/lib/salon-media";
import {
  COLOR_SERVICES,
  HAIR_SERVICES,
  TREATMENT_SERVICES,
  PHONE_DISPLAY,
  PHONE_HREF,
  type Service,
} from "@/lib/salon";

export const Route = createFileRoute("/services")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Hair Color & Hair Services | Vasken Salon, White Plains" },
      {
        name: "description",
        content:
          "Balayage, highlights, color correction, precision cuts, blowouts, Brazilian blowouts, keratin and Kérastase rituals — with a complimentary color consultation.",
      },
      { property: "og:title", content: "Color & Hair Services — Vasken Salon" },
      {
        property: "og:description",
        content: "Personalized color and master styling in White Plains, New York.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ServicesPage,
});

function ServiceList({ items }: { items: Service[] }) {
  return (
    <ul className="border-t border-hairline">
      {items.map((s, i) => (
        <Reveal
          as="li"
          key={s.name}
          delay={(i % 4) * 60}
          className="group grid gap-2 border-b border-hairline py-6 md:grid-cols-12 md:items-baseline"
        >
          <span className="eyebrow text-cream-dim md:col-span-1">
            {String(i + 1).padStart(2, "0")}
          </span>
          <span className="font-serif text-2xl text-cream transition-colors duration-500 group-hover:text-primary md:col-span-4 md:text-[1.75rem]">
            {s.name}
          </span>
          <span className="text-cream/70 md:col-span-5">{s.note}</span>
          {s.startingPrice !== undefined && <span className="font-serif text-xl text-cream md:col-span-2 md:text-right">Starting at ${s.startingPrice}</span>}
        </Reveal>
      ))}
    </ul>
  );
}

function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Color, cut & ritual."
        image={shampoo}
        alt="The softly lit shampoo lounge at Vasken Salon"
      >
        <p className="text-lg text-cream/85">
          Every service begins with listening. Color begins with a complimentary consultation.
        </p>
      </PageHero>

      <nav aria-label="Service chapters" className="service-chapter-nav fresh-surface">
        <a href="#color"><span>01</span> Personalized Color</a>
        <a href="#hair"><span>02</span> Cut & Style</a>
        <a href="#treatments"><span>03</span> Treatment & Ritual</a>
      </nav>

      <section id="color" aria-labelledby="color-heading" className="service-chapter bg-night backdrop-surface backdrop-dark">
        <MediaBackdrop film={EDITORIAL_FILMS.flow} />
        <div className="service-chapter-layout mx-auto grid max-w-[1600px] gap-16 px-6 py-24 md:grid-cols-12 md:px-10 md:py-32">
          <div className="md:col-span-4">
            <div className="md:sticky md:top-28">
              <Reveal>
                <p className="eyebrow text-primary">I — Personalized Color</p>
                <h2 id="color-heading" className="service-chapter-title display-md mt-6 text-cream">The colorist's art.</h2>
                <p className="prose-luxe mt-6 text-cream/80">
                  Schedule a complimentary consultation and experience a singular approach to your
                  color — designed around your lifestyle, preferences and the health of your hair.
                </p>
              </Reveal>
              <Reveal variant="image" className="service-detail-photo mt-10 overflow-hidden">
                <img
                  src={colorist}
                  alt="Vasken Demirjian’s hands applying hair color"
                  loading="lazy"
                  className="img-grade aspect-[16/9] w-full object-cover"
                />
              </Reveal>
            </div>
          </div>
          <div className="service-reading-panel md:col-span-8">
            <ServiceList items={COLOR_SERVICES} />
          </div>
        </div>
      </section>

      <section id="hair" aria-labelledby="hair-heading" className="service-chapter service-chapter-light fresh-surface backdrop-surface">
        <MediaBackdrop film={EDITORIAL_FILMS.styling} />
        <div className="service-chapter-layout mx-auto grid max-w-[1600px] gap-16 px-6 py-24 md:grid-cols-12 md:px-10 md:py-32">
          <div className="md:col-span-4">
            <div className="md:sticky md:top-28">
              <Reveal>
                <p className="eyebrow text-primary">II — Cut, Style & More</p>
                <h2 id="hair-heading" className="service-chapter-title display-md mt-6 text-cream">Master styling.</h2>
                <p className="prose-luxe mt-6 text-cream/80">
                  Beyond precision cuts and blowouts, we offer Brazilian Blowouts, keratin and
                  Kérastase treatments. Let our experts do the work.
                </p>
              </Reveal>
              <Reveal variant="image" className="service-detail-photo mt-10 overflow-hidden">
                <img
                  src={comb}
                  alt="Golden blonde waves from Vasken Salon"
                  loading="lazy"
                  className="img-grade aspect-[16/9] w-full object-cover"
                />
              </Reveal>
            </div>
          </div>
          <div className="service-reading-panel md:col-span-8">
            <ServiceList items={HAIR_SERVICES} />
          </div>
        </div>
      </section>

      <section id="treatments" aria-labelledby="treatments-heading" className="service-chapter bg-night backdrop-surface backdrop-dark">
        <MediaBackdrop film={EDITORIAL_FILMS.care} />
        <div className="service-chapter-layout mx-auto grid max-w-[1600px] gap-16 px-6 py-24 md:grid-cols-12 md:px-10 md:py-32">
          <div className="md:col-span-4">
            <Reveal className="md:sticky md:top-28">
              <p className="eyebrow text-primary">III — Hair Treatments</p>
              <h2 id="treatments-heading" className="service-chapter-title display-md mt-6 text-cream">Treatment & ritual.</h2>
            </Reveal>
          </div>
          <div className="service-reading-panel md:col-span-8">
            <ServiceList items={TREATMENT_SERVICES} />
          </div>
        </div>
      </section>

      <section className="bg-paper text-primary">
        <div className="mx-auto grid max-w-[1600px] gap-10 px-6 py-20 md:grid-cols-3 md:px-10">
          <div>
            <p className="eyebrow">Pricing</p>
            <p className="mt-4 font-serif text-xl">
              For pricing, please contact our front desk at{" "}
              <a href={PHONE_HREF} className="underline underline-offset-4">
                {PHONE_DISPLAY}
              </a>
              .
            </p>
          </div>
          <div>
            <p className="eyebrow">Gratuity</p>
            <p className="mt-4 font-serif text-xl">
              Tips are accepted in cash only — please note this when booking online.
            </p>
          </div>
          <div className="flex items-end">
            <BookButton />
          </div>
        </div>
      </section>
    </>
  );
}
