/**
 * Scoped, idempotent content patch for the TerraMind AI project ONLY.
 *
 * Unlike enrichProjectContent.ts (which iterates every project), this script
 * touches exactly one Sanity document — project-terramind-ai — and never
 * issues a patch request for any other project. This guarantees the other
 * six projects are not modified, not even with a same-value no-op patch.
 *
 * Explicitly preserved and NEVER touched:
 *   coverImage, gallery, liveUrl, repositoryUrl, discordUrl, socialLinks,
 *   displayOrder, projectNumber, featured, status, slug, nextProject
 *
 * The legacy `purpose`/`results` fields are cleared (superseded by
 * "My goal"/"The problem" and "Current status"), consistent with the rest
 * of the portfolio's content model.
 *
 * Safe to run multiple times — re-running re-applies the same content patch
 * to the same document id, no duplicates.
 *
 * Usage:
 *   1. Put a temporary SANITY_API_WRITE_TOKEN (Editor) in .env.local
 *   2. npm run enrich-terramind
 *   3. Remove SANITY_API_WRITE_TOKEN from .env.local afterwards.
 */
import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { createClient } from "@sanity/client";
import { localProjects, type LocalProject } from "../data/projects";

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

const LEGACY_FIELDS_TO_CLEAR = ["purpose", "results"];

async function run() {
  const p = localProjects.find((proj) => proj.slug === "terramind-ai");
  if (!p) {
    console.error('\n✗ "terramind-ai" not found in data/projects.ts\n');
    process.exit(1);
  }

  const id = `project-${p!.slug}`;
  console.log(`\nPatching ONLY ${id} → ${projectId}/${dataset}\n`);

  const existing = await client.fetch(`*[_id == $id][0]._id`, { id });
  if (!existing) {
    console.error(
      `\n✗ ${id} does not exist in Sanity. Refusing to create it here — this script only patches an existing TerraMind document.\n`,
    );
    process.exit(1);
  }

  await client
    .patch(id)
    .set(contentPatch(p!))
    .unset(LEGACY_FIELDS_TO_CLEAR)
    .commit({ autoGenerateArrayKeys: true });

  console.log(`  ✓ update  ${p!.slug}  (content rewritten; cover/gallery/links/order untouched)`);
  console.log(`\nDone. No other project documents were touched.\n`);
  console.log("Remove SANITY_API_WRITE_TOKEN from .env.local now.\n");
}

run().catch((err) => {
  console.error("\n✗ Enrich failed:", err.message || err);
  process.exit(1);
});
