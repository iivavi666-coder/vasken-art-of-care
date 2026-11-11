import { useEffect, useState } from "react";

/** Slow cinematic crossfade between salon stills — a quiet "film" for the hero. */
export function HeroFilm({ frames }: { frames: { src: string; alt: string }[] }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % frames.length), 7000);
    return () => clearInterval(t);
  }, [frames.length]);

  return (
    <div className="absolute inset-0">
      {frames.map((f, idx) => (
        <img
          key={f.src}
          src={f.src}
          alt={idx === 0 ? f.alt : ""}
          aria-hidden={idx !== 0}
          fetchPriority={idx === 0 ? "high" : "low"}
          className="img-grade absolute inset-0 h-full w-full object-cover transition-opacity duration-[2500ms] ease-in-out"
          style={{
            opacity: idx === i ? 1 : 0,
            animation: idx === i ? "kenburns 9s var(--ease-luxe) both" : "none",
          }}
        />
      ))}
    </div>
  );
}
