interface PageLoaderProps {
  label?: string;
}

export function PageLoader({ label = "Loading…" }: PageLoaderProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-48 items-center justify-center px-4 py-12 text-sm text-muted-foreground"
    >
      {label}
    </div>
  );
}
