import { useState } from "react";

import { StateMessage } from "@/components/common/state-message";
import { Button } from "@/components/ui/button";
import { useCustomers } from "@/hooks/use-admin";
import { usePageMeta } from "@/hooks/use-page-meta";

import { CustomersTable } from "../components/customers-table";
import { TableSkeleton } from "../components/table-skeleton";

export default function AdminCustomersPage() {
  usePageMeta({
    title: "Customers — Admin — [BRAND]",
    description: "Sample customers and their demo order totals.",
  });

  const [reloadKey, setReloadKey] = useState(0);
  const state = useCustomers(reloadKey);
  const customers = state.status === "success" ? state.data : [];

  return (
    <div>
      <header className="max-w-2xl">
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          Customers
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Sample customers. Spent counts paid orders only.
        </p>
        {state.status === "success" ? (
          <p className="mt-1 text-sm text-muted-foreground">
            {customers.length} customers
          </p>
        ) : null}
      </header>

      <div className="mt-6">
        {state.status === "loading" ? <TableSkeleton rows={5} /> : null}

        {state.status === "error" ? (
          <StateMessage
            tone="error"
            title="Could not load customers"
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
        ) : null}

        {state.status === "success" && customers.length === 0 ? (
          <StateMessage
            title="No customers yet"
            description="Sample customers live in src/data/customers.ts."
          />
        ) : null}

        {state.status === "success" && customers.length > 0 ? (
          <CustomersTable customers={customers} />
        ) : null}
      </div>
    </div>
  );
}
