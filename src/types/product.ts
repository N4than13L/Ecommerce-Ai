import type { Money } from "./money";

export interface Category {
  readonly id: string;
  readonly name: string;
  readonly slug: string;
  readonly description?: string;
  /** Image URL or a placeholder marker such as "[FOTO: category]". */
  readonly image?: string;
}

export interface Variant {
  readonly id: string;
  readonly sku: string;
  readonly title: string;
  readonly price: Money;
  /** Optional original price, used to show a discount. */
  readonly compareAtPrice?: Money;
  readonly stock: number;
  /** Variant options keyed by option name, e.g. { size: "M", color: "Black" }. */
  readonly options: Readonly<Record<string, string>>;
}

export interface Product {
  readonly id: string;
  readonly slug: string;
  readonly name: string;
  readonly description: string;
  readonly categoryId: string;
  /** Image URLs or placeholder markers such as "[FOTO: product]". */
  readonly images: readonly string[];
  readonly variants: readonly Variant[];
  readonly tags?: readonly string[];
  /** Whether the product is highlighted on the home page. */
  readonly featured?: boolean;
  /** ISO 8601 date string. */
  readonly createdAt: string;
}
