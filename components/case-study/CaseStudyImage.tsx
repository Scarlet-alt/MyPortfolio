import Image from "next/image";
import type { ProjectImage } from "@/types/project";

/**
 * Cover-safe image. Fills its (aspect-ratio) parent, so the parent controls
 * dimensions and there is no layout shift. `fit: contain` for UI screenshots,
 * `cover` for photographic covers.
 */
export function CaseStudyImage({
  image,
  sizes,
  priority = false,
  className = "",
}: {
  image: ProjectImage;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  if (!image?.url) return null;
  const fit = image.fit === "contain" ? "object-contain" : "object-cover";
  return (
    <Image
      src={image.url}
      alt={image.alt || ""}
      fill
      sizes={sizes}
      priority={priority}
      placeholder={image.lqip ? "blur" : undefined}
      blurDataURL={image.lqip}
      className={`${fit} ${className}`}
    />
  );
}
