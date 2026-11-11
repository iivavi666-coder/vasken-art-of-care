import { createFileRoute, Link } from "@tanstack/react-router";
import shampoo from "@/assets/salon-shampoo-ritual.jpg";
import officialColor from "@/assets/official-color.jpg.asset.json";
import officialHair from "@/assets/official-hair.jpg.asset.json";
import transformation from "@/assets/vasken-aysen-transformation.mp4.asset.json";
import transformationPoster from "@/assets/vasken-aysen-transformation-poster.jpg.asset.json";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { BookButton } from "@/components/site/BookButton";
import { FilmPlayer } from "@/components/site/FilmPlayer";
import { COLOR_SERVICES, HAIR_SERVICES, PHONE_DISPLAY, PHONE_HREF, PRICING_GUIDE, type Service } from "@/lib/salon";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services & Pricing — Color, Cut & Ritual | Vasken Salon" },
      { name: "description", content: "Explore balayage, highlights, color correction, precision cuts, blowouts, keratin, Kérastase rituals and bridal styling. Call Vasken Salon for a personal price consultation." },
      { property: "og:title", content: "Services & Pricing — Vasken Salon" },
      { property: "og:description", content: "Personalized color and master styling in White Plains, with clear guidance on pricing and consultations." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ServicesPage,
});

function ServiceList({ items }: { items: Service[] }) {
  return (
    <ul className="border-t border-hairline">
      {items.map((service, index) => (
        <Reveal as="li" key={service.name} delay={(index % 4) * 60} className="group grid gap-2 border-b border-hairline py-6 md:grid-cols-12 md:items-baseline">
          <span className="eyebrow text-cream-dim md:col-span-1">{String(index + 1).padStart(2, "0")}</span>
          <span className="font-serif text-2xl text-cream transition-colors duration-500 group-hover:text-primary md:col-span-4 md:text-[1.75rem]">{service.name}</span>
          <span className="text-cream/70 md:col-span-7">{service.note}</span>
        </Reveal>
      ))}
    </ul>
  );
}

function ServicesPage() {
  return (
    <>
      <PageHero eyebrow="Services & Pricing" title="Color, cut & ritual." image={shampoo} alt="The softly lit shampoo lounge at Vasken Salon">
        <p className="text-lg text-cream/85">Every service begins with listening. Color begins with a complimentary consultation.</p>
      </PageHero>

      <nav aria-label="Service categories" className="sticky top-20 z-30 border-b border-hairline bg-ink/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1600px] overflow-x-auto px-6 md:px-10">
          {[["#color", "01 · Color"], ["#hair", "02 · Cut & Style"], ["#pricing", "03 · Pricing"], ["#transformation", "04 · Transformation"]].map(([href, label]) => (
            <a key={href} href={href} className="eyebrow shrink-0 border-r border-hairline px-6 py-5 text-cream/75 transition-colors first:border-l hover:bg-oxblood hover:text-cream">{label}</a>
          ))}
        </div>
      </nav>

      <section id="color" className="scroll-mt-36 bg-night">
        <div className="mx-auto grid max-w-[1600px] gap-16 px-6 py-24 md:grid-cols-12 md:px-10 md:py-32">
          <div className="md:col-span-4">
            <div className="md:sticky md:top-44">
              <Reveal>
                <p className="eyebrow text-primary">I — Personalized Color</p>
                <h2 className="display-md mt-6 text-cream">The colorist's art.</h2>
                <p className="prose-luxe mt-6 text-cream/80">Schedule a complimentary consultation and experience a singular approach to your color — designed around your lifestyle, preferences and the health of your hair.</p>
                <Link to="/consultation" className="link-luxe mt-7 text-cream">New client consultation</Link>
              </Reveal>
              <Reveal variant="image" className="mt-10 overflow-hidden">
                <img src={officialColor.url} alt="Luminous red hair color created at Vasken Salon" loading="lazy" className="aspect-[4/5] w-full object-cover [filter:saturate(0.78)_contrast(1.06)_brightness(0.85)]" />
              </Reveal>
            </div>
          </div>
          <div className="md:col-span-8"><ServiceList items={COLOR_SERVICES} /></div>
        </div>
      </section>

      <section id="hair" className="scroll-mt-36 bg-background">
        <div className="mx-auto grid max-w-[1600px] gap-16 px-6 py-24 md:grid-cols-12 md:px-10 md:py-32">
          <div className="md:order-2 md:col-span-4">
            <div className="md:sticky md:top-44">
              <Reveal>
                <p className="eyebrow text-primary">II — Cut, Style & More</p>
                <h2 className="display-md mt-6 text-cream">Master styling.</h2>
                <p className="prose-luxe mt-6 text-cream/80">Beyond precision cuts and blowouts, we offer Brazilian Blowouts, keratin and Kérastase treatments. Let our experts do the work.</p>
              </Reveal>
              <Reveal variant="image" className="mt-10 overflow-hidden">
                <img src={officialHair.url} alt="Long, softly waved brunette hair styled at Vasken Salon" loading="lazy" className="aspect-[4/5] w-full object-cover [filter:saturate(0.72)_contrast(1.06)_brightness(0.82)]" />
              </Reveal>
            </div>
          </div>
          <div className="md:order-1 md:col-span-8"><ServiceList items={HAIR_SERVICES} /></div>
        </div>
      </section>

      <section id="pricing" className="scroll-mt-36 bg-paper text-primary">
        <div className="mx-auto max-w-[1600px] px-6 py-24 md:px-10 md:py-32">
          <Reveal className="grid gap-8 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <p className="eyebrow">III — Pricing</p>
              <h2 className="display-lg mt-6">A personal quote,<br />before we begin.</h2>
            </div>
            <p className="max-w-md font-serif text-xl md:col-span-4 md:col-start-9">Every head of hair is different. Length, density, history and the result you want shape the final price, so the salon confirms it with you directly.</p>
          </Reveal>
          <div className="mt-16 border-t border-primary/25">
            {PRICING_GUIDE.map((row, index) => (
              <Reveal key={row.category} delay={index * 70} className="grid gap-3 border-b border-primary/25 py-7 md:grid-cols-12 md:items-baseline">
                <span className="eyebrow md:col-span-1">0{index + 1}</span>
                <h3 className="font-serif text-2xl md:col-span-3">{row.category}</h3>
                <p className="md:col-span-5">{row.includes}</p>
                <p className="eyebrow md:col-span-3 md:text-right">{row.price}</p>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-12 grid gap-10 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <p className="font-serif text-2xl">For exact pricing, call our front desk at <a href={PHONE_HREF} className="underline underline-offset-4">{PHONE_DISPLAY}</a>.</p>
              <p className="mt-4">Tips are accepted in cash only — please note this when booking online.</p>
            </div>
            <div className="md:col-span-4 md:col-start-9"><BookButton /></div>
          </Reveal>
        </div>
      </section>

      <section id="transformation" className="scroll-mt-36 bg-ink">
        <div className="mx-auto grid max-w-[1600px] items-center gap-14 px-6 py-24 md:grid-cols-12 md:px-10 md:py-32">
          <Reveal className="md:col-span-5 md:col-start-2">
            <FilmPlayer src={transformation.url} poster={transformationPoster.url} title="Color by Vasken, haircut by Aysen" caption="Color by Vasken · Haircut by Aysen" />
          </Reveal>
          <div className="md:col-span-5 md:col-start-8">
            <Reveal>
              <p className="eyebrow text-primary">IV — The Transformation</p>
              <h2 className="display-lg mt-6 text-cream">Two artists.<br />One composition.</h2>
              <p className="prose-luxe mt-8 text-cream/80">Color by Vasken. Haircut by Aysen. A lived-in transformation built through collaboration — tone, shape and movement considered as one.</p>
              <BookButton className="mt-10" tone="outline" label="Begin your transformation" />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
