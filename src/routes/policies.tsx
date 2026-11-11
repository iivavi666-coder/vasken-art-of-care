import { createFileRoute, Link } from "@tanstack/react-router";
import station from "@/assets/salon-station.jpg";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { BookButton } from "@/components/site/BookButton";
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/salon";

export const Route = createFileRoute("/policies")({
  head: () => ({
    meta: [
      { title: "Salon Policies — Cancellations, Payments & Care | Vasken Salon" },
      { name: "description", content: "Read Vasken Salon's cancellation policy, accepted payment methods, gift-card and gratuity guidance, and service adjustment policy." },
      { property: "og:title", content: "Salon Policies — Vasken Salon" },
      { property: "og:description", content: "Clear guidance for a considered salon experience." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PoliciesPage,
});

const POLICIES = [
  {
    number: "01",
    title: "Cancellation policy",
    paragraphs: [
      "At the time of booking, we ask all new clients to provide credit card information. No shows or cancellations within 24 hours will result in a charge equaling 50% of your service total.",
      "Our cancellation policy allows us time to inform our standby guests of any availability, and helps us to better accommodate our staff and clients alike.",
    ],
  },
  {
    number: "02",
    title: "Payment methods, gift cards & gratuity",
    paragraphs: [
      "We accept all major credit cards, including VISA, MasterCard, Discover, and American Express, as well as personal checks.",
      "Gift cards are available in any dollar amount and are kept on file to eliminate the hassle of a card gone missing.",
      "Gratuity may not be added to card or check transactions and is cash only.",
    ],
  },
  {
    number: "03",
    title: "Satisfaction guaranteed",
    paragraphs: [
      "If you are dissatisfied with your service and needing any changes, please call us within 2 weeks of your service date to inquire about adjustments.",
    ],
  },
];

function PoliciesPage() {
  return (
    <>
      <PageHero eyebrow="Salon Policies" title="Consideration, by design." image={station} alt="A precise white styling station at Vasken Salon">
        <p className="text-lg text-cream/85">Clear expectations allow us to care for every guest, every artist and every appointment.</p>
      </PageHero>

      <section className="bg-night">
        <div className="mx-auto max-w-[1600px] px-6 py-24 md:px-10 md:py-32">
          {POLICIES.map((policy) => (
            <Reveal key={policy.number} className="grid gap-8 border-t border-hairline py-14 last:border-b md:grid-cols-12 md:py-20">
              <div className="md:col-span-4">
                <span className="eyebrow text-primary">{policy.number}</span>
                <h2 className="display-md mt-5 text-cream">{policy.title}</h2>
              </div>
              <div className="space-y-6 md:col-span-7 md:col-start-6">
                {policy.paragraphs.map((paragraph) => <p key={paragraph} className="prose-luxe text-cream/80">{paragraph}</p>)}
              </div>
            </Reveal>
          ))}
          <Reveal className="mt-14 flex flex-wrap items-center gap-8">
            <BookButton />
            <Link to="/gifts" className="link-luxe text-cream">Explore gift cards</Link>
            <a href={PHONE_HREF} className="link-luxe text-cream">Call {PHONE_DISPLAY}</a>
          </Reveal>
        </div>
      </section>
    </>
  );
}
