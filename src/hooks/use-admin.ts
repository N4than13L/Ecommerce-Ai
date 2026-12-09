import { useCallback } from "react";

import { useAsync, type AsyncState } from "@/hooks/use-async";
import {
  getAdminProducts,
  getCustomers,
  getInventory,
  getOrders,
  getRecentOrders,
  getSalesSummary,
  type AdminOrder,
  type AdminProduct,
} from "@/lib/api/admin";
import type { CustomerSummary, InventoryItem, SalesSummary } from "@/lib/admin";

export function useSalesSummary(reloadKey = 0): AsyncState<SalesSummary> {
  const load = useCallback(
    (signal: AbortSignal) => getSalesSummary({ signal }),
    [],
  );
  return useAsync(`admin:summary:${reloadKey}`, load);
}

export function useAdminOrders(
  reloadKey = 0,
): AsyncState<readonly AdminOrder[]> {
  const load = useCallback((signal: AbortSignal) => getOrders({ signal }), []);
  return useAsync(`admin:orders:${reloadKey}`, load);
}

export function useRecentOrders(
  limit = 5,
  reloadKey = 0,
): AsyncState<readonly AdminOrder[]> {
  const load = useCallback(
    (signal: AbortSignal) => getRecentOrders(limit, { signal }),
    [limit],
  );
  return useAsync(`admin:recent:${limit}:${reloadKey}`, load);
}

export function useAdminProducts(
  reloadKey = 0,
): AsyncState<readonly AdminProduct[]> {
  const load = useCallback(
    (signal: AbortSignal) => getAdminProducts({ signal }),
    [],
  );
  return useAsync(`admin:products:${reloadKey}`, load);
}

export function useInventory(
  reloadKey = 0,
): AsyncState<readonly InventoryItem[]> {
  const load = useCallback(
    (signal: AbortSignal) => getInventory({ signal }),
    [],
  );
  return useAsync(`admin:inventory:${reloadKey}`, load);
}

export function useCustomers(
  reloadKey = 0,
): AsyncState<readonly CustomerSummary[]> {
  const load = useCallback(
    (signal: AbortSignal) => getCustomers({ signal }),
    [],
  );
  return useAsync(`admin:customers:${reloadKey}`, load);
}
