import { Maximize2, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { useRef, useState } from "react";
import { cn } from "@/lib/utils";

function formatTime(value: number) {
  if (!Number.isFinite(value)) return "0:00";
  const minutes = Math.floor(value / 60);
  const seconds = Math.floor(value % 60).toString().padStart(2, "0");
  return `${minutes}:${seconds}`;
}

type FilmPlayerProps = {
  src: string;
  poster: string;
  title: string;
  caption: string;
  aspect?: "portrait" | "landscape";
  className?: string;
};

/** A native film composed into the page, with editorial titles and quiet controls. */
export function FilmPlayer({ src, poster, title, caption, aspect = "portrait", className }: FilmPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const seekRef = useRef<HTMLInputElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const togglePlayback = async () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      await video.play();
    } else {
      video.pause();
    }
  };

  const seek = (value: number) => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = value;
    setTime(value);
  };

  return (
    <figure className={cn("group relative isolate overflow-hidden bg-ink", className)}>
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        title={title}
        playsInline
        preload="metadata"
        className={cn("block w-full cursor-pointer object-cover", aspect === "portrait" ? "aspect-[9/16]" : "aspect-video")}
        onClick={togglePlayback}
        onPlay={(event) => {
          setPlaying(true);
          setDuration(event.currentTarget.duration);
        }}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
        onTimeUpdate={(event) => {
          const currentTime = event.currentTarget.currentTime;
          setTime(currentTime);
          if (seekRef.current) seekRef.current.value = String(currentTime);
        }}
        onLoadedMetadata={(event) => setDuration(event.currentTarget.duration)}
      />

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ink/65 via-transparent to-ink/35" />
      <figcaption className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between gap-5 px-5 pt-5 text-cream md:px-7 md:pt-7">
        <span className="eyebrow max-w-[75%] leading-relaxed">{caption}</span>
        <span className="eyebrow text-primary">Moving portrait</span>
      </figcaption>

      {!playing && (
        <button
          type="button"
          onClick={togglePlayback}
          aria-label={`Play ${title}`}
          className="absolute inset-0 flex items-center justify-center text-cream"
        >
          <span className="flex items-center gap-4 border border-cream/45 bg-ink/20 px-5 py-4 backdrop-blur-sm transition-all duration-500 hover:border-cream hover:bg-ink/35">
            <Play className="size-4" fill="currentColor" strokeWidth={1.25} />
            <span className="eyebrow">Play film</span>
          </span>
        </button>
      )}

      <div className={cn("absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/90 to-transparent px-5 pb-5 pt-16 transition-opacity duration-500 md:px-7 md:pb-6", playing ? "opacity-0 group-hover:opacity-100 group-focus-within:opacity-100" : "opacity-100")}>
        <input
          ref={seekRef}
          type="range"
          min={0}
          max={duration || 0}
          step={0.05}
          defaultValue={0}
          onChange={(event) => seek(Number(event.target.value))}
          aria-label={`Seek through ${title}`}
          suppressHydrationWarning
          className="h-px w-full cursor-pointer accent-primary"
        />
        <div className="mt-3 flex items-center justify-between text-cream">
          <div className="flex items-center gap-2">
            <button type="button" onClick={togglePlayback} aria-label={playing ? `Pause ${title}` : `Play ${title}`} className="flex size-9 items-center justify-center transition-colors hover:text-primary">
              {playing ? <Pause className="size-4" /> : <Play className="size-4" />}
            </button>
            <button
              type="button"
              onClick={() => {
                const video = videoRef.current;
                if (!video) return;
                video.muted = !video.muted;
                setMuted(video.muted);
              }}
              aria-label={muted ? `Unmute ${title}` : `Mute ${title}`}
              className="flex size-9 items-center justify-center transition-colors hover:text-primary"
            >
              {muted ? <VolumeX className="size-4" /> : <Volume2 className="size-4" />}
            </button>
            <span className="eyebrow ml-2 text-[0.58rem] text-cream/70">{formatTime(time)} / {formatTime(duration)}</span>
          </div>
          <button type="button" onClick={() => videoRef.current?.requestFullscreen()} aria-label={`View ${title} fullscreen`} className="flex size-9 items-center justify-center transition-colors hover:text-primary">
            <Maximize2 className="size-4" />
          </button>
        </div>
      </div>
    </figure>
  );
}
