import { useEffect, useRef, useState } from "react";

/** Slow cinematic crossfade between salon stills — a quiet "film" for the hero. */
export function HeroFilm({ frames }: { frames: { src: string; alt: string }[] }) {
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [firstLoaded, setFirstLoaded] = useState(false);
  const [ready, setReady] = useState(false);
  const firstImage = useRef<HTMLImageElement>(null);

  useEffect(() => {
    // A preloaded image can finish before hydration attaches the load handler.
    if (firstImage.current?.complete && firstImage.current.naturalWidth > 0) {
      setFirstLoaded(true);
    }
  }, []);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPlaying(!preference.matches);
    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  // Keep hidden stills off the initial request path, including on slow connections.
  useEffect(() => {
    if (!firstLoaded || !playing) return;
    const t = setTimeout(() => setReady(true), 3500);
    return () => clearTimeout(t);
  }, [firstLoaded, playing]);

  useEffect(() => {
    if (!ready || !playing || frames.length < 2) return;
    const t = setInterval(() => setI((v) => (v + 1) % frames.length), 7000);
    return () => clearInterval(t);
  }, [frames.length, ready, playing]);

  return (
    <div className="absolute inset-0">
      {frames.map(
        (f, idx) =>
          (idx === 0 || ready) && (
            <img
              key={f.src}
              ref={idx === 0 ? firstImage : undefined}
              src={f.src}
              alt={idx === 0 ? f.alt : ""}
              aria-hidden={idx !== 0}
              width={1920}
              height={1088}
              fetchPriority={idx === 0 ? "high" : "low"}
              onLoad={idx === 0 ? () => setFirstLoaded(true) : undefined}
              className="img-grade absolute inset-0 h-full w-full object-cover transition-opacity duration-[2500ms] ease-in-out"
              style={{
                opacity: idx === i ? 1 : 0,
              }}
            />
          ),
      )}
      {frames.length > 1 && (
        <button
          type="button"
          onClick={() => setPlaying((value) => !value)}
          className="eyebrow absolute right-6 top-28 z-20 border border-cream/40 bg-ink/60 px-4 py-3 text-cream md:right-10"
        >
          {playing ? "Pause slideshow" : "Play slideshow"}
        </button>
      )}
    </div>
  );
}
