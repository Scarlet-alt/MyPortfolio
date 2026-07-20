import type { ProjectSummary } from "@/types/project";
import { SectionTitle } from "./SectionTitle";
import { Reveal } from "./Reveal";
import { FeaturedProjectCard, ProjectCard } from "./ProjectCard";
import { PortfolioMetaCard } from "./PortfolioMetaCard";

// The portfolio's own "meta" project is presented as a separate wide editorial
// card beneath the regular grid rather than competing for a grid slot.
const META_PROJECT_SLUG = "aya-portfolio";

export function Projects({ projects }: { projects: ProjectSummary[] }) {
  if (!projects?.length) return null;

  const metaProject = projects.find((p) => p.slug === META_PROJECT_SLUG);
  const gridProjects = projects.filter((p) => p.slug !== META_PROJECT_SLUG);

  const featured = gridProjects.find((p) => p.featured) ?? gridProjects[0];
  const rest = gridProjects.filter((p) => p.slug !== featured?.slug);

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

        {featured && (
          <div className="mt-12 grid items-stretch gap-6 lg:grid-cols-2 lg:gap-7">
            {/* Large featured card on the left */}
            <Reveal>
              <FeaturedProjectCard project={featured} />
            </Reveal>

            {/* Grid of smaller cards on the right */}
            <Reveal delay={0.08}>
              <div className="grid h-full gap-6 sm:grid-cols-2 lg:gap-7">
                {rest.map((project) => (
                  <ProjectCard key={project.slug} project={project} />
                ))}
              </div>
            </Reveal>
          </div>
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
