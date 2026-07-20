"use client";

import { useEffect, useRef } from "react";
import type { ProjectImage } from "@/types/project";
import { CaseStudyImage } from "./CaseStudyImage";

/**
 * Large project cover with a very subtle parallax on the image.
 * No-JS safe (renders the image normally) and disabled for reduced motion.
 */
export function ParallaxCover({ image }: { image: ProjectImage }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect();
        const vh = window.innerHeight || 1;
        // -1 (below viewport) → 1 (above). Small 4% translate.
        const p = (rect.top + rect.height / 2 - vh / 2) / vh;
        el.style.transform = `translate3d(0, ${(-p * 4).toFixed(2)}%, 0) scale(1.08)`;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[20px] border border-line bg-surface shadow-soft">
      <div ref={ref} className="absolute inset-0 will-change-transform">
        <CaseStudyImage
          image={image}
          sizes="(min-width: 1280px) 1120px, 100vw"
          priority
        />
      </div>
    </div>
  );
}
