import type { ReactNode } from "react";

/**
 * ProductGrid — responsive grid for product cards.
 *
 * Dependencies: react only. Pass one `<li>` per card as children, for
 * example `<ProductGrid>{products.map((p) => <li key={p.id}><ProductCard
 * product={p} /></li>)}</ProductGrid>`. It is intentionally a layout only:
 * blocks must not import other blocks.
 *
 * The grid is its own container-query context, so the column count follows the
 * width available to the grid instead of the viewport: 2 columns from 36rem,
 * 3 from 44rem and 4 from 67rem. That keeps it usable inside a sidebar or a
 * narrow section.
 */
interface ProductGridProps {
  children: ReactNode;
}

export function ProductGrid({ children }: ProductGridProps) {
  return (
    <div className="@container">
      <ul className="grid grid-cols-1 gap-4 @min-[36rem]:grid-cols-2 @min-[44rem]:grid-cols-3 @min-[67rem]:grid-cols-4">
        {children}
      </ul>
    </div>
  );
}
