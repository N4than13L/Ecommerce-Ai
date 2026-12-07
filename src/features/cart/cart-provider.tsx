import { useCallback, useEffect, useMemo, useReducer, useState } from "react";
import type { ReactNode } from "react";

import { CartContext } from "@/hooks/use-cart";
import { cartReducer, initialCartState } from "@/lib/cart/cart-reducer";
import { loadCart, saveCart } from "@/lib/cart/cart-storage";
import { calculateSubtotal } from "@/lib/money";
import type { CartItem } from "@/types";

interface CartProviderProps {
  children: ReactNode;
}

export function CartProvider({ children }: CartProviderProps) {
  const [state, dispatch] = useReducer(cartReducer, null, () => {
    return loadCart() ?? initialCartState;
  });
  const [announcement, setAnnouncement] = useState("");

  useEffect(() => {
    saveCart(state);
  }, [state]);

  const addItem = useCallback((item: CartItem) => {
    dispatch({ type: "add", item });
    setAnnouncement(`${item.name} added to cart.`);
  }, []);

  const removeItem = useCallback((variantId: string) => {
    dispatch({ type: "remove", variantId });
    setAnnouncement("Item removed from cart.");
  }, []);

  const setQuantity = useCallback((variantId: string, quantity: number) => {
    dispatch({ type: "setQuantity", variantId, quantity });
    setAnnouncement(
      quantity <= 0
        ? "Item removed from cart."
        : `Quantity updated to ${quantity}.`,
    );
  }, []);

  const clearCart = useCallback(() => {
    dispatch({ type: "clear" });
    setAnnouncement("Cart cleared.");
  }, []);

  const itemCount = state.items.reduce(
    (total, item) => total + item.quantity,
    0,
  );
  const subtotal = calculateSubtotal(state.items, state.currency);

  const value = useMemo(
    () => ({
      state,
      itemCount,
      subtotal,
      addItem,
      removeItem,
      setQuantity,
      clearCart,
    }),
    [state, itemCount, subtotal, addItem, removeItem, setQuantity, clearCart],
  );

  return (
    <CartContext.Provider value={value}>
      {children}
      <p className="sr-only" aria-live="polite">
        {announcement}
      </p>
    </CartContext.Provider>
  );
}
