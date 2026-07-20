/**
 * Idempotent content rewrite: patches all seven projects by slug with the new
 * first-person case-study structure (Overview, My goal, The problem, What I
 * built, How it works, Technical approach, Main challenges, What I learned,
 * Current status), and creates the "Aya Portfolio" project if it doesn't
 * exist yet.
 *
 * Explicitly preserved and NEVER touched by this script:
 *   coverImage, gallery, liveUrl, repositoryUrl, discordUrl, socialLinks,
 *   displayOrder, projectNumber, featured, status, slug, nextProject
 * (for documents that already exist — these are only set once, at creation
 * time, for a brand-new document such as Aya Portfolio).
 *
 * The old `purpose` and `results` fields are superseded by this structure
 * (their content now lives in "goals"/"problem" and "currentStatus") and are
 * explicitly cleared via `.unset()` so no stale legacy text lingers, even
 * though the fields remain in the schema for compatibility.
 *
 * Safe to run multiple times: documents are looked up and patched by their
 * stable `project-<slug>` id, so re-running only re-applies the same content
 * (no duplicates, no new documents for slugs that already exist).
 *
 * Usage:
 *   1. Put a temporary SANITY_API_WRITE_TOKEN (Editor) in .env.local
 *   2. npm run enrich-project-content
 *   3. Remove SANITY_API_WRITE_TOKEN from .env.local afterwards.
 */
import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { createClient } from "@sanity/client";
import { localProjects, type LocalProject } from "../data/projects";

// --- minimal .env.local loader (standalone scripts don't get Next's env) ---
function loadEnv() {
  const file = join(process.cwd(), ".env.local");
  if (!existsSync(file)) return;
  for (const line of readFileSync(file, "utf8").split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (m && !process.env[m[1]]) {
      process.env[m[1]] = m[2].replace(/^["']|["']$/g, "");
    }
  }
}
loadEnv();

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const token = process.env.SANITY_API_WRITE_TOKEN;

if (!projectId || !token) {
  console.error(
    "\n✗ Missing config. Set NEXT_PUBLIC_SANITY_PROJECT_ID and SANITY_API_WRITE_TOKEN in .env.local\n",
  );
  process.exit(1);
}

const client = createClient({
  projectId,
  dataset,
  apiVersion: "2024-10-01",
  token,
  useCdn: false,
});

let keyCounter = 0;
const key = () => `k${(keyCounter++).toString(36)}${Date.now().toString(36)}`;

/**
 * Converts the plain-string local content format into Portable Text blocks.
 * Blank lines separate chunks; lines starting with "- " or "* " become
 * consecutive `listItem: "bullet"` blocks (rendered as one <ul> by
 * components/case-study/RichText.tsx), everything else becomes a paragraph.
 */
function toBlocks(text?: string): Record<string, unknown>[] | undefined {
  if (!text?.trim()) return undefined;
  const blocks: Record<string, unknown>[] = [];

  for (const chunk of text.split(/\n\n+/)) {
    const lines = chunk
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean);
    if (!lines.length) continue;

    let currentList: string[] | null = null;
    let currentPara: string[] = [];

    const flushPara = () => {
      if (currentPara.length) {
        blocks.push({
          _type: "block",
          _key: key(),
          style: "normal",
          markDefs: [],
          children: [{ _type: "span", _key: key(), text: currentPara.join(" "), marks: [] }],
        });
        currentPara = [];
      }
    };
    const flushList = () => {
      if (currentList) {
        for (const item of currentList) {
          blocks.push({
            _type: "block",
            _key: key(),
            style: "normal",
            listItem: "bullet",
            level: 1,
            markDefs: [],
            children: [{ _type: "span", _key: key(), text: item, marks: [] }],
          });
        }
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

  return blocks.length ? blocks : undefined;
}

/** New case-study structure + light metadata. Never includes cover/gallery/links/order. */
function contentPatch(p: LocalProject) {
  return {
    title: p.title,
    shortTitle: p.shortTitle,
    shortDescription: p.shortDescription,
    technologies: p.technologies,
    year: p.year,
    type: p.type,
    role: p.role,
    teamType: p.teamType,
    accentColor: p.tint,
    localFallbackCover: p.localCover,
    overview: toBlocks(p.overview),
    goals: toBlocks(p.goals),
    problem: toBlocks(p.problem),
    solution: toBlocks(p.solution),
    developmentProcess: toBlocks(p.developmentProcess),
    architecture: toBlocks(p.architecture),
    mainFeatures: p.mainFeatures,
    featuresLabel: p.featuresLabel,
    challenges: toBlocks(p.challenges),
    lessonsLearned: toBlocks(p.lessonsLearned),
    currentStatus: toBlocks(p.currentStatus),
  };
}

/** Legacy fields superseded by the new structure — always cleared. */
const LEGACY_FIELDS_TO_CLEAR = ["purpose", "results"];

/** Full document — used ONLY to create a brand-new project (e.g. Aya Portfolio). */
function fullDocFor(p: LocalProject) {
  const live = p.links.find((l) => l.type === "live");
  const repo = p.links.find((l) => l.type === "github");
  const discord = p.links.find((l) => l.type === "discord");
  const socialLinks = p.links
    .filter((l) => !["live", "github", "discord"].includes(l.type))
    .map((l) => ({ _type: "externalLink", _key: key(), ...l }));

  return {
    _id: `project-${p.slug}`,
    _type: "project",
    slug: { _type: "slug", current: p.slug },
    status: p.status,
    featured: p.featured ?? false,
    displayOrder: p.displayOrder,
    projectNumber: p.projectNumber,
    liveUrl: live?.url,
    repositoryUrl: repo?.url,
    discordUrl: discord?.url,
    socialLinks,
    nextProject: p.nextProjectSlug
      ? { _type: "reference", _ref: `project-${p.nextProjectSlug}`, _weak: true }
      : undefined,
    ...contentPatch(p),
  };
}

async function run() {
  console.log(
    `\nRewriting case-study content for ${localProjects.length} projects → ${projectId}/${dataset}\n`,
  );
  let created = 0;
  let updated = 0;

  for (const p of localProjects) {
    const id = `project-${p.slug}`;
    const existing = await client.fetch(`*[_id == $id][0]._id`, { id });

    if (!existing) {
      await client.createIfNotExists(fullDocFor(p) as never);
      console.log(`  ✓ create  ${p.slug}  (new project — full document created)`);
      created++;
      continue;
    }

    await client
      .patch(id)
      .set(contentPatch(p))
      .unset(LEGACY_FIELDS_TO_CLEAR)
      .commit({ autoGenerateArrayKeys: true });
    console.log(`  ✓ update  ${p.slug}  (content rewritten; cover/gallery/links/order untouched)`);
    updated++;
  }

  console.log(`\nDone. Created ${created} new project(s), content-rewritten ${updated}.\n`);
  console.log("Remove SANITY_API_WRITE_TOKEN from .env.local now.\n");
}

run().catch((err) => {
  console.error("\n✗ Enrich failed:", err.message || err);
  process.exit(1);
});
