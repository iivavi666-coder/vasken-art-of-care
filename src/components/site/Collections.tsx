import { Link } from "@tanstack/react-router";
import loreal from "@/assets/loreal-textures.webp.asset.json";
import kerastase from "@/assets/kerastase-textures.webp.asset.json";
import oribe from "@/assets/oribe-textures.webp.asset.json";
import k18 from "@/assets/k18-textures.webp.asset.json";
import { PRODUCT_LINES } from "@/lib/salon";
import { Reveal } from "./Reveal";
import { TouchPhoto } from "./TouchPhoto";

const images = { loreal, kerastase, oribe, k18 };
export function Collections({ compact = false }: { compact?: boolean }) {
  return (
    <section className="fresh-surface">
      <div className="mx-auto max-w-[1600px] px-6 py-24 md:px-10 md:py-32">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow text-primary">The collection</p>
            <h2 className="display-lg mt-6">Exceptional hair care.</h2>
          </div>
          {compact && (
            <Link to="/products" className="link-luxe">
              Discover the collection
            </Link>
          )}
        </div>
        <div
          className={`grid gap-x-8 gap-y-14 ${compact ? "md:grid-cols-2 xl:grid-cols-4" : "md:grid-cols-2"}`}
        >
          {PRODUCT_LINES.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 2) * 100}>
              <TouchPhoto className="group overflow-hidden">
                <img
                  src={images[p.slug].url}
                  alt={`${p.name} product collection with sculptural serum and cream textures`}
                  width={1024}
                  height={1024}
                  loading="lazy"
                  className="product-motion aspect-square w-full object-cover"
                />
              </TouchPhoto>
              <p className="eyebrow mt-6 text-primary">{p.subtitle}</p>
              <h3 className="mt-3 font-serif text-3xl">{p.name}</h3>
              {!compact && <p className="prose-luxe mt-5 text-cream/80">{p.description}</p>}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
