import { Badge } from "@/components/ui/badge";
import { isLowStock, isOutOfStock, type InventoryItem } from "@/lib/admin";
import { formatMoney } from "@/lib/money";

interface InventoryTableProps {
  items: readonly InventoryItem[];
}

function StockBadge({ stock }: { stock: number }) {
  if (isOutOfStock(stock)) {
    return <Badge variant="destructive">Out of stock</Badge>;
  }
  if (isLowStock(stock)) {
    return <Badge variant="secondary">Low stock</Badge>;
  }
  return <Badge variant="outline">In stock</Badge>;
}

export function InventoryTable({ items }: InventoryTableProps) {
  return (
    <div>
      <table className="hidden w-full text-sm md:table">
        <caption className="sr-only">Sample inventory by variant</caption>
        <thead>
          <tr className="border-b text-left text-xs tracking-wide text-muted-foreground uppercase">
            <th scope="col" className="py-3 pr-4 font-medium">
              Product
            </th>
            <th scope="col" className="py-3 pr-4 font-medium">
              Variant
            </th>
            <th scope="col" className="py-3 pr-4 font-medium">
              SKU
            </th>
            <th scope="col" className="py-3 pr-4 text-right font-medium">
              Price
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
          {items.map((item) => (
            <tr
              key={item.variantId}
              className="border-b align-top last:border-b-0"
            >
              <th scope="row" className="py-3 pr-4 text-left font-medium">
                {item.productName}
              </th>
              <td className="py-3 pr-4 text-muted-foreground">
                {item.variantTitle}
              </td>
              <td className="py-3 pr-4 font-mono text-xs text-muted-foreground">
                {item.sku}
              </td>
              <td className="py-3 pr-4 text-right tabular-nums">
                {formatMoney(item.price)}
              </td>
              <td className="py-3 pr-4 text-right tabular-nums">
                {item.stock}
              </td>
              <td className="py-3 text-right">
                <StockBadge stock={item.stock} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <ul className="space-y-3 md:hidden">
        {items.map((item) => (
          <li
            key={item.variantId}
            className="rounded-xl border bg-card p-4 text-card-foreground"
          >
            <div className="flex items-baseline justify-between gap-3">
              <p className="font-medium">{item.productName}</p>
              <p className="font-semibold tabular-nums">
                {formatMoney(item.price)}
              </p>
            </div>
            <p className="mt-1 text-sm text-muted-foreground">
              {item.variantTitle} · {item.sku}
            </p>
            <p className="text-xs text-muted-foreground">
              {item.stock} in stock
            </p>
            <div className="mt-3">
              <StockBadge stock={item.stock} />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
