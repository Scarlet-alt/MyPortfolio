const flowSteps = [
  {
    title: "Velora executable",
    detail: "Starts the monitoring service and opens the dashboard shell.",
  },
  {
    title: "Dedicated Chrome process",
    detail: "Launches a separate browser session with its own profile.",
  },
  {
    title: "Playwright through CDP",
    detail: "Connects to the browser for page observation and interaction.",
  },
  {
    title: "Marketplace page",
    detail: "Loads the monitored marketplace page and captures new activity.",
  },
  {
    title: "Request parser",
    detail: "Extracts the relevant request details for the next layer.",
  },
  {
    title: "Pricing and automation rules",
    detail: "Applies the configured logic for pricing and replies.",
  },
  {
    title: "Reply/action preparation",
    detail: "Builds the response or follow-up action for the seller.",
  },
  {
    title: "Activity and health logs",
    detail: "Records what happened and surfaces errors for review.",
  },
];

const dashboardControls = [
  "Start monitor",
  "Stop monitor",
  "Rule configuration",
  "Manual fallback",
  "Activity logs",
  "Error visibility",
];

export function VeloraFlowDiagram() {
  return (
    <div className="overflow-hidden rounded-[24px] border border-line/80 bg-[linear-gradient(135deg,rgba(246,231,193,0.28),rgba(255,250,240,0.95))] p-4 shadow-soft sm:p-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-stretch">
        <div className="flex-1 rounded-[20px] border border-line/70 bg-canvas/80 p-4 sm:p-5">
          <p className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-gold-deep">
            Runtime flow
          </p>
          <div className="mt-4 flex flex-col gap-3 lg:flex-row lg:flex-wrap lg:items-center lg:gap-3">
            {flowSteps.map((step, index) => (
              <div key={step.title} className="flex items-center gap-3 lg:flex-col lg:items-start">
                <div className="rounded-2xl border border-line bg-surface px-4 py-3 shadow-sm">
                  <p className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-gold-deep">
                    {index + 1}
                  </p>
                  <p className="mt-2 text-[0.95rem] font-semibold text-ink">{step.title}</p>
                  <p className="mt-1 max-w-[18rem] text-sm leading-relaxed text-muted">
                    {step.detail}
                  </p>
                </div>
                {index < flowSteps.length - 1 && (
                  <div className="flex h-8 w-8 items-center justify-center rounded-full border border-gold/40 bg-gold/10 text-gold-deep lg:h-10 lg:w-10">
                    <svg viewBox="0 0 24 24" className="h-4 w-4 lg:h-5 lg:w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                      <path d="M5 12h14" />
                      <path d="m13 6 6 6-6 6" />
                    </svg>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="min-w-[240px] rounded-[20px] border border-line/70 bg-ink/95 p-4 text-canvas sm:p-5">
          <p className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-gold-soft">
            Dashboard controls
          </p>
          <ul className="mt-4 space-y-2 text-sm text-canvas/80">
            {dashboardControls.map((item) => (
              <li key={item} className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.05] px-3 py-2">
                <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-gold" aria-hidden />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
