"use client";

import { useEffect, useState } from "react";
import { profile, navLinks } from "@/data/portfolio";
import { DownloadIcon } from "./icons";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-line/80 bg-canvas/85 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav className="shell flex h-[76px] items-center justify-between">
        <a
          href="#top"
          className="font-display text-[1.2rem] font-extrabold tracking-[0.01em] text-ink"
        >
          AYA<span className="text-gold">.</span> SCARLET
        </a>

        {/* Desktop links */}
        <div className="hidden items-center gap-11 md:flex">
          <ul className="flex items-center gap-10">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="relative text-[1rem] font-medium text-muted transition-colors hover:text-ink"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="/documents/Aya-Benohoud-CV.pdf"
            download="Aya-Benohoud-CV.pdf"
            className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-[0.95rem] font-semibold text-canvas shadow-soft transition-transform duration-200 hover:-translate-y-0.5"
          >
            <DownloadIcon className="h-4 w-4" />
            CV
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface md:hidden"
        >
          <span className="relative block h-3.5 w-4">
            <span
              className={`absolute left-0 h-0.5 w-4 rounded bg-ink transition-all ${
                open ? "top-1.5 rotate-45" : "top-0"
              }`}
            />
            <span
              className={`absolute left-0 top-1.5 h-0.5 w-4 rounded bg-ink transition-all ${
                open ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`absolute left-0 h-0.5 w-4 rounded bg-ink transition-all ${
                open ? "top-1.5 -rotate-45" : "top-3"
              }`}
            />
          </span>
        </button>
      </nav>

      {/* Mobile panel */}
      <div
        className={`overflow-hidden border-t border-line bg-canvas/95 backdrop-blur-md transition-[max-height] duration-300 md:hidden ${
          open ? "max-h-96" : "max-h-0"
        }`}
      >
        <ul className="shell flex flex-col gap-1 py-4">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="block rounded-xl px-3 py-3 text-base font-medium text-ink transition-colors hover:bg-gold-wash"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="/documents/Aya-Benohoud-CV.pdf"
              download="Aya-Benohoud-CV.pdf"
              className="mt-1 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-canvas"
            >
              <DownloadIcon className="h-4 w-4" />
              Download CV
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
