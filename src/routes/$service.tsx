import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { BookButton } from "@/components/site/BookButton";
import { FilmPlayer } from "@/components/site/FilmPlayer";
import { ServiceTags } from "@/components/site/ServiceTags";
import { ServiceHelper } from "@/components/site/ServiceHelper";
import { VisitAndReviews } from "@/components/site/VisitAndReviews";
import { Button } from "@/components/ui/button";
import { SERVICE_PAGE_FILM, SERVICE_PAGE_HERO } from "@/lib/salon-media";
import { NOT_FOUND_META, faqStructuredData, pageUrl, serviceStructuredData } from "@/lib/salon-seo";
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/salon";
import { artistsFor, findServicePage, servicesFor } from "@/lib/service-pages";

// One page per kind of service at its own top-level address; any other address is a 404.
export const Route = createFileRoute("/$service")({
  staticData: { sitemap: true },
  loader: ({ params }) => {
    const page = findServicePage(params.service);
    if (!page) throw notFound();
    // The matcher is not serializable; the component reads the page again by its address.
    return { slug: page.slug, title: page.title, description: page.description, serviceType: page.serviceType };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: NOT_FOUND_META };
    const path = `/${loaderData.slug}`;
    return {
      meta: [
        { title: loaderData.title },
        { name: "description", content: loaderData.description },
        { property: "og:title", content: loaderData.title },
        { property: "og:description", content: loaderData.description },
        { property: "og:type", content: "website" },
        { property: "og:url", content: pageUrl(path) },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [{ rel: "canonical", href: pageUrl(path) }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify(serviceStructuredData(loaderData.serviceType, path)),
        },
        ...(findServicePage(loaderData.slug)?.faq ? [{
          type: "application/ld+json",
          children: JSON.stringify(faqStructuredData(findServicePage(loaderData.slug)?.faq ?? [])),
        }] : []),
      ],
    };
  },
  component: ServiceLandingPage,
});

function ServiceLandingPage() {
  const { slug } = Route.useLoaderData();
  const page = findServicePage(slug);
  if (!page) return null;
  const hero = SERVICE_PAGE_HERO[page.slug];
  const film = SERVICE_PAGE_FILM[page.slug];
  const services = servicesFor(page);
  const artists = artistsFor(page);
  return (
    <>
      {hero && (
        <PageHero
          eyebrow={`#${page.tag} — White Plains, New York`}
          title={page.h1}
          image={hero.src}
          alt={hero.alt}
          neutral={hero.neutral ?? false}
        >
          <p className="text-lg text-cream/85">
            Vasken Salon, 12 City Place, in City Center.
          </p>
        </PageHero>
      )}

      <section className="fresh-surface">
        <div className="mx-auto grid max-w-[1200px] gap-12 px-6 py-24 md:grid-cols-2 md:px-10">
          <Reveal>
            <p className="eyebrow tick-label text-primary">{page.color ? "The colorist's art" : "Master styling"}</p>
            <h2 className="display-md mt-6 text-primary">{page.heading}</h2>
          </Reveal>
          <div className="min-w-0">
            {page.paragraphs.map((paragraph) => (
              <p key={paragraph} className="prose-luxe mb-6">
                {paragraph}
              </p>
            ))}
            <div className="mt-10 flex flex-wrap gap-6">
              <BookButton />
              <Button asChild size="lg" variant="outline" className="max-w-full whitespace-normal rounded-none px-5 eyebrow">
                <Link to="/consultation">
                  {page.color ? "Complimentary consultation" : "Your first visit"}
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="service-menu" className="bg-night">
        <div className="mx-auto grid max-w-[1600px] gap-16 px-6 py-24 md:grid-cols-12 md:px-10 md:py-32">
          <div className="md:col-span-4">
            <Reveal className="md:sticky md:top-28">
              <p className="eyebrow tick-label text-primary">The menu</p>
              <h2 id="service-menu" className="display-md mt-6 text-cream">
                {page.menuTitle}
              </h2>
              <p className="prose-luxe mt-6 text-cream/80">
                For pricing, please call our front desk at{" "}
                <a href={PHONE_HREF} className="underline underline-offset-4">
                  {PHONE_DISPLAY}
                </a>
                .
              </p>
              <Link to="/services" className="link-luxe mt-8 inline-block text-primary">
                All salon services
              </Link>
            </Reveal>
          </div>
          <ul className="border-t border-hairline md:col-span-8">
            {services.map((service, i) => (
              <Reveal
                as="li"
                key={service.name}
                delay={(i % 4) * 60}
                className="grid gap-2 border-b border-hairline py-6 md:grid-cols-12 md:items-baseline"
              >
                <span className="eyebrow text-cream-dim md:col-span-1">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-serif text-2xl text-cream md:col-span-4 md:text-[1.75rem]">
                  {service.name}
                </h3>
                <p className="text-cream/70 md:col-span-5">{service.note}</p>
                {service.startingPrice !== undefined && (
                  <span className="font-serif text-xl text-cream md:col-span-2 md:text-right">
                    Starting at ${service.startingPrice}
                  </span>
                )}
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {film && <FilmPlayer {...film} subtitle="A Vasken Salon client film" />}

      {(page.color || artists.length > 0) && (
        <section aria-labelledby="service-artists" className="bg-night border-t border-hairline">
          <div className="mx-auto max-w-[1600px] px-6 py-24 md:px-10">
            <p className="eyebrow tick-label text-primary">Your artists</p>
            <h2 id="service-artists" className="display-md mt-6 text-cream">
              In these hands.
            </h2>
            <ul className="mt-12 grid gap-x-10 border-t border-hairline md:grid-cols-2">
              {page.color && (
                <li className="border-b border-hairline py-6">
                  <Link to="/vasken" className="font-serif text-2xl text-cream hover:text-primary">
                    Vasken Demirjian
                  </Link>
                  <p className="mt-2 text-cream/70">
                    Master colorist — first American awarded L'Oréal's Color Specialist Degree
                  </p>
                </li>
              )}
              {artists.map((artist) => (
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
      )}

      {page.faq && (
        <section aria-labelledby="service-questions" className="fresh-surface">
          <div className="mx-auto grid max-w-[1200px] gap-12 px-6 py-24 md:grid-cols-2 md:px-10">
            <div>
              <p className="eyebrow tick-label text-primary">Before you book</p>
              <h2 id="service-questions" className="display-md mt-6 text-primary">Keratin & smoothing, answered.</h2>
              <Link to="/$service" params={{ service: "blowouts" }} className="link-luxe mt-8 inline-block text-primary">Looking for a blowout or occasion styling?</Link>
            </div>
            <dl className="border-t border-primary/20">
              {page.faq.map((item) => (
                <div key={item.question} className="border-b border-primary/20 py-8">
                  <dt className="font-serif text-2xl">{item.question}</dt>
                  <dd className="prose-luxe mt-4">{item.answer}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      )}
      <ServiceHelper
        page={page.slug}
        topic={page.serviceType.toLowerCase()}
        suggestions={[
          `What does ${services[0]?.name ?? page.serviceType} include?`,
          page.color ? "Do I need a consultation first?" : "How do I book my first visit?",
          "Where do I park?",
        ]}
      />
      <ServiceTags current={page.slug} />
      <VisitAndReviews />
    </>
  );
}
