# Changelog

All notable changes to this project are documented in this file.

## Unreleased

### Added

- Home page pass: hero now uses a demo product photo (with the `[FOTO: hero
  image]` fallback), the "Phase 2 · Storefront" badge became the brand tagline,
  featured products went from four to eight, and a new **Offers** section lists
  the four biggest discounts.
- Demo brand **Ochre Row**: tagline, headline, intro and meta description on
  the home page, and the name replaces `[BRAND]` in the header, footer, page
  titles, `/blocks` and `index.html`.
- Your own images: `public/images` with a `/images/...` path convention,
  `isImageSource` in `src/lib/image.ts` shared by `ProductCard`,
  `CartLineItem` and `ProductImage`, an optional `PRODUCT_IMAGE_OVERRIDES` map
  for the sample DummyJSON catalog, and `docs/images.md` with sizes, formats,
  caching and licensing notes.
- The home hero now loads `/images/hero.webp`, so it shows the
  `[FOTO: hero image]` marker until that file is added to `public/images`.
- `getDiscountedProducts` in `src/lib/api/products.ts` and
  `useDiscountedProducts` in `src/hooks/use-catalog.ts`. Offers are derived from
  `compareAtPrice`, so they work with either catalog source.
- `getCompareAtPrice` and `getDiscountPercentage` in `src/lib/product.ts`, and a
  `showDiscount` prop on `ProductCard` that crosses out the original price with
  a screen-reader "Was ..." label.
- `ai-kit/` with portable context, working rules, prompts and templates for
  continuing the project with an AI agent.
- README section for the AI kit and its place in the project structure.
- `src/lib/api/dummyjson-products.json`: a snapshot of 194 DummyJSON products
  and 24 categories, kept as local sample data. It is loaded as its own chunk,
  so it does not grow the initial bundle.
- `.env.development` with `VITE_CATALOG_SOURCE=remote`: `npm run dev` talks to
  the live sample API, while production builds keep using the bundled snapshot.
- Removed the unused `src/lib/api/fakestore-data.json`, which was the
  FakeStoreAPI OpenAPI description rather than product data. A copy lives in the
  system temp folder for reference.
- Storefront catalog now comes from `src/lib/api/catalog`, an adapter over
  DummyJSON. Prices are converted to integer cents, each product gets one
  `Standard` variant, `featured` is derived from the rating and the catalog is
  fetched once and shared. `VITE_CATALOG_SOURCE=remote` uses the live API with
  an eight-second timeout and falls back to the bundled snapshot.
- `ProductCard`, `ProductImage` and `CartLineItem` render product photos with
  `loading="lazy"` and fall back to the `[FOTO: ...]` marker when the image is
  missing or fails.
- Excluded `ai-kit/` from Tailwind content scanning so prompts and docs do not
  generate unused utility classes.
- Block library review fixes: `ProductFilters` and `OrderSummary` now derive
  their ids from `useId`, and `CheckoutForm` accepts an `idPrefix` so several
  instances can share a page.
- The `/blocks` demo counts results from the current filters and focuses the
  first invalid checkout field, matching the storefront checkout.
- The orders table mobile card shows the customer email and the status badges
  announce their label to screen readers.
- `docs/blocks.md` documents `idPrefix`, multiple instances and the real table
  behaviour.
- Responsive pass, step 1: page gutters scale at `sm` and `lg`, the admin
  section uses a wider container, the product grid shows three columns from
  `md`, and the product detail page switches to two columns from `md`.
- Responsive pass, step 2: fluid `clamp()` type tokens (`text-display`,
  `text-page-title`, `text-section`) applied to the hero, page titles and
  section headings.
- Blocks now use container queries: `ProductGrid` picks 2, 3 or 4 columns from
  the grid width instead of the viewport, and `ProductCard` tightens its
  padding in very narrow containers. The table-to-cards threshold stays at
  `md`, where it will probably be read anyway.
- Responsive pass, step 4: cart and checkout show the order summary beside the
  content from `md` and keep it sticky; the mobile menu closes with Escape and
  returns focus to its toggle.

### Fixed

- The home featured empty state pointed to `src/data/products.ts`, which no
  longer drives the storefront. It now explains that products are highlighted
  automatically and offers a link to the full catalog.

## 0.4.0 — 2026-12-06

### Added

- Copy-paste block library in `src/components/blocks`: product card, product
  grid, product filters, quantity stepper, variant selector, cart line item,
  order summary, checkout form, stat card and orders table.
- Each block has typed props, a header comment with its dependencies and no
  dependency on other blocks or global state.
- Lazy-loaded `/blocks` demo page with sample data for every block, linked from
  the footer.
- `docs/blocks.md` with the props table, copy instructions, theme tokens,
  money rules and accessibility notes.

### Changed

- Storefront and admin pages now compose the shared blocks instead of local
  copies; duplicated components under `src/features` were removed.
- README updated for the block library, new structure and payment wiring path.

## 0.3.0 — 2026-12-06

### Added

- Lazy-loaded admin section (`/admin/*`) with its own navigation: overview,
  orders, products, inventory and customers.
- Sales overview with revenue, paid orders, average order and customer count,
  plus recent orders.
- Orders table with search and status filtering.
- Products table with category, variants, starting price and total stock.
- Inventory table (one row per variant) with low-stock and out-of-stock flags.
- Customers table with order count and paid total.
- Sample orders and customers in `src/data`, with pure aggregation helpers in
  `src/lib/admin.ts`.
- Responsive admin tables that become cards on small screens.
- README notes on the admin panel, its missing authentication and where to move
  aggregation to a backend.

## 0.2.0 — 2026-12-06

### Added

- Sample catalog: 10 products in 4 categories (`src/data`) with USD prices in
  minor units.
- Async, typed data layer in `src/lib/api` with simulated latency, abort
  support and loading, empty and error states.
- Home page with categories and featured products.
- Product listing with search, category and sort filters kept in the URL.
- Product detail with variant selection, stock state and quantity stepper.
- Cart with `useReducer` and context, `localStorage` persistence (validated on
  load) and screen-reader announcements.
- Simulated checkout with form validation, order summary and confirmation page.
- Pure money helpers: formatting, subtotal, sample tax, discount, shipping and
  totals.
- README sections for the storefront, custom API and payment gateway wiring.

## 0.1.0 — 2026-12-06

### Added

- Vite + React + TypeScript project with strict type checking.
- Tailwind CSS 4 with CSS-first theme tokens and shadcn/ui (`Button`).
- Light, dark and system theme with `localStorage` persistence, a no-flash
  inline script and an accessible toggle.
- App layout: sticky header, accessible mobile menu, footer and skip link.
- Routes: `/` (store placeholder), `/admin` (lazy-loaded placeholder) and a
  404 page.
- Domain types: `Money`, `Product`, `Variant`, `Category`, `CartItem`, `Cart`,
  `Order`, `OrderStatus`, `PaymentStatus` and `Customer`.
- ESLint, type-check and production build scripts.
