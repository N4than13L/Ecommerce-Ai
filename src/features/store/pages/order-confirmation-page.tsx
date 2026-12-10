import { useState } from "react";
import { Link, useParams } from "react-router-dom";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { StateMessage } from "@/components/common/state-message";
import { useOrder } from "@/hooks/use-order";
import { usePageMeta } from "@/hooks/use-page-meta";
import { formatDate } from "@/lib/format";
import { formatMoney } from "@/lib/money";

export function OrderConfirmationPage() {
  const { id } = useParams<{ id: string }>();
  const [reloadKey, setReloadKey] = useState(0);
  const state = useOrder(id ?? "", reloadKey);
  const order = state.status === "success" ? state.data : null;

  usePageMeta({
    title:
      order === null ? "Order — Cobalt Row" : `Order ${order.number} — Cobalt Row`,
    description: "Demo order confirmation. No payment was processed.",
  });

  if (state.status === "loading") {
    return (
      <div className="mx-auto w-full max-w-4xl space-y-4 px-4 py-12 sm:px-6 lg:px-8">
        <Skeleton className="h-32 w-full rounded-xl" />
        <Skeleton className="h-48 w-full rounded-xl" />
      </div>
    );
  }

  if (state.status === "error") {
    return (
      <div className="mx-auto w-full max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
        <StateMessage
          tone="error"
          titleAs="h1"
          title="Could not load the order"
          description={state.message}
          action={
            <Button
              type="button"
              variant="outline"
              className="h-11 px-5"
              onClick={() => setReloadKey((value) => value + 1)}
            >
              Try again
            </Button>
          }
        />
      </div>
    );
  }

  if (order === null) {
    return (
      <div className="mx-auto w-full max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
        <StateMessage
          titleAs="h1"
          title="Order not found"
          description="This demo order does not exist in this browser session."
          action={
            <Button asChild className="h-11 px-5">
              <Link to="/products">Continue shopping</Link>
            </Button>
          }
        />
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="rounded-xl border bg-muted/40 p-6">
        <p className="text-sm font-medium text-muted-foreground">
          Demo order confirmed
        </p>
        <h1 className="mt-2 text-page-title font-semibold tracking-tight">
          Thank you for your demo order
        </h1>
        <p className="mt-2 text-muted-foreground">
          This is a simulated order. No payment was processed.
        </p>
      </div>

      <div className="mt-8 grid gap-8 md:grid-cols-[1fr_320px]">
        <section aria-labelledby="order-items-heading">
          <h2 id="order-items-heading" className="text-lg font-semibold">
            Items
          </h2>
          <ul className="mt-4 divide-y">
            {order.items.map((item) => (
              <li
                key={item.variantId}
                className="flex items-start justify-between gap-4 py-3"
              >
                <div>
                  <p className="font-medium">{item.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {item.variantTitle} · Qty {item.quantity}
                  </p>
                </div>
                <p className="font-medium tabular-nums">
                  {formatMoney(item.total)}
                </p>
              </li>
            ))}
          </ul>

          <h2 className="mt-8 text-lg font-semibold">Shipping address</h2>
          <address className="mt-2 text-sm text-muted-foreground not-italic">
            <p>{order.shippingAddress.fullName}</p>
            <p>{order.shippingAddress.line1}</p>
            {order.shippingAddress.line2 !== undefined ? (
              <p>{order.shippingAddress.line2}</p>
            ) : null}
            <p>
              {order.shippingAddress.city}
              {order.shippingAddress.region !== undefined
                ? `, ${order.shippingAddress.region}`
                : ""}{" "}
              {order.shippingAddress.postalCode}
            </p>
            <p>{order.shippingAddress.country}</p>
          </address>
        </section>

        <aside className="rounded-xl border bg-card p-4 text-card-foreground">
          <h2 className="text-lg font-semibold">Order details</h2>

          <dl className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between gap-4">
              <dt className="text-muted-foreground">Order</dt>
              <dd>{order.number}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-muted-foreground">Date</dt>
              <dd>{formatDate(order.createdAt)}</dd>
            </div>
            <div className="flex items-center justify-between gap-4">
              <dt className="text-muted-foreground">Status</dt>
              <dd>
                <Badge variant="secondary" className="capitalize">
                  {order.status}
                </Badge>
              </dd>
            </div>
            <div className="flex items-center justify-between gap-4">
              <dt className="text-muted-foreground">Payment</dt>
              <dd>
                <Badge variant="outline" className="capitalize">
                  {order.paymentStatus} (simulated)
                </Badge>
              </dd>
            </div>
          </dl>

          <Separator className="my-4" />

          <dl className="space-y-2 text-sm">
            <div className="flex justify-between gap-4">
              <dt className="text-muted-foreground">Subtotal</dt>
              <dd>{formatMoney(order.subtotal)}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-muted-foreground">Shipping</dt>
              <dd>
                {order.shipping.amount === 0
                  ? "Free"
                  : formatMoney(order.shipping)}
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-muted-foreground">Tax</dt>
              <dd>{formatMoney(order.tax)}</dd>
            </div>
            {order.discount.amount > 0 ? (
              <div className="flex justify-between gap-4">
                <dt className="text-muted-foreground">Discount</dt>
                <dd>-{formatMoney(order.discount)}</dd>
              </div>
            ) : null}
          </dl>

          <Separator className="my-4" />

          <div className="flex justify-between gap-4 font-semibold">
            <span>Total</span>
            <span>{formatMoney(order.total)}</span>
          </div>
        </aside>
      </div>

      <div className="mt-8">
        <Button asChild className="h-11 px-5">
          <Link to="/products">Continue shopping</Link>
        </Button>
      </div>
    </div>
  );
}
