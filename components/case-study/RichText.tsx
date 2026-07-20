import { PortableText, type PortableTextComponents } from "next-sanity";
import type { RichText as RichTextValue } from "@/types/project";

const components: PortableTextComponents = {
  block: {
    normal: ({ children }) => (
      <p className="text-[1.05rem] leading-[1.75] text-muted">{children}</p>
    ),
    h3: ({ children }) => (
      <h3 className="font-display text-[1.4rem] font-bold tracking-[-0.01em] text-ink">
        {children}
      </h3>
    ),
    h4: ({ children }) => (
      <h4 className="font-display text-[1.15rem] font-bold text-ink">{children}</h4>
    ),
    blockquote: ({ children }) => (
      <blockquote className="border-l-2 border-gold pl-5 text-[1.1rem] italic leading-relaxed text-ink/80">
        {children}
      </blockquote>
    ),
  },
  list: {
    bullet: ({ children }) => (
      <ul className="space-y-2 text-[1.05rem] leading-relaxed text-muted">
        {children}
      </ul>
    ),
    number: ({ children }) => (
      <ol className="list-decimal space-y-2 pl-5 text-[1.05rem] leading-relaxed text-muted">
        {children}
      </ol>
    ),
  },
  listItem: {
    bullet: ({ children }) => (
      <li className="flex gap-3">
        <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" aria-hidden />
        <span>{children}</span>
      </li>
    ),
    number: ({ children }) => <li>{children}</li>,
  },
  marks: {
    strong: ({ children }) => <strong className="font-semibold text-ink">{children}</strong>,
    em: ({ children }) => <em>{children}</em>,
    link: ({ value, children }) => (
      <a
        href={value?.href}
        target="_blank"
        rel="noopener noreferrer"
        className="font-medium text-gold-deep underline underline-offset-2"
      >
        {children}
      </a>
    ),
  },
};

/** True when a rich-text value has renderable content. */
export function hasRichText(value: RichTextValue): boolean {
  if (!value) return false;
  if (typeof value === "string") return value.trim().length > 0;
  return Array.isArray(value) && value.length > 0;
}

type StringBlock = { type: "p"; text: string } | { type: "ul"; items: string[] };

/**
 * Parses a plain-string value (the local-fallback content format) into
 * paragraph/bullet-list blocks. Lines starting with "- " or "* " become a
 * bullet list; any other consecutive lines are joined into one paragraph.
 * Blank lines separate chunks, so an "intro line + list" or "list + trailing
 * paragraph" within one chunk both render correctly.
 */
function parseStringBlocks(value: string): StringBlock[] {
  const blocks: StringBlock[] = [];

  for (const chunk of value.split(/\n\n+/)) {
    const lines = chunk
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean);
    if (!lines.length) continue;

    let currentList: string[] | null = null;
    let currentPara: string[] = [];

    const flushPara = () => {
      if (currentPara.length) {
        blocks.push({ type: "p", text: currentPara.join(" ") });
        currentPara = [];
      }
    };
    const flushList = () => {
      if (currentList) {
        blocks.push({ type: "ul", items: currentList });
        currentList = null;
      }
    };

    for (const line of lines) {
      const m = line.match(/^[-*]\s+(.*)$/);
      if (m) {
        flushPara();
        (currentList ??= []).push(m[1]);
      } else {
        flushList();
        currentPara.push(line);
      }
    }
    flushPara();
    flushList();
  }

  return blocks;
}

export function RichText({ value }: { value: RichTextValue }) {
  if (!hasRichText(value)) return null;

  if (typeof value === "string") {
    return (
      <div className="space-y-4">
        {parseStringBlocks(value).map((block, i) =>
          block.type === "ul" ? (
            <ul key={i} className="space-y-2 text-[1.05rem] leading-relaxed text-muted">
              {block.items.map((item, j) => (
                <li key={j} className="flex gap-3">
                  <span
                    className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold"
                    aria-hidden
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p key={i} className="text-[1.05rem] leading-[1.75] text-muted">
              {block.text}
            </p>
          ),
        )}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <PortableText value={value as never[]} components={components} />
    </div>
  );
}
