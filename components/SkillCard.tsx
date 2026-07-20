import { TechGlyph } from "./tech";

export function SkillCard({ name }: { name: string }) {
  return (
    <div className="group flex flex-col items-center justify-center gap-3.5 rounded-card border border-line bg-surface px-4 py-7 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-gold/60 hover:shadow-card-hover">
      <span className="grid h-14 w-14 place-items-center rounded-2xl bg-canvas text-ink/75 transition-colors duration-300 group-hover:bg-gold-wash group-hover:text-gold-deep">
        <TechGlyph name={name} className="h-7 w-7" />
      </span>
      <span className="text-center text-[0.92rem] font-semibold text-ink">
        {name}
      </span>
    </div>
  );
}
