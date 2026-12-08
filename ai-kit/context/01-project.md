# Project context

## Product

An e-commerce starter for selling on marketplaces. It includes a storefront and
a small admin panel, both using typed sample data and no backend. The starter is
meant to be adapted by the buyer: replace the sample API and connect a payment
gateway on a backend they control.

The design (wireframes, palette, typography, final copy and brand name) belongs
to the author. The agent implements and helps; it does not invent the product
identity.

## Stack

| Tool         | Version / note                                                     |
| ------------ | ------------------------------------------------------------------ |
| Vite         | 8.4.1                                                              |
| React        | 19.3.1                                                             |
| TypeScript   | 5.9.3, strict mode                                                 |
| Tailwind CSS | 4.3.5, CSS-first syntax in `src/index.css`                         |
| shadcn/ui    | Generated with the official CLI; components in `src/components/ui` |
| React Router | 7.18.7                                                             |
| lucide-react | 1.88.0                                                             |
| Node.js      | 22 or newer (developed with Node 26)                               |
| npm          | 10 or newer                                                        |

On Windows PowerShell, run npm as `npm.cmd`. Git was not installed in the
original environment; do not assume it exists.

## Current status

- Phase 1: project, routes, layout, light/dark theme, domain types. Complete.
- Phase 2: storefront, cart, simulated checkout and order confirmation.
  Complete.
- Phase 3: minimal admin panel (overview, orders, products, inventory,
  customers). Complete.
- Phase 4: 10 modular blocks in `src/components/blocks`, `/blocks` demo and
  `docs/blocks.md`. Complete.
- No phase 5 has been requested. Do not start new work without instruction.

Version: `0.4.0`.

## Routes

| Route              | Page                                                            | Loading |
| ------------------ | --------------------------------------------------------------- | ------- |
| `/`                | Home: categories and featured products                          | Eager   |
| `/products`        | Product list; filters live in the URL (`q`, `category`, `sort`) | Eager   |
| `/product/:slug`   | Product detail, variant and quantity selection                  | Eager   |
| `/cart`            | Cart with line items and order summary                          | Eager   |
| `/checkout`        | Simulated checkout form and summary                             | Eager   |
| `/order/:id`       | Order confirmation for a demo order in session storage          | Eager   |
| `/admin`           | Sales overview and recent orders                                | Lazy    |
| `/admin/orders`    | Orders with local search and status filter                      | Lazy    |
| `/admin/products`  | Catalog table                                                   | Lazy    |
| `/admin/inventory` | One row per variant with stock flags                            | Lazy    |
| `/admin/customers` | Customers with order count and paid total                       | Lazy    |
| `/blocks`          | Demo for every reusable block                                   | Lazy    |
| `*`                | Not found                                                       | Eager   |

The admin section is a single lazy chunk with nested routes rendered by
`src/features/admin/admin-section.tsx`. The blocks demo is a separate lazy
chunk.

## Repository structure

```text
src/
  app/
    app.tsx                 Route definitions
  components/
    blocks/                 10 copy-paste blocks
    common/                 Shared state message
    layout/                 Header, footer, root layout, page loader
    ui/                     shadcn/ui components (CLI-generated)
  data/                     Sample categories, products, customers, orders
  features/
    admin/
      admin-section.tsx     Lazy admin layout and nested routes
      components/           Admin nav, product/inventory/customer tables
      pages/                Overview, orders, products, inventory, customers
    cart/
      cart-provider.tsx     useReducer + context + persistence
    showcase/
      blocks-page.tsx       Lazy `/blocks` demo
    store/
      components/           Product image and grid skeleton
      pages/                Home, list, detail, cart, checkout, order, 404
  hooks/                    Async, cart, catalog, order, admin, page meta, theme
  lib/
    api/                    Async data layer (products, orders, admin)
    cart/                   Pure reducer and localStorage validation
    admin.ts                Sales, inventory and customer aggregation
    checkout.ts             Checkout values, errors and validation
    format.ts               Short date formatting
    money.ts                Money helpers and pure order totals
    product.ts              Starting price, stock and variant helpers
    store-config.ts         Currency, sample tax, shipping, stock thresholds
    theme.ts                Theme persistence helpers
  types/                    Domain types
docs/
  blocks.md                 How to copy and adapt a block
```

## Commands

| Command             | Purpose                                      |
| ------------------- | -------------------------------------------- |
| `npm run dev`       | Start Vite (default `http://localhost:5173`) |
| `npm run lint`      | ESLint                                       |
| `npm run typecheck` | TypeScript build mode                        |
| `npm run build`     | Typecheck and production build               |
| `npm run preview`   | Preview the production build                 |

There is no test script and no test runner installed.

## Hard constraints

- All money is an integer in the currency's minor unit; never a float.
- Currency is USD and formatting uses `en-US` by default.
- The checkout is simulated. No real payment is processed.
- Sample card fields must never be sent, stored or logged.
- The admin panel has no authentication or authorization.
- Sample content uses placeholders; do not generate final images, logos or copy.
- Only dependencies with commercial-use and resale-friendly licences.
- Do not copy code, structure or designs from existing stores or templates.
- Keep `CREDITS.md` up to date if dependencies change.
