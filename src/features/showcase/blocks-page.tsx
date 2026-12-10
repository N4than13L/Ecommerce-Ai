import { useMemo, useState } from "react";
import type { FormEvent, ReactNode } from "react";

import { CartLineItem } from "@/components/blocks/cart-line-item";
import { CheckoutForm } from "@/components/blocks/checkout-form";
import { OrderSummary } from "@/components/blocks/order-summary";
import { OrdersTable } from "@/components/blocks/orders-table";
import { ProductCard } from "@/components/blocks/product-card";
import { ProductFilters } from "@/components/blocks/product-filters";
import { ProductGrid } from "@/components/blocks/product-grid";
import { QuantityStepper } from "@/components/blocks/quantity-stepper";
import { StatCard } from "@/components/blocks/stat-card";
import { VariantSelector } from "@/components/blocks/variant-selector";
import { categories } from "@/data/categories";
import { customers } from "@/data/customers";
import { orders } from "@/data/orders";
import { products } from "@/data/products";
import { usePageMeta } from "@/hooks/use-page-meta";
import { isProductSort, type ProductSort } from "@/lib/api";
import {
  emptyCheckoutValues,
  validateCheckout,
  type CheckoutErrors,
  type CheckoutValues,
} from "@/lib/checkout";
import { formatMoney } from "@/lib/money";
import type { CartItem } from "@/types";

const featuredProduct = products[0];
const firstVariant = featuredProduct.variants[0];

const sampleCartItem: CartItem = {
  productId: featuredProduct.id,
  productSlug: featuredProduct.slug,
  variantId: firstVariant.id,
  name: featuredProduct.name,
  variantTitle: firstVariant.title,
  image: featuredProduct.images[0],
  unitPrice: firstVariant.price,
  quantity: 2,
};

const sampleOrderRows = orders.slice(0, 3).map((order) => {
  const customer = customers.find((item) => item.id === order.customerId);
  return {
    ...order,
    customerName:
      customer === undefined
        ? order.shippingAddress.fullName
        : `${customer.firstName} ${customer.lastName}`,
    customerEmail: customer?.email,
  };
});

interface DemoSectionProps {
  id: string;
  title: string;
  dependencies: string;
  children: ReactNode;
}

function DemoSection({
  id,
  title,
  dependencies,
  children,
}: DemoSectionProps) {
  return (
    <section
      aria-labelledby={`${id}-heading`}
      className="scroll-mt-24 border-t py-10 first:border-t-0 first:pt-0"
    >
      <h2 id={`${id}-heading`} className="text-xl font-semibold">
        {title}
      </h2>
      <p className="mt-1 text-sm text-muted-foreground">
        Dependencies:{" "}
        <code className="rounded bg-muted px-1.5 py-0.5 text-xs">
          {dependencies}
        </code>
      </p>
      <div className="mt-6">{children}</div>
    </section>
  );
}

export default function BlocksPage() {
  usePageMeta({
    title: "Blocks — Cobalt Row",
    description:
      "Standalone e-commerce blocks: product card, grid, filters, cart, checkout and admin tables.",
  });

  const [quantity, setQuantity] = useState(1);
  const [variantId, setVariantId] = useState(firstVariant.id);
  const [search, setSearch] = useState("");
  const [categorySlug, setCategorySlug] = useState("");
  const [sort, setSort] = useState<ProductSort>("featured");

  const [checkoutValues, setCheckoutValues] =
    useState<CheckoutValues>(emptyCheckoutValues);
  const [checkoutErrors, setCheckoutErrors] = useState<CheckoutErrors>({});
  const [checkoutNotice, setCheckoutNotice] = useState("");

  // Mirrors the matching in `getProducts` so the demo counter follows the
  // controls. The demo reads sample data directly; the storefront uses the API.
  const resultCount = useMemo(() => {
    const term = search.trim().toLowerCase();
    const categoryId =
      categorySlug === ""
        ? undefined
        : categories.find((item) => item.slug === categorySlug)?.id;

    return products.filter((product) => {
      if (categoryId !== undefined && product.categoryId !== categoryId) {
        return false;
      }
      if (term === "") {
        return true;
      }
      return (
        product.name.toLowerCase().includes(term) ||
        product.description.toLowerCase().includes(term) ||
        (product.tags?.some((tag) => tag.toLowerCase().includes(term)) ??
          false)
      );
    }).length;
  }, [search, categorySlug]);

  function handleCheckoutSubmit(
    event: FormEvent<HTMLFormElement>,
  ): void {
    event.preventDefault();
    const nextErrors = validateCheckout(checkoutValues);
    setCheckoutErrors(nextErrors);

    const firstError = (
      Object.keys(nextErrors) as (keyof CheckoutValues)[]
    )[0];
    if (firstError !== undefined) {
      document.getElementById(`checkout-${firstError}`)?.focus();
      setCheckoutNotice("");
      return;
    }

    setCheckoutNotice(
      "Demo only: validation passed. No order was created and card values are not stored.",
    );
  }

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <header className="max-w-2xl">
        <h1 className="text-page-title font-semibold tracking-tight">
          Block library
        </h1>
        <p className="mt-2 text-muted-foreground">
          Every block lives in <code>src/components/blocks</code>, receives its
          data through typed props and does not depend on global store state.
          Copy the file you need and keep its dependencies.
        </p>
        <p className="mt-2 text-sm text-muted-foreground">
          Sample content uses placeholder markers such as [FOTO: product].
          Replace them with your own licensed images and copy.
        </p>
      </header>

      <div className="mt-10">
        <DemoSection
          id="product-card"
          title="Product card"
          dependencies="react-router-dom, ui/badge, lib/money, lib/product"
        >
          <ul className="grid max-w-sm gap-4 sm:grid-cols-1">
            <li className="h-full">
              <ProductCard product={featuredProduct} />
            </li>
          </ul>
        </DemoSection>

        <DemoSection
          id="product-grid"
          title="Product grid"
          dependencies="react (children only)"
        >
          <ProductGrid>
            {products.slice(0, 3).map((product) => (
              <li key={product.id} className="h-full">
                <ProductCard product={product} />
              </li>
            ))}
          </ProductGrid>
        </DemoSection>

        <DemoSection
          id="product-filters"
          title="Product filters"
          dependencies="ui/input, ui/label, lib/api (sort types)"
        >
          <ProductFilters
            search={search}
            categorySlug={categorySlug}
            sort={sort}
            categories={categories}
            categoriesLoading={false}
            resultCount={resultCount}
            onSearchChange={setSearch}
            onCategoryChange={setCategorySlug}
            onSortChange={(value) => {
              if (isProductSort(value)) {
                setSort(value);
              }
            }}
            onClear={() => {
              setSearch("");
              setCategorySlug("");
              setSort("featured");
            }}
          />
          <p className="mt-3 text-sm text-muted-foreground">
            Controlled demo state: search “{search}”, category “
            {categorySlug}”, sort “{sort}”. The block does not read the URL.
          </p>
        </DemoSection>

        <DemoSection
          id="quantity-stepper"
          title="Quantity stepper"
          dependencies="lucide-react, ui/button"
        >
          <QuantityStepper
            value={quantity}
            onChange={setQuantity}
            label="Demo quantity"
          />
        </DemoSection>

        <DemoSection
          id="variant-selector"
          title="Variant selector"
          dependencies="react, lib/utils, types"
        >
          <VariantSelector
            variants={featuredProduct.variants}
            selectedVariantId={variantId}
            onSelect={setVariantId}
            legend="Select a size"
          />
          <p className="mt-3 text-sm text-muted-foreground">
            Selected variant id: {variantId}
          </p>
        </DemoSection>

        <DemoSection
          id="cart-line-item"
          title="Cart line item"
          dependencies="lucide-react, react-router-dom, ui/button, lib/money"
        >
          <ul className="max-w-2xl">
            <CartLineItem
              item={sampleCartItem}
              onQuantityChange={() => undefined}
              onRemove={() => undefined}
            />
          </ul>
          <p className="mt-3 text-sm text-muted-foreground">
            Static demo row: quantity and remove handlers are intentionally
            empty here. The parent owns that logic.
          </p>
        </DemoSection>

        <DemoSection
          id="order-summary"
          title="Order summary card"
          dependencies="ui/separator, lib/money"
        >
          <div className="max-w-md">
            <OrderSummary items={[sampleCartItem]} />
          </div>
        </DemoSection>

        <DemoSection
          id="checkout-form"
          title="Checkout form"
          dependencies="ui/input, ui/label, ui/button, lib/checkout (types)"
        >
          <div className="max-w-2xl">
            <CheckoutForm
              values={checkoutValues}
              errors={checkoutErrors}
              status="idle"
              onFieldChange={(field, value) => {
                setCheckoutValues((current) => ({
                  ...current,
                  [field]: value,
                }));
                setCheckoutErrors((current) => ({
                  ...current,
                  [field]: undefined,
                }));
              }}
              onSubmit={handleCheckoutSubmit}
            />
            {checkoutNotice !== "" ? (
              <p role="status" className="mt-4 text-sm text-muted-foreground">
                {checkoutNotice}
              </p>
            ) : null}
          </div>
        </DemoSection>

        <DemoSection
          id="stat-card"
          title="Stat cards"
          dependencies="none"
        >
          <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            <StatCard
              label="Revenue (paid)"
              value={formatMoney({ amount: 40540, currency: "USD" })}
              hint="Sample value"
            />
            <StatCard
              label="Orders"
              value="8"
              hint="Paid orders only"
            />
            <StatCard
              label="Customers"
              value="6"
              hint="Sample records"
            />
          </ul>
        </DemoSection>

        <DemoSection
          id="orders-table"
          title="Orders table"
          dependencies="ui/badge, lib/format, lib/money, types"
        >
          <OrdersTable
            orders={sampleOrderRows}
            caption="Sample orders for the block demo"
          />
        </DemoSection>
      </div>
    </div>
  );
}
