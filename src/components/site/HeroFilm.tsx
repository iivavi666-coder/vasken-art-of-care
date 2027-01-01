/** Static salon opening: no timer or hidden motion controls. */
export function HeroFilm({ image }: { image: { src: string; alt: string } }) {
  return (
    <div className="absolute inset-0">
      <img src={image.src} alt={image.alt} width={1920} height={1088}
        fetchPriority="high" loading="eager" decoding="async"
        className="img-grade absolute inset-0 h-full w-full object-cover" />
    </div>
  );
}
