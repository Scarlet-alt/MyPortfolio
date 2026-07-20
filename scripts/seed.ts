/**
 * One-time migration: creates the six initial Sanity `project` documents from
 * the local project data. Idempotent — uses a stable _id per slug and
 * `createIfNotExists`, so running it again will NOT overwrite existing docs.
 *
 * Usage:
 *   1. Put NEXT_PUBLIC_SANITY_PROJECT_ID, NEXT_PUBLIC_SANITY_DATASET and a
 *      temporary SANITY_API_WRITE_TOKEN (Editor) in .env.local
 *   2. npm run seed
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

function toBlocks(text?: string) {
  if (!text?.trim()) return undefined;
  return text
    .split(/\n\n+/)
    .filter((p) => p.trim())
    .map((p) => ({
      _type: "block",
      _key: key(),
      style: "normal",
      markDefs: [],
      children: [{ _type: "span", _key: key(), text: p.trim(), marks: [] }],
    }));
}

function socialLinks(p: LocalProject) {
  // liveUrl/repositoryUrl/discordUrl are dedicated fields; everything else
  // becomes a generic external link.
  return p.links
    .filter((l) => !["live", "github", "discord"].includes(l.type))
    .map((l) => ({ _type: "externalLink", _key: key(), ...l }));
}

function docFor(p: LocalProject) {
  const live = p.links.find((l) => l.type === "live");
  const repo = p.links.find((l) => l.type === "github");
  const discord = p.links.find((l) => l.type === "discord");
  return {
    _id: `project-${p.slug}`,
    _type: "project",
    title: p.title,
    shortTitle: p.shortTitle,
    slug: { _type: "slug", current: p.slug },
    shortDescription: p.shortDescription,
    technologies: p.technologies,
    status: p.status,
    featured: p.featured ?? false,
    displayOrder: p.displayOrder,
    projectNumber: p.projectNumber,
    year: p.year,
    type: p.type,
    role: p.role,
    teamType: p.teamType,
    accentColor: p.tint,
    liveUrl: live?.url,
    repositoryUrl: repo?.url,
    discordUrl: discord?.url,
    socialLinks: socialLinks(p),
    localFallbackCover: p.localCover,
    overview: toBlocks(p.overview),
    purpose: toBlocks(p.purpose),
    problem: toBlocks(p.problem),
    goals: toBlocks(p.goals),
    solution: toBlocks(p.solution),
    developmentProcess: toBlocks(p.developmentProcess),
    architecture: toBlocks(p.architecture),
    mainFeatures: p.mainFeatures,
    challenges: toBlocks(p.challenges),
    lessonsLearned: toBlocks(p.lessonsLearned),
    results: toBlocks(p.results),
    currentStatus: toBlocks(p.currentStatus),
    nextProject: p.nextProjectSlug
      ? { _type: "reference", _ref: `project-${p.nextProjectSlug}`, _weak: true }
      : undefined,
  };
}

async function run() {
  console.log(`\nSeeding ${localProjects.length} projects → ${projectId}/${dataset}\n`);
  let created = 0;
  let skipped = 0;
  for (const p of localProjects) {
    const existing = await client.fetch(
      `*[_type == "project" && slug.current == $slug][0]._id`,
      { slug: p.slug },
    );
    if (existing) {
      console.log(`  • skip  ${p.slug} (already exists: ${existing})`);
      skipped++;
      continue;
    }
    await client.createIfNotExists(docFor(p) as never);
    console.log(`  ✓ create ${p.slug}`);
    created++;
  }
  console.log(`\nDone. Created ${created}, skipped ${skipped}.\n`);
  console.log("Remove SANITY_API_WRITE_TOKEN from .env.local now.\n");
}

run().catch((err) => {
  console.error("\n✗ Seed failed:", err.message || err);
  process.exit(1);
});
