import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { BOOKING_URL, PHONE_DISPLAY, PHONE_HREF, newYorkNow, salonStatus } from "@/lib/salon";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Logo } from "./Logo";

const NAV = [
  { to: "/vasken", label: "The Founder" },
  { to: "/services", label: "Services" },
  { to: "/artists", label: "Artists" },
  { to: "/salon", label: "Visit & Reviews" },
  { to: "/products", label: "Products" },
  { to: "/gifts", label: "Gifts" },
  { to: "/consultation", label: "First Visit" },
  { to: "/policies", label: "Policies" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<string | null>(null);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let settle: ReturnType<typeof setTimeout> | undefined;
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      // Tuck the menu away while reading down the page; bring it back on the way up.
      if (Math.abs(y - lastY) > 6) {
        setHidden(y > 240 && y > lastY);
        lastY = y;
      }
      if (motion.matches) return;
      document.body.dataset['scrolling'] = "true";
      clearTimeout(settle);
      settle = setTimeout(() => { document.body.dataset['scrolling'] = "false"; }, 160);
    };
    setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    const blur = () => { document.body.dataset['windowBlurred'] = "true"; };
    const focus = () => { document.body.dataset['windowBlurred'] = "false"; };
    window.addEventListener("blur", blur);
    window.addEventListener("focus", focus);
    setStatus(salonStatus(newYorkNow()).text);
    return () => {
      clearTimeout(settle);
      delete document.body.dataset['scrolling'];
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("blur", blur);
      window.removeEventListener("focus", focus);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <>
      <div aria-hidden="true" className={cn("scroll-edge pointer-events-none fixed inset-x-0 top-0 z-40 transition-opacity duration-700", scrolled ? "opacity-100" : "opacity-0")} />
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-700 focus-within:translate-y-0",
          scrolled || open ? "scroll-glass" : "bg-ink/25",
          hidden && !open && "-translate-y-full",
        )}
      >
        <div className="mx-auto flex h-20 max-w-[1600px] items-center justify-between border-b border-hairline px-6 md:px-10">
          <Link to="/" className="shrink-0 text-cream" aria-label="Vasken Salon, home">
            <Logo />
          </Link>

          <nav className="hidden items-center gap-3 2xl:flex">
            {NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                className="eyebrow text-cream/80 transition-colors hover:text-cream"
                activeProps={{ className: "eyebrow text-primary" }}
              >
                {n.label}
              </Link>
            ))}
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noreferrer"
              className="book-fill eyebrow border border-primary px-5 py-3 text-cream"
            >
              Book
            </a>
          </nav>

          <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="flex flex-col items-end gap-1.5 2xl:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            <span
              className={cn(
                "block h-px w-8 bg-cream transition-transform duration-500",
                open && "translate-y-[3.5px] rotate-45",
              )}
            />
            <span
              className={cn(
                "block h-px w-8 bg-cream transition-transform duration-500",
                open && "-translate-y-[3.5px] -rotate-45",
              )}
            />
          </Button>
          </div>
        </div>
      </header>

      <div
        inert={!open}
        className={cn(
          "fixed inset-0 z-40 flex flex-col justify-between overflow-y-auto bg-ink px-6 pb-10 pt-28 transition-all duration-700 2xl:hidden",
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0",
        )}
      >
        <nav className="flex flex-col gap-4">
          {NAV.map((n, i) => (
            <Link
              key={n.to}
              to={n.to}
              onClick={() => setOpen(false)}
              style={{ transitionDelay: open ? `${120 + i * 55}ms` : "0ms" }}
              className={cn(
                "display-md text-cream transition-[opacity,transform] duration-700 ease-out",
                open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0",
              )}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="space-y-6">
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noreferrer"
            className="eyebrow block bg-primary px-6 py-4 text-center text-primary-foreground"
          >
            Book an appointment
          </a>
          <div className="flex justify-between text-cream-dim">
            <a href={PHONE_HREF} className="eyebrow">
              {PHONE_DISPLAY}
            </a>
            {status && <span className="eyebrow">{status}</span>}
          </div>
        </div>
      </div>
    </>
  );
}
