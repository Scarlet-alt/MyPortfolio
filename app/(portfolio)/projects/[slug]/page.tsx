import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudy } from "@/components/case-study/CaseStudy";
import {
  getProjectDetail,
  getProjectSummaries,
  getAllProjectSlugs,
} from "@/sanity/lib/fetchProjects";

export const revalidate = 30;

export async function generateStaticParams() {
  const slugs = await getAllProjectSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectDetail(slug);
  if (!project) return { title: "Project — Aya Benohoud" };
  return {
    title: `${project.shortTitle || project.title} — Aya Benohoud`,
    description: project.shortDescription,
    openGraph: {
      title: project.title,
      description: project.shortDescription,
      images: project.cover?.url ? [{ url: project.cover.url }] : undefined,
    },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getProjectDetail(slug);
  if (!project) notFound();

  // Resolve the "next project": explicit reference, else the next in order.
  const summaries = await getProjectSummaries();
  let next: (typeof summaries)[number] | null = null;
  if (project.nextProjectSlug) {
    next = summaries.find((p) => p.slug === project.nextProjectSlug) ?? null;
  }
  if (!next && summaries.length > 1) {
    const idx = summaries.findIndex((p) => p.slug === slug);
    next = summaries[(idx + 1) % summaries.length] ?? null;
    if (next?.slug === slug) next = null;
  }

  return <CaseStudy project={project} nextProject={next} />;
}
