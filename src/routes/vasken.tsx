import { pageUrl } from "@/lib/salon-seo";
import { createFileRoute } from "@tanstack/react-router";
import vaskenAsset from "@/assets/vasken-demirjian-at-work.jpg.asset.json";
import handsAsset from "@/assets/hands-original-web.webp.asset.json";
const colorist = handsAsset.url;
import { Reveal } from "@/components/site/Reveal";
import { BookButton } from "@/components/site/BookButton";
import { FilmPlayer } from "@/components/site/FilmPlayer";
import { ArtMotion } from "@/components/site/ArtMotion";
import founderPainting from "@/assets/founder-red-painting.webp.asset.json";
import founderFilm from "@/assets/founder-film.mp4.asset.json";
import founderPoster from "@/assets/founder-film-poster.jpg.asset.json";
import additionalArt from "@/assets/founder-mineral-art.jpg.asset.json";
import { NEW_FOUNDER_FILMS, SALON_INTERIOR } from "@/lib/salon-media";
import { AWARDS, ESTABLISHED_YEAR, VASKEN_PRESS } from "@/lib/salon";

const { reception } = SALON_INTERIOR;

export const Route = createFileRoute("/vasken")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Vasken Demirjian — Master Colorist & Founder | Vasken Salon" },
      {
        name: "description",
        content:
          "Former London antiquities dealer and the first American awarded L'Oréal's Color Specialist Degree. Meet Vasken Demirjian, founder of Vasken Salon.",
      },
      { property: "og:title", content: "Vasken Demirjian — Master Colorist & Founder" },
      {
        property: "og:description",
        content: 
          "From London antiquities dealer to the first American awarded L'Oréal's Color Specialist Degree: the story of Vasken Demirjian, founder of Vasken Salon.",
      },
      { property: "og:type", content: "profile" },
      { property: "og:url", content: pageUrl("/vasken") },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: pageUrl("/vasken") }],
  }),
  component: VaskenPage,
});

const TIMELINE = [
  { year: "1981", text: "Studies business at American University's Kogod School of Business." },
  {
    year: "1986",
    text: "Associate Director at Ariadne Galleries, New York — exhibitions and collections of ancient art.",
  },
  {
    year: "1991",
    text: "Opens his own practice dealing Classical Greek and Roman antiquities, specializing in the early Bronze Age, between Geneva, London and New York.",
  },
  {
    year: "London",
    text: "Trains in New York and London; becomes the first American awarded the L'Oréal Color Specialist Degree — the PhD of hair — and the L'Oréal Vision of Color Award.",
  },
  {
    year: String(ESTABLISHED_YEAR),
    text: "Opens his eponymous salon at 12 City Place, White Plains — a boutique built around a colorist's ideals.",
  },
  { year: "2012", text: "Named a Rising Star in Retail by Fashion Group International." },
];

function VaskenPage() {
  return (
    <>
      <section className="grain relative flex min-h-[100svh] items-end overflow-hidden">
        <img
          src={vaskenAsset.url}
          alt="Vasken Demirjian cutting a client's hair in his salon"
          className="animate-kenburns absolute inset-0 h-full w-full object-cover object-[60%_30%] artist-portrait"
        />
        <div className="veil absolute inset-0" />
        <div className="relative mx-auto w-full max-w-[1600px] px-6 pb-16 md:px-10 md:pb-24">
          <p className="eyebrow animate-rise text-cream">The Founder · Master Colorist</p>
          <h1
            className="display-xl animate-rise mt-6 text-cream"
            style={{ animationDelay: "150ms" }}
          >
            Vasken
          <span
            className="font-wide animate-rise mt-2 block text-lg text-cream/80 md:text-2xl"
            style={{ animationDelay: "250ms" }}
          >
            Demirjian
          </span>
          </h1>
          <div className="animate-line mt-12 h-px bg-cream/30" />
        </div>
      </section>

      <section className="art-layer relative overflow-hidden bg-ink">
        <ArtMotion src={founderPainting.url} />
        <div className="mx-auto grid max-w-[1600px] gap-12 px-6 py-28 md:grid-cols-12 md:px-10 md:py-40">
          <Reveal className="md:col-span-4">
            <p className="eyebrow tick-label text-primary">
              An intellectual
              <br />
              and artistic pursuit
            </p>
          </Reveal>
          <div className="md:col-span-8">
            <Reveal>
              <p className="statement text-cream">
                “I had been all over the world from my previous business in antiquities. I became a
                very good aesthetic judge on many different layers — and not just in the hair.”
              </p>
            </Reveal>
            <div className="mt-14 grid gap-10 md:grid-cols-2">
              <Reveal delay={100}>
                <p className="prose-luxe text-cream/85">
                  To master colorist Vasken Demirjian, hair is an intellectual and artistic pursuit.
                  Before the salon came a life among Classical Greek and Roman antiquities — years
                  spent between Geneva, London and New York, studying the patina of early Bronze Age
                  objects and the subtle language of ancient pigment.
                </p>
              </Reveal>
              <Reveal delay={200}>
                <p className="prose-luxe text-cream/85">
                  That eye, combined with the highest European education, made him one of the most
                  sought-after experts in hair color and hair health. A working owner to this day,
                  he still stands at the chair — mixing low lights, studying tone, and guiding a
                  team he has built around one belief: only healthy hair is beautiful.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="art-layer relative overflow-hidden bg-ink">
        <ArtMotion src={additionalArt.url} />
        <div className="mx-auto grid max-w-[1600px] gap-16 px-6 py-24 md:grid-cols-12 md:px-10 md:py-32">
          <Reveal variant="image" className="overflow-hidden md:col-span-5">
            <img
              src={colorist}
              alt="Vasken Demirjian’s original hands applying hair color"
              loading="lazy"
              className="img-grade aspect-[4/5] w-full object-cover"
            />
          </Reveal>
          <div className="md:col-span-6 md:col-start-7">
            <Reveal>
              <p className="eyebrow tick-label text-primary">A life in color</p>
              <h2 className="display-md mt-6 text-cream">From bronze to balayage.</h2>
            </Reveal>
            <ol className="mt-12 border-t border-hairline">
              {TIMELINE.map((t, i) => (
                <Reveal
                  as="li"
                  key={t.year}
                  delay={i * 70}
                  className="grid grid-cols-[6rem_1fr] gap-6 border-b border-hairline py-6 md:grid-cols-[8rem_1fr]"
                >
                  <span className="font-wide text-sm text-primary">{t.year}</span>
                  <span className="text-cream/85">{t.text}</span>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <FilmPlayer
        src={founderFilm.url}
        poster={founderPoster.url}
        title="Vasken, at the chair"
        subtitle="The founder · In his own words"
      />

      {NEW_FOUNDER_FILMS.map((film) => (
        <FilmPlayer key={film.src} {...film} subtitle="Vasken · Original salon film" />
      ))}

      <section className="bg-paper text-primary">
        <div className="mx-auto max-w-[1600px] px-6 py-24 md:px-10 md:py-32">
          <Reveal>
            <h2 className="display-md">Awards & recognition</h2>
          </Reveal>
          <ul className="mt-12 grid gap-px bg-primary/20 md:grid-cols-3">
            {AWARDS.map((a) => (
              <li key={a.title} className="bg-paper p-8">
                <p className="font-serif text-2xl">{a.title}</p>
                <p className="eyebrow mt-4 text-primary/70">{a.by}</p>
              </li>
            ))}
            <li className="flex items-center bg-paper p-8">
              <BookButton tone="solid" label="Book with Vasken" />
            </li>
          </ul>
          <Reveal className="mt-16 border-t border-primary/25 pt-10">
            <p className="eyebrow text-primary/70">Editorial recognition · {VASKEN_PRESS.date}</p>
            <h3 className="mt-5 font-serif text-3xl md:text-4xl">{VASKEN_PRESS.title}</h3>
            <p className="mt-5 max-w-3xl text-primary/85">{VASKEN_PRESS.description}</p>
            <figure className="mt-8 max-w-3xl">
              <blockquote className="font-serif text-2xl md:text-3xl">
                “{VASKEN_PRESS.quote}”
              </blockquote>
              <figcaption className="mt-4 text-sm text-primary/70">
                Vasken Demirjian, quoted in {VASKEN_PRESS.publication}
              </figcaption>
            </figure>
            <p className="mt-8 max-w-3xl text-sm text-primary/70">
              <cite className="not-italic">{VASKEN_PRESS.article}</cite>
              <br />
              By {VASKEN_PRESS.author} · {VASKEN_PRESS.publication} · {VASKEN_PRESS.date}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="grain relative min-h-[70vh] overflow-hidden">
        <img
          src={reception}
          alt="The Vasken Demirjian wordmark on the reception wall"
          loading="lazy"
          className="img-grade absolute inset-0 h-full w-full object-cover"
        />
        <div className="veil absolute inset-0" />
      </section>
    </>
  );
}
