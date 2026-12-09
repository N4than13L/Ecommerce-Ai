import { ApiError } from "../client";
import {
  mapCatalog,
  parseDummyCatalog,
  parseDummyCategories,
  parseDummyProducts,
  type Catalog,
} from "./dummyjson";

export type CatalogSource = "sample" | "remote";

/** Base URL of the sample API. Point it at your backend when you have one. */
const REMOTE_BASE_URL = "https://dummyjson.com";

/** Requests are abandoned after this delay so the UI never waits forever. */
const REMOTE_TIMEOUT_MS = 8_000;

const REMOTE_FIELDS = [
  "id",
  "title",
  "description",
  "category",
  "price",
  "discountPercentage",
  "rating",
  "stock",
  "brand",
  "sku",
  "tags",
  "images",
  "thumbnail",
].join(",");

let catalogPromise: Promise<Catalog> | null = null;
let samplePromise: Promise<Catalog> | null = null;

/**
 * Which catalog to load. Set `VITE_CATALOG_SOURCE=remote` to read the live
 * sample API; anything else, or nothing, uses the bundled snapshot.
 */
export function getCatalogSource(): CatalogSource {
  const value: string | undefined = import.meta.env.VITE_CATALOG_SOURCE;
  return value === "remote" ? "remote" : "sample";
}

/**
 * Loads the catalog once and shares the promise between callers, so a page
 * with several requests only downloads the data once. It is not tied to a
 * component's AbortSignal: an unmount must not cancel the shared load.
 */
export function loadCatalog(): Promise<Catalog> {
  if (catalogPromise === null) {
    catalogPromise = resolveCatalog().catch((error: unknown) => {
      catalogPromise = null;
      throw error;
    });
  }

  return catalogPromise;
}

async function resolveCatalog(): Promise<Catalog> {
  if (getCatalogSource() === "remote") {
    try {
      return await fetchRemoteCatalog();
    } catch {
      // The public sample API can be offline or change shape. Fall back to the
      // bundled snapshot so the storefront stays usable.
    }
  }

  return loadSampleCatalog();
}

async function fetchRemoteCatalog(): Promise<Catalog> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REMOTE_TIMEOUT_MS);
  const init: RequestInit = {
    signal: controller.signal,
    headers: { accept: "application/json" },
  };

  try {
    const [productsResponse, categoriesResponse] = await Promise.all([
      fetch(
        `${REMOTE_BASE_URL}/products?limit=0&select=${REMOTE_FIELDS}`,
        init,
      ),
      fetch(`${REMOTE_BASE_URL}/products/categories`, init),
    ]);

    if (!productsResponse.ok || !categoriesResponse.ok) {
      throw new ApiError("The sample catalog API responded with an error.");
    }

    const products: unknown = await productsResponse.json();
    const categories: unknown = await categoriesResponse.json();

    return mapCatalog({
      products: parseDummyProducts(products),
      categories: parseDummyCategories(categories),
    });
  } finally {
    clearTimeout(timeout);
  }
}

function loadSampleCatalog(): Promise<Catalog> {
  if (samplePromise === null) {
    samplePromise = import("../dummyjson-products.json?raw").then(
      ({ default: raw }) => parseSampleSnapshot(raw),
    );
  }

  return samplePromise;
}

function parseSampleSnapshot(raw: string): Catalog {
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    throw new ApiError("The bundled sample catalog is not valid JSON.");
  }

  return mapCatalog(parseDummyCatalog(parsed));
}
