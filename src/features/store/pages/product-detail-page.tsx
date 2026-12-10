import { useState } from "react";
import { Link, useParams } from "react-router-dom";

import { QuantityStepper } from "@/components/blocks/quantity-stepper";
import { VariantSelector } from "@/components/blocks/variant-selector";
import { StateMessage } from "@/components/common/state-message";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ProductImage } from "@/features/store/components/product-image";
import { useProduct } from "@/hooks/use-catalog";
import { useCart } from "@/hooks/use-cart";
import { usePageMeta } from "@/hooks/use-page-meta";
import { formatMoney } from "@/lib/money";
import type { Product } from "@/types";

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const [reloadKey, setReloadKey] = useState(0);
  const state = useProduct(slug ?? "", reloadKey);
  const product = state.status === "success" ? state.data : null;

  usePageMeta({
    title: product === null ? "Product — Cobalt Row" : `${product.name} — Cobalt Row`,
    description: product?.description,
  });

  if (state.status === "loading") {
    return (
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-2 lg:px-8">
        <Skeleton className="aspect-square w-full rounded-xl" />
        <div className="space-y-4">
          <Skeleton className="h-9 w-3/4" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-2/3" />
          <Skeleton className="h-11 w-40" />
        </div>
      </div>
    );
  }

  if (state.status === "error") {
    return (
      <div className="mx-auto w-full max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
        <StateMessage
          tone="error"
          titleAs="h1"
          title="Could not load the product"
          description={state.message}
          action={
            <Button
              type="button"
              variant="outline"
              className="h-11 px-5"
              onClick={() => setReloadKey((value) => value + 1)}
            >
              Try again
            </Button>
          }
        />
      </div>
    );
  }

  if (product === null) {
    return (
      <div className="mx-auto w-full max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
        <StateMessage
          titleAs="h1"
          title="Product not found"
          description="This product does not exist or is no longer available."
          action={
            <Button asChild className="h-11 px-5">
              <Link to="/products">Back to products</Link>
            </Button>
          }
        />
      </div>
    );
  }

  if (product.variants.length === 0) {
    return (
      <div className="mx-auto w-full max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
        <StateMessage
          titleAs="h1"
          title="Product unavailable"
          description="This product has no variants configured yet."
          action={
            <Button asChild className="h-11 px-5">
              <Link to="/products">Back to products</Link>
            </Button>
          }
        />
      </div>
    );
  }

  return <ProductDetail product={product} />;
}

function ProductDetail({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [selectedVariantId, setSelectedVariantId] = useState(
    product.variants[0]?.id ?? "",
  );
  const [quantity, setQuantity] = useState(1);

  const selectedVariant =
    product.variants.find((variant) => variant.id === selectedVariantId) ??
    product.variants[0];
  const maxQuantity = Math.max(selectedVariant.stock, 1);
  const effectiveQuantity = Math.min(quantity, maxQuantity);
  const canAdd = selectedVariant.stock > 0;

  function handleAddToCart(): void {
    if (!canAdd) {
      return;
    }

    addItem({
      productId: product.id,
      productSlug: product.slug,
      variantId: selectedVariant.id,
      name: product.name,
      variantTitle: selectedVariant.title,
      image: product.images[0],
      unitPrice: selectedVariant.price,
      quantity: effectiveQuantity,
    });
  }

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <Link
        to="/products"
        className="inline-flex min-h-11 items-center text-sm font-medium text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
      >
        ← Back to products
      </Link>

      <div className="mt-6 grid gap-8 md:grid-cols-2">
        <ProductImage
          alt={product.name}
          label={`[FOTO: ${product.name}]`}
          src={product.images[0]}
          className="aspect-square w-full rounded-xl border border-dashed"
        />

        <div className="space-y-6">
          <div>
            <h1 className="text-page-title font-semibold tracking-tight text-balance">
              {product.name}
            </h1>
            <p className="mt-3 text-muted-foreground">{product.description}</p>
          </div>

          <div className="flex items-baseline gap-3">
            <p className="text-2xl font-semibold">
              {formatMoney(selectedVariant.price)}
            </p>
            {selectedVariant.compareAtPrice !== undefined ? (
              <p className="text-sm text-muted-foreground line-through">
                {formatMoney(selectedVariant.compareAtPrice)}
              </p>
            ) : null}
          </div>

          <p className="text-sm text-muted-foreground">
            {selectedVariant.stock > 0
              ? `In stock (${selectedVariant.stock})`
              : "Out of stock"}
          </p>

          <VariantSelector
            variants={product.variants}
            selectedVariantId={selectedVariantId}
            onSelect={(variantId) => {
              setSelectedVariantId(variantId);
              setQuantity(1);
            }}
          />

          <div className="space-y-2">
            <p className="text-sm font-medium">Quantity</p>
            <QuantityStepper
              value={effectiveQuantity}
              onChange={setQuantity}
              max={maxQuantity}
              label="Quantity"
            />
          </div>

          <Button
            type="button"
            size="lg"
            className="h-11 px-5"
            disabled={!canAdd}
            onClick={handleAddToCart}
          >
            Add to cart
          </Button>

          {!canAdd ? (
            <Badge variant="secondary">This variant is out of stock</Badge>
          ) : null}
        </div>
      </div>
    </div>
  );
}
