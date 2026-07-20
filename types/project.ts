/**
 * Normalized project shape consumed by the UI. Both the Sanity fetch layer
 * and the local fallback data produce these exact shapes, so components never
 * need to know where the content came from.
 */

export type ExternalLinkType =
  | "live"
  | "github"
  | "discord"
  | "video"
  | "social"
  | "documentation"
  | "other";

export type ExternalLink = {
  label: string;
  url: string;
  type: ExternalLinkType;
};

export type GalleryLayout =
  | "full"
  | "wide"
  | "contained"
  | "portrait"
  | "split-left"
  | "split-right"
  | "sticky"
  | "comparison"
  | "device"
  | "browser"
  | "grid";

export type BackgroundStyle = "none" | "light" | "warm" | "dark" | "project-accent";

export type ProjectImage = {
  url: string | null;
  alt: string;
  /** intrinsic dimensions when known (Sanity provides these) */
  width?: number;
  height?: number;
  /** low-quality blur placeholder data URL when available */
  lqip?: string;
  /** object-fit hint: "contain" for UI screenshots, "cover" for photos */
  fit?: "contain" | "cover";
};

export type GalleryItem = {
  image: ProjectImage;
  caption?: string;
  layout: GalleryLayout;
  backgroundStyle: BackgroundStyle;
  /** second image, used by the "comparison" layout */
  compareImage?: ProjectImage;
  compareLabelA?: string;
  compareLabelB?: string;
};

/** Rich text is stored as Portable Text (array of blocks) or plain string fallback. */
export type RichText = unknown[] | string | null | undefined;

/** Card-level fields used by the homepage Projects section. */
export type ProjectSummary = {
  slug: string;
  title: string;
  shortTitle?: string;
  shortDescription: string;
  technologies: string[];
  status?: string;
  featured?: boolean;
  displayOrder: number;
  projectNumber?: number;
  /** monogram fallback styling (kept from the approved card design) */
  accent: string;
  tint: string;
  /** resolved cover: admin (Sanity) → local cover.png → null (monogram) */
  cover: ProjectImage | null;
  /** external links (first "live" is highlighted on the card) */
  links: ExternalLink[];
  /** whether a detail page should be linked (always true here) */
  hasDetail: boolean;
};

/** Full case-study content for a project detail page. */
export type ProjectDetail = ProjectSummary & {
  year?: string;
  type?: string;
  role?: string;
  teamType?: string;
  overview?: RichText;
  purpose?: RichText;
  problem?: RichText;
  goals?: RichText;
  solution?: RichText;
  developmentProcess?: RichText;
  architecture?: RichText;
  mainFeatures?: string[];
  /** Optional custom heading for the features list, e.g. "Planned areas". */
  featuresLabel?: string;
  challenges?: RichText;
  lessonsLearned?: RichText;
  results?: RichText;
  currentStatus?: RichText;
  gallery: GalleryItem[];
  nextProjectSlug?: string;
};
