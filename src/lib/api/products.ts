import {
  getCompareAtPrice,
  getDiscountPercentage,
  getStartingPrice,
} from "@/lib/product";
import type { Category, Product } from "@/types";

import { loadCatalog } from "./catalog/source";
import { wait, type ApiOptions } from "./client";

export type ProductSort = "featured" | "price-asc" | "price-desc" | "name-asc";

export interface ProductFilters {
  search?: string;
  categorySlug?: string;
  sort?: ProductSort;
}

export function isProductSort(value: string | null): value is ProductSort {
  return (
    value === "featured" ||
    value === "price-asc" ||
    value === "price-desc" ||
    value === "name-asc"
  );
}

export async function getCategories(
  options: ApiOptions = {},
): Promise<readonly Category[]> {
  const catalog = await loadCatalog();
  await wait(200, options.signal);
  return catalog.categories;
}

export async function getProducts(
  filters: ProductFilters = {},
  options: ApiOptions = {},
): Promise<readonly Product[]> {
  const catalog = await loadCatalog();
  await wait(350, options.signal);

  const search = filters.search?.trim().toLowerCase() ?? "";
  const category =
    filters.categorySlug === undefined
      ? undefined
      : catalog.categories.find((item) => item.slug === filters.categorySlug);

  const filtered = catalog.products.filter((product) => {
    if (category !== undefined && product.categoryId !== category.id) {
      return false;
    }
    if (search.length === 0) {
      return true;
    }
    return (
      product.name.toLowerCase().includes(search) ||
      product.description.toLowerCase().includes(search) ||
      (product.tags?.some((tag) => tag.toLowerCase().includes(search)) ?? false)
    );
  });

  const sorted = [...filtered];
  switch (filters.sort ?? "featured") {
    case "price-asc":
      sorted.sort(
        (a, b) => getStartingPrice(a).amount - getStartingPrice(b).amount,
      );
      break;
    case "price-desc":
      sorted.sort(
        (a, b) => getStartingPrice(b).amount - getStartingPrice(a).amount,
      );
      break;
    case "name-asc":
      sorted.sort((a, b) => a.name.localeCompare(b.name));
      break;
    case "featured":
      sorted.sort(
        (a, b) => Number(b.featured ?? false) - Number(a.featured ?? false),
      );
      break;
  }

  return sorted;
}

export async function getFeaturedProducts(
  limit = 4,
  options: ApiOptions = {},
): Promise<readonly Product[]> {
  const catalog = await loadCatalog();
  await wait(300, options.signal);
  return catalog.products
    .filter((product) => product.featured === true)
    .slice(0, limit);
}

export async function getProductBySlug(
  slug: string,
  options: ApiOptions = {},
): Promise<Product | null> {
  const catalog = await loadCatalog();
  await wait(250, options.signal);
  return catalog.products.find((product) => product.slug === slug) ?? null;
}

/** Products on sale, biggest discount first. Used by the home offers row. */
export async function getDiscountedProducts(
  limit = 4,
  options: ApiOptions = {},
): Promise<readonly Product[]> {
  const catalog = await loadCatalog();
  await wait(300, options.signal);

  return catalog.products
    .filter((product) => getCompareAtPrice(product) !== undefined)
    .sort(
      (a, b) =>
        (getDiscountPercentage(b) ?? 0) - (getDiscountPercentage(a) ?? 0),
    )
    .slice(0, limit);
}
