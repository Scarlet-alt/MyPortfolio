import type { TimelineCard as TimelineCardData } from "@/data/portfolio";

export function TimelineCard({
  item,
  index,
}: {
  item: TimelineCardData;
  index: number;
}) {
  return (
    <article className="relative flex h-full flex-col rounded-card border border-line bg-surface p-8 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover sm:p-9">
      {/* Connector node */}
      <span
        className="absolute -top-4 left-8 grid h-10 w-10 place-items-center rounded-full border border-gold/40 bg-gold-wash text-[0.78rem] font-bold text-gold-deep shadow-sm lg:left-1/2 lg:-translate-x-1/2"
        aria-hidden
      >
        0{index + 1}
      </span>

      <div className="mt-3 flex items-baseline justify-between gap-3">
        <h3 className="font-display text-2xl font-bold tracking-[-0.01em] text-ink">
          {item.institution}
        </h3>
        <span className="rounded-full border border-line bg-canvas px-3.5 py-1.5 text-[0.82rem] font-semibold text-muted">
          {item.period}
        </span>
      </div>

      <p className="mt-4 text-[1.08rem] font-semibold leading-snug text-ink/90">
        {item.title}
      </p>
      <p className="mt-2.5 text-[1rem] leading-relaxed text-muted">
        {item.description}
      </p>
    </article>
  );
}
