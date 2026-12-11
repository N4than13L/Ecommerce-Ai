import { useState } from "react";
import { Minus, Plus, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { isImageSource } from "@/lib/image";
import { formatMoney, multiplyMoney } from "@/lib/money";
import type { CartItem } from "@/types";

/**
 * CartLineItem — one cart row with image, quantity and total.
 *
 * Dependencies: react, lucide-react, react-router-dom,
 * @/components/ui/button, @/lib/money, @/types. Controlled: the parent owns
 * the quantity and removal logic. The image and stepper are inlined on purpose
 * so this file can be copied without importing other blocks. It links to
 * `/product/:slug`; replace the `Link` with an `<a>` if you do not use React
 * Router. The image is rendered when it is an `http(s)` URL or a
 * root-relative path and replaced by a `[FOTO: ...]` marker otherwise or if it
 * fails to load.
 */
interface CartLineItemProps {
  item: CartItem;
  onQuantityChange: (quantity: number) => void;
  onRemove: () => void;
  min?: number;
  max?: number;
}

export function CartLineItem({
  item,
  onQuantityChange,
  onRemove,
  min = 1,
  max = 99,
}: CartLineItemProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const image = item.image;
  const hasImage = isImageSource(image);
  const imageUrl = hasImage && !imageFailed ? image : undefined;
  const markerLabel = hasImage
    ? `[FOTO: ${item.name}]`
    : (image ?? "[FOTO: product]");

  return (
    <li className="flex flex-col gap-4 border-b py-4 sm:flex-row sm:items-center">
      {imageUrl === undefined ? (
        <div
          role="img"
          aria-label={`[FOTO: ${item.name}]`}
          className="flex h-20 w-20 shrink-0 items-center justify-center rounded-md bg-muted p-2 text-center text-xs text-muted-foreground"
        >
          {markerLabel}
        </div>
      ) : (
        <img
          src={imageUrl}
          alt={item.name}
          width={80}
          height={80}
          loading="lazy"
          decoding="async"
          className="h-20 w-20 shrink-0 rounded-md bg-muted object-cover"
          onError={() => setImageFailed(true)}
        />
      )}

      <div className="flex flex-1 flex-col gap-1">
        <Link
          to={`/product/${item.productSlug}`}
          className="font-medium underline-offset-4 hover:underline"
        >
          {item.name}
        </Link>
        <p className="text-sm text-muted-foreground">{item.variantTitle}</p>
        <p className="text-sm text-muted-foreground">
          {formatMoney(item.unitPrice)} each
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <div
          role="group"
          aria-label={`Quantity for ${item.name}`}
          className="flex items-center gap-1"
        >
          <Button
            type="button"
            variant="outline"
            size="icon"
            className="size-11"
            aria-label="Decrease quantity"
            disabled={item.quantity <= min}
            onClick={() => onQuantityChange(Math.max(min, item.quantity - 1))}
          >
            <Minus aria-hidden="true" />
          </Button>
          <span
            aria-live="polite"
            className="min-w-8 text-center text-sm tabular-nums"
          >
            {item.quantity}
          </span>
          <Button
            type="button"
            variant="outline"
            size="icon"
            className="size-11"
            aria-label="Increase quantity"
            disabled={item.quantity >= max}
            onClick={() => onQuantityChange(Math.min(max, item.quantity + 1))}
          >
            <Plus aria-hidden="true" />
          </Button>
        </div>

        <p className="w-20 text-right font-medium tabular-nums">
          {formatMoney(multiplyMoney(item.unitPrice, item.quantity))}
        </p>

        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="size-11"
          aria-label={`Remove ${item.name} from cart`}
          onClick={onRemove}
        >
          <Trash2 aria-hidden="true" />
        </Button>
      </div>
    </li>
  );
}
