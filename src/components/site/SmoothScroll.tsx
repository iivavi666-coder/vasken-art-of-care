import { useEffect } from "react";
import { useRouterState } from "@tanstack/react-router";
import { loadMotion, SOFT_MOTION } from "@/lib/motion";

type LenisInstance = InstanceType<typeof import("lenis").default>;
let lenis: LenisInstance | undefined;

/** Site-wide smooth scrolling (Lenis) kept in step with GSAP ScrollTrigger; off when the visitor prefers reduced motion. */
export function SmoothScroll() {
  const path = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    if (!window.matchMedia(SOFT_MOTION).matches) return;
    let dead = false;
    let tick: ((time: number) => void) | undefined;
    let ticker: { remove: (fn: (time: number) => void) => void } | undefined;
    void Promise.all([import("lenis"), loadMotion()]).then(([mod, { gsap, ScrollTrigger }]) => {
      if (dead) return;
      const instance = new mod.default({ lerp: 0.085, anchors: true, allowNestedScroll: true, autoRaf: false });
      lenis = instance;
      instance.on("scroll", ScrollTrigger.update);
      tick = (time: number) => instance.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      ticker = gsap.ticker;
    });
    return () => {
      dead = true;
      if (tick) ticker?.remove(tick);
      lenis?.destroy();
      lenis = undefined;
    };
  }, []);

  // A new page: drop any glide in progress so the router's scroll position wins, then re-measure.
  useEffect(() => {
    lenis?.stop();
    const frame = requestAnimationFrame(() => {
      lenis?.start();
      void loadMotion().then(({ ScrollTrigger }) => ScrollTrigger.refresh());
    });
    return () => cancelAnimationFrame(frame);
  }, [path]);

  return null;
}
