import { useEffect, useState } from "react";

export type AsyncState<T> =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "success"; data: T };

interface StoredResult<T> {
  key: string;
  state: AsyncState<T>;
}

/**
 * Runs an async loader and tracks loading, error and success states.
 * Changing the key or the loader starts a new request and aborts the previous
 * one. State is only updated from async callbacks, never synchronously.
 */
export function useAsync<T>(
  key: string,
  load: (signal: AbortSignal) => Promise<T>,
): AsyncState<T> {
  const [result, setResult] = useState<StoredResult<T> | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    let active = true;

    load(controller.signal)
      .then((data) => {
        if (active) {
          setResult({ key, state: { status: "success", data } });
        }
      })
      .catch((error: unknown) => {
        if (!active) {
          return;
        }
        if (error instanceof DOMException && error.name === "AbortError") {
          return;
        }
        setResult({
          key,
          state: {
            status: "error",
            message:
              error instanceof Error
                ? error.message
                : "Something went wrong. Please try again.",
          },
        });
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, [key, load]);

  if (result === null || result.key !== key) {
    return { status: "loading" };
  }

  return result.state;
}
