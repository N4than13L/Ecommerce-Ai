import { useCallback } from "react";

import { useAsync, type AsyncState } from "@/hooks/use-async";
import { getOrderById } from "@/lib/api";
import type { Order } from "@/types";

export function useOrder(
  id: string,
  reloadKey = 0,
): AsyncState<Order | null> {
  const load = useCallback(
    (signal: AbortSignal) => getOrderById(id, { signal }),
    [id],
  );
  return useAsync(`order:${id}:${reloadKey}`, load);
}
