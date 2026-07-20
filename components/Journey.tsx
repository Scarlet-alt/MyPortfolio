import { journey, academicBuilds } from "@/data/portfolio";
import { SectionTitle } from "./SectionTitle";
import { Reveal } from "./Reveal";
import { TimelineCard } from "./TimelineCard";

export function Journey() {
  return (
    <section
      id="journey"
      className="scroll-mt-24 border-y border-line bg-gradient-to-b from-gold-wash/40 to-canvas py-20 sm:py-28"
    >
      <div className="shell">
        <SectionTitle
          eyebrow="Learning & Development Journey"
          title="From infrastructure to software engineering"
          description="Two connected chapters of formal training that shaped how I build — grounded in systems, growing into software."
        />

        {/* Connected timeline */}
        <div className="relative mt-16">
          <div
            className="absolute left-8 top-0 hidden h-full w-px bg-gradient-to-b from-gold/50 via-line to-transparent lg:left-1/2 lg:block"
            aria-hidden
          />
          <div className="grid gap-9 lg:grid-cols-2 lg:gap-12">
            {journey.map((item, i) => (
              <Reveal key={item.institution} delay={0.08 * i}>
                <TimelineCard item={item} index={i} />
              </Reveal>
            ))}
          </div>
        </div>

        {/* Other academic builds */}
        <div className="mt-24">
          <Reveal>
            <h3 className="flex items-center gap-3 font-display text-xl font-bold text-ink">
              <span className="h-px w-6 bg-gold" aria-hidden />
              Other Academic Builds
            </h3>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="mt-7 grid gap-6 sm:grid-cols-2 lg:gap-7">
              {academicBuilds.map((build) => (
                <article
                  key={build.name}
                  className="flex h-full items-start gap-5 rounded-card border border-line bg-surface p-7 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover sm:p-8"
                >
                  <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gold-wash font-display text-base font-bold text-gold-deep">
                    {build.tech.slice(0, 2)}
                  </span>
                  <div>
                    <h4 className="font-display text-[1.25rem] font-bold text-ink">
                      {build.name}
                    </h4>
                    <p className="mt-1.5 text-[1rem] leading-relaxed text-muted">
                      {build.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
