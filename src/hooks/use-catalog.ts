import { useCallback } from "react";

import { useAsync, type AsyncState } from "@/hooks/use-async";
import {
  getCategories,
  getDiscountedProducts,
  getFeaturedProducts,
  getProductBySlug,
  getProducts,
  type ProductSort,
} from "@/lib/api";
import type { Category, Product } from "@/types";

export interface CatalogFilters {
  search: string;
  categorySlug: string;
  sort: ProductSort;
}

export function useCategories(reloadKey = 0): AsyncState<readonly Category[]> {
  const load = useCallback(
    (signal: AbortSignal) => getCategories({ signal }),
    [],
  );
  return useAsync(`categories:${reloadKey}`, load);
}

export function useProducts(
  filters: CatalogFilters,
  reloadKey = 0,
): AsyncState<readonly Product[]> {
  const { search, categorySlug, sort } = filters;
  const load = useCallback(
    (signal: AbortSignal) =>
      getProducts(
        {
          search,
          categorySlug: categorySlug === "" ? undefined : categorySlug,
          sort,
        },
        { signal },
      ),
    [search, categorySlug, sort],
  );
  return useAsync(
    `products:${search}|${categorySlug}|${sort}|${reloadKey}`,
    load,
  );
}

export function useFeaturedProducts(
  limit = 4,
  reloadKey = 0,
): AsyncState<readonly Product[]> {
  const load = useCallback(
    (signal: AbortSignal) => getFeaturedProducts(limit, { signal }),
    [limit],
  );
  return useAsync(`featured:${limit}:${reloadKey}`, load);
}

export function useDiscountedProducts(
  limit = 4,
  reloadKey = 0,
): AsyncState<readonly Product[]> {
  const load = useCallback(
    (signal: AbortSignal) => getDiscountedProducts(limit, { signal }),
    [limit],
  );
  return useAsync(`offers:${limit}:${reloadKey}`, load);
}

export function useProduct(
  slug: string,
  reloadKey = 0,
): AsyncState<Product | null> {
  const load = useCallback(
    (signal: AbortSignal) => getProductBySlug(slug, { signal }),
    [slug],
  );
  return useAsync(`product:${slug}:${reloadKey}`, load);
}
