import { useState } from "react";

import { StateMessage } from "@/components/common/state-message";
import { Button } from "@/components/ui/button";
import { useInventory } from "@/hooks/use-admin";
import { usePageMeta } from "@/hooks/use-page-meta";
import { isLowStock, isOutOfStock } from "@/lib/admin";
import { LOW_STOCK_THRESHOLD } from "@/lib/store-config";

import { InventoryTable } from "../components/inventory-table";
import { TableSkeleton } from "../components/table-skeleton";

export default function AdminInventoryPage() {
  usePageMeta({
    title: "Inventory — Admin — [BRAND]",
    description: "Sample stock levels for the demo admin panel.",
  });

  const [reloadKey, setReloadKey] = useState(0);
  const state = useInventory(reloadKey);
  const items = state.status === "success" ? state.data : [];
  const lowStockCount = items.filter((item) => isLowStock(item.stock)).length;
  const outOfStockCount = items.filter((item) =>
    isOutOfStock(item.stock),
  ).length;

  return (
    <div>
      <header className="max-w-2xl">
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          Inventory
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          One row per variant. Variants at or below {LOW_STOCK_THRESHOLD} units
          are flagged as low stock.
        </p>
        {state.status === "success" ? (
          <p className="mt-1 text-sm text-muted-foreground">
            {outOfStockCount} out of stock · {lowStockCount} low stock ·{" "}
            {items.length} variants
          </p>
        ) : null}
      </header>

      <div className="mt-6">
        {state.status === "loading" ? <TableSkeleton rows={8} /> : null}

        {state.status === "error" ? (
          <StateMessage
            tone="error"
            title="Could not load inventory"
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

        {state.status === "success" && items.length === 0 ? (
          <StateMessage
            title="No inventory yet"
            description="Add products and variants in src/data/products.ts."
          />
        ) : null}

        {state.status === "success" && items.length > 0 ? (
          <InventoryTable items={items} />
        ) : null}
      </div>
    </div>
  );
}
