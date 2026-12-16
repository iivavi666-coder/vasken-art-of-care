import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { BookButton } from "@/components/site/BookButton";
import { FilmPlayer } from "@/components/site/FilmPlayer";
import { ServiceTags } from "@/components/site/ServiceTags";
import { ServiceHelper } from "@/components/site/ServiceHelper";
import { TouchPhoto } from "@/components/site/TouchPhoto";
import { VisitAndReviews } from "@/components/site/VisitAndReviews";
import { Button } from "@/components/ui/button";
import { HIGHLIGHT_WORK, ICY_BLONDE_FILM } from "@/lib/salon-media";
import { faqStructuredData, pageUrl, serviceStructuredData } from "@/lib/salon-seo";
import {
  HIGHLIGHT_ARTISTS,
  HIGHLIGHT_FAQ,
  HIGHLIGHT_SERVICES,
  PHONE_DISPLAY,
  PHONE_HREF,
} from "@/lib/salon";

const [heroPhoto] = HIGHLIGHT_WORK;
const DESCRIPTION =
  "Blonde highlights, balayage and face frame highlights by master colorist Vasken Demirjian in White Plains, NY. Complimentary color consultation.";

export const Route = createFileRoute("/highlights")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Blonde Highlights & Balayage in White Plains, NY | Vasken Salon" },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: "Blonde Highlights & Balayage in White Plains, NY — Vasken Salon" },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: pageUrl("/highlights") },
      { property: "og:image", content: pageUrl(heroPhoto.src) },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: pageUrl(heroPhoto.src) },
    ],
    links: [{ rel: "canonical", href: pageUrl("/highlights") }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(serviceStructuredData("Hair highlights and balayage", "/highlights")),
      },
      { type: "application/ld+json", children: JSON.stringify(faqStructuredData(HIGHLIGHT_FAQ)) },
    ],
  }),
  component: HighlightsPage,
});

function HighlightsPage() {
  return (
    <>
      <PageHero
        eyebrow="Highlights & Balayage — White Plains, New York"
        title="Blonde highlights & balayage in White Plains, NY."
        image={heroPhoto.src}
        alt={heroPhoto.alt}
        neutral
      >
        <p className="text-lg text-cream/85">
          Light placed where the sun would fall — by Vasken Demirjian and his colorists, in City
          Center.
        </p>
      </PageHero>

      <section className="fresh-surface">
        <div className="mx-auto grid max-w-[1200px] gap-12 px-6 py-24 md:grid-cols-2 md:px-10">
          <Reveal>
            <p className="eyebrow tick-label text-primary">The colorist's art</p>
            <h2 className="display-md mt-6 text-primary">Blonde that shows your eyes.</h2>
          </Reveal>
          <div className="min-w-0">
            <p className="prose-luxe mb-6">
              Color is where Vasken Salon began. Highlights here are never a formula: your colorist
              studies your skin tone, your natural base and the way you wear your hair, then places
              each strand of light so the color has depth and grows out gracefully.
            </p>
            <p className="prose-luxe mb-6">
              Every highlight and balayage service opens with a complimentary consultation, so you
              know the plan before a single shade is mixed. And because only healthy hair is
              beautiful, the condition of your hair leads every decision.
            </p>
            <div className="mt-10 flex flex-wrap gap-6">
              <BookButton label="Book highlights" />
              <Button asChild size="lg" variant="outline" className="max-w-full whitespace-normal rounded-none px-5 eyebrow">
                <Link to="/consultation">Complimentary consultation</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="highlight-menu" className="bg-night">
        <div className="mx-auto grid max-w-[1600px] gap-16 px-6 py-24 md:grid-cols-12 md:px-10 md:py-32">
          <div className="md:col-span-4">
            <Reveal className="md:sticky md:top-28">
              <p className="eyebrow tick-label text-primary">The highlight menu</p>
              <h2 id="highlight-menu" className="display-md mt-6 text-cream">
                Highlights, balayage & lowlights.
              </h2>
              <p className="prose-luxe mt-6 text-cream/80">
                For pricing, please call our front desk at{" "}
                <a href={PHONE_HREF} className="underline underline-offset-4">
                  {PHONE_DISPLAY}
                </a>
                .
              </p>
              <Link to="/services" className="link-luxe mt-8 inline-block text-primary">
                All color services
              </Link>
            </Reveal>
          </div>
          <ul className="border-t border-hairline md:col-span-8">
            {HIGHLIGHT_SERVICES.map((service, i) => (
              <Reveal
                as="li"
                key={service.name}
                delay={(i % 4) * 60}
                className="grid gap-2 border-b border-hairline py-6 md:grid-cols-12 md:items-baseline"
              >
                <span className="eyebrow text-cream-dim md:col-span-1">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-serif text-2xl text-cream md:col-span-5 md:text-[1.75rem]">
                  {service.name}
                </h3>
                <p className="text-cream/70 md:col-span-6">{service.note}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="highlight-work" className="fresh-surface">
        <div className="mx-auto max-w-[1600px] px-6 py-24 md:px-10 md:py-32">
          <p className="eyebrow tick-label text-primary">Original salon work</p>
          <h2 id="highlight-work" className="display-lg mt-6">
            Highlights from our chair.
          </h2>
          <div className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {HIGHLIGHT_WORK.map((photo, i) => (
              <Reveal key={photo.src} delay={i * 80}>
                <TouchPhoto>
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    width={1350}
                    height={1800}
                    loading="lazy"
                    className="aspect-[3/4] w-full object-cover"
                  />
                </TouchPhoto>
              </Reveal>
            ))}
          </div>
          <div className="mt-12">
            <Link
              to="/blog/$slug"
              params={{ slug: "blonde-hair-with-blonde-highlights" }}
              className="link-luxe text-primary"
            >
              Seven blonde highlight ideas to bring to your colorist
            </Link>
          </div>
        </div>
      </section>

      <FilmPlayer {...ICY_BLONDE_FILM} subtitle="Vasken Demirjian, at the chair" />

      <section aria-labelledby="highlight-artists" className="bg-night">
        <div className="mx-auto max-w-[1600px] px-6 py-24 md:px-10">
          <p className="eyebrow tick-label text-primary">Your colorists</p>
          <h2 id="highlight-artists" className="display-md mt-6 text-cream">
            The hands behind the light.
          </h2>
          <ul className="mt-12 grid gap-x-10 border-t border-hairline md:grid-cols-2">
            <li className="border-b border-hairline py-6">
              <Link to="/vasken" className="font-serif text-2xl text-cream hover:text-primary">
                Vasken Demirjian
              </Link>
              <p className="mt-2 text-cream/70">
                Master colorist — first American awarded L'Oréal's Color Specialist Degree
              </p>
            </li>
            {HIGHLIGHT_ARTISTS.map((artist) => (
              <li key={artist.slug} className="border-b border-hairline py-6">
                <Link
                  to="/artists/$slug"
                  params={{ slug: artist.slug }}
                  className="font-serif text-2xl text-cream hover:text-primary"
                >
                  {artist.name}
                </Link>
                <p className="mt-2 text-cream/70">
                  {artist.role} — {artist.specialty}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="highlight-questions" className="fresh-surface">
        <div className="mx-auto grid max-w-[1600px] gap-12 px-6 py-24 md:grid-cols-12 md:px-10 md:py-32">
          <div className="md:col-span-4">
            <p className="eyebrow tick-label text-primary">Before you book</p>
            <h2 id="highlight-questions" className="display-md mt-6 text-primary">
              Highlights, answered.
            </h2>
            <Link to="/$service" params={{ service: "balayage" }} className="link-luxe mt-8 inline-block text-primary">
              Explore hand-painted balayage in White Plains
            </Link>
          </div>
          <dl className="border-t border-primary/20 md:col-span-8">
            {HIGHLIGHT_FAQ.map((item) => (
              <div key={item.question} className="border-b border-primary/20 py-8">
                <dt className="font-serif text-2xl md:text-[1.75rem]">{item.question}</dt>
                <dd className="prose-luxe mt-4 max-w-[62ch]">{item.answer}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <ServiceHelper
        page="highlights"
        topic="highlights"
        suggestions={[
          "What is the difference between highlights and balayage?",
          "Do I need a consultation first?",
          "Where do I park?",
        ]}
      />
      <ServiceTags current="highlights" />
      <VisitAndReviews />
    </>
  );
}
