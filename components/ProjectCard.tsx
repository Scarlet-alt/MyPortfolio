import Link from "next/link";
import type { ProjectSummary } from "@/types/project";
import { ArrowIcon } from "./icons";
import { ProjectPreview } from "./ProjectPreview";

function TechRow({ items }: { items: string[] }) {
  if (!items?.length) return null;
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((t) => (
        <li
          key={t}
          className="inline-flex h-7 items-center rounded-full border border-line bg-canvas px-3 text-[0.8rem] font-medium text-muted"
        >
          {t}
        </li>
      ))}
    </ul>
  );
}

function ViewProject() {
  return (
    <span className="inline-flex items-center gap-2 text-[0.92rem] font-semibold text-ink transition-colors group-hover:text-gold-deep">
      View project
      <ArrowIcon className="h-4 w-4 text-gold-deep transition-transform duration-200 group-hover:translate-x-1" />
    </span>
  );
}

export function FeaturedProjectCard({ project }: { project: ProjectSummary }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group flex h-full flex-col rounded-card border border-line bg-surface p-7 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover sm:p-9"
      aria-label={`View project: ${project.title}`}
    >
      <div className="mb-6 flex items-center justify-between">
        <span className="eyebrow">
          <span className="h-px w-6 bg-gold" aria-hidden />
          Featured project
        </span>
        {project.status && (
          <span className="rounded-full bg-gold-wash px-3 py-1 text-[0.72rem] font-semibold text-gold-deep">
            {project.status}
          </span>
        )}
      </div>

      <ProjectPreview
        cover={project.cover}
        name={project.title}
        tint={project.tint}
        accent={project.accent}
        sizes="(min-width: 1024px) 560px, 90vw"
        priority
        className="mb-7 aspect-[16/10]"
      />

      <h3 className="font-display text-[1.75rem] font-bold leading-tight tracking-[-0.01em] text-ink">
        {project.shortTitle || project.title}
      </h3>
      <p className="mt-3.5 text-[1.02rem] leading-relaxed text-muted">
        {project.shortDescription}
      </p>

      <div className="mt-7 flex flex-1 flex-col justify-end gap-6">
        <TechRow items={project.technologies} />
        <ViewProject />
      </div>
    </Link>
  );
}

export function ProjectCard({ project }: { project: ProjectSummary }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group flex h-full flex-col rounded-card border border-line bg-surface p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover"
      aria-label={`View project: ${project.title}`}
    >
      <ProjectPreview
        cover={project.cover}
        name={project.title}
        tint={project.tint}
        accent={project.accent}
        sizes="(min-width: 1024px) 280px, (min-width: 640px) 45vw, 90vw"
        className="mb-5 aspect-[16/9]"
      />
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-display text-[1.2rem] font-bold leading-snug tracking-[-0.01em] text-ink">
          {project.shortTitle || project.title}
        </h3>
        {project.status && (
          <span className="mt-0.5 shrink-0 rounded-full bg-gold-wash px-2.5 py-1 text-[0.68rem] font-semibold text-gold-deep">
            {project.status}
          </span>
        )}
      </div>
      <p className="mt-1.5 line-clamp-2 text-[0.9rem] leading-relaxed text-muted">
        {project.shortDescription}
      </p>
      <div className="mt-5 flex flex-1 flex-col justify-end gap-5">
        <TechRow items={project.technologies} />
        <ViewProject />
      </div>
    </Link>
  );
}
