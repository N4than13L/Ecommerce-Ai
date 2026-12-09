import { useState } from "react";
import { Link } from "react-router-dom";

import { Badge } from "@/components/ui/badge";
import { formatMoney } from "@/lib/money";
import {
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
 * The first image is rendered when it is an `http(s)` URL; a `[FOTO: ...]`
 * marker is shown otherwise, and also if the image fails to load.
 */
interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const price = getStartingPrice(product);
  const inStock = isInStock(product);
  const [imageFailed, setImageFailed] = useState(false);
  const image = product.images[0];
  const isRemoteImage = image !== undefined && /^https?:\/\//.test(image);
  const imageUrl = isRemoteImage && !imageFailed ? image : undefined;
  const markerLabel = isRemoteImage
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
            <p className="text-sm text-muted-foreground">
              {hasMultipleVariants(product) ? "From " : ""}
              {formatMoney(price)}
            </p>
            {!inStock ? <Badge variant="secondary">Out of stock</Badge> : null}
          </div>
        </div>
      </Link>
    </article>
  );
}
