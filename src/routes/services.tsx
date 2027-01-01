import { useState, type CSSProperties } from "react";
import { pageUrl } from "@/lib/salon-seo";
import { useScrollMotion } from "@/hooks/use-scroll-motion";
import { SOFT_MOTION } from "@/lib/motion";
import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { BookButton } from "@/components/site/BookButton";
import { ServiceFinder } from "@/components/site/ServiceFinder";
import { ServiceTags } from "@/components/site/ServiceTags";
import { findServicePage } from "@/lib/service-pages";
import { MediaBackdrop } from "@/components/site/MediaBackdrop";
import { EDITORIAL_FILMS, SALON_INTERIOR } from "@/lib/salon-media";
import {
  COLOR_SERVICES,
  HAIR_SERVICES,
  TREATMENT_SERVICES,
  PHONE_DISPLAY,
  PHONE_HREF,
  type Service,
} from "@/lib/salon";

const { shampoo } = SALON_INTERIOR;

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
        content: 
          "Balayage, highlights, color correction, precision cuts, blowouts and keratin treatments at Vasken Salon in White Plains. Every color service begins with a complimentary consultation.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: pageUrl("/services") },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: pageUrl("/services") }],
  }),
  component: ServicesPage,
});

type MotionControl = { still: boolean; onToggle: () => void };

function MotionToggle({ still, onToggle, className }: MotionControl & { className: string }) {
  return (
    <button type="button" onClick={onToggle} className={`service-motion-toggle eyebrow ${className}`}>
      <span aria-hidden>{still ? "▶" : "❚❚"}</span> {still ? "Play motion" : "Pause motion"}
    </button>
  );
}

function ServiceList({ items, still, onToggle }: { items: Service[] } & MotionControl) {
  // The chapter's small counter follows how far the list has been read.
  const list = useScrollMotion<HTMLUListElement>(({ ScrollTrigger, el }) => {
    const counter = el.closest("section")?.querySelector("[data-progress]");
    ScrollTrigger.create({
      trigger: el,
      start: "top 70%",
      end: "bottom 60%",
      onUpdate: (self) => {
        if (counter) counter.textContent = `(${String(Math.round(self.progress * 100)).padStart(2, "0")}%)`;
      },
    });
  }, SOFT_MOTION);
  return (
    <div className="service-stack-wrap">
      {/* On phones the control rides in its own strip above the pile, so it never sits on top of a service. */}
      <div className="service-stack-bar">
        <MotionToggle still={still} onToggle={onToggle} className="service-motion-inline" />
      </div>
      <ul ref={list} className="service-stack">
      {items.map((s, i) => (
        <Reveal
          as="li"
          key={s.name}
          delay={(i % 4) * 60}
          style={{ "--i": i } as CSSProperties}
          className="service-card group grid gap-2 md:grid-cols-12"
        >
          <span className="font-serif text-2xl text-cream transition-colors duration-500 group-hover:text-primary md:col-span-5 md:text-[1.75rem]">
            {s.name}
            <sup className="eyebrow ml-2 text-cream-dim">{String(i + 1).padStart(2, "0")}</sup>
          </span>
          <span className="text-cream/70 md:col-span-5">{s.note}</span>
          {s.startingPrice !== undefined && <span className="font-serif text-xl text-cream md:col-span-2 md:text-right">Starting at ${s.startingPrice}</span>}
        </Reveal>
      ))}
      </ul>
    </div>
  );
}

function ServicesPage() {
  // Lets a reader stop the cards from piling up and read the lists as plain rows.
  const [still, setStill] = useState(false);
  const [announce, setAnnounce] = useState("");
  const toggle = () => {
    setAnnounce(still ? "Motion playing" : "Motion paused");
    setStill(!still);
  };
  return (
    <div className={still ? "services-still" : undefined}>
<MotionToggle still={still} onToggle={toggle} className="service-motion-floating" />
      <p role="status" className="sr-only">
        {announce}
      </p>
      <PageHero
        eyebrow="Services"
        title="Hair color, cuts & treatments."
        image={shampoo}
        alt="The softly lit shampoo lounge at Vasken Salon"
      >
        <p className="text-lg text-cream/85">
          Color, cut & ritual. Every service begins with listening. Color begins with a complimentary consultation.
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
                <p className="eyebrow tick-label text-primary">I — Personalized Color <span aria-hidden data-progress className="ml-2 text-cream-dim">(00%)</span></p>
                <h2 id="color-heading" className="service-chapter-title display-md mt-6 text-cream">The colorist's art.</h2>
                <p className="prose-luxe mt-6 text-cream/80">
                  Schedule a complimentary consultation and experience a singular approach to your
                  color — designed around your lifestyle, preferences and the health of your hair.
                </p>
                <Link to="/highlights" className="link-luxe mt-8 inline-block text-primary">
                  Highlights & balayage in White Plains
                </Link>
                <ChapterLinks slugs={["balayage", "hair-color", "color-correction"]} />
              </Reveal>
            </div>
          </div>
          <div className="service-reading-panel md:col-span-8">
            <ServiceList items={COLOR_SERVICES} still={still} onToggle={toggle} />
          </div>
        </div>
      </section>

      <section id="hair" aria-labelledby="hair-heading" className="service-chapter bg-night backdrop-surface backdrop-dark">
        <MediaBackdrop film={EDITORIAL_FILMS.styling} />
        <div className="service-chapter-layout mx-auto grid max-w-[1600px] gap-16 px-6 py-24 md:grid-cols-12 md:px-10 md:py-32">
          <div className="md:col-span-4">
            <div className="md:sticky md:top-28">
              <Reveal>
                <p className="eyebrow tick-label text-primary">II — Cut, Style & More <span aria-hidden data-progress className="ml-2 text-cream-dim">(00%)</span></p>
                <h2 id="hair-heading" className="service-chapter-title display-md mt-6 text-cream">Master styling.</h2>
                <p className="prose-luxe mt-6 text-cream/80">
                  Beyond precision cuts and blowouts, we offer Brazilian Blowouts, keratin and
                  Kérastase treatments. Let our experts do the work.
                </p>
                <ChapterLinks slugs={["haircuts", "blowouts", "keratin-treatment", "hair-extensions"]} />
              </Reveal>
            </div>
          </div>
          <div className="service-reading-panel md:col-span-8">
            <ServiceList items={HAIR_SERVICES} still={still} onToggle={toggle} />
          </div>
        </div>
      </section>

      <section id="treatments" aria-labelledby="treatments-heading" className="service-chapter bg-night backdrop-surface backdrop-dark">
        <MediaBackdrop film={EDITORIAL_FILMS.care} />
        <div className="service-chapter-layout mx-auto grid max-w-[1600px] gap-16 px-6 py-24 md:grid-cols-12 md:px-10 md:py-32">
          <div className="md:col-span-4">
            <Reveal className="md:sticky md:top-28">
              <p className="eyebrow tick-label text-primary">III — Hair Treatments <span aria-hidden data-progress className="ml-2 text-cream-dim">(00%)</span></p>
              <h2 id="treatments-heading" className="service-chapter-title display-md mt-6 text-cream">Treatment & ritual.</h2>
              <ChapterLinks slugs={["hair-treatments", "keratin-treatment"]} />
            </Reveal>
          </div>
          <div className="service-reading-panel md:col-span-8">
            <ServiceList items={TREATMENT_SERVICES} still={still} onToggle={toggle} />
          </div>
        </div>
      </section>

      <ServiceFinder />
      <ServiceTags />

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
    </div>
  );
}

/** Descriptive links from a chapter to its own service pages, so each page is reachable in context. */
function ChapterLinks({ slugs }: { slugs: string[] }) {
  return (
    <ul className="mt-8 flex flex-col items-start gap-4">
      {slugs.flatMap((slug) => {
        const page = findServicePage(slug);
        if (!page) return [];
        return [
          <li key={slug}>
            <Link to="/$service" params={{ service: slug }} className="link-luxe text-primary">
              {page.h1.replace(/\.$/, "")}
            </Link>
          </li>,
        ];
      })}
    </ul>
  );
}
