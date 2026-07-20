import type { SVGProps } from "react";
import { TechGlyph } from "@/components/tech";

type IconProps = SVGProps<SVGSVGElement>;

/* --------------------------- small local glyphs --------------------------- */
/* Generic, non-branded shapes — no external diagram image is used. */

function DeveloperIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden {...props}>
      <circle cx="12" cy="8" r="3.2" />
      <path d="M5 20c0-3.9 3.1-6 7-6s7 2.1 7 6" />
    </svg>
  );
}

function ServerIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden {...props}>
      <rect x="4" y="4" width="16" height="6" rx="1.5" />
      <rect x="4" y="14" width="16" height="6" rx="1.5" />
      <circle cx="7.5" cy="7" r="0.6" fill="currentColor" stroke="none" />
      <circle cx="7.5" cy="17" r="0.6" fill="currentColor" stroke="none" />
    </svg>
  );
}

function NginxIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden {...props}>
      <path d="M4 8h9M13 8l-3-3M13 8l-3 3" />
      <path d="M20 16h-9M11 16l3-3M11 16l3 3" />
    </svg>
  );
}

function MySqlIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden {...props}>
      <ellipse cx="12" cy="6" rx="7" ry="2.4" />
      <path d="M5 6v12c0 1.3 3.1 2.4 7 2.4s7-1.1 7-2.4V6" strokeLinecap="round" />
      <path d="M5 12c0 1.3 3.1 2.4 7 2.4s7-1.1 7-2.4" />
    </svg>
  );
}

function BucketIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden {...props}>
      <path d="M7 18a4 4 0 0 1-.6-7.95 5.5 5.5 0 0 1 10.9-1A4.5 4.5 0 0 1 16.6 18H7Z" />
    </svg>
  );
}

function ShieldIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden {...props}>
      <path d="M12 3.3 19 6v5c0 4.5-3 8.3-7 9.7-4-1.4-7-5.2-7-9.7V6Z" />
      <path d="m9.2 12 2 2 3.8-4" />
    </svg>
  );
}

function LoadBalancerIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden {...props}>
      <circle cx="12" cy="5" r="1.8" />
      <circle cx="5" cy="19" r="1.8" />
      <circle cx="12" cy="19" r="1.8" />
      <circle cx="19" cy="19" r="1.8" />
      <path d="M12 6.8v4.7M12 11.5 5 17M12 11.5v5.5M12 11.5l7 5.5" />
    </svg>
  );
}

/* --------------------------------- flow ---------------------------------- */

function Connector({ dashed = false }: { dashed?: boolean }) {
  return (
    <div aria-hidden className="flex justify-center py-1">
      <svg width="16" height="26" viewBox="0 0 16 26" className="text-muted/45">
        <line
          x1="8"
          y1="0"
          x2="8"
          y2="18"
          stroke="currentColor"
          strokeWidth="2"
          strokeDasharray={dashed ? "3 3" : undefined}
        />
        <path
          d="M2 16 L8 24 L14 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

function FlowNode({
  icon,
  title,
  subtitle,
}: {
  icon: React.ReactNode;
  title: string;
  subtitle?: string;
}) {
  return (
    <li className="flex items-center gap-4 rounded-2xl border border-line bg-canvas px-5 py-4 shadow-sm">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gold-wash text-gold-deep">
        {icon}
      </span>
      <div>
        <p className="font-display text-[1.02rem] font-bold leading-snug text-ink">
          {title}
        </p>
        {subtitle && <p className="mt-0.5 text-[0.85rem] text-muted">{subtitle}</p>}
      </div>
    </li>
  );
}

function DockerComposeGroup() {
  const services = [
    { label: "Nginx", icon: <NginxIcon className="h-5 w-5" /> },
    { label: "Laravel", icon: <TechGlyph name="Laravel" className="h-5 w-5" /> },
    { label: "MySQL", icon: <MySqlIcon className="h-5 w-5" /> },
  ];
  return (
    <li className="rounded-2xl border-2 border-dashed border-line/80 bg-canvas/60 p-4">
      <p className="mb-3 flex items-center justify-center gap-2 text-center text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-muted">
        <TechGlyph name="Docker" className="h-4 w-4" />
        Docker Compose
      </p>
      <div className="grid gap-3 sm:grid-cols-3">
        {services.map((s) => (
          <div
            key={s.label}
            className="flex flex-col items-center gap-2 rounded-xl border border-line bg-surface px-3 py-3.5 text-center"
          >
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-gold-wash text-gold-deep">
              {s.icon}
            </span>
            <span className="text-[0.85rem] font-semibold text-ink">{s.label}</span>
          </div>
        ))}
      </div>
    </li>
  );
}

/* -------------------------------- cards ----------------------------------- */

const componentCards: { title: string; icon: React.ReactNode; text: string }[] = [
  {
    title: "Git",
    icon: <TechGlyph name="Git" className="h-5 w-5" />,
    text: "Stores and versions the application source code.",
  },
  {
    title: "Ansible",
    icon: <TechGlyph name="Ansible" className="h-5 w-5" />,
    text: "Automates the preparation of the cloud server and reduces repetitive manual configuration.",
  },
  {
    title: "AWS EC2",
    icon: <ServerIcon className="h-5 w-5" />,
    text: "Provides the virtual cloud server on which the application runs.",
  },
  {
    title: "Docker Compose",
    icon: <TechGlyph name="Docker" className="h-5 w-5" />,
    text: "Defines and starts the Laravel, MySQL and Nginx containers consistently.",
  },
  {
    title: "Nginx",
    icon: <NginxIcon className="h-5 w-5" />,
    text: "Receives web requests and forwards them to the Laravel application.",
  },
  {
    title: "Laravel",
    icon: <TechGlyph name="Laravel" className="h-5 w-5" />,
    text: "Contains the application's business and web logic.",
  },
  {
    title: "MySQL",
    icon: <MySqlIcon className="h-5 w-5" />,
    text: "Stores the application's relational data.",
  },
  {
    title: "Amazon S3",
    icon: <BucketIcon className="h-5 w-5" />,
    text: "Stores application files separately from the EC2 server.",
  },
  {
    title: "Security Groups",
    icon: <ShieldIcon className="h-5 w-5" />,
    text: "Restrict which network traffic is allowed to reach the infrastructure.",
  },
  {
    title: "Load Balancer",
    icon: <LoadBalancerIcon className="h-5 w-5" />,
    text: "Provides a traffic-routing layer and prepares the architecture for future scaling and higher availability.",
  },
];

/* -------------------------------- main ------------------------------------ */

/**
 * Coded (HTML/CSS/SVG) architecture diagram for the Cloud Infrastructure case
 * study. Uses the project's real components — no external diagram image and
 * no fabricated AWS console screenshot.
 */
export function AwsArchitectureDiagram({ tint }: { tint: string }) {
  return (
    <section aria-labelledby="aws-diagram-heading" className="scroll-mt-24">
      <h2
        id="aws-diagram-heading"
        className="font-display text-[1.6rem] font-bold tracking-[-0.01em] text-ink"
      >
        Architecture diagram
      </h2>
      <p className="mt-3 max-w-xl text-[1.02rem] leading-relaxed text-muted">
        A simplified view of how the Laravel application moves from source
        control to a running cloud service.
      </p>

      <div className="mt-8 overflow-x-auto rounded-card border border-line bg-surface p-5 sm:p-8 lg:p-10">
        <ol className="mx-auto flex max-w-xl flex-col">
          <FlowNode icon={<DeveloperIcon className="h-5 w-5" />} title="Developer" />
          <Connector />
          <FlowNode
            icon={<TechGlyph name="Git" className="h-5 w-5" />}
            title="Git repository"
            subtitle="Source-code versioning"
          />
          <Connector />
          <FlowNode
            icon={<TechGlyph name="Ansible" className="h-5 w-5" />}
            title="Ansible automation"
            subtitle="Server preparation & configuration"
          />
          <Connector />
          <FlowNode
            icon={<LoadBalancerIcon className="h-5 w-5" />}
            title="Load Balancer"
            subtitle="Traffic-routing layer, ready to scale"
          />
          <Connector dashed />

          {/* Security group boundary */}
          <li
            className="relative rounded-[26px] border-2 border-dashed p-4 sm:p-5"
            style={{ borderColor: `${tint}55` }}
          >
            <span
              className="absolute -top-3 left-5 inline-flex items-center gap-1.5 rounded-full bg-surface px-2.5 py-0.5 text-[0.68rem] font-semibold uppercase tracking-[0.12em]"
              style={{ color: tint }}
            >
              <ShieldIcon className="h-3.5 w-3.5" />
              Security group boundary
            </span>
            <ol className="mt-2 flex flex-col">
              <FlowNode
                icon={<ServerIcon className="h-5 w-5" />}
                title="AWS EC2"
                subtitle="Virtual cloud server"
              />
              <Connector />
              <DockerComposeGroup />
            </ol>
          </li>

          <Connector />
          <FlowNode
            icon={<BucketIcon className="h-5 w-5" />}
            title="Amazon S3"
            subtitle="File storage, separate from EC2"
          />
        </ol>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {componentCards.map((c) => (
          <div
            key={c.title}
            className="rounded-card border border-line bg-surface p-5 shadow-card"
          >
            <div className="flex items-center gap-3">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-gold-wash text-gold-deep">
                {c.icon}
              </span>
              <h3 className="font-display text-[1rem] font-bold text-ink">
                {c.title}
              </h3>
            </div>
            <p className="mt-3 text-[0.92rem] leading-relaxed text-muted">
              {c.text}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
