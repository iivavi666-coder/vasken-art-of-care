import { SALON_INTERIOR } from "@/lib/salon-media";
import { pageUrl } from "@/lib/salon-seo";
import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { POLICIES, PHONE_DISPLAY, PHONE_HREF } from "@/lib/salon";
const { station } = SALON_INTERIOR;

export const Route = createFileRoute("/policies")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Salon Policies | Vasken Salon" },
      {
        name: "description",
        content:
          "Vasken Salon cancellation, payment, gift card, cash gratuity and service adjustment policies.",
      },
      { property: "og:title", content: "Salon Policies — Vasken Salon" },
      {
        property: "og:description",
        content:
          "Before booking at Vasken Salon, review cancellation and no-show charges, payment and gift card policies, cash gratuities and service adjustment guidelines.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: pageUrl("/policies") },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: pageUrl("/policies") }],
  }),
  component: () => (
    <>
      <PageHero
        eyebrow="Before your visit"
        title="Vasken Salon appointment policies."
        image={station}
        alt="Vasken Salon styling station"
      />
      <section className="bg-paper text-ink">
        <div className="mx-auto max-w-[1200px] px-6 py-20 md:px-10">
          {POLICIES.map((p, i) => (
            <article
              key={p.title}
              className="grid gap-6 border-b border-primary/25 py-12 md:grid-cols-[1fr_2fr]"
            >
              <div>
                <p className="eyebrow tick-label text-primary">0{i + 1}</p>
                <h2 className="display-md mt-4">{p.title}</h2>
              </div>
              <div className="space-y-5 font-serif text-xl">
                {p.paragraphs.map((t) => (
                  <p key={t}>{t}</p>
                ))}
              </div>
            </article>
          ))}
          <div className="mt-12 flex flex-wrap gap-8">
            <a href={PHONE_HREF} className="link-luxe">
              {PHONE_DISPLAY}
            </a>
            <Link to="/gifts" className="link-luxe">
              Gift cards
            </Link>
          </div>
        </div>
      </section>
    </>
  ),
});
