export type ApiErrorCode = "not_found" | "unknown";

export class ApiError extends Error {
  readonly code: ApiErrorCode;

  constructor(message: string, code: ApiErrorCode = "unknown") {
    super(message);
    this.name = "ApiError";
    this.code = code;
  }
}

export interface ApiOptions {
  signal?: AbortSignal;
}

/** Simulates network latency so loading states are visible in the demo. */
export function wait(ms: number, signal?: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(new DOMException("The request was aborted.", "AbortError"));
      return;
    }

    const timeout = setTimeout(() => {
      signal?.removeEventListener("abort", handleAbort);
      resolve();
    }, ms);

    function handleAbort(): void {
      clearTimeout(timeout);
      reject(new DOMException("The request was aborted.", "AbortError"));
    }

    signal?.addEventListener("abort", handleAbort, { once: true });
  });
}
