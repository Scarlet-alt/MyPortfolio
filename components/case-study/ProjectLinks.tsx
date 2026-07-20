import type { ExternalLink, ExternalLinkType } from "@/types/project";
import {
  GithubIcon,
  GlobeIcon,
  DiscordIcon,
  VideoIcon,
  DocIcon,
  LinkedinIcon,
  ExternalLinkIcon,
} from "@/components/icons";

function iconFor(type: ExternalLinkType) {
  switch (type) {
    case "live":
      return GlobeIcon;
    case "github":
      return GithubIcon;
    case "discord":
      return DiscordIcon;
    case "video":
      return VideoIcon;
    case "documentation":
      return DocIcon;
    case "social":
      return LinkedinIcon;
    default:
      return ExternalLinkIcon;
  }
}

export function ProjectLinks({
  links,
  variant = "buttons",
}: {
  links: ExternalLink[];
  variant?: "buttons" | "list";
}) {
  if (!links?.length) return null;

  if (variant === "list") {
    return (
      <ul className="flex flex-col gap-2.5">
        {links.map((link, i) => {
          const Icon = iconFor(link.type);
          return (
            <li key={`${link.url}-${i}`}>
              <a
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${link.label} (opens in a new tab)`}
                className="group inline-flex items-center gap-2 text-[0.95rem] font-medium text-ink transition-colors hover:text-gold-deep"
              >
                <Icon className="h-4 w-4 text-gold-deep" />
                {link.label}
                <ExternalLinkIcon className="h-3.5 w-3.5 text-muted transition-transform group-hover:translate-x-0.5" />
              </a>
            </li>
          );
        })}
      </ul>
    );
  }

  return (
    <div className="flex flex-wrap gap-3">
      {links.map((link, i) => {
        const Icon = iconFor(link.type);
        const primary = link.type === "live";
        return (
          <a
            key={`${link.url}-${i}`}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${link.label} (opens in a new tab)`}
            className={
              primary
                ? "group inline-flex h-11 items-center gap-2 rounded-full bg-ink px-5 text-[0.92rem] font-semibold text-canvas transition-transform duration-200 hover:-translate-y-0.5"
                : "group inline-flex h-11 items-center gap-2 rounded-full border border-line bg-surface px-5 text-[0.92rem] font-semibold text-ink transition-colors duration-200 hover:border-gold hover:bg-gold-wash"
            }
          >
            <Icon className="h-4 w-4" />
            {link.label}
            <ExternalLinkIcon className="h-3.5 w-3.5 opacity-70 transition-transform group-hover:translate-x-0.5" />
          </a>
        );
      })}
    </div>
  );
}
