import { useEffect, useRef, useState, type ReactNode } from "react";
import { Pause, Play } from "lucide-react";

/** Muted editorial motion: attach media only on-screen and never autoplay in reduced motion. */
export function MotionFilm({ src, poster, title, className = "", children }: {
  src: string;
  poster: string;
  title: string;
  className?: string;
  children?: ReactNode;
}) {
  const container = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [visible, setVisible] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const [requested, setRequested] = useState(false);
  const [enabled, setEnabled] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setEnabled(!preference.matches);
    update();
    preference.addEventListener("change", update);
    const observer = new IntersectionObserver(([entry]) => setVisible(!!entry?.isIntersecting), { threshold: 0.15 });
    if (container.current) observer.observe(container.current);
    const visibility = () => setPageVisible(!document.hidden);
    visibility();
    document.addEventListener("visibilitychange", visibility);
    return () => {
      observer.disconnect();
      preference.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", visibility);
    };
  }, []);

  useEffect(() => {
    const el = video.current;
    if (!el) return;
    let current = true;
    if (enabled && visible && pageVisible && !failed) {
      if (!requested) {
        setRequested(true);
        return;
      }
      void el.play().catch((error: unknown) => {
        if (current && !(error instanceof DOMException && error.name === "AbortError")) setEnabled(false);
      });
    } else el.pause();
    return () => { current = false; };
  }, [enabled, visible, pageVisible, requested, failed]);

  return (
    <div ref={container} className={`motion-film ${className}`}>
      <video
        ref={video}
        src={requested ? src : undefined}
        poster={poster}
        aria-label={title}
        preload="none"
        muted
        loop
        playsInline
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => setFailed(true)}
      />
      {children}
      {failed ? (
        <a className="motion-film-control" href={src}>Open film</a>
      ) : (
        <button
          type="button"
          className="motion-film-control"
          aria-label={`${enabled ? "Pause" : "Play"} ${title}`}
          onClick={() => setEnabled(!enabled)}
        >
          {enabled ? <Pause size={14} /> : <Play size={14} />}
          <span>{enabled ? "Pause" : "Play"}</span>
        </button>
      )}
      <span className="sr-only" aria-live="polite">{playing ? "Film playing" : "Film paused"}</span>
    </div>
  );
}