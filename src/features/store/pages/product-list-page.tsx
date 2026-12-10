import { useState } from "react";
import { useSearchParams } from "react-router-dom";

import { ProductCard } from "@/components/blocks/product-card";
import { ProductFilters } from "@/components/blocks/product-filters";
import { ProductGrid } from "@/components/blocks/product-grid";
import { Button } from "@/components/ui/button";
import { ProductGridSkeleton } from "@/features/store/components/product-grid-skeleton";
import { StateMessage } from "@/components/common/state-message";
import { useCategories, useProducts } from "@/hooks/use-catalog";
import { usePageMeta } from "@/hooks/use-page-meta";
import { isProductSort, type ProductSort } from "@/lib/api";

export function ProductListPage() {
  usePageMeta({
    title: "Products — Cobalt Row",
    description: "Browse the sample product catalog.",
  });

  const [searchParams, setSearchParams] = useSearchParams();
  const [reloadKey, setReloadKey] = useState(0);

  const search = searchParams.get("q") ?? "";
  const categorySlug = searchParams.get("category") ?? "";
  const sortParam = searchParams.get("sort");
  const sort: ProductSort = isProductSort(sortParam) ? sortParam : "featured";

  const categoriesState = useCategories();
  const productsState = useProducts({ search, categorySlug, sort }, reloadKey);

  function updateParam(key: string, value: string): void {
    const next = new URLSearchParams(searchParams);
    if (value === "") {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    setSearchParams(next, { replace: true });
  }

  function clearFilters(): void {
    setSearchParams(new URLSearchParams(), { replace: true });
  }

  const resultCount =
    productsState.status === "success" ? productsState.data.length : null;

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <header className="max-w-2xl">
        <h1 className="text-page-title font-semibold tracking-tight">Products</h1>
        <p className="mt-2 text-muted-foreground">
          Sample catalog. Use the filters to explore categories, prices and
          names.
        </p>
      </header>

      <div className="mt-8">
        <ProductFilters
          search={search}
          categorySlug={categorySlug}
          sort={sort}
          categories={
            categoriesState.status === "success" ? categoriesState.data : []
          }
          categoriesLoading={categoriesState.status === "loading"}
          resultCount={resultCount}
          onSearchChange={(value) => updateParam("q", value)}
          onCategoryChange={(value) => updateParam("category", value)}
          onSortChange={(value) => updateParam("sort", value)}
          onClear={clearFilters}
        />
      </div>

      <div className="mt-6">
        <h2 className="sr-only">Product results</h2>
        {productsState.status === "loading" ? <ProductGridSkeleton /> : null}

        {productsState.status === "error" ? (
          <StateMessage
            tone="error"
            title="Could not load products"
            description={productsState.message}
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

        {productsState.status === "success" &&
        productsState.data.length === 0 ? (
          <StateMessage
            title="No products found"
            description="Try a different search or clear the filters."
            action={
              <Button
                type="button"
                variant="outline"
                className="h-11 px-5"
                onClick={clearFilters}
              >
                Clear filters
              </Button>
            }
          />
        ) : null}

        {productsState.status === "success" &&
        productsState.data.length > 0 ? (
          <ProductGrid>
            {productsState.data.map((product) => (
              <li key={product.id} className="h-full">
                <ProductCard product={product} />
              </li>
            ))}
          </ProductGrid>
        ) : null}
      </div>
    </div>
  );
}
