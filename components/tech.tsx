import type { ReactNode } from "react";

/**
 * Simplified, cohesive monochrome tech glyphs (currentColor).
 * Recognizable silhouettes without shipping heavy brand SVGs.
 * Anything without a dedicated glyph falls back to a refined letter-mark.
 */

const glyphs: Record<string, ReactNode> = {
  React: (
    <g fill="none" stroke="currentColor" strokeWidth="1.4">
      <circle cx="12" cy="12" r="1.7" fill="currentColor" stroke="none" />
      <ellipse cx="12" cy="12" rx="10" ry="4.2" />
      <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)" />
    </g>
  ),
  Docker: (
    <g fill="currentColor">
      <path d="M4 12h2.2v2.1H4V12Zm2.7 0h2.2v2.1H6.7V12Zm2.7 0h2.2v2.1H9.4V12Zm2.7 0h2.2v2.1h-2.2V12Zm-5.4-2.6h2.2v2.1H6.7V9.4Zm2.7 0h2.2v2.1H9.4V9.4Zm2.7 0h2.2v2.1h-2.2V9.4Zm0-2.6h2.2V9H12.1V6.8Z" />
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        d="M2.5 13.2c3.6 1 8.5 1 12-1 .4 1.6 2 2 2.9 1.2M17.4 11.2c.9-.5 1.7 0 1.8.8.8-.3 1.6-.1 2 .3"
      />
    </g>
  ),
  AWS: (
    <g fill="currentColor">
      <text x="12" y="11" fontSize="7.5" fontWeight="800" textAnchor="middle" fontFamily="var(--font-sans)">
        aws
      </text>
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        d="M5 16c4 2.4 10 2.4 14 0"
      />
      <path d="M18.4 14.6 20 16l-2 .9Z" />
    </g>
  ),
  Laravel: (
    <path
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
      d="M3 6.5 6.5 4.5l3.5 2v4l3.5 2 3.5-2 3-1.8v4l-6.5 3.8-3.5-2v-4L6.5 8.5 3 10.5v-4Z"
    />
  ),
  Java: (
    <g fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <path d="M10 3c1.5 1.5-1 2.5-1 4s2.5 1.8 2 3.5" />
      <path d="M13.5 5.5c1.4 1-.4 2.2-.4 3.4" />
      <path d="M6.5 13.5c3 1.2 8 1.2 11 0" />
      <path d="M7.5 16c2.4 1 6.6 1 9 0" />
      <path d="M9 18.5c1.6.7 4.4.7 6 0" />
    </g>
  ),
  Python: (
    <g fill="currentColor">
      <path d="M11.9 2.5c-2.5 0-4 1-4 2.6v1.7h4.1v.6H6.3c-1.6 0-2.8 1-2.8 3.4s1 3.5 2.8 3.5H8v-2c0-1.7 1.4-3 3.2-3h3.6c1.4 0 2.4-1 2.4-2.5V5.1c0-1.4-1.7-2.6-4-2.6ZM9.6 4a.9.9 0 1 1 0 1.8.9.9 0 0 1 0-1.8Z" opacity="0.85" />
      <path d="M12.1 21.5c2.5 0 4-1 4-2.6v-1.7h-4.1v-.6h5.7c1.6 0 2.8-1 2.8-3.4s-1-3.5-2.8-3.5H16v2c0 1.7-1.4 3-3.2 3H9.2c-1.4 0-2.4 1-2.4 2.5v2.7c0 1.4 1.7 2.6 4 2.6ZM14.4 20a.9.9 0 1 1 0-1.8.9.9 0 0 1 0 1.8Z" opacity="0.55" />
    </g>
  ),
  Git: (
    <g fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M6 6v9a3 3 0 0 0 3 3h1" strokeLinecap="round" />
      <circle cx="6" cy="5" r="2" fill="currentColor" stroke="none" />
      <circle cx="6" cy="12" r="2" fill="currentColor" stroke="none" />
      <circle cx="13" cy="18.5" r="2" fill="currentColor" stroke="none" />
      <circle cx="16" cy="8" r="2" fill="currentColor" stroke="none" />
      <path d="M8 12h4a2.5 2.5 0 0 0 2.5-2.5" strokeLinecap="round" />
    </g>
  ),
  Linux: (
    <g fill="currentColor">
      <path d="M12 3c-2.2 0-3.3 1.9-3.3 4.2 0 1.6.5 2.3.5 3.4 0 1-1.3 2.2-2.1 3.9-.8 1.6-1.4 3.2-1 4 .5 1 1.7.4 2.7.9.9.4 1.6 1.2 3.2 1.2s2.3-.8 3.2-1.2c1-.5 2.2.1 2.7-.9.4-.8-.2-2.4-1-4-.8-1.7-2.1-2.9-2.1-3.9 0-1.1.5-1.8.5-3.4C15.3 4.9 14.2 3 12 3Z" />
      <circle cx="10.4" cy="7.2" r=".9" fill="#fff" />
      <circle cx="13.6" cy="7.2" r=".9" fill="#fff" />
      <path d="M10.7 9.6c.6.7 2 .7 2.6 0" fill="none" stroke="#fff" strokeWidth="0.8" strokeLinecap="round" />
    </g>
  ),
  Ansible: (
    <g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <path d="m8 16 4-9 4.5 9-5.5-4Z" fill="currentColor" stroke="none" />
    </g>
  ),
  "Spring Boot": (
    <g fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <circle cx="12" cy="12" r="9" />
      <path d="M6 15c2.5 2 7 2 9.5-1.2C17 12 16.5 9.5 14 8.5" />
      <path d="M15.5 5v3.2H12.3" />
    </g>
  ),
  "SQL Server": (
    <g fill="none" stroke="currentColor" strokeWidth="1.5">
      <ellipse cx="12" cy="6" rx="6.5" ry="2.6" />
      <path d="M5.5 6v12c0 1.4 2.9 2.6 6.5 2.6s6.5-1.2 6.5-2.6V6" strokeLinecap="round" />
      <path d="M5.5 12c0 1.4 2.9 2.6 6.5 2.6s6.5-1.2 6.5-2.6" />
    </g>
  ),
  "C++": (
    <text x="12" y="16" fontSize="9" fontWeight="800" textAnchor="middle" fill="currentColor" fontFamily="var(--font-sans)">
      C++
    </text>
  ),
};

export function TechGlyph({ name, className }: { name: string; className?: string }) {
  const glyph = glyphs[name];
  return (
    <svg viewBox="0 0 24 24" className={className} role="img" aria-label={name}>
      {glyph ?? (
        <text
          x="12"
          y="16"
          fontSize="10"
          fontWeight="800"
          textAnchor="middle"
          fill="currentColor"
          fontFamily="var(--font-sans)"
        >
          {name.slice(0, 2)}
        </text>
      )}
    </svg>
  );
}
