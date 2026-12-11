import { createFileRoute } from "@tanstack/react-router";
import kerastase from "@/assets/kerastase-light.webp.asset.json";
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
      <section className="fresh-surface">
        <div className="mx-auto grid max-w-[1600px] items-center gap-10 px-6 pb-16 pt-36 md:grid-cols-2 md:px-10 md:pt-44">
          <div>
            <p className="eyebrow text-primary">Professional hair care</p>
            <h1 className="display-lg mt-6">The Vasken collection</h1>
          </div>
          <img
            src={kerastase.url}
            alt="Kérastase collection in a minimal white studio setting"
            width={1024}
            height={1024}
            fetchPriority="high"
            className="aspect-square w-full object-contain"
          />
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
