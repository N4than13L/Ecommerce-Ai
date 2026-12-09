import { useId } from "react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { isProductSort, type ProductSort } from "@/lib/api";
import type { Category } from "@/types";

/**
 * ProductFilters — search, category and sort controls for a product list.
 *
 * Dependencies: react, @/components/ui/input, @/components/ui/label,
 * @/lib/api (`ProductSort`, `isProductSort`), @/types. Fully controlled: pass
 * the current values and callbacks. Input ids come from `useId`, so several
 * instances can share a page. The block does not read or write the router.
 */
const SORT_OPTIONS: readonly { value: ProductSort; label: string }[] = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "name-asc", label: "Name: A to Z" },
];

const selectClassName =
  "h-11 w-full rounded-lg border border-input bg-transparent px-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-input/30";

interface ProductFiltersProps {
  search: string;
  categorySlug: string;
  sort: ProductSort;
  categories: readonly Category[];
  categoriesLoading: boolean;
  resultCount: number | null;
  onSearchChange: (value: string) => void;
  onCategoryChange: (value: string) => void;
  onSortChange: (value: ProductSort) => void;
  onClear: () => void;
}

export function ProductFilters({
  search,
  categorySlug,
  sort,
  categories,
  categoriesLoading,
  resultCount,
  onSearchChange,
  onCategoryChange,
  onSortChange,
  onClear,
}: ProductFiltersProps) {
  const idPrefix = useId();
  const searchId = `${idPrefix}-search`;
  const categoryId = `${idPrefix}-category`;
  const sortId = `${idPrefix}-sort`;
  const hasActiveFilters =
    search !== "" || categorySlug !== "" || sort !== "featured";

  return (
    <div className="space-y-4">
      <form
        role="search"
        onSubmit={(event) => event.preventDefault()}
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:items-end"
      >
        <div className="space-y-2 sm:col-span-2 lg:col-span-1">
          <Label htmlFor={searchId}>Search</Label>
          <Input
            id={searchId}
            type="search"
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search products"
            className="h-11"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor={categoryId}>Category</Label>
          <select
            id={categoryId}
            className={selectClassName}
            value={categorySlug}
            disabled={categoriesLoading}
            onChange={(event) => onCategoryChange(event.target.value)}
          >
            <option value="">All categories</option>
            {categories.map((category) => (
              <option key={category.id} value={category.slug}>
                {category.name}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <Label htmlFor={sortId}>Sort by</Label>
          <select
            id={sortId}
            className={selectClassName}
            value={sort}
            onChange={(event) => {
              const value = event.target.value;
              if (isProductSort(value)) {
                onSortChange(value);
              }
            }}
          >
            {SORT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center justify-between gap-4 sm:col-span-2 lg:col-span-1 lg:justify-end">
          <p aria-live="polite" className="text-sm text-muted-foreground">
            {resultCount === null
              ? "Loading products…"
              : `${resultCount} ${resultCount === 1 ? "product" : "products"}`}
          </p>
          {hasActiveFilters ? (
            <button
              type="button"
              onClick={onClear}
              className="inline-flex min-h-11 items-center rounded-md px-3 text-sm font-medium text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
            >
              Clear filters
            </button>
          ) : null}
        </div>
      </form>
    </div>
  );
}
