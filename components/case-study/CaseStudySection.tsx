import type { RichText as RichTextValue } from "@/types/project";
import { Reveal } from "@/components/Reveal";
import { RichText, hasRichText } from "./RichText";

/** A titled narrative section — renders nothing when there is no content. */
export function CaseStudySection({
  title,
  value,
}: {
  title: string;
  value: RichTextValue;
}) {
  if (!hasRichText(value)) return null;
  return (
    <Reveal as="section" className="scroll-mt-24">
      <h2 className="font-display text-[1.6rem] font-bold tracking-[-0.01em] text-ink">
        {title}
      </h2>
      <div className="mt-4">
        <RichText value={value} />
      </div>
    </Reveal>
  );
}

export function FeaturesSection({
  title = "Features",
  features,
}: {
  title?: string;
  features?: string[];
}) {
  if (!features?.length) return null;
  return (
    <Reveal as="section" className="scroll-mt-24">
      <h2 className="font-display text-[1.6rem] font-bold tracking-[-0.01em] text-ink">
        {title}
      </h2>
      <ul className="mt-5 grid gap-3 sm:grid-cols-2">
        {features.map((f) => (
          <li
            key={f}
            className="flex items-start gap-3 rounded-xl border border-line bg-surface px-4 py-3 text-[0.98rem] font-medium text-ink shadow-sm"
          >
            <span className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-gold text-surface">
              <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="m5 12 5 5L20 6" />
              </svg>
            </span>
            {f}
          </li>
        ))}
      </ul>
    </Reveal>
  );
}
