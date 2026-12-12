/** Static salon opening: no timer or hidden motion controls. */
export function HeroFilm({ frames }: { frames: { src: string; alt: string }[] }) {
  const frame = frames[0];
  if (!frame) return null;
  return (
    <div className="absolute inset-0">
      <img src={frame.src} alt={frame.alt} width={1920} height={1088}
        fetchPriority="high" className="img-grade absolute inset-0 h-full w-full object-cover" />
    </div>
  );
}
