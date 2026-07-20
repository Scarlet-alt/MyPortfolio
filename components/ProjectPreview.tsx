"use client";

import Image from "next/image";
import { useState } from "react";
import type { ProjectImage } from "@/types/project";

/**
 * Project cover for cards. Renders the resolved cover image (Sanity-uploaded or
 * local cover.png) and falls back to the coloured monogram placeholder when
 * there is no cover or the image fails to load.
 */
export function ProjectPreview({
  cover,
  name,
  tint,
  accent,
  sizes,
  priority = false,
  className = "",
}: {
  cover: ProjectImage | null;
  name: string;
  tint: string;
  accent: string;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);
  const showImage = Boolean(cover?.url) && !failed;

  const initials = name
    .replace(/[—-].*$/, "")
    .trim()
    .split(/\s+/)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-line ${
        showImage ? "bg-surface" : `bg-gradient-to-br ${accent}`
      } ${className}`}
    >
      {showImage && cover ? (
        <Image
          src={cover.url as string}
          alt={cover.alt || `${name} preview`}
          fill
          sizes={sizes}
          priority={priority}
          placeholder={cover.lqip ? "blur" : undefined}
          blurDataURL={cover.lqip}
          onError={() => setFailed(true)}
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
        />
      ) : (
        <>
          <div className="grain absolute inset-0 opacity-50" aria-hidden />
          <div className="relative flex h-full flex-col items-center justify-center gap-3 p-6 text-center">
            <span
              className="grid h-14 w-14 place-items-center rounded-2xl font-display text-lg font-bold text-white shadow-sm"
              style={{ backgroundColor: tint }}
            >
              {initials}
            </span>
            <span className="rounded-full border border-line/70 bg-surface/80 px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-muted">
              Preview placeholder
            </span>
          </div>
        </>
      )}
    </div>
  );
}
