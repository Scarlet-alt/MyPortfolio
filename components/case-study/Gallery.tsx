import type { GalleryItem, BackgroundStyle } from "@/types/project";
import { Reveal } from "@/components/Reveal";
import { CaseStudyImage } from "./CaseStudyImage";
import { ComparisonSlider } from "./ComparisonSlider";

/* --------------------------- background handling -------------------------- */

function bgClass(style: BackgroundStyle): string {
  switch (style) {
    case "light":
      return "bg-[#F3F1EB]";
    case "warm":
      return "bg-gold-wash/60";
    case "dark":
      return "bg-ink";
    default:
      return "";
  }
}

function captionClass(style: BackgroundStyle): string {
  return style === "dark" ? "text-canvas/65" : "text-muted";
}

function Caption({
  text,
  style,
  align = "center",
}: {
  text?: string;
  style: BackgroundStyle;
  align?: "center" | "left";
}) {
  if (!text) return null;
  return (
    <figcaption
      className={`mt-4 text-[0.9rem] leading-relaxed ${captionClass(style)} ${
        align === "center" ? "text-center" : ""
      }`}
    >
      {text}
    </figcaption>
  );
}

/* -------------------------------- frames --------------------------------- */

function BrowserFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="overflow-hidden rounded-[14px] border border-line bg-surface shadow-card">
      <div className="flex items-center gap-1.5 border-b border-line bg-canvas px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-[#E5867F]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#E8C36B]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#8DC08A]" />
        <span className="ml-3 h-4 flex-1 rounded-full bg-line/70" />
      </div>
      {children}
    </div>
  );
}

function DeviceFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto w-full max-w-[300px] rounded-[36px] border-[6px] border-ink bg-ink p-1.5 shadow-soft">
      <div className="relative overflow-hidden rounded-[28px] bg-surface">
        {children}
      </div>
    </div>
  );
}

/* ------------------------------- one block ------------------------------- */

function GalleryBlock({ item, tint }: { item: GalleryItem; tint: string }) {
  const { image, caption, layout, backgroundStyle } = item;
  const accentStyle =
    backgroundStyle === "project-accent"
      ? { backgroundColor: `${tint}14` }
      : undefined;
  const sectionBg = bgClass(backgroundStyle);
  const wide = "mx-auto max-w-[1120px] px-5 sm:px-8";
  const narrow = "mx-auto max-w-[880px] px-5 sm:px-8";

  const wrap = (inner: React.ReactNode, pad = "py-10 sm:py-14") => (
    <div className={`${sectionBg}`} style={accentStyle}>
      <Reveal className={pad}>{inner}</Reveal>
    </div>
  );

  switch (layout) {
    case "full":
      return wrap(
        <figure className="px-0">
          <div className="relative aspect-[16/9] w-full overflow-hidden">
            <CaseStudyImage image={image} sizes="100vw" />
          </div>
          <div className={narrow}>
            <Caption text={caption} style={backgroundStyle} />
          </div>
        </figure>,
        "py-0",
      );

    case "portrait":
      return wrap(
        <figure className="mx-auto max-w-[520px] px-5">
          <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[16px] border border-line bg-surface">
            <CaseStudyImage image={image} sizes="(min-width:640px) 520px, 100vw" />
          </div>
          <Caption text={caption} style={backgroundStyle} />
        </figure>,
      );

    case "device":
      return wrap(
        <figure className={narrow}>
          <DeviceFrame>
            <div className="relative aspect-[9/19]">
              <CaseStudyImage image={image} sizes="300px" />
            </div>
          </DeviceFrame>
          <Caption text={caption} style={backgroundStyle} />
        </figure>,
      );

    case "browser":
      return wrap(
        <figure className={wide}>
          <BrowserFrame>
            <div className="relative aspect-[16/10]">
              <CaseStudyImage image={image} sizes="(min-width:1200px) 1120px, 100vw" />
            </div>
          </BrowserFrame>
          <Caption text={caption} style={backgroundStyle} />
        </figure>,
      );

    case "comparison":
      return wrap(
        <figure className={wide}>
          {item.compareImage ? (
            <ComparisonSlider
              a={image}
              b={item.compareImage}
              labelA={item.compareLabelA}
              labelB={item.compareLabelB}
            />
          ) : (
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[16px] border border-line">
              <CaseStudyImage image={image} sizes="(min-width:1200px) 1120px, 100vw" />
            </div>
          )}
          <Caption text={caption} style={backgroundStyle} />
        </figure>,
      );

    case "split-left":
    case "split-right": {
      const textRight = layout === "split-left";
      return wrap(
        <div
          className={`${wide} grid items-center gap-8 lg:grid-cols-2 lg:gap-12`}
        >
          <div
            className={`relative aspect-[4/3] overflow-hidden rounded-[16px] border border-line bg-surface ${
              textRight ? "" : "lg:order-2"
            }`}
          >
            <CaseStudyImage image={image} sizes="(min-width:1024px) 520px, 100vw" />
          </div>
          <div className={textRight ? "" : "lg:order-1"}>
            {caption && (
              <p
                className={`text-[1.05rem] leading-relaxed ${captionClass(
                  backgroundStyle,
                )}`}
              >
                {caption}
              </p>
            )}
          </div>
        </div>,
      );
    }

    case "sticky":
      return (
        <div className={sectionBg} style={accentStyle}>
          <div className={`${wide} grid gap-8 py-10 sm:py-14 lg:grid-cols-2 lg:gap-12`}>
            <div className="lg:sticky lg:top-24 lg:self-start">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[16px] border border-line bg-surface">
                <CaseStudyImage image={image} sizes="(min-width:1024px) 520px, 100vw" />
              </div>
            </div>
            <div className="flex min-h-[40vh] flex-col justify-center lg:min-h-[70vh]">
              {caption && (
                <Reveal>
                  <p
                    className={`text-[1.15rem] leading-[1.8] ${captionClass(
                      backgroundStyle,
                    )}`}
                  >
                    {caption}
                  </p>
                </Reveal>
              )}
            </div>
          </div>
        </div>
      );

    case "contained":
      return wrap(
        <figure className={narrow}>
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[16px] border border-line bg-surface">
            <CaseStudyImage image={image} sizes="(min-width:900px) 880px, 100vw" />
          </div>
          <Caption text={caption} style={backgroundStyle} />
        </figure>,
      );

    case "wide":
    default:
      return wrap(
        <figure className={wide}>
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[16px] border border-line bg-surface">
            <CaseStudyImage image={image} sizes="(min-width:1200px) 1120px, 100vw" />
          </div>
          <Caption text={caption} style={backgroundStyle} />
        </figure>,
      );
  }
}

/* -------------------------------- gallery -------------------------------- */

/** Groups consecutive `grid` items into one responsive, scroll-snap-friendly grid. */
export function Gallery({
  items,
  tint,
}: {
  items: GalleryItem[];
  tint: string;
}) {
  if (!items?.length) return null;

  const blocks: React.ReactNode[] = [];
  let i = 0;
  while (i < items.length) {
    const item = items[i];
    if (item.layout === "grid") {
      const run: GalleryItem[] = [];
      while (i < items.length && items[i].layout === "grid") {
        run.push(items[i]);
        i++;
      }
      blocks.push(
        <div key={`grid-${i}`} className={bgClass(run[0].backgroundStyle)}>
          <Reveal className="mx-auto max-w-[1120px] px-5 py-10 sm:px-8 sm:py-14">
            <div className="-mx-1 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible md:grid-cols-3">
              {run.map((g, gi) => (
                <figure
                  key={gi}
                  className="w-[80%] shrink-0 snap-center sm:w-auto"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[14px] border border-line bg-surface">
                    <CaseStudyImage
                      image={g.image}
                      sizes="(min-width:768px) 360px, 80vw"
                    />
                  </div>
                  <Caption text={g.caption} style={g.backgroundStyle} />
                </figure>
              ))}
            </div>
          </Reveal>
        </div>,
      );
    } else {
      blocks.push(<GalleryBlock key={i} item={item} tint={tint} />);
      i++;
    }
  }

  return <div className="mt-4">{blocks}</div>;
}
