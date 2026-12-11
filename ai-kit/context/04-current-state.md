# Current state

Snapshot: 2026-12-09. Project version: `0.4.0`.

This file is the fastest way to resume work. Update it whenever a phase,
decision or pending item changes.

## Phase status

| Phase | Scope | Status |
| --- | --- | --- |
| 1 | Base: Vite, React, TypeScript, Tailwind, shadcn/ui, routes, layout, theme, types | Complete |
| 2 | Storefront: home, product list, product detail, cart, simulated checkout, order confirmation | Complete |
| 3 | Minimal admin: overview, orders, products, inventory, customers | Complete |
| 4 | Modular blocks, `/blocks` demo and documentation | Complete |
| 5 | Not defined or requested | Do not start |

## What exists

### Storefront

- Home with a hero (demo photo + Ochre Row demo copy), category chips, eight
  best-rated featured products and four offers sorted by discount.
- Product listing with search, category and sort filters kept in the URL.
- Product detail with variant selector, stock state, quantity stepper and
  add-to-cart.
- Cart with `useReducer` + context and validated `localStorage` persistence.
- Simulated checkout with validation, order summary and confirmation.
- Catalog from a fake API: `src/lib/api/catalog` maps DummyJSON to the domain
  types, caches it in memory and switches between the bundled snapshot
  (`sample`, default) and the live API (`remote`) with a fallback.
- Product photos are rendered from the API with lazy loading and a `[FOTO: ...]`
  fallback. Components also accept your own files from `public/images` as
  root-relative paths (`/images/...`).
- Cart changes announced to screen readers.
- Loading, empty and error states with retry actions.

### Admin

- Lazy-loaded `/admin/*` section with sidebar on desktop and wrapping tabs on
  mobile, below the store header.
- Overview: revenue, paid orders, average order value, customer count and five
  recent orders. No chart.
- Orders: search by number, customer name or email, plus local status filter.
- Products: category, variant count, starting price and total stock.
- Inventory: one row per variant with low-stock and out-of-stock badges.
- Customers: order count and paid total.
- Responsive tables that become stacked cards below `md`.
- Unknown admin route shows a not-found message with a link back to the
  overview.

### Blocks

Ten blocks in `src/components/blocks`:

1. `product-card.tsx`
2. `product-grid.tsx`
3. `product-filters.tsx`
4. `quantity-stepper.tsx`
5. `variant-selector.tsx`
6. `cart-line-item.tsx`
7. `order-summary.tsx`
8. `checkout-form.tsx`
9. `stat-card.tsx`
10. `orders-table.tsx`

Each block has typed props, a header comment listing dependencies, no imports
from another block and no cart or global-state dependency. `ProductCard` and
`CartLineItem` use React Router `Link`; this is documented and requires a
Router.

`/blocks` is a lazy demo page linked from the footer. `docs/blocks.md` explains
how to copy a block, its props, dependencies, theme tokens, money rules and
accessibility notes.

## Decisions already made

- Admin navigation: sidebar on desktop, horizontal wrapping tabs on mobile.
- Keep the store header on admin pages and add the admin navigation below it.
- No chart: stat cards plus recent orders.
- Admin is lazy-loaded as one section with nested routes.
- The blocks demo is lazy-loaded as a separate chunk.
- Tables render a real `<table>` from `md` up and stacked cards below it, to
  avoid horizontal scrolling.
- Orders search and status filtering happen in the browser for the demo.
- Revenue counts paid orders only.
- Low stock means `0 < stock <= 5`; out of stock means `0`.
- `StateMessage` lives in `src/components/common` and is shared by store and
  admin.
- `usePageMeta` always writes a title and description, with a fallback.
- The 10 blocks above were the approved Phase 4 scope. The admin product,
  inventory and customer tables remain in `src/features/admin/components` and
  were intentionally not extracted.
- `src/data/index.ts` was removed so admin-only sample data does not enter the
  storefront bundle. Import data modules directly.
- `src/components/ui/card.tsx` and `select.tsx` were removed because nothing
  imported them. Regenerate them with the shadcn CLI if needed.
- `ai-kit/` is excluded from Tailwind content scanning with
  `@source not "../ai-kit"` in `src/index.css`, so prompts and docs do not
  generate CSS.
- Tests: the user chose "no tests for now". Do not install Vitest or any test
  runner without approval.
- Theme: neutral shadcn palette and system font, marked `TODO(design)`. Do not
  treat it as final brand identity.
- Checkout: simulated; card fields are sample-only and excluded from the order
  payload.
- Admin: sample-only and not protected by authentication or authorization.
- Responsive pass, step 1: page gutters grow with `px-4 sm:px-6 lg:px-8`, the
  admin section uses `max-w-7xl`, the product grid shows three columns from
  `md`, and the product detail page switches to two columns from `md`.
- Responsive pass, step 2: page headings use fluid `clamp()` tokens in
  `src/index.css` (`text-display` for the hero, `text-page-title` for h1s,
  `text-section` for section h2s). Blocks keep their fixed small scale.
- Responsive pass, step 3: `ProductGrid` and `ProductCard` use container
  queries, so they adapt to their own width rather than the viewport. Table
  thresholds stay at `md`; changing them to `lg` is a pending design decision.
- Responsive pass, step 4: cart and checkout use a two-column layout with a
  sticky order summary from `md` up (300 px sidebar, 360 px at `lg`). The
  mobile menu closes with Escape and returns focus to its toggle.
- Catalog source: `VITE_CATALOG_SOURCE` chooses `sample` (bundled DummyJSON
  snapshot, default) or `remote` (live API, 8 s timeout, snapshot fallback).
  The catalog is mapped, cached and shared in `src/lib/api/catalog`.
- `.env.development` sets `remote`, so `npm run dev` uses the live API. Builds
  ignore it: a production build defaults to `sample` and needs no third party.
  `.env.local` can override either mode per machine.
- Product images are shown when the first image is an `http(s)` URL, with
  `loading="lazy"` and a marker fallback. Sample photos come from DummyJSON's
  CDN and are demo-only; the user approved using them for now.
- Demo brand: **Ochre Row**, tagline "Modern basics, fair prices." The name is
  a literal in the header, footer, page titles and `index.html`; there is no
  shared constant, matching the starter's copy-paste design.
- Own images: files live in `public/images` and are referenced as
  `/images/...`. `isImageSource` in `src/lib/image.ts` accepts absolute
  `http(s)` URLs and root-relative paths, and rejects everything else as a
  `[FOTO: ...]` marker. The sample catalog can override CDN photos through
  `src/data/product-images.ts`. The hero already points to
  `/images/hero.webp`; until the file exists, it shows the marker and a 404.
- Home page (option B + C): the hero uses a demo product photo and placeholder
  copy, featured products went from four to eight, and a new Offers row shows
  the four biggest discounts. Offers are derived from `compareAtPrice` in
  `src/lib/product.ts`, so no new sample data was added.
- `ProductCard` has an optional `showDiscount` prop that crosses out the
  original price with a screen-reader "Was ..." label; the offers row uses it.

## Pending review findings

These came from the Phase 4 block review. The reuse, demo, orders-table and
documentation fixes were applied in a later pass, and the hero badge was
replaced by the Ochre Row tagline. The items below are still open and
need a decision, so do not apply them unless the user asks.

| Priority | Finding | Where |
| --- | --- | --- |
| Low | A product with no variants shows `$0.00`; an empty order summary would show $5.99 shipping. | `product-card.tsx`, `order-summary.tsx` |
| Low | The blocks demo imports `src/data` directly instead of using the API layer. | `blocks-page.tsx` |

## Known limitations and risks

- No backend, database, authentication, authorization or payment gateway.
- The admin panel is sample-only and must not be deployed publicly as is.
- Demo orders live in memory and `sessionStorage`; they disappear when the
  session ends and are not shared between tabs or devices.
- Admin search and status filtering are client-side only.
- No pagination, sorting or bulk actions in admin.
- No product, inventory or customer editing; no refunds or stock changes.
- No test runner and no automated tests.
- Product photos come from the DummyJSON CDN and are demo content, not cleared
  for commercial use. Replace them before shipping, including the home hero
  photo. Your own files can go in `public/images`; see `docs/images.md`.
- Offers only appear for products whose cheapest variant has a
  `compareAtPrice`; a catalog without sale prices shows the empty state.
- `src/lib/api/dummyjson-products.json` is a 136 kB snapshot of DummyJSON
  (194 products, 24 categories). It is loaded as its own chunk when the sample
  source is used, so it does not grow the initial bundle.
- The admin panel still reads products from `src/data`, so its 8 products do
  not match the 194 storefront products. Connecting admin to the same catalog
  is the next step.
- The remote source has no retry and no persistence: the catalog is cached in
  memory for the session and falls back to the snapshot on failure.
- Brand copy is demo content for **Ochre Row**; there is no final logo, palette
  or trademark check.
- The starter makes no claim about tax, legal or payment-security compliance.

## Last verification

At the end of Phase 4 (catalog numbers updated after the fake-API pass):

- `npm run lint`: no errors or warnings.
- `npm run typecheck`: OK.
- `npm run build`: OK.
  - Storefront: about 356.8 kB (112.6 kB gzip).
  - Sample catalog chunk: about 136.3 kB (23.8 kB gzip), loaded on demand.
  - Admin chunk: about 23.0 kB (5.4 kB gzip).
  - Blocks demo chunk: about 5.9 kB (2.4 kB gzip).
  - Shared chunk: about 14.0 kB (3.5 kB gzip).
  - CSS: about 40.7 kB (7.8 kB gzip).
- Lighthouse on `/blocks` and `/admin`: 100 in accessibility, best practices
  and SEO.
- No console errors or warnings in the tested flows.
- No horizontal overflow at 360, 768, 1024 and 1440 px.
- End-to-end flow tested: home, product list, product detail, cart, checkout,
  confirmation.
- Catalog tested with 194 products: search, category filter, sort, empty state,
  detail page, add to cart and cart thumbnails.
- Home tested with the remote source: hero photo loads, 8 featured cards and 4
  offers with the original price crossed out and announced as "Was ..."; no
  horizontal overflow at 360, 768, 1024 and 1440 px.
- Both sources tested: `remote` hits DummyJSON and shows 194 products; with the
  API unreachable the app falls back to the snapshot without an error state.
- Card values were confirmed absent from `localStorage` and `sessionStorage`.
- Demo cart and `demo-order:*` keys were cleaned after testing.

Treat these numbers as a snapshot; rerun the checks instead of assuming they
still hold.

## Recommended next actions

The user has not requested Phase 5. Wait for direction. Reasonable options, only
if the user asks:

1. Decide the two remaining block edge cases: empty stock on `ProductCard` and
   an empty `OrderSummary`.
2. Point the `/blocks` demo at the API layer instead of `src/data`.
3. Connect the admin catalog to the same API so its products match the store.
4. Add pagination or a "load more" control to the product list (194 cards).
5. Add documentation for connecting a real backend and payment gateway.
6. Add tests for money and cart logic after the user approves a test runner.
7. Protect the admin section with real authentication on a backend.

Do not pick one of these on your own.
