import { useRef, useState } from "react";
import { Pause, Play, Volume2, VolumeX, Maximize } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SilkMotion } from "./SilkMotion";

export function FilmPlayer({
  src,
  poster,
  title,
  subtitle,
  silk = false,
}: {
  src: string;
  poster: string;
  title: string;
  subtitle?: string;
  silk?: boolean;
}) {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [error, setError] = useState(false);
  return (
    <section className="silk-layer film-black relative overflow-hidden bg-cinema">
      {silk && <SilkMotion />}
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
          <p className="eyebrow text-primary">{subtitle || "A Vasken Salon film"}</p>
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
