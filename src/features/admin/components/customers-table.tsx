import { formatShortDate } from "@/lib/format";
import type { CustomerSummary } from "@/lib/admin";
import { formatMoney } from "@/lib/money";

interface CustomersTableProps {
  customers: readonly CustomerSummary[];
}

export function CustomersTable({ customers }: CustomersTableProps) {
  return (
    <div>
      <table className="hidden w-full text-sm md:table">
        <caption className="sr-only">Sample customers</caption>
        <thead>
          <tr className="border-b text-left text-xs tracking-wide text-muted-foreground uppercase">
            <th scope="col" className="py-3 pr-4 font-medium">
              Customer
            </th>
            <th scope="col" className="py-3 pr-4 font-medium">
              Phone
            </th>
            <th scope="col" className="py-3 pr-4 font-medium">
              Customer since
            </th>
            <th scope="col" className="py-3 pr-4 text-right font-medium">
              Orders
            </th>
            <th scope="col" className="py-3 text-right font-medium">
              Spent
            </th>
          </tr>
        </thead>
        <tbody>
          {customers.map((customer) => (
            <tr
              key={customer.id}
              className="border-b align-top last:border-b-0"
            >
              <th scope="row" className="py-3 pr-4 text-left font-medium">
                {customer.firstName} {customer.lastName}
                <span className="block text-xs font-normal text-muted-foreground">
                  {customer.email}
                </span>
              </th>
              <td className="py-3 pr-4 whitespace-nowrap text-muted-foreground">
                {customer.phone ?? "—"}
              </td>
              <td className="py-3 pr-4 whitespace-nowrap text-muted-foreground">
                {formatShortDate(customer.createdAt)}
              </td>
              <td className="py-3 pr-4 text-right tabular-nums">
                {customer.orderCount}
              </td>
              <td className="py-3 text-right font-medium tabular-nums">
                {formatMoney(customer.totalSpent)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <ul className="space-y-3 md:hidden">
        {customers.map((customer) => (
          <li
            key={customer.id}
            className="rounded-xl border bg-card p-4 text-card-foreground"
          >
            <div className="flex items-baseline justify-between gap-3">
              <p className="font-medium">
                {customer.firstName} {customer.lastName}
              </p>
              <p className="font-semibold tabular-nums">
                {formatMoney(customer.totalSpent)}
              </p>
            </div>
            <p className="mt-1 text-sm break-all text-muted-foreground">
              {customer.email}
            </p>
            <p className="text-xs text-muted-foreground">
              {customer.orderCount}{" "}
              {customer.orderCount === 1 ? "order" : "orders"} · Customer since{" "}
              {formatShortDate(customer.createdAt)}
            </p>
            {customer.phone !== undefined ? (
              <p className="mt-1 text-xs text-muted-foreground">
                {customer.phone}
              </p>
            ) : null}
          </li>
        ))}
      </ul>
    </div>
  );
}
