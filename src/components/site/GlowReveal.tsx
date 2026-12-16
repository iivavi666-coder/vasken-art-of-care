import { useEffect, useState } from "react";
import { ScrollGradientReveal } from "@/components/ui/scroll-gradient-reveal";
import { PINNED_MOTION } from "@/lib/motion";

/**
 * A pinned red glow that rises as the page scrolls from the white intro into the dark philosophy panel.
 * It pins, so it exists only on wide screens with motion allowed; the CSS hides the panel everywhere else.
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
    <section aria-hidden="true" data-no-reveal className="glow-reveal">
      {on && (
        <ScrollGradientReveal
          label="Fashion, art and care"
          beforeColor="#f5f5f3"
          gradient={["#f7d9d7", "#ec6a65", "#ca100b", "#7d0906"]}
          afterColor="#350303"
          scrollLength={2.5}
          waveHeight={0.6}
          waveWidth={0.28}
          softness={0.4}
          beforeText="Every color is composed,"
          beforeText2="not applied."
          beforeTextColor="#ca100b"
          beforeTextColor2="rgba(16, 2, 2, 0.45)"
          afterText="Fashion. Art."
          afterText2="Care."
          afterTextColor="#fafafa"
          afterTextColor2="rgba(250, 250, 250, 0.55)"
          fontSize={64}
          tabletFontSize={44}
          phoneFontSize={32}
          fontWeight={400}
          fontFamily="var(--font-display)"
          letterSpacing="0"
          lineHeight={1.05}
        />
      )}
    </section>
  );
}
