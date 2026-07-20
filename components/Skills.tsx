import { skills } from "@/data/portfolio";
import { SectionTitle } from "./SectionTitle";
import { Reveal } from "./Reveal";
import { SkillCard } from "./SkillCard";

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 py-20 sm:py-28">
      <div className="shell">
        <SectionTitle
          eyebrow="Skills & Tools"
          title="The stack I build with"
          description="Languages, frameworks and tools I use across software engineering, cloud and automation work."
        />

        <Reveal>
          <div className="mt-12 grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 lg:gap-6">
            {skills.map((skill) => (
              <SkillCard key={skill} name={skill} />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
