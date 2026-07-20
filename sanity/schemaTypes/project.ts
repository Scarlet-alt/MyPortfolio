import { defineArrayMember, defineField, defineType } from "sanity";
import { RocketIcon } from "@sanity/icons";

const richText = (name: string, title: string, group = "content") =>
  defineField({
    name,
    title,
    group,
    type: "array",
    of: [
      defineArrayMember({
        type: "block",
        styles: [
          { title: "Normal", value: "normal" },
          { title: "Heading", value: "h3" },
          { title: "Subheading", value: "h4" },
          { title: "Quote", value: "blockquote" },
        ],
        lists: [
          { title: "Bullet", value: "bullet" },
          { title: "Numbered", value: "number" },
        ],
      }),
    ],
  });

export const project = defineType({
  name: "project",
  title: "Project",
  type: "document",
  icon: RocketIcon,
  groups: [
    { name: "main", title: "Main", default: true },
    { name: "links", title: "Links" },
    { name: "media", title: "Cover & gallery" },
    { name: "content", title: "Case study" },
    { name: "meta", title: "Ordering" },
  ],
  fields: [
    // --- Main ---
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      group: "main",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "shortTitle",
      title: "Short title",
      type: "string",
      group: "main",
      description: "Compact name used on cards.",
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      group: "main",
      options: { source: "shortTitle", maxLength: 96 },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "shortDescription",
      title: "Short description",
      type: "text",
      rows: 3,
      group: "main",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "technologies",
      title: "Technologies",
      type: "array",
      group: "main",
      of: [defineArrayMember({ type: "string" })],
      options: { layout: "tags" },
    }),
    defineField({
      name: "year",
      title: "Year",
      type: "string",
      group: "main",
    }),
    defineField({
      name: "type",
      title: "Type",
      type: "string",
      group: "main",
    }),
    defineField({
      name: "status",
      title: "Status",
      type: "string",
      group: "main",
      description: "e.g. Live, Active development, In development.",
    }),
    defineField({
      name: "role",
      title: "Role",
      type: "string",
      group: "main",
    }),
    defineField({
      name: "teamType",
      title: "Team type",
      type: "string",
      group: "main",
    }),
    defineField({
      name: "accentColor",
      title: "Accent color (hex)",
      type: "string",
      group: "main",
      description: "Optional. e.g. #E0A526 — used for the monogram fallback.",
    }),

    // --- Links ---
    defineField({
      name: "liveUrl",
      title: "Live URL",
      type: "url",
      group: "links",
    }),
    defineField({
      name: "repositoryUrl",
      title: "Repository URL",
      type: "url",
      group: "links",
    }),
    defineField({
      name: "discordUrl",
      title: "Discord URL",
      type: "url",
      group: "links",
    }),
    defineField({
      name: "socialLinks",
      title: "Additional links",
      type: "array",
      group: "links",
      of: [defineArrayMember({ type: "externalLink" })],
    }),

    // --- Media ---
    defineField({
      name: "coverImage",
      title: "Cover image",
      type: "image",
      group: "media",
      options: { hotspot: true },
      description: "Overrides the local cover.png fallback when set.",
    }),
    defineField({
      name: "coverImageAlt",
      title: "Cover alt text",
      type: "string",
      group: "media",
    }),
    defineField({
      name: "localFallbackCover",
      title: "Local fallback cover path",
      type: "string",
      group: "media",
      readOnly: true,
      description:
        "Path to the local cover.png used when no cover image is uploaded.",
    }),
    defineField({
      name: "gallery",
      title: "Gallery",
      type: "array",
      group: "media",
      of: [defineArrayMember({ type: "galleryImage" })],
    }),

    // --- Case study (rich text; empty sections are hidden on the site) ---
    richText("overview", "Overview (introductory paragraph)"),
    richText("goals", "My goal"),
    richText("problem", "The problem"),
    richText("solution", "What I built"),
    richText("developmentProcess", "How it works"),
    richText("architecture", "Technical approach"),
    // "purpose" and "results" are kept in the schema for compatibility but are
    // no longer rendered on the site — superseded by "My goal"/"The problem"
    // and "Current status" respectively.
    richText("purpose", "Why it was built (legacy, unused)"),
    defineField({
      name: "mainFeatures",
      title: "Main features",
      type: "array",
      group: "content",
      of: [defineArrayMember({ type: "string" })],
    }),
    defineField({
      name: "featuresLabel",
      title: "Features section heading",
      type: "string",
      group: "content",
      description:
        'Optional custom heading for the features list, e.g. "Planned features" for an in-progress project. Defaults to "Main features".',
    }),
    richText("challenges", "Main challenges"),
    richText("lessonsLearned", "What I learned"),
    richText("results", "Results (legacy, unused)"),
    richText("currentStatus", "Current status"),

    // --- Ordering ---
    defineField({
      name: "featured",
      title: "Featured",
      type: "boolean",
      group: "meta",
      initialValue: false,
    }),
    defineField({
      name: "projectNumber",
      title: "Project number",
      type: "number",
      group: "meta",
    }),
    defineField({
      name: "displayOrder",
      title: "Display order",
      type: "number",
      group: "meta",
      description: "Lower numbers appear first on the homepage.",
    }),
    defineField({
      name: "nextProject",
      title: "Next project",
      type: "reference",
      group: "meta",
      to: [{ type: "project" }],
    }),
  ],
  orderings: [
    {
      title: "Display order",
      name: "displayOrderAsc",
      by: [{ field: "displayOrder", direction: "asc" }],
    },
  ],
  preview: {
    select: {
      title: "title",
      subtitle: "status",
      media: "coverImage",
      order: "displayOrder",
    },
    prepare({ title, subtitle, media, order }) {
      return {
        title,
        subtitle: [order != null ? `#${order}` : null, subtitle]
          .filter(Boolean)
          .join(" · "),
        media,
      };
    },
  },
});
