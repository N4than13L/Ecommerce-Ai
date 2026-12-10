import type { Money, Product, Variant } from "@/types";

import { zeroMoney } from "./money";

/** Lowest variant price, used for "from" prices in listings. */
export function getStartingPrice(product: Product): Money {
  if (product.variants.length === 0) {
    return zeroMoney("USD");
  }
  const [first, ...rest] = product.variants;
  return rest.reduce(
    (lowest, variant) =>
      variant.price.amount < lowest.amount ? variant.price : lowest,
    first.price,
  );
}

export function getTotalStock(product: Product): number {
  return product.variants.reduce((total, variant) => total + variant.stock, 0);
}

export function isInStock(product: Product): boolean {
  return getTotalStock(product) > 0;
}

export function hasMultipleVariants(product: Product): boolean {
  return product.variants.length > 1;
}

/**
 * Original price of the cheapest variant, when that variant is on sale.
 * Returns undefined when there are no variants or no real discount.
 */
export function getCompareAtPrice(product: Product): Money | undefined {
  const cheapest = product.variants.reduce<Variant | undefined>(
    (lowest, variant) =>
      lowest === undefined || variant.price.amount < lowest.price.amount
        ? variant
        : lowest,
    undefined,
  );
  const compareAtPrice = cheapest?.compareAtPrice;

  if (
    cheapest === undefined ||
    compareAtPrice === undefined ||
    compareAtPrice.amount <= cheapest.price.amount
  ) {
    return undefined;
  }

  return compareAtPrice;
}

/** Whole percentage off the cheapest variant, or null when it is not on sale. */
export function getDiscountPercentage(product: Product): number | null {
  const price = getStartingPrice(product);
  const compareAtPrice = getCompareAtPrice(product);

  if (compareAtPrice === undefined || price.amount <= 0) {
    return null;
  }

  return Math.round((1 - price.amount / compareAtPrice.amount) * 100);
}
