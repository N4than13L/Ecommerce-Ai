import type { CartItem } from "@/types";

import { MAX_ITEM_QUANTITY, STORE_CURRENCY } from "@/lib/store-config";

export interface CartState {
  readonly items: readonly CartItem[];
  readonly currency: string;
}

export const initialCartState: CartState = {
  items: [],
  currency: STORE_CURRENCY,
};

export type CartAction =
  | { type: "add"; item: CartItem }
  | { type: "remove"; variantId: string }
  | { type: "setQuantity"; variantId: string; quantity: number }
  | { type: "clear" };

function clampQuantity(quantity: number): number {
  return Math.min(Math.max(Math.trunc(quantity), 1), MAX_ITEM_QUANTITY);
}

/** Pure cart reducer. Exported so it can be unit tested without React. */
export function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "add": {
      if (action.item.unitPrice.currency !== state.currency) {
        return state;
      }

      const quantity = clampQuantity(action.item.quantity);
      const existing = state.items.find(
        (item) => item.variantId === action.item.variantId,
      );

      if (existing === undefined) {
        return {
          ...state,
          items: [...state.items, { ...action.item, quantity }],
        };
      }

      return {
        ...state,
        items: state.items.map((item) =>
          item.variantId === action.item.variantId
            ? { ...item, quantity: clampQuantity(item.quantity + quantity) }
            : item,
        ),
      };
    }
    case "remove":
      return {
        ...state,
        items: state.items.filter(
          (item) => item.variantId !== action.variantId,
        ),
      };
    case "setQuantity": {
      if (action.quantity <= 0) {
        return {
          ...state,
          items: state.items.filter(
            (item) => item.variantId !== action.variantId,
          ),
        };
      }

      const quantity = clampQuantity(action.quantity);
      return {
        ...state,
        items: state.items.map((item) =>
          item.variantId === action.variantId ? { ...item, quantity } : item,
        ),
      };
    }
    case "clear":
      return { ...state, items: [] };
  }
}
