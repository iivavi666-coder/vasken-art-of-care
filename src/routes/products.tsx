import { pageUrl } from "@/lib/salon-seo";
import { createFileRoute } from "@tanstack/react-router";
import collectionOpening from "@/assets/collection-glass-opening.webp.asset.json";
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
      { property: "og:title", content: "The Hair Care Collection — Vasken Salon" },
      {
        property: "og:description",
        content: 
          "L’Oréal Professionnel, Kérastase, Oribe and K18: the four professional hair care lines selected by Vasken Salon in White Plains.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: pageUrl("/products") },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: pageUrl("/products") }],
  }),
  component: () => (
    <>
      <section className="relative flex min-h-[75vh] items-end overflow-hidden bg-paper md:min-h-[min(88vh,900px)]">
          <img
            src={collectionOpening.url}
            alt="L’Oréal Professionnel, Kérastase, Oribe and K18 bottles among glossy translucent serum shapes"
            width={1536}
            height={1024}
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-contain pb-40 md:object-cover md:pb-0"
          />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 hidden h-3/5 bg-linear-to-t from-paper via-paper/85 to-transparent md:block" />
        <div className="relative mx-auto w-full max-w-[1600px] px-6 pb-16 pt-40 md:px-10 md:pb-24">
          <p className="collection-chip inline-block">Professional hair care</p>
          <h1 className="display-lg mt-6 max-w-5xl text-ink">The Vasken hair care collection</h1>
          <div className="mt-12 h-px bg-ink/30" />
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
