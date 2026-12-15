import { useRef, useState } from "react";
import { Pause, Play, Volume2, VolumeX, Maximize } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useScrollMotion } from "@/hooks/use-scroll-motion";
import { SOFT_MOTION } from "@/lib/motion";

export function FilmPlayer({
  src,
  poster,
  title,
  subtitle,
}: {
  src: string;
  poster: string;
  title: string;
  subtitle?: string;
}) {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [error, setError] = useState(false);
  // The film widens gently as it comes onto the screen.
  const stage = useScrollMotion<HTMLElement>(({ gsap, el }) => {
    gsap.fromTo(
      el.querySelector("video"),
      { scale: 0.8 },
      { scale: 1, ease: "none", scrollTrigger: { trigger: el, start: "top 95%", end: "top 30%", scrub: true } },
    );
  }, SOFT_MOTION);
  return (
    <section ref={stage} className="film-black relative overflow-hidden bg-cinema">
      <video
        ref={video}
        src={src}
        poster={poster}
        aria-label={title}
        preload="none"
        playsInline
        muted={muted}
        loop
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => setError(true)}
        className="h-[78svh] min-h-[460px] w-full object-contain"
      />
      <div className="relative mx-auto flex max-w-[1600px] flex-wrap items-end justify-between gap-6 border-t border-hairline px-6 py-8 md:px-10">
        <div>
          <p className="eyebrow tick-label text-primary">{subtitle || "A Vasken Salon film"}</p>
          <h2 className="display-md mt-3">{title}</h2>
        </div>
        <div className="flex gap-3">
          <Button
            variant="outline"
            size="icon"
            aria-label={playing ? `Pause ${title}` : `Play ${title}`}
            title={playing ? "Pause" : "Play"}
            onClick={() => {
              const el = video.current;
              if (!el) return;
              if (el.paused) void el.play().catch(() => setError(true));
              else el.pause();
            }}
          >
            {playing ? <Pause /> : <Play />}
          </Button>
          <Button
            variant="outline"
            size="icon"
            aria-label={muted ? `Unmute ${title}` : `Mute ${title}`}
            title={muted ? "Unmute" : "Mute"}
            onClick={() => setMuted(!muted)}
          >
            {muted ? <VolumeX /> : <Volume2 />}
          </Button>
          <Button
            variant="outline"
            size="icon"
            aria-label={`Fullscreen ${title}`}
            title="Fullscreen"
            onClick={() => {
              void video.current?.requestFullscreen();
            }}
          >
            <Maximize />
          </Button>
        </div>
        {error && (
          <p role="alert" className="w-full text-cream-dim">
            This film couldn’t play.{" "}
            <a className="underline" href={src}>
              Open the film
            </a>
          </p>
        )}
      </div>
    </section>
  );
}
