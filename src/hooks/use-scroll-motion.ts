import { useEffect, useRef } from "react";
import { loadMotion, PINNED_MOTION } from "@/lib/motion";

type Setup = (ctx: {
  gsap: typeof import("gsap").gsap;
  ScrollTrigger: typeof import("gsap/ScrollTrigger").ScrollTrigger;
  el: HTMLElement;
}) => void;

/** Runs a GSAP setup on the element while the media query matches; everything it creates is reverted otherwise. */
export function useScrollMotion<T extends HTMLElement>(setup: Setup, query: string = PINNED_MOTION) {
  const ref = useRef<T | null>(null);
  const saved = useRef(setup);
  saved.current = setup;
  useEffect(() => {
    let dead = false;
    let mm: { revert: () => void } | undefined;
    void loadMotion().then(({ gsap, ScrollTrigger }) => {
      const el = ref.current;
      if (dead || !el) return;
      const media = gsap.matchMedia();
      mm = media;
      media.add(query, () => {
        saved.current({ gsap, ScrollTrigger, el });
      });
    });
    return () => {
      dead = true;
      mm?.revert();
    };
  }, [query]);
  return ref;
}
