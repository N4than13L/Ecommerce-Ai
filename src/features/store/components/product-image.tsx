import { cn } from "@/lib/utils";

interface ProductImageProps {
  alt: string;
  label?: string;
  className?: string;
}

/**
 * Placeholder for product photography. Replace it with an optimized <img>
 * (width, height, loading="lazy" and a real alt) when you add real images.
 */
export function ProductImage({ alt, label, className }: ProductImageProps) {
  return (
    <div
      role="img"
      aria-label={alt}
      className={cn(
        "flex items-center justify-center bg-muted p-4 text-center text-sm text-muted-foreground",
        className,
      )}
    >
      {label ?? "[FOTO: product]"}
    </div>
  );
}
