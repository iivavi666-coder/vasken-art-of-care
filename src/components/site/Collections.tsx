import { useEffect, useState, type MouseEvent } from "react";
import { Link } from "@tanstack/react-router";
import loreal from "@/assets/loreal-glass.webp.asset.json";
import kerastase from "@/assets/kerastase-chronologiste-original.jpeg.asset.json";
import kerastaseDensifique from "@/assets/kerastase-densifique-original.avif.asset.json";
import kerastasePremiere from "@/assets/kerastase-premiere-original.png.asset.json";
import oribe from "@/assets/oribe-glass.webp.asset.json";
import k18 from "@/assets/k18-glass.webp.asset.json";
import { PRODUCT_LINES } from "@/lib/salon";
import { Reveal } from "./Reveal";
import { TouchPhoto } from "./TouchPhoto";

const images = { loreal, kerastase, oribe, k18 };
const number = (i: number) => String(i + 1).padStart(2, "0");
const altFor = (name: string) =>
  name === "Kérastase"
    ? "Kérastase Chronologiste original product photograph"
    : `${name} products among glossy translucent serum shapes on a white background`;

/** Owner-supplied Kérastase photography, presented without generated edits. */
function KerastaseOriginals() {
  return (
    <div className="kerastase-originals">
      <img
        src={kerastase.url}
        alt="Kérastase Chronologiste Huile de Parfum, Bain Régénérant and Masque Intense Régénérant"
        width={700}
        height={700}
        loading="lazy"
        className="aspect-square w-full object-contain"
      />
      <div className="grid grid-cols-2 gap-3">
        <img
          src={kerastaseDensifique.url}
          alt="Kérastase Densifique Bain Densité Homme original product photograph"
          width={730}
          height={730}
          loading="lazy"
          className="aspect-square w-full object-contain"
        />
        <img
          src={kerastasePremiere.url}
          alt="Kérastase Première Bain Décalcifiant Réparateur original product photograph"
          width={679}
          height={679}
          loading="lazy"
          className="aspect-square w-full object-contain"
        />
      </div>
    </div>
  );
}

export function Collections({ compact = false }: { compact?: boolean }) {
  return compact ? <CollectionGrid /> : <CollectionIndex />;
}

/** Homepage summary: four brands in a simple grid. */
function CollectionGrid() {
  return (
    <section className="fresh-surface">
      <div className="mx-auto max-w-[1600px] px-6 py-24 md:px-10 md:py-32">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow text-primary">The collection</p>
            <h2 className="display-lg mt-6">Exceptional hair care.</h2>
          </div>
          <Link to="/products" className="link-luxe">
            Discover the collection
          </Link>
        </div>
        <div className="grid gap-x-8 gap-y-14 md:grid-cols-2 xl:grid-cols-4">
          {PRODUCT_LINES.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 2) * 100}>
              <TouchPhoto className="group overflow-hidden">
                <img
                  src={images[p.slug].url}
                  alt={altFor(p.name)}
                  width={1024}
                  height={1024}
                  loading="lazy"
                  className="product-motion aspect-square w-full object-cover"
                />
              </TouchPhoto>
              <p className="eyebrow mt-6 text-primary">{p.subtitle}</p>
              <h3 className="mt-3 font-serif text-3xl">{p.name}</h3>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Products page: numbered index that follows the scroll beside one chapter per brand. */
function CollectionIndex() {
  const [active, setActive] = useState<string>(PRODUCT_LINES[0].slug);

  useEffect(() => {
    let frame = 0;
    // The active brand is the last chapter whose top has passed the upper third of the screen.
    function update() {
      frame = 0;
      const line = window.innerHeight * 0.35;
      let current: string = PRODUCT_LINES[0].slug;
      for (const p of PRODUCT_LINES) {
        const el = document.getElementById(p.slug);
        if (el && el.getBoundingClientRect().top <= line) current = p.slug;
      }
      setActive(current);
    }
    function onScroll() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  function jump(event: MouseEvent<HTMLAnchorElement>, slug: string) {
    event.preventDefault();
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById(slug)?.scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "start" });
  }

  return (
    <section className="fresh-surface">
      <div className="mx-auto grid max-w-[1600px] gap-10 px-6 py-20 md:px-10 md:py-28 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-16">
        <nav aria-label="Product brands" className="collection-index min-w-0 lg:sticky lg:top-32 lg:self-start">
          <ol className="flex gap-6 overflow-x-auto lg:block lg:space-y-6 lg:overflow-visible">
            {PRODUCT_LINES.map((p, i) => (
              <li key={p.slug} className="shrink-0">
                <a
                  href={`#${p.slug}`}
                  onClick={(event) => jump(event, p.slug)}
                  aria-current={active === p.slug ? "true" : undefined}
                  data-active={active === p.slug}
                  className="collection-index-link block lg:text-right"
                >
                  <span className="collection-index-number block font-serif leading-none">{number(i)}</span>
                  <span className="mt-1 block text-sm tracking-wide">{p.name}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <div className="min-w-0 space-y-24 md:space-y-36">
          {PRODUCT_LINES.map((p, i) => (
            <article
              key={p.slug}
              id={p.slug}
              data-brand={p.name.toUpperCase()}
              className="collection-editorial grid scroll-mt-28 items-center gap-10 md:grid-cols-2 md:gap-16"
            >
              <Reveal variant="image" className={i % 2 === 1 ? "md:order-2" : ""}>
                <TouchPhoto className="overflow-hidden">
                  {p.slug === "kerastase" ? (
                    <KerastaseOriginals />
                  ) : (
                    <img
                      src={images[p.slug].url}
                      alt={altFor(p.name)}
                      width={1024}
                      height={1024}
                      loading="lazy"
                      className="product-motion aspect-square w-full object-cover"
                    />
                  )}
                </TouchPhoto>
              </Reveal>
              <Reveal delay={150}>
                <p aria-hidden="true" className="collection-chapter-number font-serif leading-none text-primary">
                  {number(i)}
                </p>
                <p className="collection-chip mt-6 inline-block">{p.subtitle}</p>
                <h2 className="display-lg mt-5">{p.name}</h2>
                <div className="collection-rule mt-8 h-px bg-ink/25" />
                <p className="prose-luxe mt-8 text-cream/80">{p.description}</p>
              </Reveal>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
