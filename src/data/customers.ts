import type { Customer } from "@/types";

/** Sample customers for the admin demo. Replace them with your own data. */
export const customers: readonly Customer[] = [
  {
    id: "cust_ada",
    firstName: "Ada",
    lastName: "Lovelace",
    email: "ada@example.com",
    phone: "+1 555 0101",
    createdAt: "2026-03-02T10:00:00.000Z",
  },
  {
    id: "cust_alan",
    firstName: "Alan",
    lastName: "Turing",
    email: "alan@example.com",
    phone: "+44 20 7946 0102",
    createdAt: "2026-04-18T09:30:00.000Z",
  },
  {
    id: "cust_grace",
    firstName: "Grace",
    lastName: "Hopper",
    email: "grace@example.com",
    phone: "+1 555 0103",
    createdAt: "2026-05-27T14:15:00.000Z",
  },
  {
    id: "cust_linus",
    firstName: "Linus",
    lastName: "Torvalds",
    email: "linus@example.com",
    phone: "+358 9 1234567",
    createdAt: "2026-07-09T08:45:00.000Z",
  },
  {
    id: "cust_margaret",
    firstName: "Margaret",
    lastName: "Hamilton",
    email: "margaret@example.com",
    phone: "+1 555 0105",
    createdAt: "2026-09-21T17:20:00.000Z",
  },
  {
    id: "cust_ken",
    firstName: "Ken",
    lastName: "Thompson",
    email: "ken@example.com",
    phone: "+1 555 0106",
    createdAt: "2026-10-30T11:05:00.000Z",
  },
];
