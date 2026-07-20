import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

type SectionTitleProps = {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  className?: string;
};

export function SectionTitle({
  eyebrow,
  title,
  description,
  align = "left",
  className = "",
}: SectionTitleProps) {
  const centered = align === "center";
  return (
    <Reveal
      className={`${centered ? "mx-auto text-center" : ""} max-w-3xl ${className}`}
    >
      <span className="eyebrow">
        <span className="h-px w-6 bg-gold" aria-hidden />
        {eyebrow}
      </span>
      <h2 className="mt-4 font-display text-[clamp(2.05rem,3.6vw,3rem)] font-bold leading-[1.04] tracking-[-0.02em] text-ink">
        {title}
      </h2>
      {description && (
        <p className="mt-4 max-w-2xl text-[1.02rem] leading-relaxed text-muted">
          {description}
        </p>
      )}
    </Reveal>
  );
}
