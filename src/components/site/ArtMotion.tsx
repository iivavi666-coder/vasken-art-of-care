import art from "@/assets/red-mineral-art.jpg";

/** Separate decorative artwork; never alters salon or client photographs. */
export function ArtMotion({ src = art }: { src?: string }) {
  return (
    <div aria-hidden="true" className="art-motion pointer-events-none absolute inset-0 overflow-hidden">
      <img src={src} alt="" loading="lazy" className="h-full w-full object-cover" />
    </div>
  );
}