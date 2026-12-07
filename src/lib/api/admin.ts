import {
  buildInventory,
  calculateSalesSummary,
  summarizeCustomers,
  type CustomerSummary,
  type InventoryItem,
  type SalesSummary,
} from "@/lib/admin";
import { categories } from "@/data/categories";
import { customers } from "@/data/customers";
import { orders } from "@/data/orders";
import { products } from "@/data/products";
import type { Order, Product } from "@/types";

import { wait, type ApiOptions } from "./client";

export interface AdminOrder extends Order {
  readonly customerName: string;
  readonly customerEmail: string;
}

export interface AdminProduct {
  readonly product: Product;
  readonly categoryName: string;
}

function withCustomer(order: Order): AdminOrder {
  const customer = customers.find((item) => item.id === order.customerId);
  return {
    ...order,
    customerName:
      customer === undefined
        ? order.shippingAddress.fullName
        : `${customer.firstName} ${customer.lastName}`,
    customerEmail: customer?.email ?? "—",
  };
}

function newestFirst(a: Order, b: Order): number {
  return b.createdAt.localeCompare(a.createdAt);
}

export async function getSalesSummary(
  options: ApiOptions = {},
): Promise<SalesSummary> {
  await wait(300, options.signal);
  return calculateSalesSummary(orders, customers);
}

export async function getOrders(
  options: ApiOptions = {},
): Promise<readonly AdminOrder[]> {
  await wait(350, options.signal);
  return [...orders].sort(newestFirst).map(withCustomer);
}

export async function getRecentOrders(
  limit = 5,
  options: ApiOptions = {},
): Promise<readonly AdminOrder[]> {
  await wait(300, options.signal);
  return [...orders].sort(newestFirst).slice(0, limit).map(withCustomer);
}

export async function getAdminProducts(
  options: ApiOptions = {},
): Promise<readonly AdminProduct[]> {
  await wait(300, options.signal);
  return products.map((product) => ({
    product,
    categoryName:
      categories.find((category) => category.id === product.categoryId)?.name ??
      "Uncategorized",
  }));
}

export async function getInventory(
  options: ApiOptions = {},
): Promise<readonly InventoryItem[]> {
  await wait(300, options.signal);
  return [...buildInventory(products)].sort((a, b) => {
    if (a.stock !== b.stock) {
      return a.stock - b.stock;
    }
    return a.productName.localeCompare(b.productName);
  });
}

export async function getCustomers(
  options: ApiOptions = {},
): Promise<readonly CustomerSummary[]> {
  await wait(300, options.signal);
  return summarizeCustomers(customers, orders);
}
