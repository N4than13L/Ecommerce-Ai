import type { Customer, Money, Order, Product } from "@/types";

import { sumMoney, zeroMoney } from "./money";
import { LOW_STOCK_THRESHOLD, STORE_CURRENCY } from "./store-config";

export interface SalesSummary {
  /** Revenue from paid sample orders. */
  revenue: Money;
  paidOrderCount: number;
  averageOrderValue: Money;
  customerCount: number;
}

/** Pure aggregation used by the admin overview. */
export function calculateSalesSummary(
  orders: readonly Order[],
  customers: readonly Customer[],
  currency = STORE_CURRENCY,
): SalesSummary {
  const paidOrders = orders.filter((order) => order.paymentStatus === "paid");
  const revenue = sumMoney(
    paidOrders.map((order) => order.total),
    currency,
  );

  return {
    revenue,
    paidOrderCount: paidOrders.length,
    averageOrderValue:
      paidOrders.length === 0
        ? zeroMoney(currency)
        : {
            amount: Math.round(revenue.amount / paidOrders.length),
            currency,
          },
    customerCount: customers.length,
  };
}

export interface InventoryItem {
  productId: string;
  productName: string;
  productSlug: string;
  variantId: string;
  variantTitle: string;
  sku: string;
  price: Money;
  stock: number;
}

/** Flattens the catalog into one row per variant. */
export function buildInventory(
  products: readonly Product[],
): readonly InventoryItem[] {
  return products.flatMap((product) =>
    product.variants.map((variant) => ({
      productId: product.id,
      productName: product.name,
      productSlug: product.slug,
      variantId: variant.id,
      variantTitle: variant.title,
      sku: variant.sku,
      price: variant.price,
      stock: variant.stock,
    })),
  );
}

export function isLowStock(
  stock: number,
  threshold = LOW_STOCK_THRESHOLD,
): boolean {
  return stock > 0 && stock <= threshold;
}

export function isOutOfStock(stock: number): boolean {
  return stock === 0;
}

export interface CustomerSummary extends Customer {
  /** Number of sample orders placed by this customer. */
  orderCount: number;
  /** Total of their paid sample orders. */
  totalSpent: Money;
}

/** Joins customers with their sample orders for the admin table. */
export function summarizeCustomers(
  customers: readonly Customer[],
  orders: readonly Order[],
  currency = STORE_CURRENCY,
): readonly CustomerSummary[] {
  return customers.map((customer) => {
    const customerOrders = orders.filter(
      (order) => order.customerId === customer.id,
    );
    const paidOrders = customerOrders.filter(
      (order) => order.paymentStatus === "paid",
    );

    return {
      ...customer,
      orderCount: customerOrders.length,
      totalSpent: sumMoney(
        paidOrders.map((order) => order.total),
        currency,
      ),
    };
  });
}
