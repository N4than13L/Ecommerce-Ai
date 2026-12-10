import { Link } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { CartLineItem } from "@/components/blocks/cart-line-item";
import { OrderSummary } from "@/components/blocks/order-summary";
import { StateMessage } from "@/components/common/state-message";
import { useCart } from "@/hooks/use-cart";
import { usePageMeta } from "@/hooks/use-page-meta";

export function CartPage() {
  usePageMeta({
    title: "Cart — Cobalt Row",
    description: "Review the items in your demo cart.",
  });

  const { state, itemCount, removeItem, setQuantity, clearCart } = useCart();

  if (state.items.length === 0) {
    return (
      <div className="mx-auto w-full max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
        <h1 className="text-page-title font-semibold tracking-tight">Cart</h1>
        <div className="mt-8">
          <StateMessage
            title="Your cart is empty"
            description="Add some products to see them here."
            action={
              <Button asChild className="h-11 px-5">
                <Link to="/products">Browse products</Link>
              </Button>
            }
          />
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <header>
        <h1 className="text-page-title font-semibold tracking-tight">Cart</h1>
        <p className="mt-2 text-muted-foreground">
          {itemCount} {itemCount === 1 ? "item" : "items"} in your cart.
        </p>
      </header>

      <div className="mt-8 grid gap-8 md:grid-cols-[minmax(0,1fr)_300px] lg:grid-cols-[minmax(0,1fr)_360px]">
        <section aria-label="Cart items">
          <ul>
            {state.items.map((item) => (
              <CartLineItem
                key={item.variantId}
                item={item}
                onQuantityChange={(quantity) =>
                  setQuantity(item.variantId, quantity)
                }
                onRemove={() => removeItem(item.variantId)}
              />
            ))}
          </ul>

          <Button
            type="button"
            variant="ghost"
            className="mt-4 h-11 px-4"
            onClick={clearCart}
          >
            Clear cart
          </Button>
        </section>

        <div className="md:sticky md:top-20 md:self-start">
          <OrderSummary items={state.items}>
            <Button asChild size="lg" className="h-11 w-full">
              <Link to="/checkout">Proceed to checkout</Link>
            </Button>
          </OrderSummary>
        </div>
      </div>
    </div>
  );
}
