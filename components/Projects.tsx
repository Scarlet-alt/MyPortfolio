import type { ProjectSummary } from "@/types/project";
import { SectionTitle } from "./SectionTitle";
import { Reveal } from "./Reveal";
import { ProjectCard } from "./ProjectCard";
import { PortfolioMetaCard } from "./PortfolioMetaCard";

// The portfolio's own "meta" project is presented as a separate wide editorial
// card beneath the regular grid rather than competing for a grid slot.
const META_PROJECT_SLUG = "aya-portfolio";

export function Projects({ projects }: { projects: ProjectSummary[] }) {
  if (!projects?.length) return null;

  const metaProject = projects.find((p) => p.slug === META_PROJECT_SLUG);
  const gridProjects = projects.filter((p) => p.slug !== META_PROJECT_SLUG);

  return (
    <section
      id="projects"
      className="scroll-mt-28 pb-24 pt-10 sm:pb-28 sm:pt-12"
    >
      <div className="shell">
        <SectionTitle
          eyebrow="Selected Projects"
          title="Things I've designed and built"
          description="A selection of applications spanning automation, intelligent web apps, cloud infrastructure and full-stack product work."
        />

        {gridProjects.length > 0 && (
          <Reveal className="mt-12">
            <div className="grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
              {gridProjects.map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
            </div>
          </Reveal>
        )}

        {metaProject && (
          <Reveal delay={0.12} className="mt-6 lg:mt-7">
            <PortfolioMetaCard project={metaProject} />
          </Reveal>
        )}
      </div>
    </section>
  );
}
