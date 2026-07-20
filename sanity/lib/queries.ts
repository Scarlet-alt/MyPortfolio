import { groq } from "next-sanity";

const imageProjection = `{
  ...,
  "dimensions": asset->metadata.dimensions,
  "lqip": asset->metadata.lqip
}`;

const cardFields = `
  "slug": slug.current,
  title,
  shortTitle,
  shortDescription,
  technologies,
  status,
  featured,
  displayOrder,
  projectNumber,
  accentColor,
  liveUrl,
  repositoryUrl,
  discordUrl,
  socialLinks[]{label, url, type},
  localFallbackCover,
  coverImageAlt,
  coverImage ${imageProjection}
`;

/** Card data for the homepage, published only, ordered. */
export const projectsQuery = groq`
  *[_type == "project" && defined(slug.current)]
  | order(displayOrder asc, projectNumber asc, _createdAt asc) {
    ${cardFields}
  }
`;

/** All slugs for static params. */
export const projectSlugsQuery = groq`
  *[_type == "project" && defined(slug.current)].slug.current
`;

/** Full case study for a single project. */
export const projectBySlugQuery = groq`
  *[_type == "project" && slug.current == $slug][0]{
    ${cardFields},
    year,
    type,
    role,
    teamType,
    overview,
    purpose,
    problem,
    goals,
    solution,
    developmentProcess,
    architecture,
    mainFeatures,
    featuresLabel,
    challenges,
    lessonsLearned,
    results,
    currentStatus,
    gallery[]{
      _key,
      alt,
      caption,
      layout,
      backgroundStyle,
      compareLabelA,
      compareLabelB,
      image ${imageProjection},
      compareImage ${imageProjection}
    },
    "nextProjectSlug": nextProject->slug.current
  }
`;
