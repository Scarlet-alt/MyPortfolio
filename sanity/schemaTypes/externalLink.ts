import { defineField, defineType } from "sanity";
import { LinkIcon } from "@sanity/icons";

/** Reusable external link — add any number of live/github/discord/etc. links. */
export const externalLink = defineType({
  name: "externalLink",
  title: "External link",
  type: "object",
  icon: LinkIcon,
  fields: [
    defineField({
      name: "label",
      title: "Label",
      type: "string",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "url",
      title: "URL",
      type: "url",
      validation: (r) =>
        r.required().uri({ scheme: ["http", "https", "mailto"] }),
    }),
    defineField({
      name: "type",
      title: "Type",
      type: "string",
      initialValue: "other",
      options: {
        list: [
          { title: "Live site", value: "live" },
          { title: "GitHub", value: "github" },
          { title: "Discord", value: "discord" },
          { title: "Video", value: "video" },
          { title: "Social", value: "social" },
          { title: "Documentation", value: "documentation" },
          { title: "Other", value: "other" },
        ],
        layout: "dropdown",
      },
      validation: (r) => r.required(),
    }),
  ],
  preview: {
    select: { title: "label", subtitle: "url" },
  },
});
