import { Fragment } from "react";
import { useScrollMotion } from "@/hooks/use-scroll-motion";
import { SOFT_MOTION } from "@/lib/motion";

/** A heading whose words sharpen from pale to full one by one as it scrolls up the screen. */
export function ScrubWords({ text, className = "" }: { text: string; className?: string }) {
  const ref = useScrollMotion<HTMLHeadingElement>(({ gsap, el }) => {
    gsap.fromTo(
      el.querySelectorAll(".scrub-word"),
      { opacity: 0.14 },
      { opacity: 1, ease: "none", stagger: 0.5, scrollTrigger: { trigger: el, start: "top 82%", end: "top 32%", scrub: true } },
    );
  }, SOFT_MOTION);
  return (
    <h2 ref={ref} className={className}>
      {text.split(" ").map((word, i) => (
        <Fragment key={i}>
          <span className="scrub-word inline-block">{word}</span>{" "}
        </Fragment>
      ))}
    </h2>
  );
}
