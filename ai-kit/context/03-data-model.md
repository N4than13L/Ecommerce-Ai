# Data model and business rules

## Money

`Money` is always an integer in the currency's minor unit.

```ts
export interface Money {
  readonly amount: number; // 1999 means 19.99
  readonly currency: string; // ISO 4217, e.g. "USD"
}
```

- Never store money as a float.
- Format with `formatMoney` in `src/lib/money.ts`, which uses
  `Intl.NumberFormat` and caches formatters.
- `addMoney`, `subtractMoney`, `multiplyMoney` and `sumMoney` throw or assume
  matching currencies; totals use `STORE_CURRENCY`.
- Store configuration lives in `src/lib/store-config.ts`:

| Setting                   | Value   | Meaning                            |
| ------------------------- | ------- | ---------------------------------- |
| `STORE_CURRENCY`          | `"USD"` | All sample prices                  |
| `SAMPLE_TAX_RATE`         | `0.08`  | 8% sample tax, not tax advice      |
| `FREE_SHIPPING_THRESHOLD` | `7500`  | Free shipping at $75.00            |
| `FLAT_SHIPPING_RATE`      | `599`   | $5.99 flat shipping                |
| `MAX_ITEM_QUANTITY`       | `99`    | Upper bound per cart line          |
| `LOW_STOCK_THRESHOLD`     | `5`     | Low-stock flag at 5 units or fewer |

`calculateTotals(items, options)` returns `subtotal`, `tax`, `shipping`,
`discount` and `total`. The discount is a percentage clamped to 0-100. The tax is
calculated on the discounted subtotal. Shipping is based on the subtotal before
the discount.

## Domain types

### Product and catalog

```ts
interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
  image?: string; // URL or "[FOTO: category]"
}

interface Variant {
  id: string;
  sku: string;
  title: string;
  price: Money;
  compareAtPrice?: Money;
  stock: number;
  options: Readonly<Record<string, string>>;
}

interface Product {
  id: string;
  slug: string;
  name: string;
  description: string;
  categoryId: string;
  images: readonly string[]; // URLs or "[FOTO: product]"
  variants: readonly Variant[];
  tags?: readonly string[];
  featured?: boolean;
  createdAt: string; // ISO 8601
}
```

### Cart

```ts
interface CartItem {
  productId: string;
  productSlug: string;
  variantId: string;
  name: string;
  variantTitle: string;
  image?: string;
  unitPrice: Money; // price captured when added
  quantity: number;
}

interface Cart {
  items: readonly CartItem[];
  currency: string;
}
```

The runtime cart state is `CartState` in `src/lib/cart/cart-reducer.ts`, shaped
as `{ items, currency }`.

Cart actions:

- `add`: ignores items with a different currency; merges by `variantId`;
  clamps quantity to 1-99.
- `remove`: removes by `variantId`.
- `setQuantity`: quantity `<= 0` removes the line; otherwise clamps to 1-99.
- `clear`: empties the cart.

Persistence:

- `localStorage` key: `"cart"`.
- Reads and writes are wrapped in `try/catch`.
- Stored data is validated field by field before use; invalid or missing data
  returns `null` and the app starts with an empty cart.
- Storage failures must never break the app.

### Orders

```ts
type OrderStatus =
  | "pending"
  | "paid"
  | "processing"
  | "shipped"
  | "delivered"
  | "cancelled"
  | "refunded";

type PaymentStatus = "unpaid" | "authorized" | "paid" | "failed" | "refunded";

interface Address {
  fullName: string;
  line1: string;
  line2?: string;
  city: string;
  region?: string;
  postalCode: string;
  country: string;
}

interface OrderLine {
  productId: string;
  variantId: string;
  name: string;
  variantTitle: string;
  unitPrice: Money;
  quantity: number;
  total: Money;
}

interface Order {
  id: string;
  number: string;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  customerId: string;
  items: readonly OrderLine[];
  subtotal: Money;
  tax: Money;
  shipping: Money;
  discount: Money;
  total: Money;
  shippingAddress: Address;
  createdAt: string;
  updatedAt: string;
}
```

### Customer

```ts
interface Customer {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  createdAt: string;
}
```

## Checkout

`src/lib/checkout.ts` defines `CheckoutValues`, `CheckoutErrors`,
`emptyCheckoutValues` and `validateCheckout`.

Fields: `firstName`, `lastName`, `email`, `line1`, `line2`, `city`, `region`,
`postalCode`, `country`, `cardNumber`, `cardExpiry`, `cardCvc`.

Validation rules:

- First name, last name, line 1, city, postal code and country are required.
- Email must match a basic address pattern.
- Card number: exactly 16 digits after removing spaces.
- Expiry: `MM/YY`.
- CVC: 3 or 4 digits.

Important:

- Card fields are **sample-only**. They are never included in the order payload,
  stored or logged.
- The checkout page focuses `checkout-<firstInvalidField>` after validation.
- `createOrder` is simulated and sets `status: "processing"` and
  `paymentStatus: "paid"` for the demo.
- The demo order lives in an in-memory `Map` and in `sessionStorage` under
  `demo-order:<id>`. `getOrderById` reads memory first, then session storage.
- Replacing this with a real backend means a `POST /api/orders` call plus
  gateway webhook confirmation; no card data should pass through this app.

## API layer

`src/lib/api/index.ts` exports the public storefront API:

- `getCategories(options)`
- `getProducts(filters, options)`
- `getFeaturedProducts(limit, options)`
- `getProductBySlug(slug, options)`
- `createOrder(input, options)`
- `getOrderById(id, options)`
- `isProductSort(value)`
- Types: `ProductFilters`, `ProductSort`, `CreateOrderInput`,
  `CreateOrderCustomer`, `ApiOptions`, `ApiErrorCode` and `ApiError`.

Every function is asynchronous, typed and accepts `ApiOptions` with an optional
`AbortSignal`. Sample functions add short delays so loading states are visible.

Admin functions live in `src/lib/api/admin.ts` and are imported directly by
`src/hooks/use-admin.ts`, not through the storefront barrel:

- `getSalesSummary(options)`
- `getOrders(options)`
- `getRecentOrders(limit, options)`
- `getAdminProducts(options)`
- `getInventory(options)`
- `getCustomers(options)`

Admin joins:

```ts
interface AdminOrder extends Order {
  customerName: string;
  customerEmail: string;
}

interface AdminProduct {
  product: Product;
  categoryName: string;
}
```

## Admin aggregations

`src/lib/admin.ts` contains pure functions:

- `calculateSalesSummary(orders, customers)`:
  - Revenue counts only `paymentStatus === "paid"`.
  - Paid order count is the number of paid orders.
  - Average order value is rounded integer revenue divided by paid orders, or
    zero.
  - Customer count is the number of sample customers.
- `buildInventory(products)`: one row per variant.
- `isLowStock(stock)`: `stock > 0 && stock <= 5`.
- `isOutOfStock(stock)`: `stock === 0`.
- `summarizeCustomers(customers, orders)`:
  - `orderCount` counts all orders, including unpaid and cancelled.
  - `totalSpent` counts paid orders only.

## Sample data

`src/data` contains:

- 4 categories.
- 10 products with 21 variants.
- 6 customers (`cust_ada` and others).
- 10 orders (`ord_1032` to `ord_1041`), with mixed order and payment statuses.

Order totals are derived with `calculateTotals`, not written by hand. Products
and order lines use placeholder image markers such as `[FOTO: sample t-shirt]`.

There is no `src/data/index.ts` barrel: pages import the specific data module
so admin-only sample data does not enter the storefront bundle.

## Replacing the API

Keep the function signatures and replace the bodies. Example:

```ts
export async function getProducts(
  filters: ProductFilters = {},
  options: ApiOptions = {},
): Promise<readonly Product[]> {
  const response = await fetch(
    `/api/products?${new URLSearchParams(filters)}`,
    {
      signal: options.signal,
    },
  );
  if (!response.ok) throw new Error("Could not load products.");
  return (await response.json()) as Product[];
}
```

Move admin aggregation, order search and status filtering to a trusted backend
when the data is real. Never expose an admin API that is protected only by
client-side code.
