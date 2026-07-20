"use client";

/**
 * Sanity Studio configuration, mounted at /studio.
 * Authentication and permissions are handled entirely by Sanity — there is no
 * custom auth in this project.
 */
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { schemaTypes } from "./sanity/schemaTypes";
import { apiVersion, dataset, projectId } from "./sanity/env";

export default defineConfig({
  name: "aya-scarlet-portfolio",
  title: "AYA. SCARLET — Content",
  basePath: "/studio",
  // projectId comes from NEXT_PUBLIC_SANITY_PROJECT_ID. When it is empty the
  // Studio route renders a "configure your project id" screen instead of
  // mounting the Studio, so we never connect to a bogus/other project.
  projectId,
  dataset,
  schema: { types: schemaTypes },
  plugins: [structureTool(), visionTool({ defaultApiVersion: apiVersion })],
});
