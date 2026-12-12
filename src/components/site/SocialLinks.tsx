import { ArrowUpRight, Facebook, Instagram, Star, Youtube } from "lucide-react";
import { SOCIAL_LINKS } from "@/lib/salon";

const PRESENTATION = {
  Instagram: { Icon: Instagram, detail: "@vaskensalon" },
  Facebook: { Icon: Facebook, detail: "Vasken Salon" },
  YouTube: { Icon: Youtube, detail: "@VaskenTheExplorer" },
  Yelp: { Icon: Star, detail: "Client reviews" },
} as const;

export function SocialLinks({ compact = false }: { compact?: boolean }) {
  return (
    <nav
      aria-label="Follow Vasken Salon"
      className={`social-links${compact ? " social-links--compact" : ""}`}
    >
      <div className="social-links-heading">
        <div>
          <p className="eyebrow text-primary">Beyond the salon</p>
          <h2 className="font-serif text-3xl mt-2">Follow Vasken.</h2>
        </div>
        <p className="social-links-caption">Color, craft & life at Vasken.</p>
      </div>
      <ul className="social-links-list">
        {SOCIAL_LINKS.map(({ label, url }) => {
          const { Icon, detail } = PRESENTATION[label];
          return (
            <li key={label} className="min-w-0">
              <a href={url} target="_blank" rel="noreferrer" className="social-link">
                <span className="social-link-icon" aria-hidden="true">
                  <Icon size={22} strokeWidth={1.5} />
                </span>
                <ArrowUpRight className="social-link-arrow" size={18} aria-hidden="true" />
                <span className="social-link-copy">
                  <span className="social-link-name">{label}</span>
                  <span className="social-link-detail">{detail}</span>
                </span>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}