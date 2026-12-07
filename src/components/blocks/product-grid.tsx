import type { ReactNode } from "react";

/**
 * ProductGrid — responsive grid for product cards.
 *
 * Dependencies: react only. Pass one `<li>` per card as children, for
 * example `<ProductGrid>{products.map((p) => <li key={p.id}><ProductCard
 * product={p} /></li>)}</ProductGrid>`. It is intentionally a layout only:
 * blocks must not import other blocks.
 */
interface ProductGridProps {
  children: ReactNode;
}

export function ProductGrid({ children }: ProductGridProps) {
  return (
    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {children}
    </ul>
  );
}
