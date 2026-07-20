import Link from "next/link";
import type { ProjectSummary } from "@/types/project";
import { ArrowIcon } from "@/components/icons";
import { CaseStudyImage } from "./CaseStudyImage";

export function NextProject({ project }: { project: ProjectSummary | null }) {
  if (!project) return null;
  return (
    <section className="border-t border-line bg-gradient-to-b from-canvas to-gold-wash/30">
      <div className="shell py-16 sm:py-20">
        <Link
          href={`/projects/${project.slug}`}
          className="group grid items-center gap-8 rounded-card border border-line bg-surface p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover sm:p-8 lg:grid-cols-[1fr_1.1fr]"
        >
          <div>
            <span className="text-[0.75rem] font-semibold uppercase tracking-[0.16em] text-gold-deep">
              Next project
            </span>
            <h2 className="mt-3 font-display text-[clamp(1.6rem,3vw,2.4rem)] font-bold leading-tight tracking-[-0.02em] text-ink">
              {project.shortTitle || project.title}
            </h2>
            <p className="mt-3 max-w-md text-[1rem] leading-relaxed text-muted">
              {project.shortDescription}
            </p>
            <span className="mt-6 inline-flex items-center gap-2 text-[0.95rem] font-semibold text-ink transition-colors group-hover:text-gold-deep">
              View project
              <ArrowIcon className="h-4 w-4 text-gold-deep transition-transform duration-200 group-hover:translate-x-1" />
            </span>
          </div>
          <div
            className={`relative aspect-[16/10] overflow-hidden rounded-2xl border border-line ${
              project.cover ? "bg-surface" : `bg-gradient-to-br ${project.accent}`
            }`}
          >
            {project.cover ? (
              <CaseStudyImage
                image={project.cover}
                sizes="(min-width:1024px) 560px, 100vw"
                className="transition-transform duration-500 ease-out group-hover:scale-[1.02]"
              />
            ) : (
              <div className="grid h-full place-items-center">
                <span
                  className="font-display text-4xl font-bold text-white/90"
                  style={{ color: project.tint }}
                >
                  {(project.shortTitle || project.title).slice(0, 2)}
                </span>
              </div>
            )}
          </div>
        </Link>
      </div>
    </section>
  );
}
