import { useState } from "react";

import { cn } from "@/lib/utils";

interface ProductImageProps {
  alt: string;
  label?: string;
  /** Image URL. Falls back to the label marker when missing or broken. */
  src?: string;
  className?: string;
}

/**
 * Product photography with a marker fallback. The image loads lazily and
 * keeps a stable aspect ratio through the caller's classes.
 */
export function ProductImage({
  alt,
  label,
  src,
  className,
}: ProductImageProps) {
  const [failed, setFailed] = useState(false);
  const imageUrl =
    src !== undefined && /^https?:\/\//.test(src) && !failed ? src : undefined;
  const marker =
    label !== undefined && !/^https?:\/\//.test(label)
      ? label
      : "[FOTO: product]";

  return (
    <div
      className={cn(
        "relative flex items-center justify-center overflow-hidden bg-muted",
        className,
        imageUrl === undefined
          ? "p-4 text-center text-sm text-muted-foreground"
          : "border-0",
      )}
    >
      {imageUrl === undefined ? (
        marker
      ) : (
        <img
          src={imageUrl}
          alt={alt}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover"
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}
