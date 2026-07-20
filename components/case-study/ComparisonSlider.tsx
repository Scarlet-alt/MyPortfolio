"use client";

import { useState } from "react";
import type { ProjectImage } from "@/types/project";
import { CaseStudyImage } from "./CaseStudyImage";

/**
 * Accessible two-image comparison. A keyboard-operable range input drives the
 * reveal, so it works without pointer dragging and for screen-reader users.
 */
export function ComparisonSlider({
  a,
  b,
  labelA = "Before",
  labelB = "After",
}: {
  a: ProjectImage;
  b: ProjectImage;
  labelA?: string;
  labelB?: string;
}) {
  const [value, setValue] = useState(50);

  return (
    <figure className="relative">
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[16px] border border-line bg-surface">
        {/* Base image (B) */}
        <CaseStudyImage image={b} sizes="(min-width:1024px) 900px, 100vw" />
        {/* Top image (A), clipped by the slider value */}
        <div
          className="absolute inset-0"
          style={{ clipPath: `inset(0 ${100 - value}% 0 0)` }}
        >
          <CaseStudyImage image={a} sizes="(min-width:1024px) 900px, 100vw" />
        </div>

        {/* Divider handle */}
        <div
          className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white/90 shadow"
          style={{ left: `${value}%` }}
        >
          <span className="absolute top-1/2 left-1/2 grid h-9 w-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-ink shadow-md">
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M8 7l-4 5 4 5M16 7l4 5-4 5" />
            </svg>
          </span>
        </div>

        {/* Labels */}
        <span className="absolute left-3 top-3 rounded-full bg-ink/75 px-3 py-1 text-[0.72rem] font-semibold text-canvas backdrop-blur-sm">
          {labelA}
        </span>
        <span className="absolute right-3 top-3 rounded-full bg-ink/75 px-3 py-1 text-[0.72rem] font-semibold text-canvas backdrop-blur-sm">
          {labelB}
        </span>

        <input
          type="range"
          min={0}
          max={100}
          value={value}
          onChange={(e) => setValue(Number(e.target.value))}
          aria-label={`Reveal comparison between ${labelA} and ${labelB}`}
          className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>
    </figure>
  );
}
