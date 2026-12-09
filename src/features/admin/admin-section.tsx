import { Link, Route, Routes } from "react-router-dom";

import { StateMessage } from "@/components/common/state-message";
import { Button } from "@/components/ui/button";

import { AdminNav } from "./components/admin-nav";
import AdminCustomersPage from "./pages/admin-customers-page";
import AdminDashboardPage from "./pages/admin-dashboard-page";
import AdminInventoryPage from "./pages/admin-inventory-page";
import AdminOrdersPage from "./pages/admin-orders-page";
import AdminProductsPage from "./pages/admin-products-page";

/**
 * Lazy-loaded admin section. It renders its own navigation and nested routes,
 * so the storefront bundle stays small.
 */
export default function AdminSection() {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="lg:grid lg:grid-cols-[210px_minmax(0,1fr)] lg:gap-10">
        <AdminNav />
        <div className="mt-6 min-w-0 lg:mt-0">
          <Routes>
            <Route index element={<AdminDashboardPage />} />
            <Route path="orders" element={<AdminOrdersPage />} />
            <Route path="products" element={<AdminProductsPage />} />
            <Route path="inventory" element={<AdminInventoryPage />} />
            <Route path="customers" element={<AdminCustomersPage />} />
            <Route
              path="*"
              element={
                <StateMessage
                  titleAs="h1"
                  title="Admin page not found"
                  description="This admin page does not exist."
                  action={
                    <Button asChild className="h-11 px-5">
                      <Link to="/admin">Back to overview</Link>
                    </Button>
                  }
                />
              }
            />
          </Routes>
        </div>
      </div>
    </div>
  );
}
