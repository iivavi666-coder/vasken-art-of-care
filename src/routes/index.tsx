import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import hero from "@/assets/salon-hero-evening.jpg";
import island from "@/assets/salon-island.jpg";
import reception from "@/assets/salon-reception.jpg";
import pendant from "@/assets/salon-red-pendant.jpg";
import station from "@/assets/salon-station.jpg";
import shampoo from "@/assets/salon-shampoo-ritual.jpg";
import blondeBack from "@/assets/salon-client-blonde-back.jpeg.asset.json";
import colorist from "@/assets/vasken-demirjian-hands-original.jpeg.asset.json";
import salonReverse from "@/assets/salon-floor-reverse.jpg";
import salonFilm from "@/assets/inside-vasken-salon.mp4.asset.json";
import salonFilmPoster from "@/assets/inside-vasken-salon-poster.jpg.asset.json";
import loreal from "@/assets/loreal.webp.asset.json";
import kerastase from "@/assets/kerastase.webp.asset.json";
import oribe from "@/assets/oribe.webp.asset.json";
import k18 from "@/assets/k18.jpg.asset.json";
import { Reveal } from "@/components/site/Reveal";
import { BookButton } from "@/components/site/BookButton";
import { HeroFilm } from "@/components/site/HeroFilm";
import { FilmPlayer } from "@/components/site/FilmPlayer";
import { ProductVisual } from "@/components/site/ProductVisual";
import { ARTISTS, AWARDS, PARTNERS, PHONE_DISPLAY, PHONE_HREF, PRODUCT_LINES, REVIEWS } from "@/lib/salon";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Vasken Salon — Where Hair Meets Artistry | White Plains, NY" },
      { name: "description", content: "Award-winning color and hair atelier of master colorist Vasken Demirjian. Personalized color, precision cuts and Kérastase rituals at 12 City Place, White Plains." },
      { property: "og:title", content: "Vasken Salon — Where Hair Meets Artistry" },
      { property: "og:description", content: "Master colorist Vasken Demirjian's award-winning salon in White Plains, New York." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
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
    image: colorist.url,
    alt: "Vasken Demirjian’s real hands painting hair color for a salon client",
    link: "Explore color",
  },
  {
    badge: "15",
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
    image: blondeBack.url,
    alt: "Long dimensional blonde hair created for a Vasken Salon client",
    link: "Book a consultation",
  },
];

function Home() {
  const [review, setReview] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setReview((r) => (r + 1) % REVIEWS.length), 8000);
    return () => clearInterval(t);
  }, []);

  return (
    <>
      {/* HERO */}
      <section className="grain relative h-[100svh] min-h-[640px] overflow-hidden">
        <HeroFilm
          frames={[
            { src: hero, alt: "Vasken Salon's long styling floor beneath red linen pendants and a cloud of white lampshades" },
            { src: island, alt: "" },
            { src: reception, alt: "" },
            { src: shampoo, alt: "" },
            { src: salonReverse, alt: "" },
          ]}
        />
        <div className="veil absolute inset-0" />
        <div className="grid-lines pointer-events-none absolute inset-0 opacity-50" />

        <div className="relative mx-auto flex h-full max-w-[1600px] flex-col justify-end px-6 pb-8 md:px-10">
          <div className="relative">
            <p className="eyebrow animate-rise mb-6 text-cream" style={{ animationDelay: "200ms" }}>
              Where hair meets artistry
            </p>
            <h1 className="display-xl text-cream">
              {"VASKEN".split("").map((l, i) => (
                <span key={i} className="animate-letter inline-block" style={{ animationDelay: `${300 + i * 90}ms` }}>
                  {l}
                </span>
              ))}
            </h1>
            <div className="animate-rise absolute right-0 top-0 hidden w-44 overflow-hidden shadow-deep md:block lg:w-56" style={{ animationDelay: "1200ms" }}>
              <img src={pendant} alt="Detail of a red linen drum pendant" className="aspect-[4/5] w-full object-cover" />
            </div>
          </div>
          <div className="animate-line mt-8 h-px bg-cream/30" style={{ animationDelay: "900ms" }} />
          <div className="animate-rise flex flex-wrap items-center justify-between gap-4 pt-5 text-cream" style={{ animationDelay: "1100ms" }}>
            <span className="eyebrow">12 City Place · White Plains, New York</span>
            <span className="eyebrow hidden md:inline">Master Colorist · Est. 2008</span>
            <BookButton tone="solid" label="Book now" />
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="bg-night relative">
        <div className="mx-auto grid max-w-[1600px] gap-12 px-6 py-28 md:grid-cols-12 md:px-10 md:py-40">
          <Reveal className="md:col-span-4">
            <p className="eyebrow text-primary">Est. 2008<br />White Plains, New York</p>
          </Reveal>
          <div className="md:col-span-8">
            <Reveal>
              <h2 className="display-md text-primary">Only healthy hair is beautiful.</h2>
            </Reveal>
            <div className="mt-12 grid gap-10 md:grid-cols-2">
              <Reveal delay={100}>
                <p className="prose-luxe text-cream/85">
                  Vasken Salon is the award-winning atelier of master colorist Vasken Demirjian — a former antiquities
                  dealer who traded London galleries for the art of hair color. For him, hair is an intellectual and
                  artistic pursuit: an eye trained on bronze, marble and pigment, turned to the most personal canvas of all.
                </p>
              </Reveal>
              <Reveal delay={200}>
                <p className="prose-luxe text-cream/85">
                  Our specialists partner with L'Oréal Professionnel, Kérastase and Oribe to deliver color, cuts and
                  treatments of uncompromising quality — in a salon designed as a clean white sheet of paper, the perfect
                  backdrop for the work.
                </p>
              </Reveal>
            </div>
            <Reveal delay={300} className="mt-12 flex flex-wrap gap-6">
              <Link to="/vasken" className="group inline-flex items-center gap-3 border border-primary px-6 py-3.5 eyebrow text-primary transition-colors duration-500 hover:bg-primary hover:text-primary-foreground">
                The Founder <span className="transition-transform duration-500 group-hover:translate-x-1">▸</span>
              </Link>
              <Link to="/salon" className="link-luxe text-cream">Explore the salon</Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* PHILOSOPHY */}
      <section className="grain relative overflow-hidden bg-ink">
        <div className="grid-lines pointer-events-none absolute inset-0 opacity-40" />
        <div className="relative mx-auto max-w-[1600px] px-6 py-28 md:px-10 md:py-40">
          <Reveal className="max-w-4xl">
            <p className="eyebrow text-primary">The Philosophy</p>
            <p className="statement mt-8 text-cream">
              “The salon is a presentation of fashion and art — and a luxury level of care.”
            </p>
            <p className="eyebrow mt-6 text-cream-dim">— Vasken Demirjian</p>
          </Reveal>
          <div className="mt-20 grid gap-px bg-hairline md:grid-cols-3">
            {[
              { n: "I", t: "Fashion", d: "Hair as the finishing line of how you dress, move and present yourself — current, considered, never generic. Recognised by Fashion Group International, not only by the hair world." },
              { n: "II", t: "Art", d: "An eye trained on ancient bronze and marble, turned to tone, light and dimension. Every color is composed, not applied — a portrait painted strand by strand." },
              { n: "III", t: "Care", d: "Only healthy hair is beautiful. Kérastase rituals, ammonia-free color and unhurried attention from consultation to the final blowout — a luxury level of care, every visit." },
            ].map((p, i) => (
              <Reveal key={p.t} delay={i * 120} className="bg-ink p-10 md:p-12">
                <span className="font-serif text-5xl font-light text-primary">{p.n}</span>
                <h3 className="display-md mt-8 text-cream">{p.t}</h3>
                <p className="prose-luxe mt-6 text-cream/75">{p.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SALON FILM */}
      <section className="bg-background">
        <div className="mx-auto max-w-[1600px] px-6 py-24 md:px-10 md:py-32">
          <Reveal className="grid gap-8 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <p className="eyebrow text-primary">Welcome to Vasken</p>
              <h2 className="display-lg mt-6 text-cream">The salon, in motion.</h2>
            </div>
            <p className="max-w-md text-cream-dim md:col-span-4 md:col-start-9">Step onto the floor, meet the artists and feel the rhythm of a day at 12 City Place. Play the film with sound.</p>
          </Reveal>
          <Reveal delay={150} className="mt-14">
            <FilmPlayer src={salonFilm.url} poster={salonFilmPoster.url} title="Welcome to Vasken Salon" caption="A day at 12 City Place · 01:17" aspect="landscape" />
          </Reveal>
        </div>
      </section>

      {/* TIERS */}
      <section className="bg-background">
        {TIERS.map((t, idx) => (
          <article key={t.title} className="mx-auto grid max-w-[1600px] grid-cols-1 items-center gap-12 border-t border-hairline px-6 py-24 md:grid-cols-12 md:px-10 md:py-32">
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
                  <Link to="/consultation" className="link-luxe text-primary">{t.link}</Link>
                ) : (
                  <Link to="/services" className="link-luxe text-primary">{t.link}</Link>
                )}
              </Reveal>
            </div>
            <Reveal variant="image" className={`overflow-hidden md:col-span-6 ${idx % 2 === 1 ? "md:order-1 md:col-start-1" : "md:col-start-7"}`}>
              <img src={t.image} alt={t.alt} loading="lazy" className="img-grade aspect-[4/5] w-full object-cover" />
            </Reveal>
          </article>
        ))}
      </section>

      {/* PRODUCT COLLECTION */}
      <section className="bg-ink">
        <div className="mx-auto max-w-[1600px] px-6 py-24 md:px-10 md:py-32">
          <Reveal className="flex flex-wrap items-end justify-between gap-8">
            <div>
              <p className="eyebrow text-primary">The ritual cabinet</p>
              <h2 className="display-lg mt-6 max-w-3xl text-cream">The art of healthy hair.</h2>
            </div>
            <Link to="/products" className="link-luxe text-cream">Explore all four collections</Link>
          </Reveal>
          <div className="mt-14 grid grid-cols-1 gap-px bg-hairline sm:grid-cols-2 lg:grid-cols-4">
            {PRODUCT_LINES.map((product, index) => {
              const images = [loreal, kerastase, oribe, k18];
              return (
                <Reveal key={product.slug} delay={index * 90}>
                  <Link to="/products" className="group block bg-ink">
                    <ProductVisual src={images[index]!.url} alt={`${product.name} collection`} index={index} />
                    <div className="border-t border-hairline p-6">
                      <p className="eyebrow text-primary">{product.category}</p>
                      <h3 className="mt-3 font-serif text-2xl text-cream">{product.name}</h3>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* CINEMATIC STATEMENT */}
      <section className="grain relative flex min-h-[100svh] items-center overflow-hidden">
        <img src={reception} alt="The Vasken Demirjian reception wall and white Corian desk in soft daylight" loading="lazy" className="img-grade absolute inset-0 h-full w-full object-cover" />
        <div className="veil-side absolute inset-0" />
        <div className="relative mx-auto w-full max-w-[1600px] px-6 md:px-10">
          <Reveal className="max-w-2xl">
            <p className="eyebrow text-cream">Conception to color</p>
            <p className="statement mt-8 text-cream">
              A former antiquities dealer. The first American awarded L'Oréal's Colour Specialist Degree.
            </p>
            <Link to="/vasken" className="link-luxe mt-10 text-cream">Meet Vasken</Link>
          </Reveal>
        </div>
      </section>

      {/* AWARDS */}
      <section className="bg-paper text-primary">
        <div className="mx-auto max-w-[1600px] px-6 py-24 md:px-10 md:py-32">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <h2 className="display-lg max-w-3xl">Recognised by the industry's highest.</h2>
            <p className="eyebrow">Honours & distinctions</p>
          </Reveal>
          <ul className="mt-16 border-t border-primary/25">
            {AWARDS.map((a, i) => (
              <Reveal as="li" key={a.title} delay={i * 80} className="grid gap-2 border-b border-primary/25 py-7 md:grid-cols-12 md:items-baseline">
                <span className="eyebrow md:col-span-1">0{i + 1}</span>
                <span className="font-serif text-2xl md:col-span-7 md:text-3xl">{a.title}</span>
                <span className="eyebrow text-primary/70 md:col-span-4 md:text-right">{a.by}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* THE SALON */}
      <section className="bg-background">
        <div className="mx-auto grid max-w-[1600px] gap-6 px-6 py-28 md:grid-cols-12 md:px-10 md:py-40">
          <div className="md:col-span-4 md:pr-8">
            <Reveal>
              <p className="eyebrow text-primary">The Salon</p>
              <h2 className="display-md mt-6 text-cream">A clean white sheet of paper.</h2>
              <p className="prose-luxe mt-8 text-cream/80">
                Conceived with designer Katerina Soukhopalova and architect Maren Sostmann, the salon was built never to
                over-design. Thousands of tubular lampshades hang overhead, softening sound into calm. Valentino-red linen
                drums glow above every station. White Corian, Spanish porcelain — and nothing to distract from the work.
              </p>
              <Link to="/salon" className="link-luxe mt-10 text-primary">Visit the salon</Link>
            </Reveal>
          </div>
          <Reveal variant="image" className="overflow-hidden md:col-span-5">
            <img src={island} alt="Freestanding white styling island under red linen pendants" loading="lazy" className="img-grade aspect-[4/5] h-full w-full object-cover" />
          </Reveal>
          <div className="flex flex-col gap-6 md:col-span-3">
            <Reveal variant="image" delay={150} className="overflow-hidden">
              <img src={pendant} alt="Close detail of a red linen drum pendant" loading="lazy" className="img-grade aspect-square w-full object-cover" />
            </Reveal>
            <Reveal variant="image" delay={300} className="overflow-hidden">
              <img src={shampoo} alt="The shampoo lounge with white recliners and a softly lit product shelf" loading="lazy" className="img-grade aspect-square w-full object-cover" />
            </Reveal>
          </div>
        </div>
      </section>

      {/* ARTISTS */}
      <section className="bg-ink">
        <div className="mx-auto max-w-[1600px] px-6 py-28 md:px-10 md:py-36">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow text-primary">The Artists</p>
              <h2 className="display-md mt-6 text-cream">Specialists, by hand.</h2>
            </div>
            <Link to="/artists" className="link-luxe text-cream">Meet the team</Link>
          </Reveal>
          <ul className="mt-16 border-t border-hairline">
            <li className="group grid gap-2 border-b border-hairline py-6 md:grid-cols-12 md:items-baseline">
              <Link to="/vasken" className="display-md text-cream transition-colors duration-500 group-hover:text-primary md:col-span-6">Vasken</Link>
              <span className="eyebrow text-cream-dim md:col-span-6 md:text-right">Founder · Master Colorist</span>
            </li>
            {ARTISTS.map((a) => (
              <li key={a.slug} className="group grid gap-2 border-b border-hairline py-6 md:grid-cols-12 md:items-baseline">
                <Link to="/artists" className="display-md text-cream transition-colors duration-500 group-hover:text-primary md:col-span-6">{a.name}</Link>
                <span className="eyebrow text-cream-dim md:col-span-6 md:text-right">{a.role} · {a.specialty}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="bg-night">
        <div className="mx-auto max-w-5xl px-6 py-28 text-center md:py-40">
          <p className="eyebrow text-primary">In their words</p>
          <div className="relative mt-12 min-h-[16rem] md:min-h-[13rem]">
            {REVIEWS.map((r, i) => (
              <blockquote
                key={r.name}
                className="absolute inset-0 transition-all duration-[1400ms]"
                style={{ opacity: i === review ? 1 : 0, transform: i === review ? "none" : "translateY(1rem)" }}
                aria-hidden={i !== review}
              >
                <p className="statement text-cream">“{r.quote}”</p>
                <footer className="eyebrow mt-8 text-cream-dim">{r.name}</footer>
              </blockquote>
            ))}
          </div>
          <div className="mt-10 flex justify-center gap-3">
            {REVIEWS.map((r, i) => (
              <button key={r.name} type="button" onClick={() => setReview(i)} aria-label={`Show review ${i + 1}`} className={`h-px w-10 transition-colors ${i === review ? "bg-primary" : "bg-cream/25"}`} />
            ))}
          </div>
        </div>
      </section>

      {/* PARTNERS MARQUEE */}
      <section className="overflow-hidden border-y border-hairline bg-background py-10">
        <div className="animate-marquee flex w-max gap-20 whitespace-nowrap">
          {[...Array(4)].flatMap((_, k) =>
            [...PARTNERS, "Personalized Color", "Only healthy hair is beautiful"].map((p) => (
              <span key={`${k}-${p}`} className="font-wide text-2xl text-cream/40 md:text-3xl">{p} <span className="text-primary">✦</span></span>
            )),
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary text-primary-foreground">
        <div className="mx-auto flex max-w-[1600px] flex-col items-start justify-between gap-10 px-6 py-24 md:flex-row md:items-end md:px-10 md:py-32">
          <Reveal>
            <p className="eyebrow">Reserve your chair</p>
            <h2 className="display-lg mt-6 max-w-3xl max-md:text-[8vw]">Begin with a complimentary consultation.</h2>
          </Reveal>
          <Reveal delay={150} className="flex flex-col items-start gap-5">
            <BookButton tone="cream" />
            <a href={PHONE_HREF} className="link-luxe">Or call {PHONE_DISPLAY}</a>
          </Reveal>
        </div>
      </section>
    </>
  );
}
