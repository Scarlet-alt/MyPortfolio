import type { ProjectDetail } from "@/types/project";
import { ProjectLinks } from "./ProjectLinks";

function Row({ label, value }: { label: string; value?: string }) {
  if (!value) return null;
  return (
    <div>
      <dt className="text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-muted">
        {label}
      </dt>
      <dd className="mt-1 text-[0.95rem] font-medium text-ink">{value}</dd>
    </div>
  );
}

export function MetaSidebar({ project }: { project: ProjectDetail }) {
  return (
    <aside className="lg:sticky lg:top-24 lg:self-start">
      <dl className="grid grid-cols-2 gap-x-6 gap-y-6 rounded-card border border-line bg-surface p-6 shadow-card lg:grid-cols-1">
        <Row label="Year" value={project.year} />
        <Row label="Type" value={project.type} />
        <Row label="Status" value={project.status} />
        <Row label="Role" value={project.role} />
        <Row label="Team" value={project.teamType} />

        {project.technologies?.length > 0 && (
          <div className="col-span-2 lg:col-span-1">
            <dt className="text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-muted">
              Built with
            </dt>
            <dd className="mt-2 flex flex-wrap gap-2">
              {project.technologies.map((t) => (
                <span
                  key={t}
                  className="inline-flex h-7 items-center rounded-full border border-line bg-canvas px-3 text-[0.78rem] font-medium text-muted"
                >
                  {t}
                </span>
              ))}
            </dd>
          </div>
        )}

        {project.links?.length > 0 && (
          <div className="col-span-2 lg:col-span-1">
            <dt className="mb-2 text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-muted">
              Links
            </dt>
            <dd>
              <ProjectLinks links={project.links} variant="list" />
            </dd>
          </div>
        )}
      </dl>
    </aside>
  );
}
