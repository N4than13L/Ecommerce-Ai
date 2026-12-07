import type { CartItem, Money } from "@/types";

import {
  FLAT_SHIPPING_RATE,
  FREE_SHIPPING_THRESHOLD,
  SAMPLE_TAX_RATE,
  STORE_CURRENCY,
} from "./store-config";

const formatterCache = new Map<string, Intl.NumberFormat>();

function getFormatter(locale: string, currency: string): Intl.NumberFormat {
  const key = `${locale}:${currency}`;
  const cached = formatterCache.get(key);
  if (cached !== undefined) {
    return cached;
  }
  const formatter = new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
  });
  formatterCache.set(key, formatter);
  return formatter;
}

/** Formats a money value stored in minor units. */
export function formatMoney(money: Money, locale = "en-US"): string {
  return getFormatter(locale, money.currency).format(money.amount / 100);
}

export function zeroMoney(currency: string): Money {
  return { amount: 0, currency };
}

function assertSameCurrency(a: Money, b: Money): void {
  if (a.currency !== b.currency) {
    throw new Error(`Cannot combine ${a.currency} and ${b.currency}`);
  }
}

export function addMoney(a: Money, b: Money): Money {
  assertSameCurrency(a, b);
  return { amount: a.amount + b.amount, currency: a.currency };
}

export function subtractMoney(a: Money, b: Money): Money {
  assertSameCurrency(a, b);
  return { amount: a.amount - b.amount, currency: a.currency };
}

export function multiplyMoney(money: Money, quantity: number): Money {
  return { amount: money.amount * quantity, currency: money.currency };
}

export function sumMoney(values: readonly Money[], currency: string): Money {
  return values.reduce<Money>(
    (total, value) => addMoney(total, value),
    zeroMoney(currency),
  );
}

export function calculateSubtotal(
  items: readonly CartItem[],
  currency = STORE_CURRENCY,
): Money {
  return sumMoney(
    items.map((item) => multiplyMoney(item.unitPrice, item.quantity)),
    currency,
  );
}

export function calculateTax(subtotal: Money, rate: number): Money {
  return {
    amount: Math.round(subtotal.amount * rate),
    currency: subtotal.currency,
  };
}

export function calculateDiscount(subtotal: Money, percent: number): Money {
  const safePercent = Math.min(Math.max(percent, 0), 100);
  return {
    amount: Math.round((subtotal.amount * safePercent) / 100),
    currency: subtotal.currency,
  };
}

export function calculateShipping(subtotal: Money): Money {
  if (subtotal.amount >= FREE_SHIPPING_THRESHOLD) {
    return zeroMoney(subtotal.currency);
  }
  return { amount: FLAT_SHIPPING_RATE, currency: subtotal.currency };
}

export interface OrderTotals {
  subtotal: Money;
  tax: Money;
  shipping: Money;
  discount: Money;
  total: Money;
}

interface TotalsOptions {
  taxRate?: number;
  discountPercent?: number;
}

/** Pure calculation of the sample order totals. */
export function calculateTotals(
  items: readonly CartItem[],
  options: TotalsOptions = {},
): OrderTotals {
  const subtotal = calculateSubtotal(items);
  const discount = calculateDiscount(subtotal, options.discountPercent ?? 0);
  const taxable = subtractMoney(subtotal, discount);
  const tax = calculateTax(taxable, options.taxRate ?? SAMPLE_TAX_RATE);
  const shipping = calculateShipping(subtotal);
  const total = subtractMoney(
    addMoney(addMoney(subtotal, tax), shipping),
    discount,
  );

  return { subtotal, tax, shipping, discount, total };
}
