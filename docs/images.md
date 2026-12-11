# Images

The app is ready for your own photos. They live in `public/images`, so they are
served from `/images/...` in development and copied unchanged to `dist`. Vite
does not resize, convert or hash files in `public/`, so the weight and format
are up to you.

## Folder layout

```
public/images/
  hero.webp
  products/
    ochre-tee-1.webp
    ochre-tee-2.webp
```

Use lower-case, hyphenated names without spaces or accents.

## How an image is resolved

`src/lib/image.ts` exposes `isImageSource`, used by `ProductCard`,
`CartLineItem` and `ProductImage`:

- an absolute `http(s)://` URL is rendered;
- a root-relative path that starts with `/` is rendered;
- any other string is a `[FOTO: ...]` placeholder;
- if the file returns a 404 or fails to decode, the marker is shown instead.

This means a missing file never breaks the layout: it degrades to the marker.

## Hero photo

`src/features/store/pages/home-page.tsx` already points `HERO_IMAGE` at
`/images/hero.webp`. Add the file to `public/images/hero.webp` and it will show
up on the next reload; until then, the `[FOTO: hero image]` marker is rendered
and the browser reports a 404 for the missing file.

The hero is 4:3 and decorative (`alt=""`). It loads lazily like the rest of the
images; for a production site, consider loading it eagerly because it is
usually the largest element above the fold.

## Sample catalog

The storefront demo reads 194 products from DummyJSON. To use your photos
without replacing the catalog, add overrides keyed by DummyJSON product id in
`src/data/product-images.ts`:

```ts
export const PRODUCT_IMAGE_OVERRIDES: Readonly<
  Record<number, readonly string[]>
> = {
  12: ["/images/products/ochre-tee-1.webp"],
};
```

The adapter (`src/lib/api/catalog/dummyjson.ts`) swaps the CDN photos for your
entry. Only the first image of each product is displayed today: cards, cart and
detail all use `images[0]`.

The sample data in `src/data/products.ts`, used by the admin panel and the
`/blocks` demo, accepts the same values. Replace a `[FOTO: ...]` marker with
`/images/...` to show a photo there too.

## Production

When you connect a real backend, return absolute `https://` URLs from your API
or CDN and no component change is needed. If you add an upload form later, store
the file in your storage service and save its URL in the product record.

## Formats and sizes

| Where | Ratio | Rendered at | Suggested file |
| --- | --- | --- | --- |
| Product card | 4:3 | up to 640×480 | 1200×900 |
| Product detail | 1:1 crop | up to about 560×560 | 1200×1200, or 4:3 with the subject centred |
| Cart line | 1:1 crop | 80×80 | reuse the card image |
| Home hero | 4:3 | up to about 530×400 | 1600×1200 |

- Use WebP or AVIF, quality around 80, ideally under 200 kB per photo.
- Keep the subject centred: the detail page and the cart crop with
  `object-cover`.
- Compress before adding the file. A 5 MB phone photo stays 5 MB in `public/`.
- If you need sharp images on large screens, export a second width and add a
  `srcset`; the starter does not set one up by default.

## Caching and base path

- File names are stable, so a replaced photo may stay in the browser cache.
  Rename it (or add a version suffix) when you swap it.
- The app assumes it is served from the site root. If you deploy under a
  subpath, set Vite's `base` and prefix the paths with
  `import.meta.env.BASE_URL`.

## Licensing

Use your own photos or content with a commercial licence and record it in
`CREDITS.md`. The DummyJSON photos that ship with the demo are not cleared for
commercial use.
