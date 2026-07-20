"use client";

import Image from "next/image";
import { useState } from "react";
import type { ReactNode } from "react";

type ProfileImageProps = {
  src: string;
  alt: string;
  fallback: ReactNode;
  sizes: string;
  objectPosition?: string;
  priority?: boolean;
};

/**
 * Renders a real photo via next/image, but shows the provided fallback
 * (e.g. the "AB" monogram) if the file is absent or fails to load.
 * The parent element supplies the shape (rounded/aspect + overflow-hidden)
 * and must be positioned, since the image uses `fill`.
 */
export function ProfileImage({
  src,
  alt,
  fallback,
  sizes,
  objectPosition = "center",
  priority = false,
}: ProfileImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) return <>{fallback}</>;

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      onError={() => setFailed(true)}
      style={{ objectFit: "cover", objectPosition }}
    />
  );
}
