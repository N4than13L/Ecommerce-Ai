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
 * ProductCard — catalog card with an image placeholder, name and price.
 *
 * Dependencies: react-router-dom, @/components/ui/badge, @/lib/money,
 * @/lib/product, @/types. Receives all data via props and uses no global
 * state, so it can be copied on its own. The card links to
 * `/product/:slug`; replace the `Link` with an `<a>` if you do not use
 * React Router. It is also its own container-query context, so the inner
 * padding tightens when the card sits in a very narrow column.
 */
interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const price = getStartingPrice(product);
  const inStock = isInStock(product);
  const imageLabel = product.images[0] ?? "[FOTO: product]";

  return (
    <article className="@container flex h-full flex-col overflow-hidden rounded-xl border bg-card text-card-foreground transition-colors hover:border-ring/60">
      <Link
        to={`/product/${product.slug}`}
        className="flex h-full flex-col rounded-xl"
      >
        <div
          role="img"
          aria-label={`[FOTO: ${product.name}]`}
          className="flex aspect-[4/3] w-full items-center justify-center bg-muted p-3 text-center text-sm text-muted-foreground @min-[13rem]:p-4"
        >
          {imageLabel}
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
