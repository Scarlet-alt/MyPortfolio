import Link from "next/link";
import { profile } from "@/data/portfolio";
import { ArrowIcon, DownloadIcon } from "@/components/icons";

export function CaseStudyNav() {
  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-canvas/85 backdrop-blur-md">
      <nav className="shell flex h-[68px] items-center justify-between">
        <Link
          href="/"
          className="font-display text-[1.1rem] font-extrabold tracking-[0.01em] text-ink"
        >
          AYA<span className="text-gold">.</span> SCARLET
        </Link>
        <div className="flex items-center gap-5">
          <Link
            href="/#projects"
            className="group inline-flex items-center gap-1.5 text-[0.95rem] font-medium text-muted transition-colors hover:text-ink"
          >
            <ArrowIcon className="h-4 w-4 rotate-180" />
            All projects
          </Link>
          <a
            href="/documents/Aya-Benohoud-CV.pdf"
            download="Aya-Benohoud-CV.pdf"
            className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-[0.9rem] font-semibold text-canvas transition-transform duration-200 hover:-translate-y-0.5"
          >
            <DownloadIcon className="h-4 w-4" />
            CV
          </a>
        </div>
      </nav>
    </header>
  );
}
