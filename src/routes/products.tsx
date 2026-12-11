import { createFileRoute } from "@tanstack/react-router";
import kerastase from "@/assets/kerastase-perspective.webp.asset.json";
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
      <section className="relative flex min-h-[88vh] items-end overflow-hidden bg-paper">
          <img
            src={kerastase.url}
            alt="Kérastase collection in a minimal white studio setting"
            width={1024}
            height={1024}
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover"
          />
        <div className="veil absolute inset-0" />
        <div className="relative mx-auto w-full max-w-[1600px] px-6 pb-16 pt-40 md:px-10 md:pb-24">
          <p className="eyebrow text-cream">Professional hair care</p>
          <h1 className="display-lg mt-6 max-w-5xl text-cream">The Vasken collection</h1>
          <div className="mt-12 h-px bg-cream/30" />
        </div>
      </section>
      <Collections />
      <div className="bg-paper px-6 py-16 text-center text-ink">
        <p className="font-serif text-2xl">
          Your stylist will prescribe the right care for your hair. Available at the salon.
        </p>
      </div>
    </>
  ),
});
