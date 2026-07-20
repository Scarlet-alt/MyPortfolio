import imageUrlBuilder from "@sanity/image-url";
import type { SanityImageSource } from "@sanity/image-url/lib/types/types";
import { dataset, projectId } from "../env";

// Built lazily so we never construct a builder with an empty/placeholder
// project id. urlForImage is only reached when Sanity is configured (the
// public client is null otherwise), so projectId is always present here.
let cached: ReturnType<typeof imageUrlBuilder> | null = null;

function getBuilder() {
  if (!projectId) {
    throw new Error(
      "urlForImage called without NEXT_PUBLIC_SANITY_PROJECT_ID configured.",
    );
  }
  if (!cached) cached = imageUrlBuilder({ projectId, dataset });
  return cached;
}

export function urlForImage(source: SanityImageSource) {
  return getBuilder().image(source).auto("format").fit("max");
}
