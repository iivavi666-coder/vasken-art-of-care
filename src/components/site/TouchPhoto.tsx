import { useRef, type ReactNode, type PointerEvent } from "react";

export function TouchPhoto({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  function move(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse" || !ref.current) return;
    const box = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--photo-x", `${((event.clientX-box.x)/box.width-.5)*6}deg`);
    ref.current.style.setProperty("--photo-y", `${-((event.clientY-box.y)/box.height-.5)*6}deg`);
  }
  function reset() {
    ref.current?.style.setProperty("--photo-x", "0deg");
    ref.current?.style.setProperty("--photo-y", "0deg");
  }
  return <div ref={ref} onPointerMove={move} onPointerLeave={reset} className={`touch-photo ${className}`}>{children}</div>;
}