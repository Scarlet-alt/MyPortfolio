import { defineField, defineType } from "sanity";
import { ImageIcon } from "@sanity/icons";

const LAYOUTS = [
  { title: "Full bleed", value: "full" },
  { title: "Wide", value: "wide" },
  { title: "Contained", value: "contained" },
  { title: "Portrait", value: "portrait" },
  { title: "Split — text left", value: "split-left" },
  { title: "Split — text right", value: "split-right" },
  { title: "Sticky (image sticks, text scrolls)", value: "sticky" },
  { title: "Comparison (two images)", value: "comparison" },
  { title: "Device frame", value: "device" },
  { title: "Browser frame", value: "browser" },
  { title: "Grid", value: "grid" },
];

const BACKGROUNDS = [
  { title: "None", value: "none" },
  { title: "Light", value: "light" },
  { title: "Warm", value: "warm" },
  { title: "Dark", value: "dark" },
  { title: "Project accent", value: "project-accent" },
];

/** A single managed gallery image with layout + caption + alt. */
export const galleryImage = defineType({
  name: "galleryImage",
  title: "Gallery image",
  type: "object",
  icon: ImageIcon,
  fields: [
    defineField({
      name: "image",
      title: "Image",
      type: "image",
      options: { hotspot: true },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "alt",
      title: "Alt text",
      type: "string",
      description: "Describe the image for screen readers.",
      validation: (r) => r.required(),
    }),
    defineField({ name: "caption", title: "Caption", type: "string" }),
    defineField({
      name: "layout",
      title: "Layout",
      type: "string",
      initialValue: "wide",
      options: { list: LAYOUTS, layout: "dropdown" },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "backgroundStyle",
      title: "Background style",
      type: "string",
      initialValue: "none",
      options: { list: BACKGROUNDS, layout: "dropdown" },
    }),
    // Fields for the "comparison" layout
    defineField({
      name: "compareImage",
      title: "Comparison image (second)",
      type: "image",
      options: { hotspot: true },
      hidden: ({ parent }) => parent?.layout !== "comparison",
    }),
    defineField({
      name: "compareLabelA",
      title: "Comparison label A",
      type: "string",
      hidden: ({ parent }) => parent?.layout !== "comparison",
    }),
    defineField({
      name: "compareLabelB",
      title: "Comparison label B",
      type: "string",
      hidden: ({ parent }) => parent?.layout !== "comparison",
    }),
  ],
  preview: {
    select: { title: "caption", subtitle: "layout", media: "image" },
    prepare({ title, subtitle, media }) {
      return { title: title || "Gallery image", subtitle, media };
    },
  },
});
