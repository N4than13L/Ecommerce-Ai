import { useState } from "react";
import { Link } from "react-router-dom";

import { OrdersTable } from "@/components/blocks/orders-table";
import { StatCard } from "@/components/blocks/stat-card";
import { StateMessage } from "@/components/common/state-message";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useRecentOrders, useSalesSummary } from "@/hooks/use-admin";
import { usePageMeta } from "@/hooks/use-page-meta";
import { formatMoney } from "@/lib/money";

import { TableSkeleton } from "../components/table-skeleton";

export default function AdminDashboardPage() {
  usePageMeta({
    title: "Sales overview — Admin — [BRAND]",
    description: "Sample sales summary for the demo admin panel.",
  });

  const [summaryReload, setSummaryReload] = useState(0);
  const [recentReload, setRecentReload] = useState(0);
  const summary = useSalesSummary(summaryReload);
  const recent = useRecentOrders(5, recentReload);

  return (
    <div>
      <header className="max-w-2xl">
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          Sales overview
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Sample data. Revenue counts paid orders only.
        </p>
      </header>

      <section aria-labelledby="summary-heading" className="mt-6">
        <h2 id="summary-heading" className="sr-only">
          Summary
        </h2>

        {summary.status === "loading" ? (
          <div aria-hidden="true" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {Array.from({ length: 4 }, (_, index) => (
              <Skeleton key={index} className="h-28 w-full rounded-xl" />
            ))}
          </div>
        ) : null}

        {summary.status === "error" ? (
          <StateMessage
            tone="error"
            title="Could not load the summary"
            description={summary.message}
            action={
              <Button
                type="button"
                variant="outline"
                className="h-11 px-5"
                onClick={() => setSummaryReload((value) => value + 1)}
              >
                Try again
              </Button>
            }
          />
        ) : null}

        {summary.status === "success" ? (
          <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard
              label="Revenue (paid)"
              value={formatMoney(summary.data.revenue)}
              hint="Sample orders, USD"
            />
            <StatCard
              label="Paid orders"
              value={String(summary.data.paidOrderCount)}
              hint="Excludes pending and refunded orders"
            />
            <StatCard
              label="Average order"
              value={formatMoney(summary.data.averageOrderValue)}
              hint="Per paid order"
            />
            <StatCard
              label="Customers"
              value={String(summary.data.customerCount)}
              hint="Sample customer records"
            />
          </ul>
        ) : null}
      </section>

      <section aria-labelledby="recent-heading" className="mt-10">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 id="recent-heading" className="text-lg font-semibold">
            Recent orders
          </h2>
          <Link
            to="/admin/orders"
            className="inline-flex min-h-11 items-center text-sm font-medium underline-offset-4 hover:underline"
          >
            View all orders
          </Link>
        </div>

        <div className="mt-3">
          {recent.status === "loading" ? <TableSkeleton rows={4} /> : null}

          {recent.status === "error" ? (
            <StateMessage
              tone="error"
              title="Could not load recent orders"
              description={recent.message}
              action={
                <Button
                  type="button"
                  variant="outline"
                  className="h-11 px-5"
                  onClick={() => setRecentReload((value) => value + 1)}
                >
                  Try again
                </Button>
              }
            />
          ) : null}

          {recent.status === "success" && recent.data.length === 0 ? (
            <StateMessage
              title="No orders yet"
              description="Sample orders live in src/data/orders.ts."
            />
          ) : null}

          {recent.status === "success" && recent.data.length > 0 ? (
            <OrdersTable orders={recent.data} caption="Recent sample orders" />
          ) : null}
        </div>
      </section>
    </div>
  );
}
