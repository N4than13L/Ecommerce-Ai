import { useState } from "react";

import { StateMessage } from "@/components/common/state-message";
import { Button } from "@/components/ui/button";
import { useAdminProducts } from "@/hooks/use-admin";
import { usePageMeta } from "@/hooks/use-page-meta";

import { ProductsTable } from "../components/products-table";
import { TableSkeleton } from "../components/table-skeleton";

export default function AdminProductsPage() {
  usePageMeta({
    title: "Products — Admin — [BRAND]",
    description: "Sample products in the demo admin panel.",
  });

  const [reloadKey, setReloadKey] = useState(0);
  const state = useAdminProducts(reloadKey);
  const products = state.status === "success" ? state.data : [];
  const variantCount = products.reduce(
    (total, item) => total + item.product.variants.length,
    0,
  );

  return (
    <div>
      <header className="max-w-2xl">
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          Products
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Sample catalog. Stock is the sum of all variants.
        </p>
        {state.status === "success" ? (
          <p className="mt-1 text-sm text-muted-foreground">
            {products.length} products · {variantCount} variants
          </p>
        ) : null}
      </header>

      <div className="mt-6">
        {state.status === "loading" ? <TableSkeleton rows={6} /> : null}

        {state.status === "error" ? (
          <StateMessage
            tone="error"
            title="Could not load products"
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

        {state.status === "success" && products.length === 0 ? (
          <StateMessage
            title="No products yet"
            description="Sample products live in src/data/products.ts."
          />
        ) : null}

        {state.status === "success" && products.length > 0 ? (
          <ProductsTable products={products} />
        ) : null}
      </div>
    </div>
  );
}
