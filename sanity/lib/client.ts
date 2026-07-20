import { createClient, type SanityClient } from "next-sanity";
import { apiVersion, dataset, projectId, isSanityConfigured } from "../env";

/**
 * Read-only client for the public site. Published perspective + CDN only.
 * Null when Sanity isn't configured yet, so the fetch layer falls back to
 * local data and the public site keeps working.
 */
export const client: SanityClient | null = isSanityConfigured
  ? createClient({
      projectId,
      dataset,
      apiVersion,
      useCdn: true,
      perspective: "published",
    })
  : null;
