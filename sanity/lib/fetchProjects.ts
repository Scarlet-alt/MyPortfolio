import "server-only";
import { client } from "./client";
import { urlForImage } from "./image";
import {
  projectsQuery,
  projectBySlugQuery,
  projectSlugsQuery,
} from "./queries";
import { publicAssetExists } from "@/lib/publicAsset";
import { localProjects, type LocalProject } from "@/data/projects";
import type {
  ProjectSummary,
  ProjectDetail,
  ProjectImage,
  ExternalLink,
  GalleryItem,
  ExternalLinkType,
} from "@/types/project";

const REVALIDATE = 30;

/** Preserve the approved card colours for known slugs after migration. */
function stylingForSlug(slug: string, accentColor?: string) {
  const local = localProjects.find((p) => p.slug === slug);
  return {
    accent: local?.accent ?? "from-[#F6E7C1] via-[#FBF3DE] to-[#FDF8EC]",
    tint: accentColor || local?.tint || "#E0A526",
  };
}

/* ----------------------------- local fallback ---------------------------- */

function localCover(p: LocalProject): ProjectImage | null {
  if (!publicAssetExists(p.localCover)) return null;
  return { url: p.localCover, alt: `${p.shortTitle} cover`, fit: "cover" };
}

function localToSummary(p: LocalProject): ProjectSummary {
  return {
    slug: p.slug,
    title: p.title,
    shortTitle: p.shortTitle,
    shortDescription: p.shortDescription,
    technologies: p.technologies,
    status: p.status,
    featured: p.featured,
    displayOrder: p.displayOrder,
    projectNumber: p.projectNumber,
    accent: p.accent,
    tint: p.tint,
    cover: localCover(p),
    links: p.links as ExternalLink[],
    hasDetail: true,
  };
}

function localToDetail(p: LocalProject): ProjectDetail {
  return {
    ...localToSummary(p),
    year: p.year,
    type: p.type,
    role: p.role,
    teamType: p.teamType,
    overview: p.overview,
    purpose: p.purpose,
    problem: p.problem,
    goals: p.goals,
    solution: p.solution,
    developmentProcess: p.developmentProcess,
    architecture: p.architecture,
    mainFeatures: p.mainFeatures,
    featuresLabel: p.featuresLabel,
    challenges: p.challenges,
    lessonsLearned: p.lessonsLearned,
    results: p.results,
    currentStatus: p.currentStatus,
    gallery: [],
    nextProjectSlug: p.nextProjectSlug,
  };
}

/* ------------------------------ sanity → ui ------------------------------ */

/* eslint-disable @typescript-eslint/no-explicit-any */

function sanityImage(
  img: any,
  alt: string,
  fit: "contain" | "cover",
): ProjectImage | null {
  if (!img?.asset) return null;
  const dim = img.dimensions;
  return {
    url: urlForImage(img).width(1800).url(),
    alt,
    width: dim?.width,
    height: dim?.height,
    lqip: img.lqip,
    fit,
  };
}

function resolveCover(doc: any): ProjectImage | null {
  const uploaded = sanityImage(
    doc.coverImage,
    doc.coverImageAlt || `${doc.title} cover`,
    "cover",
  );
  if (uploaded) return uploaded;
  if (doc.localFallbackCover && publicAssetExists(doc.localFallbackCover)) {
    return {
      url: doc.localFallbackCover,
      alt: doc.coverImageAlt || `${doc.title} cover`,
      fit: "cover",
    };
  }
  return null;
}

function buildLinks(doc: any): ExternalLink[] {
  const links: ExternalLink[] = [];
  if (doc.liveUrl)
    links.push({ label: "Visit website", url: doc.liveUrl, type: "live" });
  if (doc.repositoryUrl)
    links.push({
      label: "View repository",
      url: doc.repositoryUrl,
      type: "github",
    });
  if (doc.discordUrl)
    links.push({ label: "Join Discord", url: doc.discordUrl, type: "discord" });
  for (const l of doc.socialLinks || []) {
    if (l?.url && l?.label)
      links.push({
        label: l.label,
        url: l.url,
        type: (l.type as ExternalLinkType) || "other",
      });
  }
  return links;
}

function sanityToSummary(doc: any): ProjectSummary {
  const styling = stylingForSlug(doc.slug, doc.accentColor);
  return {
    slug: doc.slug,
    title: doc.title,
    shortTitle: doc.shortTitle,
    shortDescription: doc.shortDescription || "",
    technologies: doc.technologies || [],
    status: doc.status,
    featured: doc.featured,
    displayOrder: doc.displayOrder ?? 999,
    projectNumber: doc.projectNumber,
    accent: styling.accent,
    tint: styling.tint,
    cover: resolveCover(doc),
    links: buildLinks(doc),
    hasDetail: true,
  };
}

function sanityGallery(doc: any): GalleryItem[] {
  return (doc.gallery || [])
    .filter((g: any) => g?.image?.asset)
    .map((g: any) => ({
      image: sanityImage(g.image, g.alt || "", "contain")!,
      caption: g.caption,
      layout: g.layout || "wide",
      backgroundStyle: g.backgroundStyle || "none",
      compareImage: sanityImage(g.compareImage, g.alt || "", "contain") || undefined,
      compareLabelA: g.compareLabelA,
      compareLabelB: g.compareLabelB,
    }));
}

function sanityToDetail(doc: any): ProjectDetail {
  return {
    ...sanityToSummary(doc),
    year: doc.year,
    type: doc.type,
    role: doc.role,
    teamType: doc.teamType,
    overview: doc.overview,
    purpose: doc.purpose,
    problem: doc.problem,
    goals: doc.goals,
    solution: doc.solution,
    developmentProcess: doc.developmentProcess,
    architecture: doc.architecture,
    mainFeatures: doc.mainFeatures,
    featuresLabel: doc.featuresLabel,
    challenges: doc.challenges,
    lessonsLearned: doc.lessonsLearned,
    results: doc.results,
    currentStatus: doc.currentStatus,
    gallery: sanityGallery(doc),
    nextProjectSlug: doc.nextProjectSlug,
  };
}

/* -------------------------------- public -------------------------------- */

export async function getProjectSummaries(): Promise<ProjectSummary[]> {
  const fallback = () =>
    [...localProjects]
      .sort((a, b) => a.displayOrder - b.displayOrder)
      .map(localToSummary);

  if (!client) return fallback();
  try {
    const docs = await client.fetch(
      projectsQuery,
      {},
      { next: { revalidate: REVALIDATE, tags: ["project"] } },
    );
    if (!Array.isArray(docs) || docs.length === 0) return fallback();
    return docs.map(sanityToSummary);
  } catch (err) {
    console.error("[sanity] getProjectSummaries failed, using local data:", err);
    return fallback();
  }
}

export async function getProjectDetail(
  slug: string,
): Promise<ProjectDetail | null> {
  const local = localProjects.find((p) => p.slug === slug);
  const fallback = () => (local ? localToDetail(local) : null);

  if (!client) return fallback();
  try {
    const doc = await client.fetch(
      projectBySlugQuery,
      { slug },
      { next: { revalidate: REVALIDATE, tags: ["project", `project:${slug}`] } },
    );
    if (!doc) return fallback();
    return sanityToDetail(doc);
  } catch (err) {
    console.error(`[sanity] getProjectDetail(${slug}) failed, using local:`, err);
    return fallback();
  }
}

export async function getAllProjectSlugs(): Promise<string[]> {
  const localSlugs = localProjects.map((p) => p.slug);
  if (!client) return localSlugs;
  try {
    const slugs = await client.fetch(
      projectSlugsQuery,
      {},
      { next: { revalidate: REVALIDATE, tags: ["project"] } },
    );
    if (!Array.isArray(slugs) || slugs.length === 0) return localSlugs;
    // union so local detail pages remain reachable during migration
    return Array.from(new Set([...slugs, ...localSlugs]));
  } catch {
    return localSlugs;
  }
}
