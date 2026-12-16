import { createFileRoute, Link } from "@tanstack/react-router";
import type { CSSProperties } from "react";
import combAsset from "@/assets/hair-golden-web.webp.asset.json";
const comb = combAsset.url;
import handsAsset from "@/assets/hands-original-web.webp.asset.json";
const colorist = handsAsset.url;
import { Reveal } from "@/components/site/Reveal";
import { ScrubWords } from "@/components/site/ScrubWords";
import { useScrollMotion } from "@/hooks/use-scroll-motion";
import { PanelTicks } from "@/components/site/PanelTicks";
import { GlowReveal } from "@/components/site/GlowReveal";
import { BookButton } from "@/components/site/BookButton";
import { HeroFilm } from "@/components/site/HeroFilm";
import { FilmPlayer } from "@/components/site/FilmPlayer";
import { Collections } from "@/components/site/Collections";
import { SalonWork } from "@/components/site/SalonWork";
import { ServiceTags } from "@/components/site/ServiceTags";
import { SALON_INTERIOR, NEW_CLIENT_FILM } from "@/lib/salon-media";
import { VisitAndReviews } from "@/components/site/VisitAndReviews";
import { ArtMotion } from "@/components/site/ArtMotion";
import salonFilm from "@/assets/salon-slow.mp4.asset.json";
import salonPoster from "@/assets/salon-film-poster.jpg.asset.json";
import clientFilm from "@/assets/client-film.mp4.asset.json";
import clientPoster from "@/assets/client-film-poster.jpg.asset.json";
import { salonStructuredData, pageUrl } from "@/lib/salon-seo";
import {
  ADDRESS_LINE_1,
  ADDRESS_LINE_2,
  ARTISTS,
  AWARDS,
  VASKEN_PRESS,
  ESTABLISHED_YEAR,
  HOME_REVIEWS,
  HAIR_SERVICES,
  PARTNERS,
  PHONE_DISPLAY,
  PHONE_HREF,
} from "@/lib/salon";

const { hero, island, reception, pendant, station, shampoo } = SALON_INTERIOR;

export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  head: () => ({
    links: [{ rel: "preload", as: "image", href: hero, fetchPriority: "high" }],
    meta: [
      { title: "Vasken Salon | Hair Salon in White Plains, NY — Color & Cuts" },
      {
        name: "description",
        content:
          "Hair salon at 12 City Place, White Plains, NY: balayage, highlights, color correction, cuts and blowouts. New here? Start with a complimentary color consultation.",
      },
      { property: "og:title", content: "Vasken Salon — Hair Salon in White Plains, New York" },
      {
        property: "og:description",
        content:
          "Hair salon at 12 City Place, White Plains, NY: balayage, highlights, color correction, cuts and blowouts. New here? Start with a complimentary color consultation.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: pageUrl("/") },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(salonStructuredData()) }],
  }),
  component: Home,
});

const TIERS = [
  {
    badge: "14",
    badgeLabel: "Color services",
    title: "Personalized Color",
    by: "by Vasken Demirjian",
    body: "Color is where the salon began. Every service opens with a complimentary consultation — your lifestyle, your light, the way you wear your hair — before a single shade is mixed. Balayage painted by hand, highlights placed where the sun would fall, corrections that restore what was intended.",
    image: colorist,
    alt: "Vasken Demirjian’s original hands applying hair color",
    link: "Explore color",
  },
  {
    badge: String(HAIR_SERVICES.length),
    badgeLabel: "Hair services",
    title: "Cut & Style",
    by: "by our master stylists",
    body: "Precision cuts drawn to the architecture of your face. Blowouts with movement and polish. Brazilian blowouts and keratin for lasting smoothness, and bespoke styling for brides and the evenings that matter.",
    image: station,
    alt: "A white styling station with a calla lily beneath a red linen pendant",
    link: "Explore hair",
  },
  {
    badge: "1:1",
    badgeLabel: "Complimentary",
    title: "The Consultation",
    by: "the first step",
    body: "Before anything else, a conversation. Your colorist studies your hair's health, history and goals to design a look that is entirely yours — because only healthy hair is beautiful.",
    image: comb,
    alt: "Golden blonde hair from Vasken Salon",
    link: "Book a consultation",
  },
];

function Home() {
  // Opening photo grows from a frame to the full screen while the hero holds in place.
  const heroRef = useScrollMotion<HTMLElement>(({ gsap, el }) => {
    gsap.fromTo(
      el.querySelector(".hero-frame"),
      { "--frame-y": "16%", "--frame-x": "24%", "--frame-r": "0.75rem" },
      { "--frame-y": "0%", "--frame-x": "0%", "--frame-r": "0rem", ease: "none", scrollTrigger: { trigger: el, start: "top top", end: "bottom bottom", scrub: true } },
    );
  });
  // Fashion, Art, Care: one at a time while the block holds in place.
  const pillarsRef = useScrollMotion<HTMLDivElement>(({ gsap, el }) => {
    const cards = gsap.utils.toArray<HTMLElement>(el.querySelectorAll(".pillars > *"));
    gsap.set(cards, { opacity: 0, yPercent: 14 });
    gsap.set(cards[0] ?? null, { opacity: 1, yPercent: 0 });
    const tl = gsap.timeline({ defaults: { ease: "power2.inOut", duration: 1 }, scrollTrigger: { trigger: el, start: "top top", end: "bottom bottom", scrub: true } });
    cards.forEach((card, i) => {
      if (i === 0) return;
      const prev = cards[i - 1];
      if (!prev) return;
      tl.to(prev, { opacity: 0, yPercent: -14 }, `+=0.6`).to(card, { opacity: 1, yPercent: 0 }, "<0.35");
    });
    tl.to({}, { duration: 0.6 });
  });
  // Service cards: each earlier card eases back as the next slides over it.
  const tiersRef = useScrollMotion<HTMLDivElement>(({ gsap, el }) => {
    const cards = gsap.utils.toArray<HTMLElement>(el.querySelectorAll(".tier-card"));
    cards.forEach((card, i) => {
      const next = cards[i + 1];
      if (!next) return;
      gsap.to(card, { scale: 0.94, transformOrigin: "center top", ease: "none", scrollTrigger: { trigger: next, start: "top bottom", end: "top 12%", scrub: true } });
    });
  });
  return (
    <div className="home-panels">
      {/* HERO */}
      <section ref={heroRef} className="hero-stage">
        <div className="hero-sticky grain">
        <div className="hero-frame">
        <HeroFilm
          frames={[
            {
              src: hero,
              alt: "Vasken Salon's long styling floor beneath red linen pendants and a cloud of white lampshades",
            },
            { src: island, alt: "" },
            { src: reception, alt: "" },
            { src: shampoo, alt: "" },
          ]}
        />
        <div className="veil absolute inset-0" />
        <div className="grid-lines pointer-events-none absolute inset-0 opacity-50" />
        </div>

        <div className="relative mx-auto flex h-full max-w-[1600px] flex-col justify-end px-6 pb-8 md:px-10">
          <div className="relative">
            <h1 className="eyebrow animate-rise mb-6 text-cream" style={{ animationDelay: "200ms" }}>
              Vasken Salon — Hair Salon in White Plains, New York for Color, Cuts & Blowouts
            </h1>
            <div aria-hidden="true" className="mask-line display-xl relative z-10 text-cream">
              <span className="mask-rise">VASKEN</span>
            </div>
          </div>
          <div className="animate-line mt-8 h-px bg-cream/30" style={{ animationDelay: "900ms" }} />
          <div className="flex flex-wrap items-center justify-between gap-4 pt-5 text-cream">
            <span className="eyebrow">{ADDRESS_LINE_1} · {ADDRESS_LINE_2}</span>
            <span className="eyebrow hidden md:inline">
              Master Colorist · Est. {ESTABLISHED_YEAR}
            </span>
            <BookButton tone="solid" label="Book now" />
          </div>
        </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="fresh-surface backdrop-surface">
        <PanelTicks />
        <div className="mx-auto grid max-w-[1600px] gap-12 px-6 py-28 md:grid-cols-12 md:px-10 md:py-40">
          <ScrubWords
            text="Only healthy hair is beautiful."
            className="display-lg mx-auto max-w-5xl pb-10 text-center text-primary md:col-span-12 md:pb-24"
          />
          <Reveal className="md:col-span-4">
            <p className="eyebrow tick-label text-primary">
              Est. {ESTABLISHED_YEAR}
              <br />
              White Plains, New York
            </p>
          </Reveal>
          <div className="md:col-span-8">
            <div className="grid gap-10 md:grid-cols-2">
              <Reveal delay={100}>
                <p className="prose-luxe text-cream/85">
                  Vasken Salon is the award-winning atelier of master colorist Vasken Demirjian — a
                  former antiquities dealer who traded London galleries for the art of hair color.
                  For him, hair is an intellectual and artistic pursuit: an eye trained on bronze,
                  marble and pigment, turned to the most personal canvas of all.
                </p>
              </Reveal>
              <Reveal delay={200}>
                <p className="prose-luxe text-cream/85">
                  Visit our White Plains hair salon for hand-painted balayage, highlights, color
                  correction, precision cuts and hair treatments. Our specialists work with
                  L'Oréal Professionnel, Kérastase, Oribe and K18, beginning each color service
                  with a complimentary consultation. New to the salon? Your first visit starts
                  with a conversation about your hair's history and goals.
                </p>
              </Reveal>
            </div>
            <Reveal delay={300} className="mt-12 flex flex-wrap gap-6">
              <Link
                to="/vasken"
                className="book-fill group inline-flex items-center gap-3 rounded-full border border-primary px-6 py-3.5 eyebrow text-primary transition-colors duration-500 hover:text-primary-foreground"
              >
                The Founder{" "}
                <span className="transition-transform duration-500 group-hover:translate-x-1">
                  ▸
                </span>
              </Link>
              <Link to="/salon" className="link-luxe text-cream">
                Explore the salon
              </Link>
              <Link to="/services" className="link-luxe text-cream">
                View hair services
              </Link>
              <Link to="/consultation" className="link-luxe text-cream">
                Plan your first visit
              </Link>
            </Reveal>
            <Reveal delay={350}>
              <nav
                aria-label="Hair services in White Plains"
                className="mt-10 flex flex-wrap gap-x-8 gap-y-3 border-t border-cream/15 pt-6"
              >
                <Link to="/services" hash="color" className="eyebrow text-cream/70 transition-colors duration-500 hover:text-primary">
                  Balayage, highlights &amp; color
                </Link>
                <Link to="/services" hash="hair" className="eyebrow text-cream/70 transition-colors duration-500 hover:text-primary">
                  Cuts &amp; blowouts
                </Link>
                <Link to="/services" hash="treatments" className="eyebrow text-cream/70 transition-colors duration-500 hover:text-primary">
                  Keratin &amp; Kérastase treatments
                </Link>
              </nav>
            </Reveal>
          </div>
        </div>
      </section>

      <GlowReveal />

      {/* PHILOSOPHY */}
      <section className="art-layer grain relative overflow-clip bg-oxblood">
        <PanelTicks />
        <ArtMotion />
        <div className="grid-lines pointer-events-none absolute inset-0 opacity-40" />
        <div className="relative mx-auto max-w-[1600px] px-6 py-28 md:px-10 md:py-40">
          <Reveal className="max-w-4xl">
            <p className="eyebrow tick-label text-primary">The Philosophy</p>
            <p className="statement mt-8 text-cream">
              “The salon is a presentation of fashion and art — and a luxury level of care.”
            </p>
            <p className="eyebrow mt-6 text-cream-dim">— Vasken Demirjian</p>
          </Reveal>
          <div ref={pillarsRef} className="pillars-stage mt-20">
          <div className="pillars-sticky">
          <div className="pillars grid gap-px bg-hairline md:grid-cols-3">
            {[
              {
                n: "I",
                t: "Fashion",
                d: "Hair as the finishing line of how you dress, move and present yourself — current, considered, never generic. Recognized by Fashion Group International, not only by the hair world.",
              },
              {
                n: "II",
                t: "Art",
                d: "An eye trained on ancient bronze and marble, turned to tone, light and dimension. Every color is composed, not applied — a portrait painted strand by strand.",
              },
              {
                n: "III",
                t: "Care",
                d: "Only healthy hair is beautiful. Kérastase rituals, ammonia-free color and unhurried attention from consultation to the final blowout — a luxury level of care, every visit.",
              },
            ].map((p, i) => (
              <Reveal key={p.t} delay={i * 120} className="bg-oxblood p-10 md:p-12">
                <span className="font-serif text-5xl font-light text-primary">{p.n}</span>
                <h3 className="display-md mt-8 text-cream">{p.t}</h3>
                <p className="prose-luxe mt-6 text-cream/75">{p.d}</p>
              </Reveal>
            ))}
          </div>
          </div>
          </div>
        </div>
      </section>

      {/* TIERS */}
      <section className="fresh-surface">
        <PanelTicks />
        <div ref={tiersRef} className="tier-stack">
        {TIERS.map((t, idx) => (
          <article
            key={t.title}
            style={{ "--i": idx } as CSSProperties}
            className="tier-card relative mx-auto grid max-w-[1600px] items-center gap-12 border-t border-hairline px-6 py-24 md:grid-cols-12 md:px-10 md:py-32"
          >
            <span aria-hidden="true" className="tier-number eyebrow text-primary">0{idx + 1}</span>
            <div className={`md:col-span-5 ${idx % 2 === 1 ? "md:order-2 md:col-start-8" : ""}`}>
              <Reveal>
                <div className="inline-flex flex-col items-center justify-center rounded-2xl border border-primary/60 px-5 py-4 text-primary">
                  <span className="font-serif text-4xl font-light leading-none">{t.badge}</span>
                  <span className="eyebrow mt-2 text-[0.6rem]">{t.badgeLabel}</span>
                </div>
              </Reveal>
              <Reveal delay={100}>
                <h3 className="display-lg mt-10 text-primary">{t.title}</h3>
                <p className="eyebrow mt-3 text-primary/80">{t.by}</p>
              </Reveal>
              <Reveal delay={200}>
                <p className="prose-luxe mt-8 max-w-md text-cream/80">{t.body}</p>
              </Reveal>
              <Reveal delay={300} className="mt-10">
                {idx === 2 ? (
                  <Link to="/consultation" className="link-luxe text-primary">
                    {t.link}
                  </Link>
                ) : (
                  <span className="flex flex-wrap gap-x-10 gap-y-4">
                    <Link to="/services" className="link-luxe text-primary">
                      {t.link}
                    </Link>
                    {idx === 0 && (
                      <Link to="/highlights" className="link-luxe text-primary">
                        Highlights & balayage
                      </Link>
                    )}
                    {idx === 1 && (
                      <>
                        <Link to="/$service" params={{ service: "haircuts" }} className="link-luxe text-primary">
                          Haircuts
                        </Link>
                        <Link to="/$service" params={{ service: "blowouts" }} className="link-luxe text-primary">
                          Blowouts & bridal hair
                        </Link>
                      </>
                    )}
                  </span>
                )}
              </Reveal>
            </div>
            <Reveal
              variant="image"
              className={`overflow-hidden md:col-span-6 ${idx % 2 === 1 ? "md:order-1 md:col-start-1" : "md:col-start-7"}`}
            >
              <img
                src={t.image}
                alt={t.alt}
                loading="lazy"
                className="img-grade aspect-[4/5] w-full object-cover"
              />
            </Reveal>
          </article>
        ))}
        </div>
      </section>

      {/* CINEMATIC STATEMENT */}
      <section className="grain relative flex min-h-[92svh] items-center overflow-hidden">
        <PanelTicks />
        <img
          src={reception}
          alt="The Vasken Demirjian reception wall and white Corian desk in soft daylight"
          loading="lazy"
          className="img-grade absolute inset-0 h-full w-full object-cover"
        />
        <div className="veil-side absolute inset-0" />
        <div className="relative mx-auto w-full max-w-[1600px] px-6 md:px-10">
          <Reveal className="max-w-2xl">
            <p className="eyebrow text-cream">Conception to color</p>
            <p className="statement mt-8 text-cream">
              A former antiquities dealer. The first American awarded L'Oréal's Color Specialist
              Degree.
            </p>
            <Link to="/vasken" className="link-luxe mt-10 text-cream">
              Meet Vasken
            </Link>
          </Reveal>
        </div>
      </section>

      {/* AWARDS */}
      <section className="bg-paper text-primary">
        <PanelTicks />
        <div className="mx-auto max-w-[1600px] px-6 py-24 md:px-10 md:py-32">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <h2 className="display-lg max-w-3xl">Recognized by the industry's highest.</h2>
            <p className="eyebrow">Honors & distinctions</p>
          </Reveal>
          <ul className="mt-16 border-t border-primary/25">
            {AWARDS.map((a, i) => (
              <Reveal
                as="li"
                key={a.title}
                delay={i * 80}
                className="name-row grid gap-2 border-b border-primary/25 py-7 md:grid-cols-12 md:items-baseline"
              >
                <span className="eyebrow md:col-span-1">0{i + 1}</span>
                <span className="font-serif text-2xl md:col-span-7 md:text-3xl">{a.title}</span>
                <span className="eyebrow text-primary/70 md:col-span-4 md:text-right">{a.by}</span>
              </Reveal>
            ))}
          </ul>
          <Reveal className="mt-10 border-b border-primary/25 pb-8">
            <p className="eyebrow text-primary/70">Editorial recognition · {VASKEN_PRESS.date}</p>
            <h3 className="mt-4 font-serif text-2xl md:text-3xl">{VASKEN_PRESS.publication}</h3>
            <p className="mt-3 max-w-3xl text-primary/85">{VASKEN_PRESS.description}</p>
            <Link to="/vasken" className="link-luxe mt-6 inline-flex text-primary">
              Explore Vasken’s expertise
            </Link>
          </Reveal>
        </div>
      </section>

      {/* THE SALON */}
      <section className="fresh-surface">
        <PanelTicks />
        <div className="mx-auto grid max-w-[1600px] gap-6 px-6 py-28 md:grid-cols-12 md:px-10 md:py-40">
          <div className="md:col-span-4 md:pr-8">
            <Reveal>
              <p className="eyebrow tick-label text-primary">The Salon</p>
              <h2 className="display-md mt-6 text-cream">A clean white sheet of paper.</h2>
              <p className="prose-luxe mt-8 text-cream/80">
                Thoughtfully designed so nothing distracts from the work. Thousands of tubular
                lampshades hang overhead, softening sound into calm. Valentino-red linen drums glow
                above every station. White Corian, Spanish porcelain — and nothing to distract from
                the work.
              </p>
              <p className="prose-luxe mt-6 text-cream/80">
                Find us at {ADDRESS_LINE_1}, {ADDRESS_LINE_2}. Plan your visit with opening hours,
                valet and City Center garage parking, and directions below. Book online or call
                {" "}{PHONE_DISPLAY} to discuss your appointment.
              </p>
              <Link to="/salon" className="link-luxe mt-10 text-primary">
                Visit the salon
              </Link>
            </Reveal>
          </div>
          <Reveal variant="image" className="overflow-hidden md:col-span-5">
            <img
              src={island}
              alt="Freestanding white styling island under red linen pendants"
              loading="lazy"
              className="img-grade aspect-[4/5] h-full w-full object-cover"
            />
          </Reveal>
          <div className="flex flex-col gap-6 md:col-span-3">
            <Reveal variant="image" delay={150} className="overflow-hidden">
              <img
                src={pendant}
                alt="Close detail of a red linen drum pendant"
                loading="lazy"
                className="img-grade aspect-square w-full object-cover"
              />
            </Reveal>
            <Reveal variant="image" delay={300} className="overflow-hidden">
              <img
                src={shampoo}
                alt="The shampoo lounge with white recliners and a softly lit product shelf"
                loading="lazy"
                className="img-grade aspect-square w-full object-cover"
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* ARTISTS */}
      <section className="bg-background backdrop-surface backdrop-dark">
        <PanelTicks />
        <div className="mx-auto max-w-[1600px] px-6 py-28 md:px-10 md:py-36">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow tick-label text-primary">The Artists</p>
              <h2 className="display-md mt-6 text-cream">Specialists, by hand.</h2>
            </div>
            <Link to="/artists" className="link-luxe text-cream">
              Meet the team
            </Link>
          </Reveal>
          <ul className="mt-16 border-t border-hairline">
            <Reveal as="li" className="name-row group grid gap-2 border-b border-hairline py-6 md:grid-cols-12 md:items-baseline">
              <Link
                to="/vasken"
                className="display-md text-cream transition-colors duration-500 group-hover:text-primary md:col-span-6"
              >
                Vasken
              </Link>
              <span className="eyebrow text-cream-dim md:col-span-6 md:text-right">
                Founder · Master Colorist
              </span>
            </Reveal>
            {ARTISTS.map((a, i) => (
              <Reveal
                as="li"
                key={a.slug}
                delay={(i + 1) * 80}
                className="name-row group grid gap-2 border-b border-hairline py-6 md:grid-cols-12 md:items-baseline"
              >
                <Link
                  to="/artists/$slug"
                  params={{ slug: a.slug }}
                  className="display-md text-cream transition-colors duration-500 group-hover:text-primary md:col-span-6"
                >
                  {a.name}
                </Link>
                <span className="eyebrow text-cream-dim md:col-span-6 md:text-right">
                  {a.role} · {a.specialty}
                </span>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <SalonWork />
      <FilmPlayer
        src={salonFilm.url}
        poster={salonPoster.url}
        title="Inside Vasken Salon"
        subtitle="The salon · A slower perspective"
      />
      <FilmPlayer
        src={clientFilm.url}
        poster={clientPoster.url}
        title="Depth, in motion"
        subtitle="The client · Original salon film"
      />
      <Collections compact />
      <FilmPlayer {...NEW_CLIENT_FILM} subtitle="The client · A color transformation" />
      <VisitAndReviews reviews={HOME_REVIEWS} />
      <section className="bg-paper text-ink">
        <PanelTicks />
        <div className="mx-auto grid max-w-[1600px] gap-10 px-6 py-20 md:grid-cols-3 md:px-10">
          <div>
            <p className="eyebrow tick-label text-primary">A gesture of care</p>
            <h2 className="display-md mt-5">Give Vasken.</h2>
            <Link to="/gifts" className="link-luxe mt-6">
              Gift cards
            </Link>
          </div>
          <div>
            <p className="eyebrow tick-label text-primary">Your first visit</p>
            <h2 className="display-md mt-5">It begins with you.</h2>
            <Link to="/consultation" className="link-luxe mt-6">
              New client consultation
            </Link>
          </div>
          <div>
            <p className="eyebrow tick-label text-primary">Before your visit</p>
            <h2 className="display-md mt-5">Thoughtful care.</h2>
            <Link to="/policies" className="link-luxe mt-6">
              Salon policies
            </Link>
          </div>
        </div>
      </section>

      {/* PARTNERS MARQUEE */}
      <ServiceTags />
      <section className="overflow-hidden border-y border-hairline bg-background py-10">
        <div className="animate-marquee flex w-max gap-20 whitespace-nowrap">
          {[...Array(4)].flatMap((_, k) =>
            [...PARTNERS, "Personalized Color", "Only healthy hair is beautiful"].map((p) => (
              <span key={`${k}-${p}`} className="font-wide text-2xl text-cream/40 md:text-3xl">
                {p} <span className="text-primary">✦</span>
              </span>
            )),
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="art-layer relative overflow-hidden bg-oxblood text-primary-foreground">
        <PanelTicks />
        <ArtMotion />
        <div className="mx-auto flex max-w-[1600px] flex-col items-start justify-between gap-10 px-6 py-24 md:flex-row md:items-end md:px-10 md:py-32">
          <Reveal>
            <p className="eyebrow">Reserve your chair</p>
            <h2 className="display-lg mt-6 max-w-3xl">Begin with a complimentary consultation.</h2>
          </Reveal>
          <Reveal delay={150} className="flex flex-col items-start gap-5">
            <BookButton tone="cream" />
            <a href={PHONE_HREF} className="link-luxe">
              Or call {PHONE_DISPLAY}
            </a>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
