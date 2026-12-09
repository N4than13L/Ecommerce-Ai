import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

interface StateMessageProps {
  title: string;
  description?: string;
  action?: ReactNode;
  tone?: "default" | "error";
  /** Use "h1" when the message is the only heading on the page. */
  titleAs?: "h1" | "h2";
}

/**
 * Shared loading/empty/error panel. Depends on the theme tokens in
 * src/index.css; no other components.
 */
export function StateMessage({
  title,
  description,
  action,
  tone = "default",
  titleAs = "h2",
}: StateMessageProps) {
  const Heading = titleAs;

  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      className={cn(
        "rounded-xl border border-dashed p-8 text-center",
        tone === "error" && "border-destructive/40",
      )}
    >
      <Heading
        className={cn(
          "font-semibold",
          titleAs === "h1" ? "text-page-title" : "text-lg",
        )}
      >
        {title}
      </Heading>
      {description !== undefined ? (
        <p className="mx-auto mt-2 max-w-prose text-sm text-muted-foreground">
          {description}
        </p>
      ) : null}
      {action !== undefined ? (
        <div className="mt-4 flex justify-center">{action}</div>
      ) : null}
    </div>
  );
}
