// TerraMind connected-architecture diagram.
// Three horizontal lanes (Interface -> API & Integration -> Recommendation),
// each a short left-to-right sequence, followed by a note that the ranked
// response returns to the interface layer's result cards.
// Node labels stay short; longer explanations live in the technical-layer
// cards below the diagram, not inside the flow nodes.

const interfaceNodes = ["User inputs", "React + TypeScript form", "Input validation", "Result cards"];
const apiNodes = ["POST /api/recommend", "Vite proxy", "FastAPI /recommend", "Pydantic validation"];
const recommendationNodes = ["Clean crop dataset", "StandardScaler", "NearestNeighbors", "Three ranked suggestions"];

const technicalLayers: { title: string; responsibility: string; receives: string; produces: string }[] = [
  {
    title: "React and TypeScript",
    responsibility: "Collect the seven values, structure the request and render the returned results.",
    receives: "User-entered soil and climate values.",
    produces: "A typed JSON request and responsive result cards.",
  },
  {
    title: "Vite proxy",
    responsibility: "Connect the frontend development server to the local Python API.",
    receives: "Requests sent to /api/recommend.",
    produces: "A rewritten request to the backend /recommend route.",
  },
  {
    title: "FastAPI and Pydantic",
    responsibility: "Expose the recommendation endpoint and validate its input.",
    receives: "Seven numerical fields in JSON.",
    produces: "A structured recommendations response.",
  },
  {
    title: "StandardScaler",
    responsibility: "Put all seven features onto comparable numerical scales.",
    receives: "Dataset values and the submitted input.",
    produces: "Standardized feature vectors.",
  },
  {
    title: "NearestNeighbors",
    responsibility: "Find the records closest to the submitted agricultural conditions.",
    receives: "A standardized input vector.",
    produces: "The three nearest records and their Euclidean distances.",
  },
];

function FlowArrow({ visibility = "flex sm:hidden lg:flex" }: { visibility?: string }) {
  return (
    <div className={`${visibility} shrink-0 items-center justify-center py-0.5 lg:px-1 lg:py-0`} aria-hidden>
      <svg
        viewBox="0 0 24 24"
        className="h-4 w-4 rotate-90 text-muted/45 lg:rotate-0"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M5 12h14M13 6l6 6-6 6" />
      </svg>
    </div>
  );
}

function LaneNode({ label }: { label: string }) {
  return (
    <div className="flex min-h-[58px] w-full items-center justify-center rounded-xl border border-line bg-surface px-3.5 py-3 text-center shadow-sm lg:min-w-[170px]">
      <span className="text-[0.88rem] font-semibold leading-snug text-ink sm:text-[0.92rem]">
        {label}
      </span>
    </div>
  );
}

function Lane({
  badge,
  headerClass,
  nodes,
}: {
  badge: string;
  headerClass: string;
  nodes: string[];
}) {
  return (
    <div className="rounded-2xl border border-line/70 bg-canvas/70 p-4 sm:p-5">
      <span
        className={`inline-block rounded-full px-3 py-1 text-[0.7rem] font-bold uppercase tracking-[0.14em] ${headerClass}`}
      >
        {badge}
      </span>
      <div className="mt-3 flex flex-col gap-2.5 sm:grid sm:grid-cols-2 sm:gap-3 lg:flex lg:flex-row lg:items-stretch lg:gap-2">
        {nodes.map((label, i) => (
          <div key={label} className="flex flex-col gap-2.5 lg:flex-1 lg:flex-row lg:items-center lg:gap-2">
            <LaneNode label={label} />
            {i < nodes.length - 1 && <FlowArrow />}
          </div>
        ))}
      </div>
    </div>
  );
}

function LaneConnector({ label }: { label: string }) {
  return (
    <div className="flex items-center justify-center gap-3 py-1" aria-hidden>
      <span className="h-px flex-1 bg-line" />
      <span className="flex items-center gap-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.1em] text-muted">
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="m6 9 6 6 6-6" />
        </svg>
        {label}
      </span>
      <span className="h-px flex-1 bg-line" />
    </div>
  );
}

function TechCard({
  title,
  responsibility,
  receives,
  produces,
}: {
  title: string;
  responsibility: string;
  receives: string;
  produces: string;
}) {
  return (
    <div className="rounded-card border border-line bg-surface p-6 shadow-card">
      <h3 className="font-display text-[1.05rem] font-bold text-ink">{title}</h3>
      <dl className="mt-3 space-y-3 text-[0.9rem] leading-relaxed">
        <div>
          <dt className="font-semibold text-ink/80">Responsibility</dt>
          <dd className="mt-0.5 text-muted">{responsibility}</dd>
        </div>
        <div>
          <dt className="font-semibold text-ink/80">Receives</dt>
          <dd className="mt-0.5 text-muted">{receives}</dd>
        </div>
        <div>
          <dt className="font-semibold text-ink/80">Produces</dt>
          <dd className="mt-0.5 text-muted">{produces}</dd>
        </div>
      </dl>
    </div>
  );
}

export function TerraMindFlowDiagram() {
  return (
    <div>
      <div
        className="overflow-hidden rounded-[24px] border border-line/80 bg-[linear-gradient(135deg,rgba(228,239,221,0.28),rgba(246,250,243,0.95))] p-4 shadow-soft sm:p-6"
        role="img"
        aria-label="TerraMind connected architecture diagram: interface layer, API and integration layer, and recommendation layer, with the ranked response returning to the interface layer's result cards"
      >
        {/* Status note */}
        <div className="mb-4 rounded-xl border border-gold/40 bg-gold/10 px-4 py-2.5 text-[0.78rem] text-gold-deep">
          <span className="font-semibold">Connected architecture</span>
          {" "}— built and demonstrated during development. The current repository contains a standalone frontend demonstration state.
        </div>

        <div className="flex flex-col gap-3">
          <Lane
            badge="Interface layer"
            nodes={interfaceNodes}
            headerClass="bg-emerald-100 text-emerald-800"
          />
          <LaneConnector label="POST request" />
          <Lane
            badge="API & integration layer"
            nodes={apiNodes}
            headerClass="bg-sky-100 text-sky-800"
          />
          <LaneConnector label="validated values" />
          <Lane
            badge="Recommendation layer"
            nodes={recommendationNodes}
            headerClass="bg-violet-100 text-violet-800"
          />
        </div>

        {/* Return-path note, kept as plain text rather than a confusing curved line */}
        <div className="mt-4 flex items-center gap-2.5 rounded-xl border border-line/70 bg-surface/70 px-4 py-2.5 text-[0.8rem] text-muted">
          <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 text-emerald-700" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M12 19V5M6 11l6-6 6 6" />
          </svg>
          <span>The three ranked suggestions return from the recommendation layer to the interface layer's result cards.</span>
        </div>
      </div>

      {/* Technical layers — concise responsibility/receives/produces cards */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {technicalLayers.slice(0, 3).map((layer) => (
          <TechCard key={layer.title} {...layer} />
        ))}
      </div>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:mx-auto lg:max-w-2xl lg:grid-cols-2">
        {technicalLayers.slice(3).map((layer) => (
          <TechCard key={layer.title} {...layer} />
        ))}
      </div>
    </div>
  );
}
