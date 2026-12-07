import { calculateTotals, multiplyMoney } from "@/lib/money";
import type {
  Address,
  CartItem,
  Customer,
  Order,
  OrderStatus,
  PaymentStatus,
} from "@/types";

import { customers } from "./customers";
import { products } from "./products";

interface SampleOrderInput {
  readonly id: string;
  readonly number: string;
  readonly customerId: string;
  readonly status: OrderStatus;
  readonly paymentStatus: PaymentStatus;
  readonly createdAt: string;
  readonly address: Omit<Address, "fullName">;
  /** Triples of product id, variant id and quantity. */
  readonly lines: readonly (readonly [string, string, number])[];
}

function requireCustomer(id: string): Customer {
  const customer = customers.find((item) => item.id === id);
  if (customer === undefined) {
    throw new Error(`Sample order references an unknown customer: ${id}`);
  }
  return customer;
}

function buildOrder(input: SampleOrderInput): Order {
  const customer = requireCustomer(input.customerId);

  const items: CartItem[] = input.lines.map(([productId, variantId, quantity]) => {
    const product = products.find((item) => item.id === productId);
    if (product === undefined) {
      throw new Error(`Sample order references an unknown product: ${productId}`);
    }
    const variant = product.variants.find((item) => item.id === variantId);
    if (variant === undefined) {
      throw new Error(`Sample order references an unknown variant: ${variantId}`);
    }

    return {
      productId: product.id,
      productSlug: product.slug,
      variantId: variant.id,
      name: product.name,
      variantTitle: variant.title,
      image: product.images[0],
      unitPrice: variant.price,
      quantity,
    };
  });

  const totals = calculateTotals(items);

  return {
    id: input.id,
    number: input.number,
    status: input.status,
    paymentStatus: input.paymentStatus,
    customerId: customer.id,
    items: items.map((item) => ({
      productId: item.productId,
      variantId: item.variantId,
      name: item.name,
      variantTitle: item.variantTitle,
      unitPrice: item.unitPrice,
      quantity: item.quantity,
      total: multiplyMoney(item.unitPrice, item.quantity),
    })),
    ...totals,
    shippingAddress: {
      fullName: `${customer.firstName} ${customer.lastName}`,
      ...input.address,
    },
    createdAt: input.createdAt,
    updatedAt: input.createdAt,
  };
}

/** Sample orders for the admin demo. Replace them with your own data. */
export const orders: readonly Order[] = [
  buildOrder({
    id: "ord_1041",
    number: "DEMO-1041",
    customerId: "cust_ada",
    status: "delivered",
    paymentStatus: "paid",
    createdAt: "2026-12-04T15:20:00.000Z",
    address: {
      line1: "1 Analytical Way",
      city: "London",
      region: "Greater London",
      postalCode: "EC1A 1AA",
      country: "United Kingdom",
    },
    lines: [
      ["prod_tshirt", "var_tshirt_m", 1],
      ["prod_mug", "var_mug_11", 1],
    ],
  }),
  buildOrder({
    id: "ord_1040",
    number: "DEMO-1040",
    customerId: "cust_alan",
    status: "shipped",
    paymentStatus: "paid",
    createdAt: "2026-12-03T09:05:00.000Z",
    address: {
      line1: "2 Enigma Court",
      city: "Manchester",
      region: "Greater Manchester",
      postalCode: "M1 2AB",
      country: "United Kingdom",
    },
    lines: [["prod_hoodie", "var_hoodie_l", 1]],
  }),
  buildOrder({
    id: "ord_1039",
    number: "DEMO-1039",
    customerId: "cust_grace",
    status: "processing",
    paymentStatus: "paid",
    createdAt: "2026-12-02T18:40:00.000Z",
    address: {
      line1: "3 Compiler Street",
      city: "Arlington",
      region: "VA",
      postalCode: "22201",
      country: "United States",
    },
    lines: [["prod_tote", "var_tote_natural", 2]],
  }),
  buildOrder({
    id: "ord_1038",
    number: "DEMO-1038",
    customerId: "cust_linus",
    status: "paid",
    paymentStatus: "paid",
    createdAt: "2026-12-01T12:12:00.000Z",
    address: {
      line1: "4 Kernel Lane",
      city: "Helsinki",
      postalCode: "00100",
      country: "Finland",
    },
    lines: [["prod_notebook", "var_notebook_lined", 3]],
  }),
  buildOrder({
    id: "ord_1037",
    number: "DEMO-1037",
    customerId: "cust_margaret",
    status: "cancelled",
    paymentStatus: "refunded",
    createdAt: "2026-11-29T08:00:00.000Z",
    address: {
      line1: "5 Apollo Drive",
      city: "Boston",
      region: "MA",
      postalCode: "02108",
      country: "United States",
    },
    lines: [["prod_poster", "var_poster_a3", 1]],
  }),
  buildOrder({
    id: "ord_1036",
    number: "DEMO-1036",
    customerId: "cust_ken",
    status: "delivered",
    paymentStatus: "paid",
    createdAt: "2026-11-27T20:30:00.000Z",
    address: {
      line1: "6 Unix Avenue",
      city: "Murray Hill",
      region: "NJ",
      postalCode: "07974",
      country: "United States",
    },
    lines: [
      ["prod_bottle", "var_bottle_500", 1],
      ["prod_socks", "var_socks_one", 2],
    ],
  }),
  buildOrder({
    id: "ord_1035",
    number: "DEMO-1035",
    customerId: "cust_ada",
    status: "processing",
    paymentStatus: "paid",
    createdAt: "2026-11-24T11:45:00.000Z",
    address: {
      line1: "1 Analytical Way",
      city: "London",
      region: "Greater London",
      postalCode: "EC1A 1AA",
      country: "United Kingdom",
    },
    lines: [["prod_pens", "var_pens_black", 2]],
  }),
  buildOrder({
    id: "ord_1034",
    number: "DEMO-1034",
    customerId: "cust_grace",
    status: "pending",
    paymentStatus: "unpaid",
    createdAt: "2026-11-22T16:10:00.000Z",
    address: {
      line1: "3 Compiler Street",
      city: "Arlington",
      region: "VA",
      postalCode: "22201",
      country: "United States",
    },
    lines: [["prod_cap", "var_cap_one", 1]],
  }),
  buildOrder({
    id: "ord_1033",
    number: "DEMO-1033",
    customerId: "cust_alan",
    status: "delivered",
    paymentStatus: "paid",
    createdAt: "2026-11-18T13:25:00.000Z",
    address: {
      line1: "2 Enigma Court",
      city: "Manchester",
      region: "Greater Manchester",
      postalCode: "M1 2AB",
      country: "United Kingdom",
    },
    lines: [
      ["prod_tshirt", "var_tshirt_l", 2],
      ["prod_notebook", "var_notebook_dotted", 1],
    ],
  }),
  buildOrder({
    id: "ord_1032",
    number: "DEMO-1032",
    customerId: "cust_ken",
    status: "shipped",
    paymentStatus: "paid",
    createdAt: "2026-11-12T10:00:00.000Z",
    address: {
      line1: "6 Unix Avenue",
      city: "Murray Hill",
      region: "NJ",
      postalCode: "07974",
      country: "United States",
    },
    lines: [["prod_mug", "var_mug_11", 2]],
  }),
];
