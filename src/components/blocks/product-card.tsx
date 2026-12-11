import { useState } from "react";
import { Link } from "react-router-dom";

import { Badge } from "@/components/ui/badge";
import { isImageSource } from "@/lib/image";
import { formatMoney } from "@/lib/money";
import {
  getCompareAtPrice,
  getStartingPrice,
  hasMultipleVariants,
  isInStock,
} from "@/lib/product";
import type { Product } from "@/types";

/**
 * ProductCard — catalog card with an image, name and price.
 *
 * Dependencies: react, react-router-dom, @/components/ui/badge, @/lib/money,
 * @/lib/product, @/types. Receives all data via props and uses no global
 * state, so it can be copied on its own. The card links to
 * `/product/:slug`; replace the `Link` with an `<a>` if you do not use
 * React Router. It is also its own container-query context, so the inner
 * padding tightens when the card sits in a very narrow column.
 *
 * The first image is rendered when it is an `http(s)` URL or a root-relative
 * path served from `public/`; a `[FOTO: ...]` marker is shown otherwise, and
 * also if the image fails to load. Pass `showDiscount` to cross out the
 * original price when the product is on sale.
 */
interface ProductCardProps {
  product: Product;
  /** Shows the original price, crossed out, when the product is on sale. */
  showDiscount?: boolean;
}

export function ProductCard({
  product,
  showDiscount = false,
}: ProductCardProps) {
  const price = getStartingPrice(product);
  const compareAtPrice = showDiscount ? getCompareAtPrice(product) : undefined;
  const inStock = isInStock(product);
  const [imageFailed, setImageFailed] = useState(false);
  const image = product.images[0];
  const hasImage = isImageSource(image);
  const imageUrl = hasImage && !imageFailed ? image : undefined;
  const markerLabel = hasImage
    ? `[FOTO: ${product.name}]`
    : (image ?? "[FOTO: product]");

  return (
    <article className="@container flex h-full flex-col overflow-hidden rounded-xl border bg-card text-card-foreground transition-colors hover:border-ring/60">
      <Link
        to={`/product/${product.slug}`}
        className="flex h-full flex-col rounded-xl"
      >
        <div className="aspect-[4/3] w-full overflow-hidden bg-muted">
          {imageUrl === undefined ? (
            <div
              role="img"
              aria-label={`[FOTO: ${product.name}]`}
              className="flex h-full w-full items-center justify-center p-3 text-center text-sm text-muted-foreground @min-[13rem]:p-4"
            >
              {markerLabel}
            </div>
          ) : (
            <img
              src={imageUrl}
              alt={product.name}
              width={640}
              height={480}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
              onError={() => setImageFailed(true)}
            />
          )}
        </div>
        <div className="flex flex-1 flex-col gap-1 p-3 @min-[13rem]:p-4">
          <h3 className="leading-snug font-medium">{product.name}</h3>
          <div className="mt-auto flex items-center justify-between gap-2 pt-2">
            <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
              <p className="text-sm text-muted-foreground">
                {hasMultipleVariants(product) ? "From " : ""}
                {formatMoney(price)}
              </p>
              {compareAtPrice !== undefined ? (
                <p className="text-xs text-muted-foreground line-through">
                  <span className="sr-only">Was </span>
                  {formatMoney(compareAtPrice)}
                </p>
              ) : null}
            </div>
            {!inStock ? <Badge variant="secondary">Out of stock</Badge> : null}
          </div>
        </div>
      </Link>
    </article>
  );
}
