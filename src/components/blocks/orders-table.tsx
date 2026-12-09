import { Badge } from "@/components/ui/badge";
import { formatShortDate } from "@/lib/format";
import { formatMoney } from "@/lib/money";
import type { Money, OrderStatus, PaymentStatus } from "@/types";

/**
 * OrdersTable — responsive order table: a real table on `md` and up, cards
 * on small screens.
 *
 * Dependencies: @/components/ui/badge, @/lib/format, @/lib/money, @/types.
 * Receives rows via props; no router, no global state. The row type is
 * defined here, so any object with the same fields works.
 */
export interface OrderTableRow {
  readonly id: string;
  readonly number: string;
  readonly customerName: string;
  readonly customerEmail?: string;
  /** ISO 8601 date string. */
  readonly createdAt: string;
  readonly status: OrderStatus;
  readonly paymentStatus: PaymentStatus;
  /** Only the quantity is used to count items. */
  readonly items: readonly { readonly quantity: number }[];
  readonly total: Money;
}

type BadgeVariant = "default" | "secondary" | "destructive" | "outline";

const ORDER_STATUS_VARIANTS: Record<OrderStatus, BadgeVariant> = {
  pending: "outline",
  paid: "secondary",
  processing: "secondary",
  shipped: "default",
  delivered: "default",
  cancelled: "destructive",
  refunded: "destructive",
};

const PAYMENT_STATUS_VARIANTS: Record<PaymentStatus, BadgeVariant> = {
  unpaid: "outline",
  authorized: "secondary",
  paid: "secondary",
  failed: "destructive",
  refunded: "destructive",
};

function OrderStatusBadge({ status }: { status: OrderStatus }) {
  return (
    <Badge variant={ORDER_STATUS_VARIANTS[status]} className="capitalize">
      <span className="sr-only">Order status: </span>
      {status}
    </Badge>
  );
}

function PaymentStatusBadge({ status }: { status: PaymentStatus }) {
  return (
    <Badge variant={PAYMENT_STATUS_VARIANTS[status]} className="capitalize">
      <span className="sr-only">Payment status: </span>
      {status}
    </Badge>
  );
}

interface OrdersTableProps {
  orders: readonly OrderTableRow[];
  caption?: string;
}

function itemCount(order: OrderTableRow): number {
  return order.items.reduce((total, item) => total + item.quantity, 0);
}

export function OrdersTable({
  orders,
  caption = "Sample orders",
}: OrdersTableProps) {
  return (
    <div>
      <table className="hidden w-full text-sm md:table">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className="border-b text-left text-xs tracking-wide text-muted-foreground uppercase">
            <th scope="col" className="py-3 pr-4 font-medium">
              Order
            </th>
            <th scope="col" className="py-3 pr-4 font-medium">
              Customer
            </th>
            <th scope="col" className="py-3 pr-4 font-medium">
              Date
            </th>
            <th scope="col" className="py-3 pr-4 font-medium">
              Status
            </th>
            <th scope="col" className="py-3 pr-4 font-medium">
              Payment
            </th>
            <th scope="col" className="py-3 pr-4 text-right font-medium">
              Items
            </th>
            <th scope="col" className="py-3 text-right font-medium">
              Total
            </th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order.id} className="border-b align-top last:border-b-0">
              <th
                scope="row"
                className="py-3 pr-4 text-left font-medium whitespace-nowrap"
              >
                {order.number}
              </th>
              <td className="py-3 pr-4">
                {order.customerName}
                {order.customerEmail !== undefined ? (
                  <span className="block text-xs text-muted-foreground">
                    {order.customerEmail}
                  </span>
                ) : null}
              </td>
              <td className="py-3 pr-4 whitespace-nowrap text-muted-foreground">
                {formatShortDate(order.createdAt)}
              </td>
              <td className="py-3 pr-4">
                <OrderStatusBadge status={order.status} />
              </td>
              <td className="py-3 pr-4">
                <PaymentStatusBadge status={order.paymentStatus} />
              </td>
              <td className="py-3 pr-4 text-right tabular-nums">
                {itemCount(order)}
              </td>
              <td className="py-3 text-right font-medium tabular-nums">
                {formatMoney(order.total)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <ul className="space-y-3 md:hidden">
        {orders.map((order) => (
          <li
            key={order.id}
            className="rounded-xl border bg-card p-4 text-card-foreground"
          >
            <div className="flex items-baseline justify-between gap-3">
              <p className="font-medium">{order.number}</p>
              <p className="font-semibold tabular-nums">
                {formatMoney(order.total)}
              </p>
            </div>
            <p className="mt-1 text-sm">{order.customerName}</p>
            {order.customerEmail !== undefined ? (
              <p className="text-xs break-all text-muted-foreground">
                {order.customerEmail}
              </p>
            ) : null}
            <p className="text-xs text-muted-foreground">
              {formatShortDate(order.createdAt)} · {itemCount(order)}{" "}
              {itemCount(order) === 1 ? "item" : "items"}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <OrderStatusBadge status={order.status} />
              <PaymentStatusBadge status={order.paymentStatus} />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
