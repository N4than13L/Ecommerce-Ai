import type { Money } from "./money";

export interface CartItem {
  readonly productId: string;
  /** Product slug, used to link back to the product page. */
  readonly productSlug: string;
  readonly variantId: string;
  readonly name: string;
  readonly variantTitle: string;
  /** Image URL or a placeholder marker such as "[FOTO: product]". */
  readonly image?: string;
  /** Price captured when the item was added to the cart. */
  readonly unitPrice: Money;
  readonly quantity: number;
}

export interface Cart {
  readonly items: readonly CartItem[];
  /** ISO 4217 currency code used by every item in the cart. */
  readonly currency: string;
}
