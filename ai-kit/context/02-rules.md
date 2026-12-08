# Working rules

This is an English working snapshot of `AGENTS.md`. The original Spanish file is
authoritative. If this snapshot and `AGENTS.md` disagree, follow `AGENTS.md` and
tell the user about the difference.

## Role: assistant, not author

You may:

- Create structure, configuration and boilerplate.
- Refactor, debug and fix responsive problems.
- Review accessibility, types and console errors.
- Write tests and documentation drafts.

You must not:

- Make design decisions without asking the user.
- Rewrite large sections without an approved plan.
- Add features, pages or dependencies the user did not request.

## How to work

- Before a large change, propose a short plan and wait for confirmation.
- Make small, step-by-step changes.
- Do not make commits; the user commits.
- Explain briefly what you did and why.
- Do only what the current task asks. Do not advance to another phase on your
  own.

## Phases

1. **Base:** project, routes, layout, light/dark theme, data types.
2. **Storefront:** home, product list with filters, product detail, cart,
   simulated checkout and order confirmation.
3. **Minimal admin:** sales overview, orders, products, inventory, customers.
4. **Modular blocks** extracted from the above, plus documentation.

Phases 1-4 are complete. Do not start a new phase without an explicit request.

## Data model and money

- Define explicit types for `Product`, `Variant`, `Category`, `CartItem`,
  `Cart`, `Order`, `OrderStatus`, `Customer` and `Money` in `src/types`.
- Money is stored as an integer in the minor unit (cents), never as a floating
  point value. Format it with `Intl.NumberFormat`.
- Subtotal, sample tax, discounts, shipping and total are pure functions in
  `src/lib`.
- Order and payment statuses are literal unions, never free-form strings.

## Cart and checkout

- Cart state uses React (`useReducer` and context), without external libraries
  unless the user approves one.
- Persist to `localStorage` inside `try/catch`. The app must still work when
  storage is empty, invalid or unavailable.
- Checkout is simulated: a validated form, order summary and confirmation with
  sample data.
- Never capture, store or log real card data. Payment fields are sample-only
  and must be clearly labelled as such.
- Do not claim tax, legal or payment-security compliance. Document where the
  buyer would connect a payment gateway and a backend.

## Data and API

- Typed sample data lives in `src/data` (products, categories, orders,
  customers).
- Components access data through typed asynchronous functions in
  `src/lib/api`, so the buyer can replace the layer with a real API without
  touching components.
- Every list and page handles loading, empty and error states.

## Stack conventions

- **TypeScript:** strict mode, no `any`, explicit prop types.
- **Tailwind CSS:** utility classes, no inline styles, theme tokens. Check the
  installed version and use the matching syntax.
- **shadcn/ui:** add components with the official CLI. Base components live in
  `src/components/ui`; do not modify them without telling the user.
- **Routing:** React Router, with the admin section lazy-loaded.
- Light and dark themes from the start.

## Modular blocks

Every block (product card, product grid, filters, variant selector, mini cart,
order summary, checkout form, orders table, stat card, etc.) must:

- Live in `src/components/blocks`, isolated and ready to copy.
- Have typed props and receive data through props.
- Not import other blocks or depend on global state.
- Start with a comment listing its dependencies.
- Be accessible and responsive, with its own demo.

## Quality

- Semantic HTML and accessibility: labels, `alt`, visible focus, contrast,
  keyboard navigation, screen-reader announcements for cart changes, and
  `prefers-reduced-motion`.
- Mobile-first. Test at 360, 768, 1024 and 1440 px. No horizontal scroll. Touch
  targets of at least 44 px.
- Basic SEO: per-page titles and meta descriptions, well-ordered headings.
- Performance: optimised images with lazy loading, no layout shifts, lazy-load
  heavy routes.
- No console errors or warnings, and no `console.log` in the delivery.
- Unit tests for money and cart logic. Ask the user before installing a test
  tool. **Current exception:** the user chose "no tests for now", so do not
  install Vitest or test tooling until they approve it.

## Dependencies and originality

- Only necessary dependencies. Before adding one, state its name, version and
  licence, and wait for approval.
- Only licences that allow commercial use and resale. Keep `CREDITS.md` current.
- Do not copy code, structure or designs from existing stores or templates.
  Implement only from the user's wireframes and instructions.
- Do not generate images, illustrations, logos or final copy. Use placeholders
  such as `[FOTO: product]` and remind the user to add their own content or
  licensed assets.

## Project structure

```text
/src
  /components/ui         shadcn/ui
  /components/layout     page structure
  /components/blocks     modular blocks
  /features/store        storefront pages
  /features/admin        admin pages
  /data  /lib  /hooks  /types
/docs                    documentation
README.md  CREDITS.md  CHANGELOG.md
```

## Delivery

- Before finishing a task, run lint, typecheck and build, and report the
  results.
- Leave no stray files: `.env`, `node_modules`, keys or test files.
- Documentation in English: installation, structure, connecting an API and a
  payment gateway, copying a block, and credits.

## Language

- Reply to the user in Spanish.
- Code, comments, README, CHANGELOG and demo copy in English.

## When in doubt

Ask. Do not invent platform requirements; the user reviews official rules.
