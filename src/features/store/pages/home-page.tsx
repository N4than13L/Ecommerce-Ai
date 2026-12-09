import { useState } from "react";
import { Link } from "react-router-dom";

import { ProductCard } from "@/components/blocks/product-card";
import { ProductGrid } from "@/components/blocks/product-grid";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ProductGridSkeleton } from "@/features/store/components/product-grid-skeleton";
import { ProductImage } from "@/features/store/components/product-image";
import { StateMessage } from "@/components/common/state-message";
import { useCategories, useFeaturedProducts } from "@/hooks/use-catalog";
import { usePageMeta } from "@/hooks/use-page-meta";

export function HomePage() {
  usePageMeta({
    title: "[BRAND] — Store",
    description:
      "[META DESCRIPTION] Replace this text with the store description.",
  });

  const [categoriesReload, setCategoriesReload] = useState(0);
  const [featuredReload, setFeaturedReload] = useState(0);
  const categoriesState = useCategories(categoriesReload);
  const featuredState = useFeaturedProducts(4, featuredReload);

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <section
        aria-labelledby="home-heading"
        className="grid gap-8 lg:grid-cols-2 lg:items-center"
      >
        <div>
          <p className="text-sm font-medium text-muted-foreground">
            Phase 2 · Storefront
          </p>
          <h1
            id="home-heading"
            className="mt-3 text-display font-semibold tracking-tight text-balance"
          >
            [HEADLINE]
          </h1>
          <p className="mt-4 text-base text-muted-foreground">
            [INTRO TEXT] This is the storefront placeholder. Replace the
            bracketed copy with your own content.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg" className="h-11 px-5">
              <Link to="/products">Shop products</Link>
            </Button>
          </div>
        </div>

        <ProductImage
          alt="[FOTO: hero image]"
          label="[FOTO: hero image]"
          className="aspect-[4/3] w-full rounded-xl border border-dashed"
        />
      </section>

      <section aria-labelledby="categories-heading" className="mt-16">
        <h2 id="categories-heading" className="text-section font-semibold">
          Shop by category
        </h2>

        <div className="mt-4">
          {categoriesState.status === "loading" ? (
            <div aria-hidden="true" className="flex flex-wrap gap-3">
              {Array.from({ length: 4 }, (_, index) => (
                <Skeleton key={index} className="h-11 w-32" />
              ))}
            </div>
          ) : null}

          {categoriesState.status === "error" ? (
            <StateMessage
              tone="error"
              title="Could not load categories"
              description={categoriesState.message}
              action={
                <Button
                  type="button"
                  variant="outline"
                  className="h-11 px-5"
                  onClick={() => setCategoriesReload((value) => value + 1)}
                >
                  Try again
                </Button>
              }
            />
          ) : null}

          {categoriesState.status === "success" ? (
            <ul className="flex flex-wrap gap-3">
              {categoriesState.data.map((category) => (
                <li key={category.id}>
                  <Link
                    to={`/products?category=${category.slug}`}
                    className="inline-flex min-h-11 items-center rounded-lg border px-4 text-sm font-medium transition-colors hover:bg-muted"
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </section>

      <section aria-labelledby="featured-heading" className="mt-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 id="featured-heading" className="text-section font-semibold">
            Featured products
          </h2>
          <Link
            to="/products"
            className="inline-flex min-h-11 items-center text-sm font-medium underline-offset-4 hover:underline"
          >
            View all products
          </Link>
        </div>

        <div className="mt-4">
          {featuredState.status === "loading" ? (
            <ProductGridSkeleton count={4} />
          ) : null}

          {featuredState.status === "error" ? (
            <StateMessage
              tone="error"
              title="Could not load featured products"
              description={featuredState.message}
              action={
                <Button
                  type="button"
                  variant="outline"
                  className="h-11 px-5"
                  onClick={() => setFeaturedReload((value) => value + 1)}
                >
                  Try again
                </Button>
              }
            />
          ) : null}

          {featuredState.status === "success" &&
          featuredState.data.length === 0 ? (
            <StateMessage
              title="No featured products yet"
              description="Mark some products as featured in src/data/products.ts."
            />
          ) : null}

          {featuredState.status === "success" &&
          featuredState.data.length > 0 ? (
            <ProductGrid>
              {featuredState.data.map((product) => (
                <li key={product.id} className="h-full">
                  <ProductCard product={product} />
                </li>
              ))}
            </ProductGrid>
          ) : null}
        </div>
      </section>
    </div>
  );
}
