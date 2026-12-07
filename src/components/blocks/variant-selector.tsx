import { useId } from "react";

import { cn } from "@/lib/utils";
import type { Variant } from "@/types";

/**
 * VariantSelector — radio group for product variants with sold-out states.
 *
 * Dependencies: react, @/lib/utils, @/types. Controlled: pass the selected
 * variant id and an `onSelect` callback. The radio group name is generated
 * with `useId`, so several selectors can share a page.
 */
interface VariantSelectorProps {
  variants: readonly Variant[];
  selectedVariantId: string;
  onSelect: (variantId: string) => void;
  legend?: string;
}

export function VariantSelector({
  variants,
  selectedVariantId,
  onSelect,
  legend = "Variant",
}: VariantSelectorProps) {
  const groupName = useId();

  return (
    <fieldset className="space-y-3">
      <legend className="text-sm font-medium">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {variants.map((variant) => {
          const isSelected = variant.id === selectedVariantId;
          const isSoldOut = variant.stock === 0;

          return (
            <label
              key={variant.id}
              className={cn(
                "cursor-pointer rounded-lg border px-4 py-2 text-sm transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring",
                isSelected
                  ? "border-primary bg-primary text-primary-foreground"
                  : "hover:bg-muted",
                isSoldOut && "cursor-not-allowed opacity-50",
              )}
            >
              <input
                type="radio"
                name={groupName}
                value={variant.id}
                checked={isSelected}
                disabled={isSoldOut}
                onChange={() => onSelect(variant.id)}
                className="sr-only"
              />
              {variant.title}
              {isSoldOut ? " (sold out)" : ""}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
