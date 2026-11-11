import { createFileRoute } from "@tanstack/react-router";
import stillLife from "@/assets/salon-corian-still-life.jpg";
import loreal from "@/assets/loreal.webp.asset.json";
import kerastase from "@/assets/kerastase.webp.asset.json";
import oribe from "@/assets/oribe.webp.asset.json";
import k18 from "@/assets/k18.jpg.asset.json";
import { PageHero } from "@/components/site/PageHero";
import { ProductVisual } from "@/components/site/ProductVisual";
import { Reveal } from "@/components/site/Reveal";
import { BookButton } from "@/components/site/BookButton";
import { PRODUCT_LINES, PHONE_DISPLAY, PHONE_HREF } from "@/lib/salon";

export const Route = createFileRoute("/products")({
  head: () => ({
    meta: [
      { title: "The Product Collection — L’Oréal, Kérastase, Oribe & K18 | Vasken Salon" },
      { name: "description", content: "Discover the professional hair-care lines selected by Vasken Salon: L’Oréal Professionnel, Kérastase rituals, Oribe styling and K18 molecular repair." },
      { property: "og:title", content: "The Product Collection — Vasken Salon" },
      { property: "og:description", content: "L’Oréal Professionnel, Kérastase, Oribe and K18, personally selected for hair health." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProductsPage,
});

const PRODUCT_IMAGES: Record<string, { src: string; alt: string }> = {
  loreal: { src: loreal.url, alt: "The L’Oréal Professionnel Serie Expert collection" },
  kerastase: { src: kerastase.url, alt: "Kérastase ritual and treatment products" },
  oribe: { src: oribe.url, alt: "Oribe hair-care and styling products" },
  k18: { src: k18.url, alt: "K18 molecular repair mist and mask collection" },
};

function ProductsPage() {
  return (
    <>
      <PageHero eyebrow="The Product Collection" title="The ritual continues." image={stillLife} alt="A calla lily on the white Corian counter at Vasken Salon">
        <p className="text-lg text-cream/85">Four professional houses. One standard: performance in service of healthy, beautiful hair.</p>
      </PageHero>

      <section className="bg-night">
        <div className="mx-auto grid max-w-[1600px] gap-12 px-6 py-24 md:grid-cols-12 md:px-10 md:py-32">
          <Reveal className="md:col-span-4"><p className="eyebrow text-primary">Selected at the chair<br />Prescribed for home</p></Reveal>
          <Reveal delay={120} className="md:col-span-8">
            <p className="statement text-cream">Not a shelf of everything. A considered edit of what our artists trust.</p>
            <p className="prose-luxe mt-10 max-w-2xl text-cream/80">Your artist will recommend the right ritual for your hair, color and routine. For product availability and pricing, call our front desk at <a href={PHONE_HREF} className="text-cream underline underline-offset-4">{PHONE_DISPLAY}</a>.</p>
          </Reveal>
        </div>
      </section>

      <section className="bg-background">
        <div className="mx-auto max-w-[1600px] px-6 pb-24 md:px-10 md:pb-32">
          {PRODUCT_LINES.map((product, index) => {
            const image = PRODUCT_IMAGES[product.slug]!;
            return (
              <article key={product.slug} className="grid grid-cols-1 items-center gap-10 border-t border-hairline py-20 md:grid-cols-12 md:py-28">
                <Reveal variant="image" className={`md:col-span-7 ${index % 2 ? "md:order-2 md:col-start-6" : ""}`}>
                  <ProductVisual src={image.src} alt={image.alt} index={index} />
                </Reveal>
                <div className={`md:col-span-4 ${index % 2 ? "md:order-1 md:col-start-1" : "md:col-start-9"}`}>
                  <Reveal>
                    <p className="eyebrow text-primary">{product.category}</p>
                    <h2 className="display-lg mt-6 text-cream max-md:text-[8vw]">{product.name}</h2>
                    <p className="mt-6 font-serif text-2xl font-light italic text-primary">{product.tagline}</p>
                  </Reveal>
                  <Reveal delay={120}>
                    <p className="prose-luxe mt-8 text-cream/75">{product.description}</p>
                    <a href={PHONE_HREF} className="link-luxe mt-10 text-cream">Ask about this collection</a>
                  </Reveal>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="bg-primary text-primary-foreground">
        <div className="mx-auto flex max-w-[1600px] flex-col justify-between gap-10 px-6 py-20 md:flex-row md:items-end md:px-10 md:py-28">
          <Reveal>
            <p className="eyebrow">Your personal prescription</p>
            <h2 className="display-md mt-6 max-w-2xl">Begin with the hair. The right ritual follows.</h2>
          </Reveal>
          <Reveal delay={120}><BookButton tone="cream" /></Reveal>
        </div>
      </section>
    </>
  );
}
