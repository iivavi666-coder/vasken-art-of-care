import { ArrowUpRight, Instagram } from "lucide-react";
import { SOCIAL } from "@/lib/salon";

/** A shared, high-visibility invitation without loading an external feed. */
export function InstagramLink() {
  return (
    <a
      href={SOCIAL.instagram}
      target="_blank"
      rel="noreferrer"
      aria-label="Follow @vaskensalon on Instagram (opens in a new tab)"
      className="group grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 border border-current/25 px-5 py-6 transition-colors hover:bg-primary/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary md:gap-6 md:px-8"
    >
      <Instagram aria-hidden="true" className="size-7 shrink-0 md:size-9" />
      <span className="min-w-0">
        <span className="eyebrow block">Follow us on Instagram</span>
        <span className="mt-2 block break-words font-serif text-2xl md:text-4xl">@vaskensalon</span>
        <span className="mt-2 block text-sm opacity-75">Salon life. Color. Artistry.</span>
      </span>
      <ArrowUpRight aria-hidden="true" className="size-6 shrink-0 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 motion-reduce:transform-none motion-reduce:transition-none" />
    </a>
  );
}