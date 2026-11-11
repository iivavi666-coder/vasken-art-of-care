/** Instagram's official embed, framed to fit the dark layout. */
export function InstagramFilm({ id, kind, title }: { id: string; kind: "reel" | "p"; title: string }) {
  return (
    <figure className="flex flex-col gap-4">
      <div className="relative overflow-hidden border border-hairline bg-ink">
        <iframe
          src={`https://www.instagram.com/${kind}/${id}/embed`}
          title={title}
          loading="lazy"
          allowFullScreen
          className="block h-[640px] w-full"
        />
      </div>
      <figcaption className="eyebrow text-cream-dim">{title}</figcaption>
    </figure>
  );
}
