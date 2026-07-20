import type { ProjectDetail, ProjectSummary } from "@/types/project";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";
import { ReadingProgress } from "./ReadingProgress";
import { CaseStudyNav } from "./CaseStudyNav";
import { ProjectLinks } from "./ProjectLinks";
import { ParallaxCover } from "./ParallaxCover";
import { MetaSidebar } from "./MetaSidebar";
import { CaseStudySection, FeaturesSection } from "./CaseStudySection";
import { Gallery } from "./Gallery";
import { NextProject } from "./NextProject";
import { AwsArchitectureDiagram } from "./AwsArchitectureDiagram";
import { VeloraFlowDiagram } from "./VeloraFlowDiagram";
import { TerraMindFlowDiagram } from "./TerraMindFlowDiagram";

export function CaseStudy({
  project,
  nextProject,
}: {
  project: ProjectDetail;
  nextProject: ProjectSummary | null;
}) {
  const index =
    project.projectNumber != null
      ? String(project.projectNumber).padStart(2, "0")
      : null;

  return (
    <>
      <ReadingProgress />
      <CaseStudyNav />

      <main className="grain bg-canvas">
        {/* Hero */}
        <section className="shell pt-14 sm:pt-20">
          <Reveal>
            <div className="flex flex-wrap items-center gap-3 text-[0.8rem] font-semibold uppercase tracking-[0.16em] text-gold-deep">
              {index && <span>Project {index}</span>}
              {index && project.type && (
                <span className="h-1 w-1 rounded-full bg-gold/60" aria-hidden />
              )}
              {project.type && <span className="text-muted">{project.type}</span>}
            </div>
            <h1 className="mt-4 max-w-4xl font-display text-[clamp(2.2rem,5vw,3.8rem)] font-bold leading-[1.02] tracking-[-0.03em] text-ink">
              {project.title}
            </h1>
            <p className="mt-5 max-w-2xl text-[1.15rem] leading-relaxed text-muted">
              {project.shortDescription}
            </p>
            {project.links.length > 0 && (
              <div className="mt-8">
                <ProjectLinks links={project.links} />
              </div>
            )}
          </Reveal>

          {project.cover && (
            <Reveal className="mt-12">
              <ParallaxCover image={project.cover} />
            </Reveal>
          )}
        </section>

        {/* Body: sticky meta + narrative */}
        <div className="shell py-16 sm:py-20">
          <div className="grid gap-10 lg:grid-cols-[260px_1fr] lg:gap-16">
            <MetaSidebar project={project} />

            <div>
              {/* Intro sections — narrow reading column, same for every project */}
              <div className="max-w-2xl space-y-14">
                <CaseStudySection title="Overview" value={project.overview} />
                <CaseStudySection title="My goal" value={project.goals} />
                <CaseStudySection title="The problem" value={project.problem} />
                <CaseStudySection title="What I built" value={project.solution} />

                {/* TerraMind replaces the generic "How it works" / "Technical
                    approach" sections with its own detailed mechanism content
                    below, so the generic versions are hidden here for it only. */}
                {project.slug !== "terramind-ai" && (
                  <>
                    <CaseStudySection
                      title="How it works"
                      value={project.developmentProcess}
                    />
                    <CaseStudySection
                      title="Technical approach"
                      value={project.architecture}
                    />
                  </>
                )}

                {project.slug === "cloud-infrastructure" && (
                  <Reveal>
                    <AwsArchitectureDiagram tint={project.tint} />
                  </Reveal>
                )}

                <FeaturesSection
                  title={project.featuresLabel || "Main features"}
                  features={project.mainFeatures}
                />
              </div>

              {/* TerraMind-only: wide diagram block, spans the full content
                  column instead of the narrow max-w-2xl reading width. */}
              {project.slug === "terramind-ai" && (
                <Reveal>
                  <div className="mx-auto mt-14 max-w-[1100px] space-y-10">
                    <div className="max-w-2xl space-y-4">
                      <h2 className="font-display text-[1.6rem] font-bold tracking-[-0.01em] text-ink">
                        Preparing the crop data
                      </h2>
                      <p className="text-[1.02rem] leading-relaxed text-muted">
                        I sourced the data from the Kaggle Crop Recommendation Dataset (atharvaingle/crop-recommendation-dataset) and prepared a cleaned CSV for the Python recommendation workflow. The connected project version used 98 records and seven numerical columns: N, P, K, temperature, humidity, rainfall and pH. Because these values use different numerical ranges, the features were standardized before calculating Euclidean distance.
                      </p>
                    </div>
                    <div className="space-y-4">
                      <h2 className="font-display text-[1.6rem] font-bold tracking-[-0.01em] text-ink">
                        How TerraMind produces a recommendation
                      </h2>
                      <p className="max-w-2xl text-[1.02rem] leading-relaxed text-muted">
                        The seven submitted values travel from the React form through a Vite proxy to the FastAPI backend, where Pydantic validates the request before the recommendation engine standardizes the features and finds the three nearest crop records by Euclidean distance.
                      </p>
                      <TerraMindFlowDiagram />
                    </div>
                  </div>
                </Reveal>
              )}

              {/* Trailing sections — narrow reading column again, same for
                  every project. Current status is always last. */}
              <div className="mt-14 max-w-2xl space-y-14">
                <CaseStudySection title="Main challenges" value={project.challenges} />
                <CaseStudySection
                  title="What I learned"
                  value={project.lessonsLearned}
                />
                <CaseStudySection
                  title="Current status"
                  value={project.currentStatus}
                />
                {project.slug === "velora-monitor" && (
                  <Reveal>
                    <div className="space-y-4">
                      <h2 className="font-display text-[1.6rem] font-bold tracking-[-0.01em] text-ink">
                        How Velora runs the marketplace session
                      </h2>
                      <p className="text-[1.02rem] leading-relaxed text-muted">
                        Velora does not automate the user's personal browser session. When monitoring starts, the executable launches a dedicated Chrome process with its own browser profile. Playwright then connects to that browser through Chrome DevTools Protocol, giving the monitoring service a controlled environment for observing the marketplace while keeping it separate from the user's normal browsing data and tabs. The information found on the marketplace page is passed to the parsing and rule layers, while the dashboard remains the place where the seller starts or stops monitoring, manages rules and reviews activity or errors.
                      </p>
                      <p className="text-[1.02rem] leading-relaxed text-muted">
                        Browser automation was required because the marketplace does not expose every required workflow through a complete official API. Automation acts as the integration layer, but it also introduces reliability challenges because page changes, expired sessions and browser failures must be detected and reported clearly.
                      </p>
                      <VeloraFlowDiagram />
                    </div>
                  </Reveal>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Full-width gallery */}
        <Gallery items={project.gallery} tint={project.tint} />
      </main>

      <NextProject project={nextProject} />
      <Footer />
    </>
  );
}
