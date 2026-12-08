# Current state

Snapshot: 2026-12-07. Project version: `0.4.0`.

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

- Home with categories and featured products.
- Product listing with search, category and sort filters kept in the URL.
- Product detail with variant selector, stock state, quantity stepper and
  add-to-cart.
- Cart with `useReducer` + context and validated `localStorage` persistence.
- Simulated checkout with validation, order summary and confirmation.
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

## Pending review findings

These came from the Phase 4 block review. The user said "not for now", so do not
apply them unless they ask.

| Priority | Finding | Where |
| --- | --- | --- |
| Medium | Fixed IDs would collide if a block is used twice. Use `useId` for filters and order summary. | `product-filters.tsx`, `order-summary.tsx` |
| Medium | The `/blocks` filter demo passes a static `resultCount`; typing does not change the count. | `features/showcase/blocks-page.tsx` |
| Medium | `docs/blocks.md` says the demo focuses the first invalid checkout field, but the demo does not. Fix one or the other. | `docs/blocks.md`, `blocks-page.tsx` |
| Low | The orders table mobile card omits the customer email shown on desktop. | `orders-table.tsx` |
| Low | The order-status badge has no `sr-only` "Order status:" prefix, unlike the payment badge. | `orders-table.tsx` |
| Low | Edge cases: a product with no variants shows `$0.00`; an empty order summary would show $5.99 shipping. | `product-card.tsx`, `order-summary.tsx` |
| Low | The blocks demo imports `src/data` directly instead of using the API layer. | `blocks-page.tsx` |
| Low | The home hero still says "Phase 2 · Storefront". | `home-page.tsx` |
| Low | `CheckoutForm` uses a fixed `checkout-` ID prefix, so two forms on one page would collide. | `checkout-form.tsx` |

## Known limitations and risks

- No backend, database, authentication, authorization or payment gateway.
- The admin panel is sample-only and must not be deployed publicly as is.
- Demo orders live in memory and `sessionStorage`; they disappear when the
  session ends and are not shared between tabs or devices.
- Admin search and status filtering are client-side only.
- No pagination, sorting or bulk actions in admin.
- No product, inventory or customer editing; no refunds or stock changes.
- No test runner and no automated tests.
- No real images: placeholders such as `[FOTO: product]` are intentional.
- No final brand copy, logo or palette.
- The starter makes no claim about tax, legal or payment-security compliance.

## Last verification

At the end of Phase 4:

- `npm run lint`: no errors or warnings.
- `npm run typecheck`: OK.
- `npm run build`: OK.
  - Storefront: about 354.9 kB (111.8 kB gzip).
  - Admin chunk: about 23.0 kB (5.4 kB gzip).
  - Blocks demo chunk: about 5.5 kB (2.2 kB gzip).
  - Shared stat-card chunk: about 8.4 kB (2.3 kB gzip).
  - CSS: about 39.5 kB (7.5 kB gzip).
- Lighthouse on `/blocks` and `/admin`: 100 in accessibility, best practices
  and SEO.
- No console errors or warnings in the tested flows.
- No horizontal overflow at 360, 768, 1024 and 1440 px.
- End-to-end flow tested: home, product list, product detail, cart, checkout,
  confirmation.
- Card values were confirmed absent from `localStorage` and `sessionStorage`.
- Demo cart and `demo-order:*` keys were cleaned after testing.

Treat these numbers as a snapshot; rerun the checks instead of assuming they
still hold.

## Recommended next actions

The user has not requested Phase 5. Wait for direction. Reasonable options, only
if the user asks:

1. Apply the pending review fixes above.
2. Add documentation for connecting a real backend and payment gateway.
3. Add tests for money and cart logic after the user approves a test runner.
4. Protect the admin section with real authentication on a backend.

Do not pick one of these on your own.
