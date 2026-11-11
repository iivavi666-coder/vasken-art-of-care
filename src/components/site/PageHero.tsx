import type { ReactNode } from "react";

export function PageHero({ eyebrow, title, image, alt, children }: { eyebrow: string; title: ReactNode; image: string; alt: string; children?: ReactNode }) {
  return (
    <section className="grain relative flex min-h-[88vh] items-end overflow-hidden">
      <img src={image} alt={alt} className="img-grade animate-kenburns absolute inset-0 h-full w-full object-cover" />
      <div className="veil absolute inset-0" />
      <div className="grid-lines pointer-events-none absolute inset-0 opacity-60" />
      <div className="relative mx-auto w-full max-w-[1600px] px-6 pb-16 md:px-10 md:pb-24">
        <p className="eyebrow animate-rise text-cream">{eyebrow}</p>
        <h1 className="display-lg animate-rise mt-6 max-w-5xl text-cream" style={{ animationDelay: "150ms" }}>{title}</h1>
        {children && <div className="animate-rise mt-8 max-w-xl" style={{ animationDelay: "300ms" }}>{children}</div>}
        <div className="animate-line mt-12 h-px bg-cream/30" />
      </div>
    </section>
  );
}
