import { useRef, type MouseEvent } from "react";
import { cn } from "@/lib/utils";

/** Original product photography with a slow float and a tactile pointer response. */
export function ProductVisual({ src, alt, index = 0, className }: { src: string; alt: string; index?: number; className?: string }) {
  const imageRef = useRef<HTMLImageElement>(null);

  const move = (event: MouseEvent<HTMLDivElement>) => {
    const image = imageRef.current;
    if (!image) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    image.style.transform = `translate3d(${x * 12}px, ${y * 10}px, 0) rotateX(${-y * 3}deg) rotateY(${x * 3}deg) scale(1.035)`;
  };

  const reset = () => {
    if (imageRef.current) imageRef.current.style.transform = "";
  };

  return (
    <div className={cn("product-stage", className)} onMouseMove={move} onMouseLeave={reset}>
      <div className="product-float" style={{ animationDelay: `${index * -2.4}s` }}>
        <img ref={imageRef} src={src} alt={alt} loading="lazy" className="product-image" />
      </div>
      <span className="eyebrow absolute bottom-5 right-5 text-primary/45">0{index + 1}</span>
    </div>
  );
}
