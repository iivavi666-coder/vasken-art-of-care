import { Link } from "@tanstack/react-router";
import {
  ADDRESS_LINE_1,
  ADDRESS_LINE_2,
  HOURS_DISPLAY,
  MAPS_URL,
  PARKING,
  PHONE_DISPLAY,
  PHONE_HREF,
  SOCIAL_LINKS,
} from "@/lib/salon";
import { BookButton } from "./BookButton";
import { Logo } from "./Logo";
import { InstagramLink } from "./InstagramLink";

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-ink text-cream">
      <div className="mx-auto max-w-[1600px] px-6 pt-24 md:px-10">
        <div className="mb-16">
          <InstagramLink />
        </div>
        <div className="grid gap-16 border-b border-hairline pb-20 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="eyebrow text-primary">Your chair awaits</p>
            <p className="statement mt-6 max-w-md text-cream">Only healthy hair is beautiful.</p>
            <BookButton className="mt-10" />
          </div>
          <div className="md:col-span-2">
            <p className="eyebrow text-cream-dim">Visit</p>
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noreferrer"
              className="mt-5 block leading-relaxed hover:text-primary"
            >
              {ADDRESS_LINE_1}
              <br />
              {ADDRESS_LINE_2}
            </a>
            <a href={PHONE_HREF} className="mt-4 block hover:text-primary">
              {PHONE_DISPLAY}
            </a>
          </div>
          <div className="md:col-span-3">
            <p className="eyebrow text-cream-dim">Hours</p>
            <ul className="mt-5 space-y-1.5">
              {HOURS_DISPLAY.map((h) => (
                <li
                  key={h.days}
                  className="flex justify-between gap-4 border-b border-hairline pb-1.5 text-[0.95rem]"
                >
                  <span className="text-cream-dim">{h.days}</span>
                  <span>{h.hours}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-2">
            <p className="eyebrow text-cream-dim">Parking</p>
            <ul className="mt-5 space-y-1.5 text-[0.95rem]">
              {PARKING.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <div className="mt-10">
              <p className="eyebrow text-cream-dim">Follow</p>
              <div className="mt-4 flex flex-col gap-2.5">
                {SOCIAL_LINKS.filter((s) => s.label !== "Instagram").map((s) => (
                  <a
                    key={s.label}
                    href={s.url}
                    target="_blank"
                    rel="noreferrer"
                    className="link-luxe self-start hover:text-primary"
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 py-8 text-cream-dim md:flex-row md:items-center md:justify-between">
          <nav className="flex flex-wrap gap-6">
            <Link to="/vasken" className="eyebrow hover:text-cream">
              The Founder
            </Link>
            <Link to="/services" className="eyebrow hover:text-cream">
              Services
            </Link>
            <Link to="/artists" className="eyebrow hover:text-cream">
              Artists
            </Link>
            <Link to="/salon" className="eyebrow hover:text-cream">
              The Salon
            </Link>
            <Link to="/products" className="eyebrow hover:text-cream">
              Products
            </Link>
            <Link to="/gifts" className="eyebrow hover:text-cream">
              Gifts
            </Link>
            <Link to="/consultation" className="eyebrow hover:text-cream">
              First Visit
            </Link>
            <Link to="/policies" className="eyebrow hover:text-cream">
              Policies
            </Link>
            <Link to="/contact" className="eyebrow hover:text-cream">
              Contact
            </Link>
          </nav>
          <p className="eyebrow">
            © {new Date().getFullYear()} Vasken Salon · White Plains, New York
          </p>
        </div>
      </div>
      <div className="flex justify-center px-4 pb-16 pt-6 text-cream/90">
        <Logo size="lg" />
      </div>
    </footer>
  );
}
