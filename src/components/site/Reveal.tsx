import { useEffect, useRef, useState, type CSSProperties, type ElementType, type ReactNode } from "react";
import { loadMotion, PINNED_MOTION } from "@/lib/motion";

type Props = {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  variant?: "fade" | "image";
  delay?: number;
  style?: CSSProperties;
};

/** Fades/clips content in once it scrolls into view. */
export function Reveal({ children, as: Tag = "div", className, variant = "fade", delay = 0, style }: Props) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Photos drift a little against the scroll on wide screens (light parallax).
  useEffect(() => {
    const el = ref.current;
    if (variant !== "image" || !el) return;
    let dead = false;
    let mm: { revert: () => void } | undefined;
    void loadMotion().then(({ gsap }) => {
      if (dead) return;
      const media = gsap.matchMedia();
      mm = media;
      media.add(PINNED_MOTION, () => {
        gsap.fromTo(el, { "--drift": "-3%" }, { "--drift": "3%", ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
      });
    });
    return () => {
      dead = true;
      mm?.revert();
    };
  }, [variant]);

  return (
    <Tag
      ref={ref}
      data-reveal={variant === "image" ? "image" : ""}
      data-visible={visible ? "true" : "false"}
      style={{ ...style, transitionDelay: `${delay}ms` }}
      className={className}
    >
      {children}
    </Tag>
  );
}
