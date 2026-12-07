import type { Money, Product } from "@/types";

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
