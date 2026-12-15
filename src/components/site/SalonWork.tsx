import { SALON_WORK } from "@/lib/salon-media";
import { Reveal } from "./Reveal";
import { useState } from "react";
import { ArrowLeft, ArrowRight, Maximize2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { TouchPhoto } from "./TouchPhoto";
import { useScrollMotion } from "@/hooks/use-scroll-motion";
export function SalonWork() {
  const [selected, setSelected] = useState<number | null>(null);
  const photo = selected === null ? undefined : SALON_WORK[selected];
  function step(direction: number) {
    setSelected((current) =>
      current === null ? 0 : (current + direction + SALON_WORK.length) % SALON_WORK.length,
    );
  }
  // Wide screens: scrolling down slides the photos sideways while the block holds in place.
  const stage = useScrollMotion<HTMLDivElement>(({ gsap, el }) => {
    const track = el.querySelector<HTMLElement>(".work-track");
    if (!track) return;
    const distance = () => Math.max(0, track.scrollWidth - track.clientWidth);
    gsap.to(track, {
      x: () => -distance(),
      ease: "none",
      scrollTrigger: { trigger: el, start: "top top", end: "bottom bottom", scrub: true, invalidateOnRefresh: true },
    });
  });
  return (
    <section className="fresh-surface">
      <div ref={stage} className="work-stage">
      <div className="work-sticky mx-auto max-w-[1600px] px-6 py-24 md:px-10 md:py-32">
        <p className="eyebrow tick-label text-primary">Original salon work</p>
        <h2 className="display-lg mt-6">Color. In real life.</h2>
        <div className="work-track mt-14 grid grid-cols-2 gap-4 lg:grid-cols-5">
          {SALON_WORK.map((p, i) => (
            <Reveal key={p.src} delay={i * 80}>
              <TouchPhoto>
                <Button
                  variant="ghost"
                  onClick={() => setSelected(i)}
                  aria-label={`View ${p.alt}`}
                  className="group relative block h-auto w-full overflow-hidden rounded-none p-0 hover:bg-transparent"
                >
                  <img
                    src={p.src}
                    alt={p.alt}
                    loading="lazy"
                    className="aspect-[3/4] w-full object-cover"
                  />
                  <span className="absolute bottom-3 right-3 flex size-9 items-center justify-center bg-paper text-primary transition-transform group-hover:scale-110">
                    <Maximize2 />
                  </span>
                </Button>
              </TouchPhoto>
            </Reveal>
          ))}
        </div>
      </div>
      </div>
      <Dialog
        open={selected !== null}
        onOpenChange={(open) => {
          if (!open) setSelected(null);
        }}
      >
        <DialogContent
          className="fresh-surface max-w-3xl p-5 pt-10"
          onKeyDown={(event) => {
            if (event.key === "ArrowRight") step(1);
            if (event.key === "ArrowLeft") step(-1);
          }}
        >
          <DialogTitle className="eyebrow text-primary">Original salon work</DialogTitle>
          <DialogDescription className="sr-only">{photo?.alt}</DialogDescription>
          {photo && (
            <img src={photo.src} alt={photo.alt} className="max-h-[65svh] w-full object-contain" />
          )}
          <div className="flex items-center justify-between gap-4">
            <Button
              size="icon"
              variant="ghost"
              aria-label="Previous photo"
              title="Previous photo"
              onClick={() => step(-1)}
            >
              <ArrowLeft />
            </Button>
            <span className="eyebrow">
              {selected === null ? 0 : selected + 1} / {SALON_WORK.length}
            </span>
            <Button
              size="icon"
              variant="ghost"
              aria-label="Next photo"
              title="Next photo"
              onClick={() => step(1)}
            >
              <ArrowRight />
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}
