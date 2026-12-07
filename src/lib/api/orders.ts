import { calculateTotals, multiplyMoney } from "@/lib/money";
import type { Address, CartItem, Order, OrderLine } from "@/types";

import { ApiError, wait, type ApiOptions } from "./client";

export interface CreateOrderCustomer {
  firstName: string;
  lastName: string;
  email: string;
}

export interface CreateOrderInput {
  customer: CreateOrderCustomer;
  shippingAddress: Address;
  items: readonly CartItem[];
}

const STORAGE_PREFIX = "demo-order:";
const orders = new Map<string, Order>();

function toOrderLine(item: CartItem): OrderLine {
  return {
    productId: item.productId,
    variantId: item.variantId,
    name: item.name,
    variantTitle: item.variantTitle,
    unitPrice: item.unitPrice,
    quantity: item.quantity,
    total: multiplyMoney(item.unitPrice, item.quantity),
  };
}

/**
 * Simulated checkout. No payment is processed and no real card data is
 * accepted or stored. Replace this function with your backend call.
 */
export async function createOrder(
  input: CreateOrderInput,
  options: ApiOptions = {},
): Promise<Order> {
  await wait(700, options.signal);

  if (input.items.length === 0) {
    throw new ApiError("The cart is empty.");
  }

  const totals = calculateTotals(input.items);
  const now = new Date().toISOString();
  const id = crypto.randomUUID();

  const order: Order = {
    id,
    number: `DEMO-${id.slice(0, 8).toUpperCase()}`,
    status: "processing",
    // Simulated payment: this starter never charges a real card.
    paymentStatus: "paid",
    customerId: `guest:${input.customer.email}`,
    items: input.items.map(toOrderLine),
    ...totals,
    shippingAddress: input.shippingAddress,
    createdAt: now,
    updatedAt: now,
  };

  orders.set(id, order);

  try {
    sessionStorage.setItem(STORAGE_PREFIX + id, JSON.stringify(order));
  } catch {
    // Session storage is optional; the in-memory copy still works.
  }

  return order;
}

export async function getOrderById(
  id: string,
  options: ApiOptions = {},
): Promise<Order | null> {
  await wait(250, options.signal);

  const cached = orders.get(id);
  if (cached !== undefined) {
    return cached;
  }

  try {
    const raw = sessionStorage.getItem(STORAGE_PREFIX + id);
    if (raw === null) {
      return null;
    }
    const parsed: unknown = JSON.parse(raw);
    return parsed as Order;
  } catch {
    return null;
  }
}
