import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";

import { PageLoader } from "@/components/layout/page-loader";
import { RootLayout } from "@/components/layout/root-layout";
import { CartPage } from "@/features/store/pages/cart-page";
import { CheckoutPage } from "@/features/store/pages/checkout-page";
import { HomePage } from "@/features/store/pages/home-page";
import { NotFoundPage } from "@/features/store/pages/not-found-page";
import { OrderConfirmationPage } from "@/features/store/pages/order-confirmation-page";
import { ProductDetailPage } from "@/features/store/pages/product-detail-page";
import { ProductListPage } from "@/features/store/pages/product-list-page";

// Heavy and secondary sections are split into their own chunks.
const AdminSection = lazy(() => import("@/features/admin/admin-section"));
const BlocksPage = lazy(() => import("@/features/showcase/blocks-page"));

export function App() {
  return (
    <Routes>
      <Route element={<RootLayout />}>
        <Route index element={<HomePage />} />
        <Route path="products" element={<ProductListPage />} />
        <Route path="product/:slug" element={<ProductDetailPage />} />
        <Route path="cart" element={<CartPage />} />
        <Route path="checkout" element={<CheckoutPage />} />
        <Route path="order/:id" element={<OrderConfirmationPage />} />
        <Route
          path="blocks"
          element={
            <Suspense fallback={<PageLoader label="Loading blocks…" />}>
              <BlocksPage />
            </Suspense>
          }
        />
        <Route
          path="admin/*"
          element={
            <Suspense fallback={<PageLoader label="Loading admin…" />}>
              <AdminSection />
            </Suspense>
          }
        />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
