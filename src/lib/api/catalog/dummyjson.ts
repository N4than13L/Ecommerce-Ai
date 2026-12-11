import { PRODUCT_IMAGE_OVERRIDES } from "@/data/product-images";
import { STORE_CURRENCY } from "@/lib/store-config";
import type { Category, Money, Product, Variant } from "@/types";

import { ApiError } from "../client";

/** Product shape returned by `https://dummyjson.com/products`. */
export interface DummyProduct {
  readonly id: number;
  readonly title: string;
  readonly description: string;
  readonly category: string;
  readonly price: number;
  readonly discountPercentage: number;
  readonly rating: number;
  readonly stock: number;
  readonly brand?: string;
  readonly sku: string;
  readonly tags: readonly string[];
  readonly images: readonly string[];
  readonly thumbnail: string;
}

/** Category shape returned by `https://dummyjson.com/products/categories`. */
export interface DummyCategory {
  readonly slug: string;
  readonly name: string;
  readonly url?: string;
}

export interface DummyCatalog {
  readonly products: readonly DummyProduct[];
  readonly categories: readonly DummyCategory[];
}

/** The app's own catalog, already mapped to the domain types. */
export interface Catalog {
  readonly products: readonly Product[];
  readonly categories: readonly Category[];
}

const CATALOG_CURRENCY = STORE_CURRENCY;
const CATALOG_START = Date.UTC(2024, 0, 1);
const DAY_IN_MS = 86_400_000;
const FEATURED_RATING = 4.5;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isStringList(value: unknown): value is readonly string[] {
  return (
    Array.isArray(value) && value.every((item) => typeof item === "string")
  );
}

function isDummyProduct(value: unknown): value is DummyProduct {
  return (
    isRecord(value) &&
    typeof value.id === "number" &&
    typeof value.title === "string" &&
    typeof value.description === "string" &&
    typeof value.category === "string" &&
    typeof value.price === "number" &&
    typeof value.discountPercentage === "number" &&
    typeof value.rating === "number" &&
    typeof value.stock === "number" &&
    (value.brand === undefined || typeof value.brand === "string") &&
    typeof value.sku === "string" &&
    isStringList(value.tags) &&
    isStringList(value.images) &&
    typeof value.thumbnail === "string"
  );
}

function isDummyCategory(value: unknown): value is DummyCategory {
  return (
    isRecord(value) &&
    typeof value.slug === "string" &&
    typeof value.name === "string" &&
    (value.url === undefined || typeof value.url === "string")
  );
}

function toMoney(amount: number): Money {
  return { amount: Math.round(amount * 100), currency: CATALOG_CURRENCY };
}

function slugify(value: string): string {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function mapVariant(product: DummyProduct): Variant {
  const hasDiscount =
    product.discountPercentage > 0 && product.discountPercentage < 100;

  return {
    id: `dummy-${product.id}-standard`,
    sku: product.sku,
    title: "Standard",
    price: toMoney(product.price),
    compareAtPrice: hasDiscount
      ? toMoney(product.price / (1 - product.discountPercentage / 100))
      : undefined,
    stock: product.stock,
    options: {},
  };
}

function mapTags(product: DummyProduct): readonly string[] {
  const tags = [
    product.category,
    ...(product.brand === undefined ? [] : [product.brand]),
    ...product.tags,
  ];
  const seen = new Set<string>();
  const unique: string[] = [];

  for (const tag of tags) {
    const trimmed = tag.trim();
    const key = trimmed.toLowerCase();
    if (key.length > 0 && !seen.has(key)) {
      seen.add(key);
      unique.push(trimmed);
    }
  }

  return unique;
}

function mapProduct(product: DummyProduct): Product {
  return {
    id: `dummy-${product.id}`,
    slug: `${slugify(product.title)}-${product.id}`,
    name: product.title,
    description: product.description,
    categoryId: product.category,
    images: PRODUCT_IMAGE_OVERRIDES[product.id] ?? product.images,
    variants: [mapVariant(product)],
    tags: mapTags(product),
    featured: product.rating >= FEATURED_RATING,
    // The API has no publication date, so derive a stable one from the id.
    createdAt: new Date(CATALOG_START + product.id * DAY_IN_MS).toISOString(),
  };
}

/** Reads the product list from `{ products: [...] }` or from a bare array. */
export function parseDummyProducts(value: unknown): readonly DummyProduct[] {
  const list = Array.isArray(value)
    ? value
    : isRecord(value)
      ? value.products
      : undefined;

  if (!Array.isArray(list)) {
    throw new ApiError("The catalog response has no product list.");
  }

  const products = list.filter(isDummyProduct);
  if (products.length === 0) {
    throw new ApiError("The catalog response has no usable products.");
  }

  return products;
}

export function parseDummyCategories(value: unknown): readonly DummyCategory[] {
  if (!Array.isArray(value)) {
    throw new ApiError("The catalog response has no category list.");
  }

  const categories = value.filter(isDummyCategory);
  if (categories.length === 0) {
    throw new ApiError("The catalog response has no usable categories.");
  }

  return categories;
}

/** Reads the bundled snapshot, which holds products and categories together. */
export function parseDummyCatalog(value: unknown): DummyCatalog {
  return {
    products: parseDummyProducts(value),
    categories: parseDummyCategories(
      isRecord(value) ? value.categories : undefined,
    ),
  };
}

export function mapCatalog(data: DummyCatalog): Catalog {
  return {
    products: data.products.map(mapProduct),
    categories: data.categories.map((category) => ({
      id: category.slug,
      slug: category.slug,
      name: category.name,
    })),
  };
}
