import { useId } from "react";
import type { ReactNode } from "react";

import { Separator } from "@/components/ui/separator";
import { calculateTotals, formatMoney } from "@/lib/money";
import type { CartItem } from "@/types";

/**
 * OrderSummary — subtotal, shipping, sample tax, discount and total.
 *
 * Dependencies: react, @/components/ui/separator, @/lib/money, @/types.
 * Totals come from the pure `calculateTotals` function. The heading id comes
 * from `useId`, so several summaries can share a page. Pass the primary action
 * (for example a checkout button) as children; the block does not navigate.
 */
interface OrderSummaryProps {
  items: readonly CartItem[];
  children?: ReactNode;
}

export function OrderSummary({ items, children }: OrderSummaryProps) {
  const headingId = useId();
  const totals = calculateTotals(items);

  return (
    <section
      aria-labelledby={headingId}
      className="rounded-xl border bg-card p-4 text-card-foreground sm:p-6"
    >
      <h2 id={headingId} className="text-lg font-semibold">
        Order summary
      </h2>

      <dl className="mt-4 space-y-2 text-sm">
        <div className="flex justify-between gap-4">
          <dt className="text-muted-foreground">Subtotal</dt>
          <dd>{formatMoney(totals.subtotal)}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-muted-foreground">Shipping</dt>
          <dd>
            {totals.shipping.amount === 0
              ? "Free"
              : formatMoney(totals.shipping)}
          </dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-muted-foreground">Estimated tax</dt>
          <dd>{formatMoney(totals.tax)}</dd>
        </div>
        {totals.discount.amount > 0 ? (
          <div className="flex justify-between gap-4">
            <dt className="text-muted-foreground">Discount</dt>
            <dd>-{formatMoney(totals.discount)}</dd>
          </div>
        ) : null}
      </dl>

      <Separator className="my-4" />

      <div className="flex justify-between gap-4 text-base font-semibold">
        <span>Total</span>
        <span>{formatMoney(totals.total)}</span>
      </div>

      <p className="mt-3 text-xs text-muted-foreground">
        Sample tax and shipping rates. Replace them with your own rules.
      </p>

      {children !== undefined ? <div className="mt-4">{children}</div> : null}
    </section>
  );
}
