import { Badge } from "@/components/ui/badge";
import type { AdminProduct } from "@/lib/api/admin";
import { getStartingPrice, getTotalStock, isInStock } from "@/lib/product";
import { formatMoney } from "@/lib/money";

interface ProductsTableProps {
  products: readonly AdminProduct[];
}

export function ProductsTable({ products }: ProductsTableProps) {
  return (
    <div>
      <table className="hidden w-full text-sm md:table">
        <caption className="sr-only">Sample products</caption>
        <thead>
          <tr className="border-b text-left text-xs tracking-wide text-muted-foreground uppercase">
            <th scope="col" className="py-3 pr-4 font-medium">
              Product
            </th>
            <th scope="col" className="py-3 pr-4 font-medium">
              Category
            </th>
            <th scope="col" className="py-3 pr-4 text-right font-medium">
              Variants
            </th>
            <th scope="col" className="py-3 pr-4 text-right font-medium">
              From
            </th>
            <th scope="col" className="py-3 pr-4 text-right font-medium">
              Stock
            </th>
            <th scope="col" className="py-3 text-right font-medium">
              State
            </th>
          </tr>
        </thead>
        <tbody>
          {products.map(({ product, categoryName }) => {
            const inStock = isInStock(product);
            return (
              <tr
                key={product.id}
                className="border-b align-top last:border-b-0"
              >
                <th scope="row" className="py-3 pr-4 text-left font-medium">
                  {product.name}
                  <span className="block text-xs font-normal text-muted-foreground">
                    {product.slug}
                  </span>
                </th>
                <td className="py-3 pr-4 text-muted-foreground">
                  {categoryName}
                </td>
                <td className="py-3 pr-4 text-right tabular-nums">
                  {product.variants.length}
                </td>
                <td className="py-3 pr-4 text-right tabular-nums">
                  {formatMoney(getStartingPrice(product))}
                </td>
                <td className="py-3 pr-4 text-right tabular-nums">
                  {getTotalStock(product)}
                </td>
                <td className="py-3 text-right">
                  <Badge variant={inStock ? "secondary" : "destructive"}>
                    {inStock ? "In stock" : "Out of stock"}
                  </Badge>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <ul className="space-y-3 md:hidden">
        {products.map(({ product, categoryName }) => {
          const inStock = isInStock(product);
          return (
            <li
              key={product.id}
              className="rounded-xl border bg-card p-4 text-card-foreground"
            >
              <div className="flex items-baseline justify-between gap-3">
                <p className="font-medium">{product.name}</p>
                <p className="font-semibold tabular-nums">
                  {formatMoney(getStartingPrice(product))}
                </p>
              </div>
              <p className="mt-1 text-xs text-muted-foreground">
                {categoryName} · {product.variants.length}{" "}
                {product.variants.length === 1 ? "variant" : "variants"} ·{" "}
                {getTotalStock(product)} in stock
              </p>
              <div className="mt-3">
                <Badge variant={inStock ? "secondary" : "destructive"}>
                  {inStock ? "In stock" : "Out of stock"}
                </Badge>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
