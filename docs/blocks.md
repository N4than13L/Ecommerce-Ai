# Blocks

Reusable, self-contained UI blocks live in `src/components/blocks`. Each file is
a single component that receives its data through typed props. Blocks do not
import other blocks and do not read global state (no cart context, no router
state), so you can copy one into another project and keep only its
dependencies.

Open `/blocks` in the running app to see every block with sample data. The page
is lazy-loaded and linked from the footer.

## Available blocks

| Block | File | Props |
| --- | --- | --- |
| Product card | `product-card.tsx` | `product: Product`, optional `showDiscount` |
| Product grid | `product-grid.tsx` | `children` (one `<li>` per card) |
| Product filters | `product-filters.tsx` | current values, categories and change callbacks |
| Quantity stepper | `quantity-stepper.tsx` | `value`, `onChange`, optional `min`, `max`, `label` |
| Variant selector | `variant-selector.tsx` | `variants`, `selectedVariantId`, `onSelect`, optional `legend` |
| Cart line item | `cart-line-item.tsx` | `item`, `onQuantityChange`, `onRemove`, optional `min`, `max` |
| Order summary | `order-summary.tsx` | `items`, optional `children` for the primary action |
| Checkout form | `checkout-form.tsx` | `values`, `errors`, `status`, `submitError`, optional `idPrefix`, `onFieldChange`, `onSubmit` |
| Stat card | `stat-card.tsx` | `label`, `value`, optional `hint` |
| Orders table | `orders-table.tsx` | `orders`, optional `caption` |

## Copying a block

1. Copy the file from `src/components/blocks` into your project.
2. Read its header comment: it lists the dependencies and any routing notes.
3. Install the dependencies it needs. The UI primitives come from shadcn/ui
   (`src/components/ui`): `button`, `input`, `label`, `badge` and `separator`.
4. Keep the imports it uses: `@/lib/money`, `@/lib/product`, `@/lib/format`,
   `@/lib/utils`, `@/lib/checkout`, `@/lib/api` and `@/types`. If you only want
   the markup, replace those helpers with your own equivalents.
5. Pass real data through props. None of the blocks fetches data or stores it.

`product-card.tsx` and `cart-line-item.tsx` use React Router's `Link` to point
to `/product/:slug`. If your app does not use React Router, replace `Link` with
an `<a href>`.

`ProductCard` shows the price of the cheapest variant. Pass `showDiscount` to
cross out the original price when that variant has a `compareAtPrice` higher
than its price; the crossed-out value is read as "Was ..." by screen readers.
The helpers `getCompareAtPrice` and `getDiscountPercentage` live in
`src/lib/product.ts` and are pure, so you can reuse them to sort or badge sales.

Both, and `src/features/store/components/product-image.tsx`, render an `<img>`
when the first image is an `http(s)` URL or a root-relative path such as
`/images/products/tee-1.webp`: `loading="lazy"`, `decoding="async"`,
explicit size and `object-cover`, with an `onError` fallback to the
`[FOTO: ...]` marker. Any other string is treated as a marker and skipped.

`product-grid.tsx` is layout only. Compose it with the cards:

```tsx
<ProductGrid>
  {products.map((product) => (
    <li key={product.id} className="h-full">
      <ProductCard product={product} />
    </li>
  ))}
</ProductGrid>
```

The grid is a container-query context, so the column count follows the width it
actually receives, not the viewport: 2 columns from 36rem, 3 from 44rem and 4
from 67rem. Keep the wrapper and you can place the grid in a sidebar or a narrow
section and it still adapts. `ProductCard` is a container too, so its inner
padding tightens below 13rem.

## Data and money

Blocks expect the domain types from `src/types`. Money is always an integer in
minor units (`1999` is `$19.99`); format it with `formatMoney`. `OrderSummary`
computes subtotal, shipping, sample tax and total with `calculateTotals`, a pure
function in `src/lib/money.ts`. Replace those sample rates with your own rules.

`CheckoutForm` is controlled and deliberately contains no validation. Input ids
use the `idPrefix` prop (default `checkout`), so a page can focus the first
invalid field; pass a different prefix to render two forms on the same page. The
demo calls `validateCheckout` from `src/lib/checkout.ts` and focuses the first
invalid field. Card fields are **sample-only**: never send, store or log real
card data. Connect your payment gateway through hosted fields or a redirect flow
and create the order on your backend.

`ProductFilters` and `OrderSummary` generate their control and heading ids with
React's `useId`, so you can render several instances on one page without
duplicate ids. `ProductFilters` stays controlled: keep the values in your own
state or URL and update them from the callbacks.

## Styling

Blocks use Tailwind CSS utilities and the theme tokens defined in
`src/index.css` (`bg-card`, `text-muted-foreground`, `border`, `ring`, etc.).
They follow the app's light and dark themes automatically. Keep the tokens (or
map them to your own palette) and the blocks will match your design. Avoid
inline styles so the tokens keep working.

Page headings use the fluid type tokens from `src/index.css`: `text-display` for
the home hero, `text-page-title` for page titles and `text-section` for section
headings. Each token uses `clamp()` to scale with the viewport between a minimum
and a maximum, so there are no per-breakpoint sizes. Blocks keep their own small
scale (`text-lg`, `text-sm`) so they fit any layout.

The orders table renders a real `<table>` from the `md` breakpoint up and
stacked cards below it. That keeps it readable and avoids horizontal scrolling
on small screens.

## Accessibility

The blocks use semantic HTML, labelled form controls, visible focus states,
`aria-live` announcements for quantity changes, table captions and `scope`
headers, and touch targets of at least 44 px. Keep these attributes when you
adapt the markup, and test with a keyboard and a screen reader.
