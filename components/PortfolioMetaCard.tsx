import Link from "next/link";
import type { ProjectSummary } from "@/types/project";
import { ArrowIcon } from "./icons";
import { ProjectPreview } from "./ProjectPreview";

/**
 * Wide editorial card for the portfolio's own "meta" project — presented
 * beneath the regular six-project grid rather than inside it.
 */
export function PortfolioMetaCard({ project }: { project: ProjectSummary }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      aria-label={`View project: ${project.title}`}
      className="group grid items-stretch gap-7 rounded-card border border-line bg-surface p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover sm:p-8 lg:grid-cols-[1.05fr_1fr] lg:gap-10"
    >
      <div className="flex flex-col justify-center">
        <span className="eyebrow">
          <span className="h-px w-6 bg-gold" aria-hidden />
          Behind this portfolio
        </span>
        <h3 className="mt-4 font-display text-[1.6rem] font-bold leading-tight tracking-[-0.01em] text-ink sm:text-[1.85rem]">
          {project.shortTitle || project.title}
        </h3>
        <p className="mt-3 max-w-md text-[1rem] leading-relaxed text-muted">
          {project.shortDescription}
        </p>

        {project.technologies?.length > 0 && (
          <ul className="mt-5 flex flex-wrap gap-2">
            {project.technologies.map((t) => (
              <li
                key={t}
                className="inline-flex h-7 items-center rounded-full border border-line bg-canvas px-3 text-[0.8rem] font-medium text-muted"
              >
                {t}
              </li>
            ))}
          </ul>
        )}

        <span className="mt-7 inline-flex items-center gap-2 text-[0.95rem] font-semibold text-ink transition-colors group-hover:text-gold-deep">
          View case study
          <ArrowIcon className="h-4 w-4 text-gold-deep transition-transform duration-200 group-hover:translate-x-1" />
        </span>
      </div>

      <ProjectPreview
        cover={project.cover}
        name={project.title}
        tint={project.tint}
        accent={project.accent}
        sizes="(min-width: 1024px) 480px, 90vw"
        className="aspect-[16/10] lg:aspect-auto"
      />
    </Link>
  );
}
