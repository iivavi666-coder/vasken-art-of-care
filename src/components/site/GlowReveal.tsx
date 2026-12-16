import { useEffect, useState } from "react";
import { ScrollGradientReveal } from "@/components/ui/scroll-gradient-reveal";
import { PINNED_MOTION } from "@/lib/motion";

/**
 * Opens the homepage Philosophy section: a black hill rises over the white page until the section is black.
 * It pins, so it exists only on wide screens with motion allowed; the CSS hides it everywhere else.
 */
export function GlowReveal() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia(PINNED_MOTION);
    const sync = () => setOn(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  return (
    <div aria-hidden="true" data-no-reveal className="glow-reveal">
      {on && (
        <ScrollGradientReveal
          label="The philosophy"
          beforeColor="#f5f5f3"
          gradient={["#dcd9d6", "#8a8482", "#2e2726", "#160505"]}
          afterColor="#100202"
          scrollLength={1.6}
          waveHeight={0.6}
          waveWidth={0.28}
          softness={0.4}
          beforeText=""
          beforeText2=""
          afterText=""
          afterText2=""
        />
      )}
    </div>
  );
}
