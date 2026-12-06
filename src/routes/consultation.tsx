import { createFileRoute } from "@tanstack/react-router";
import blonde from "@/assets/hair-long-blonde.jpeg.asset.json";
import { PageHero } from "@/components/site/PageHero";
import { SalonWork } from "@/components/site/SalonWork";
import { BookButton } from "@/components/site/BookButton";
import { Button } from "@/components/ui/button";
import { CONSULTATION, CONSULTATION_URL } from "@/lib/salon";
export const Route = createFileRoute("/consultation")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "New Client Hair Consultation | Vasken Salon" },
      {
        name: "description",
        content:
          "Begin your Vasken Salon experience with a complimentary color consultation and complete the salon’s official new-client hair form.",
      },
      { property: "og:title", content: "Your First Visit — Vasken Salon" },
      {
        property: "og:description",
        content: "Your hair history, your vision, your personal consultation.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => (
    <>
      <PageHero
        eyebrow="New client consultation — Hair"
        title="It begins with you."
        image={blonde.url}
        alt="A real Vasken Salon client's long blonde hair"
      />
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
                <a href={CONSULTATION_URL} target="_blank" rel="noreferrer">
                  Complete the salon form ↗
                </a>
              </Button>
              <BookButton label="Book a consultation" />
            </div>
          </div>
        </div>
      </section>
      <SalonWork />
    </>
  ),
});
