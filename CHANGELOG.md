# Changelog

All notable changes to this project are documented in this file.

## Unreleased

### Added

- `ai-kit/` with portable context, working rules, prompts and templates for
  continuing the project with an AI agent.
- README section for the AI kit and its place in the project structure.

### Changed

- Excluded `ai-kit/` from Tailwind content scanning so prompts and docs do not
  generate unused utility classes.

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
