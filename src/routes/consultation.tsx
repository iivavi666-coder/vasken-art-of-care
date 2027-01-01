import { pageUrl } from "@/lib/salon-seo";
import { createFileRoute, Link } from "@tanstack/react-router";
import firstVisitHairTall from "@/assets/first-visit-windswept-eye-tall.webp.asset.json";
import firstVisitHair from "@/assets/first-visit-windswept-eye.webp.asset.json";
import { PageHero } from "@/components/site/PageHero";
import { SalonWork } from "@/components/site/SalonWork";
import { ServiceFinder } from "@/components/site/ServiceFinder";
import { BookButton } from "@/components/site/BookButton";
import { Button } from "@/components/ui/button";
import { CONSULTATION } from "@/lib/salon";
export const Route = createFileRoute("/consultation")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "New Client Hair Consultation | Vasken Salon" },
      {
        name: "description",
        content:
          "Begin your Vasken Salon experience with a complimentary color consultation and tell the salon about your hair before your first visit.",
      },
      { property: "og:title", content: "Your First Visit — Vasken Salon" },
      {
        property: "og:description",
        content: 
          "New to Vasken Salon? Share your hair history and goals, then begin with a complimentary color consultation in White Plains.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: pageUrl("/consultation") },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: pageUrl("/consultation") }],
  }),
  component: () => (
    <>
      <PageHero
        eyebrow="New client consultation — Hair"
        title="Your first hair consultation in White Plains."
        image={firstVisitHair.url}
        alt="Black and white close-up of windswept hair across a face, one eye framed"
        mobileImage={firstVisitHairTall.url}
        imageClassName="object-[50%_20%] md:object-[46%_center]"
        neutral
      >
        <p className="text-lg text-cream/85">It begins with you.</p>
      </PageHero>
      <section className="fresh-surface">
        <div className="mx-auto grid max-w-[1200px] gap-12 px-6 py-24 md:grid-cols-2 md:px-10">
          <h2 className="display-md text-primary">{CONSULTATION.title}</h2>
          <div className="min-w-0">
            {CONSULTATION.paragraphs.map((p) => (
              <p key={p} className="prose-luxe mb-6">
                {p}
              </p>
            ))}
            <div className="mt-10 flex flex-wrap gap-6">
              <Button asChild size="lg" className="max-w-full whitespace-normal rounded-none px-5 eyebrow">
                <Link to="/contact">Tell us about your hair</Link>
              </Button>
              <BookButton label="Book a consultation" />
            </div>
          </div>
        </div>
      </section>
      <ServiceFinder />
      <SalonWork />
    </>
  ),
});
