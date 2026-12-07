import type { CartItem, Money } from "@/types";

import type { CartState } from "./cart-reducer";

const STORAGE_KEY = "cart";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isMoney(value: unknown): value is Money {
  return (
    isRecord(value) &&
    typeof value.amount === "number" &&
    Number.isInteger(value.amount) &&
    typeof value.currency === "string"
  );
}

function isCartItem(value: unknown): value is CartItem {
  return (
    isRecord(value) &&
    typeof value.productId === "string" &&
    typeof value.productSlug === "string" &&
    typeof value.variantId === "string" &&
    typeof value.name === "string" &&
    typeof value.variantTitle === "string" &&
    (value.image === undefined || typeof value.image === "string") &&
    isMoney(value.unitPrice) &&
    typeof value.quantity === "number" &&
    Number.isInteger(value.quantity) &&
    value.quantity > 0
  );
}

function isCartState(value: unknown): value is CartState {
  return (
    isRecord(value) &&
    typeof value.currency === "string" &&
    Array.isArray(value.items) &&
    value.items.every((item: unknown) => isCartItem(item))
  );
}

/** Reads the cart from localStorage. Returns null when missing or invalid. */
export function loadCart(): CartState | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === null) {
      return null;
    }
    const parsed: unknown = JSON.parse(raw);
    return isCartState(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

/** Persists the cart. Storage failures are ignored on purpose. */
export function saveCart(state: CartState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // The app keeps working with in-memory state.
  }
}
