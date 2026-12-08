# Quality and definition of done

## Commands

Run from the repository root. On Windows PowerShell, use `npm.cmd`.

```bash
npm install
npm run dev
npm run lint
npm run typecheck
npm run build
npm run preview
```

There is no test command and no test runner installed. Do not add one without
the user's approval.

## Definition of done

A task is done only when all of these are true:

- The change matches the approved scope exactly; no unrequested features or
  pages.
- No design decisions were made without approval.
- No new dependency was added without approval.
- TypeScript is strict: no `any`, no ignored errors, explicit props.
- No `console.log`, `debugger` or leftover commented-out code.
- No secrets, `.env` files, real card data or customer data.
- Lint, typecheck and build pass.
- The affected pages work at 360, 768, 1024 and 1440 px.
- No horizontal scroll and touch targets are at least 44 px.
- Keyboard navigation and visible focus work.
- Loading, empty and error states are handled where the page has async data.
- Money is still an integer in minor units; no floating-point arithmetic.
- The cart still works when `localStorage` is empty, invalid or unavailable.
- Checkout validation still works and card values are not sent or stored.
- No console errors or warnings.
- README and CHANGELOG are updated when behaviour or structure changes.
- `package.json` and the lockfile stay in sync when the version changes.
- No commit was made.

## Manual verification

### Storefront

- `/`: categories and featured products load; loading and error states work.
- `/products`: search, category and sort update the URL and the results.
- `/product/:slug`: variant selection, stock state, quantity limits and
  add-to-cart work.
- `/cart`: quantity controls, remove, clear, summary and checkout link work.
- `/checkout`: empty-cart guard, validation, first invalid field focus, sample
  payment notice and order creation work.
- `/order/:id`: confirmation shows the order; unknown IDs show not found.
- Refresh the cart and confirm it persists. Corrupt the `cart` key and confirm
  the app still starts.
- Confirm no card value appears in `localStorage` or `sessionStorage`.

### Admin

- `/admin`: summary values and recent orders match `src/data`.
- `/admin/orders`: search and status filter update the count and rows.
- `/admin/products`, `/admin/inventory`, `/admin/customers`: loading, error,
  empty and success states; tables become cards below `md`.
- Unknown `/admin/*` route shows the admin not-found message.
- Admin code is not loaded until an admin route is visited.

### Blocks

- `/blocks` renders all 10 blocks with sample data.
- Controlled interactions work: filters, quantity, variant, checkout
  validation.
- Each block still receives data through props and does not import another
  block or global store state.
- Copy instructions in `docs/blocks.md` match the files.

### Theme and accessibility

- Light and dark themes both work and persist.
- The saved theme is applied before React renders.
- Focus is visible on all interactive elements.
- Screen readers announce cart quantity changes and checkout errors.
- `prefers-reduced-motion` is respected.

## Lighthouse

Run Lighthouse in the browser on at least:

- `/`
- `/products`
- `/product/:slug`
- `/cart`
- `/checkout`
- `/admin`
- `/blocks`

Target: 100 in accessibility, best practices and SEO where the page permits.
Investigate any regression before reporting.

## Review checklist for blocks

- Typed props; no `any`.
- Header comment lists dependencies and any router requirement.
- No imports from other blocks.
- No cart context, global state, fetching or storage.
- Data comes only through props.
- Responsive: no overflow at the target widths.
- Semantic HTML: lists, tables, captions, `scope`, labels, fieldsets.
- Accessible names for icon-only buttons.
- Unique IDs when a block can appear more than once.
- Visible focus and 44 px touch targets.
- Theme tokens instead of hard-coded colours.
- Demo updated when props or behaviour change.

## Reporting

When reporting to the user:

- Reply in Spanish.
- State what changed and why.
- List lint, typecheck and build results.
- Mention Lighthouse and responsive checks if performed.
- Call out limitations, risks and anything you did not do.
- Remind the user that no commit was made.
