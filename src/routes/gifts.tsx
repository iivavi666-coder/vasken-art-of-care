import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Gift } from "lucide-react";
import silk from "@/assets/oxblood-silk.jpeg.asset.json";
import { Logo } from "@/components/site/Logo";
import { Reveal } from "@/components/site/Reveal";
import { EGIFT_URL, PHONE_DISPLAY, PHONE_HREF } from "@/lib/salon";

export const Route = createFileRoute("/gifts")({
  head: () => ({
    meta: [
      { title: "Gift Cards — The Gift of Artistry | Vasken Salon" },
      { name: "description", content: "Give the gift of Vasken Salon. Gift cards are available in any dollar amount through the salon's official online ordering page." },
      { property: "og:title", content: "The Gift of Artistry — Vasken Salon" },
      { property: "og:description", content: "A Vasken Salon gift card, available in any dollar amount." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: GiftsPage,
});

function GiftsPage() {
  return (
    <>
      <section className="grain relative min-h-[100svh] overflow-hidden bg-oxblood">
        <img src={silk.url} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full scale-110 object-cover opacity-50 blur-[3px]" />
        <div className="absolute inset-0 bg-ink/45" />
        <div className="grid-lines pointer-events-none absolute inset-0 opacity-40" />
        <div className="relative mx-auto grid min-h-[100svh] max-w-[1600px] items-center gap-16 px-6 pb-20 pt-36 md:grid-cols-12 md:px-10">
          <div className="md:col-span-7">
            <p className="eyebrow animate-rise text-cream">Vasken Salon · Gift Cards</p>
            <h1 className="display-lg animate-rise mt-7 max-w-3xl text-cream" style={{ animationDelay: "120ms" }}>The gift of artistry.</h1>
            <p className="statement animate-rise mt-8 max-w-xl text-cream/85" style={{ animationDelay: "240ms" }}>An invitation to color, care and time at the chair — chosen by you, made personal by them.</p>
            <a href={EGIFT_URL} target="_blank" rel="noreferrer" className="group mt-10 inline-flex max-w-full items-center gap-4 bg-primary px-6 py-4 text-left text-primary-foreground eyebrow transition-colors duration-500 hover:bg-cream hover:text-ink sm:px-7">
              Purchase a gift card
              <ArrowUpRight className="size-4 shrink-0 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <p className="mt-5 text-sm text-cream-dim">Secure ordering opens on the salon’s official gift-card page.</p>
          </div>
          <Reveal delay={200} className="md:col-span-5">
            <div className="relative mx-auto aspect-[8/5] w-full max-w-lg border border-cream/35 bg-oxblood p-8 text-cream shadow-deep md:rotate-3">
              <div className="flex h-full flex-col justify-between border border-cream/20 p-6">
                <div className="flex items-start justify-between">
                  <Logo />
                  <Gift className="size-6 text-primary" strokeWidth={1.25} />
                </div>
                <div>
                  <p className="eyebrow text-cream-dim">A gift for someone</p>
                  <p className="mt-3 font-serif text-3xl font-light italic">Extraordinary.</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-paper text-primary">
        <div className="mx-auto grid max-w-[1600px] gap-12 px-6 py-24 md:grid-cols-12 md:px-10 md:py-32">
          <Reveal className="md:col-span-5">
            <p className="eyebrow">Any amount. Always personal.</p>
            <h2 className="display-md mt-6">Give them something to look forward to.</h2>
          </Reveal>
          <Reveal delay={120} className="md:col-span-6 md:col-start-7">
            <p className="statement">Gift cards are available in any dollar amount and are kept on file to eliminate the hassle of a card gone missing.</p>
            <p className="mt-8">For help with a gift, call <a href={PHONE_HREF} className="underline underline-offset-4">{PHONE_DISPLAY}</a>.</p>
            <a href={EGIFT_URL} target="_blank" rel="noreferrer" className="link-luxe mt-10">Order through the official gift-card page</a>
          </Reveal>
        </div>
      </section>
    </>
  );
}
