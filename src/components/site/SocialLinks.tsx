import { ArrowUpRight, Facebook, Instagram, Star, Youtube } from "lucide-react";
import { SOCIAL_LINKS } from "@/lib/salon";

const PRESENTATION = {
  Instagram,
  Facebook,
  YouTube: Youtube,
  Yelp: Star,
} as const;

export function SocialLinks({ compact = false }: { compact?: boolean }) {
  return (
    <nav
      aria-label="Follow Vasken Salon"
      className={`social-links${compact ? " social-links--compact" : ""}`}
    >
      <h2 className="eyebrow social-links-heading">Follow Vasken</h2>
      <ul className="social-links-list">
        {SOCIAL_LINKS.map(({ label, url }) => {
          const Icon = PRESENTATION[label];
          return (
            <li key={label} className="min-w-0">
              <a href={url} target="_blank" rel="noreferrer" className="social-link">
                <span className="social-link-icon" aria-hidden="true">
                  <Icon size={17} strokeWidth={1.5} />
                </span>
                <span className="social-link-name">{label}</span>
                <ArrowUpRight className="social-link-arrow" size={12} aria-hidden="true" />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}