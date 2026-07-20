import type { SchemaTypeDefinition } from "sanity";
import { project } from "./project";
import { externalLink } from "./externalLink";
import { galleryImage } from "./galleryImage";

export const schemaTypes: SchemaTypeDefinition[] = [
  project,
  externalLink,
  galleryImage,
];
