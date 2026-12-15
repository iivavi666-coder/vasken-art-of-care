import { useEffect } from "react";
import { useRouterState } from "@tanstack/react-router";
import { SOFT_MOTION } from "@/lib/motion";

const TARGETS = "main h2, main h3, main img, main li, main article:not(.article-page), main .article-panel, main figure, main blockquote, main tr, main dl > div, main details, main p, main form";
const GROUPS = "li, article:not(.article-page), figure, blockquote, tr, details";
const SKIP = "[data-reveal], .home-panels, .article-hero, .collection-editorial, .art-motion, .animate-kenburns, [data-no-reveal], [role='dialog']";

/** Pages other than the homepage: headings, photos, list items and cards below the first screen rise softly as they scroll in. */
export function AutoReveal() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  useEffect(() => {
    if (path === "/" || !window.matchMedia(SOFT_MOTION).matches) return;
    // Web Animations leave the markup untouched, so nothing can stay hidden or clash with React.
    const io = new IntersectionObserver((entries) => {
      // Items arriving together (a list, a row of cards) rise one after another.
      let order = 0;
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        io.unobserve(entry.target);
        const lift = entry.target.tagName === "IMG" ? "none" : "translate3d(0, 1.75rem, 0)";
        entry.target.animate(
          [{ opacity: 0, transform: lift }, { opacity: 1, transform: "none" }],
          { duration: 1300, delay: Math.min(order++, 8) * 90, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "backwards" },
        );
      }
    });
    const frame = requestAnimationFrame(() => {
      for (const el of document.querySelectorAll(TARGETS)) {
        if (el.closest(SKIP) || el.classList.contains("animate-kenburns")) continue;
        // One motion per block: a photo or heading inside a list item or card moves with it.
        if (el.parentElement?.closest(GROUPS)) continue;
        if (el.getBoundingClientRect().top < window.innerHeight) continue;
        io.observe(el);
      }
    });
    return () => {
      cancelAnimationFrame(frame);
      io.disconnect();
    };
  }, [path]);
  return null;
}
