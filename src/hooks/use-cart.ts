import { createContext, useContext } from "react";

import type { CartState } from "@/lib/cart/cart-reducer";
import type { CartItem, Money } from "@/types";

export interface CartContextValue {
  state: CartState;
  itemCount: number;
  subtotal: Money;
  addItem: (item: CartItem) => void;
  removeItem: (variantId: string) => void;
  setQuantity: (variantId: string, quantity: number) => void;
  clearCart: () => void;
}

export const CartContext = createContext<CartContextValue | null>(null);

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (context === null) {
    throw new Error("useCart must be used inside a CartProvider");
  }
  return context;
}
