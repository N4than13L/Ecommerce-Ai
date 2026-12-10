import { Link } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { usePageMeta } from "@/hooks/use-page-meta";

export function NotFoundPage() {
  usePageMeta({
    title: "Page not found — Cobalt Row",
    description: "The page you are looking for does not exist.",
  });

  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <p className="text-sm font-medium text-muted-foreground">404</p>
      <h1 className="mt-3 text-page-title font-semibold tracking-tight">
        Page not found
      </h1>
      <p className="mt-4 text-muted-foreground">
        The page you are looking for does not exist or has moved.
      </p>
      <div className="mt-8">
        <Button asChild className="h-11 px-5">
          <Link to="/">Back to home</Link>
        </Button>
      </div>
    </div>
  );
}
