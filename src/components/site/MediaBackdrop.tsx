import { MotionFilm } from "./MotionFilm";

/** Background only; existing section content and photographs remain unchanged. */
export function MediaBackdrop({ film, photo }: {
  film?: { src: string; poster: string; title: string };
  photo?: { src: string; alt: string };
}) {
  return (
    <div className="media-backdrop">
      {film ? <MotionFilm {...film} title={`${film.title} background`} className="media-backdrop-film" /> : null}
      {photo ? <img src={photo.src} alt="" aria-hidden="true" loading="lazy" className="media-backdrop-photo" /> : null}
    </div>
  );
}