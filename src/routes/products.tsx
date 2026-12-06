import { createFileRoute } from "@tanstack/react-router";
import kerastase from "@/assets/kerastase-collection.jpg";
import { PageHero } from "@/components/site/PageHero";
import { Collections } from "@/components/site/Collections";
export const Route = createFileRoute("/products")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "The Hair Care Collection | Vasken Salon" },
      {
        name: "description",
        content:
          "Discover L’Oréal Professionnel, Kérastase, Oribe and K18 at Vasken Salon — exceptional professional care, selected for your hair.",
      },
      { property: "og:title", content: "The Collection — Vasken Salon" },
      {
        property: "og:description",
        content: "Four exceptional hair care houses, selected by Vasken Salon.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => (
    <>
      <PageHero
        eyebrow="Professional hair care"
        title="The Vasken collection."
        image={kerastase}
        alt="Kérastase products in an editorial still life"
      />
      <Collections />
      <div className="bg-paper px-6 py-16 text-center text-ink">
        <p className="font-serif text-2xl">
          Your stylist will prescribe the right care for your hair. Available at the salon.
        </p>
      </div>
    </>
  ),
});
