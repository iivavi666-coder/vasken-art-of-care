/** Scroll-driven motion: pinned and sideways effects run only on wide screens with motion allowed. */
export const PINNED_MOTION = "(min-width: 900px) and (prefers-reduced-motion: no-preference)";
export const SOFT_MOTION = "(prefers-reduced-motion: no-preference)";

type Motion = { gsap: typeof import("gsap").gsap; ScrollTrigger: typeof import("gsap/ScrollTrigger").ScrollTrigger };
let loaded: Promise<Motion> | undefined;

/** Loads GSAP in the browser only; call from effects, never during render. */
export function loadMotion(): Promise<Motion> {
  loaded ??= Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([g, st]) => {
    g.gsap.registerPlugin(st.ScrollTrigger);
    return { gsap: g.gsap, ScrollTrigger: st.ScrollTrigger };
  });
  return loaded;
}
