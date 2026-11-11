import { SALON_WORK } from "@/lib/salon-media";
import { Reveal } from "./Reveal";
export function SalonWork() {
  return (
    <section className="bg-paper text-ink">
      <div className="mx-auto max-w-[1600px] px-6 py-24 md:px-10 md:py-32">
        <p className="eyebrow text-primary">Original salon work</p>
        <h2 className="display-lg mt-6">Colour. In real life.</h2>
        <div className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-5">
          {SALON_WORK.map((p, i) => (
            <Reveal key={p.src} delay={i * 80}>
              <img
                src={p.src}
                alt={p.alt}
                loading="lazy"
                className="aspect-[3/4] w-full object-cover"
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
