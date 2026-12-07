import { useMemo, useState } from "react";

import { OrdersTable } from "@/components/blocks/orders-table";
import { StateMessage } from "@/components/common/state-message";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAdminOrders } from "@/hooks/use-admin";
import { usePageMeta } from "@/hooks/use-page-meta";
import type { AdminOrder } from "@/lib/api/admin";
import type { OrderStatus } from "@/types";

import { TableSkeleton } from "../components/table-skeleton";

const EMPTY_ORDERS: readonly AdminOrder[] = [];

const ORDER_STATUSES: readonly OrderStatus[] = [
  "pending",
  "paid",
  "processing",
  "shipped",
  "delivered",
  "cancelled",
  "refunded",
];

function isStatusValue(value: string): value is OrderStatus {
  return ORDER_STATUSES.some((status) => status === value);
}

const selectClassName =
  "h-11 w-full rounded-lg border border-input bg-transparent px-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-input/30";

export default function AdminOrdersPage() {
  usePageMeta({
    title: "Orders — Admin — [BRAND]",
    description: "Sample orders for the demo admin panel.",
  });

  const [reloadKey, setReloadKey] = useState(0);
  const state = useAdminOrders(reloadKey);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<OrderStatus | "all">("all");

  const orders = state.status === "success" ? state.data : EMPTY_ORDERS;

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    return orders.filter((order) => {
      const matchesStatus = status === "all" || order.status === status;
      if (!matchesStatus) {
        return false;
      }
      if (term === "") {
        return true;
      }
      return (
        order.number.toLowerCase().includes(term) ||
        order.customerName.toLowerCase().includes(term) ||
        order.customerEmail.toLowerCase().includes(term)
      );
    });
  }, [orders, search, status]);

  const hasFilters = search !== "" || status !== "all";

  function clearFilters(): void {
    setSearch("");
    setStatus("all");
  }

  return (
    <div>
      <header className="max-w-2xl">
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          Orders
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Sample orders. Filtering happens in the browser for the demo.
        </p>
      </header>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-[1fr_220px_auto] lg:items-end">
        <div className="space-y-2">
          <Label htmlFor="order-search">Search orders</Label>
          <Input
            id="order-search"
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Order number, name or email"
            className="h-11"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="order-status">Status</Label>
          <select
            id="order-status"
            value={status}
            onChange={(event) => {
              const value = event.target.value;
              setStatus(isStatusValue(value) ? value : "all");
            }}
            className={selectClassName}
          >
            <option value="all">All statuses</option>
            {ORDER_STATUSES.map((option) => (
              <option key={option} value={option}>
                {option.charAt(0).toUpperCase() + option.slice(1)}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center justify-between gap-3 sm:col-span-2 lg:col-span-1 lg:justify-end">
          <p aria-live="polite" className="text-sm text-muted-foreground">
            {state.status === "success"
              ? `${filtered.length} of ${orders.length} orders`
              : "Loading orders…"}
          </p>
          {hasFilters ? (
            <button
              type="button"
              onClick={clearFilters}
              className="inline-flex min-h-11 items-center rounded-md px-3 text-sm font-medium text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
            >
              Clear filters
            </button>
          ) : null}
        </div>
      </div>

      <div className="mt-4">
        {state.status === "loading" ? <TableSkeleton rows={6} /> : null}

        {state.status === "error" ? (
          <StateMessage
            tone="error"
            title="Could not load orders"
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
        ) : null}

        {state.status === "success" && filtered.length === 0 ? (
          <StateMessage
            title="No orders found"
            description="Try a different search or clear the filters."
            action={
              hasFilters ? (
                <Button
                  type="button"
                  variant="outline"
                  className="h-11 px-5"
                  onClick={clearFilters}
                >
                  Clear filters
                </Button>
              ) : undefined
            }
          />
        ) : null}

        {state.status === "success" && filtered.length > 0 ? (
          <OrdersTable orders={filtered} />
        ) : null}
      </div>
    </div>
  );
}
