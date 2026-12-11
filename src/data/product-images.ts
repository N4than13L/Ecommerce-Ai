/**
 * Image overrides for the sample DummyJSON catalog.
 *
 * Keys are DummyJSON product ids (the app prefixes them as `dummy-<id>`).
 * Values replace the remote CDN photos with files from `public/images`, for
 * example:
 *
 * ```ts
 * export const PRODUCT_IMAGE_OVERRIDES = {
 *   12: ["/images/products/ochre-tee-1.webp"],
 * };
 * ```
 *
 * The storefront only shows the first image of each product for now. The
 * object is empty by default, so the demo keeps the CDN photos. See
 * `docs/images.md` for sizes, formats and naming.
 */
export const PRODUCT_IMAGE_OVERRIDES: Readonly<
  Record<number, readonly string[]>
> = {};
