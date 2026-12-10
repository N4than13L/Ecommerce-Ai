import { useState } from "react";
import type { FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";

import { CheckoutForm } from "@/components/blocks/checkout-form";
import { OrderSummary } from "@/components/blocks/order-summary";
import { StateMessage } from "@/components/common/state-message";
import { Button } from "@/components/ui/button";
import { useCart } from "@/hooks/use-cart";
import { usePageMeta } from "@/hooks/use-page-meta";
import { createOrder } from "@/lib/api";
import {
  emptyCheckoutValues,
  validateCheckout,
  type CheckoutErrors,
  type CheckoutValues,
} from "@/lib/checkout";

export function CheckoutPage() {
  usePageMeta({
    title: "Checkout — Cobalt Row",
    description:
      "Simulated checkout for the sample store. No payment is processed.",
  });

  const navigate = useNavigate();
  const { state, clearCart } = useCart();
  const [values, setValues] = useState<CheckoutValues>(emptyCheckoutValues);
  const [errors, setErrors] = useState<CheckoutErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "error">(
    "idle",
  );
  const [submitError, setSubmitError] = useState("");

  function handleFieldChange(field: keyof CheckoutValues, value: string): void {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  }

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>,
  ): Promise<void> {
    event.preventDefault();

    const nextErrors = validateCheckout(values);
    setErrors(nextErrors);

    const firstError = (
      Object.keys(nextErrors) as (keyof CheckoutValues)[]
    )[0];
    if (firstError !== undefined) {
      document.getElementById(`checkout-${firstError}`)?.focus();
      return;
    }

    if (state.items.length === 0) {
      return;
    }

    setStatus("submitting");
    setSubmitError("");

    try {
      // Card fields are deliberately excluded: this is a simulated checkout.
      const order = await createOrder({
        customer: {
          firstName: values.firstName.trim(),
          lastName: values.lastName.trim(),
          email: values.email.trim(),
        },
        shippingAddress: {
          fullName: `${values.firstName} ${values.lastName}`.trim(),
          line1: values.line1.trim(),
          line2:
            values.line2.trim() === "" ? undefined : values.line2.trim(),
          city: values.city.trim(),
          region:
            values.region.trim() === "" ? undefined : values.region.trim(),
          postalCode: values.postalCode.trim(),
          country: values.country.trim(),
        },
        items: state.items,
      });

      navigate(`/order/${order.id}`, { replace: true });
      clearCart();
    } catch (error) {
      setStatus("error");
      setSubmitError(
        error instanceof Error
          ? error.message
          : "Could not place the order. Please try again.",
      );
    }
  }

  if (state.items.length === 0 && status !== "submitting") {
    return (
      <div className="mx-auto w-full max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
        <h1 className="text-page-title font-semibold tracking-tight">Checkout</h1>
        <div className="mt-8">
          <StateMessage
            title="Your cart is empty"
            description="Add some products before checking out."
            action={
              <Button asChild className="h-11 px-5">
                <Link to="/products">Browse products</Link>
              </Button>
            }
          />
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <header className="max-w-2xl">
        <h1 className="text-page-title font-semibold tracking-tight">Checkout</h1>
        <p className="mt-2 text-muted-foreground">
          This is a simulated checkout. No payment is processed.
        </p>
      </header>

      <div className="mt-8 grid gap-8 md:grid-cols-[minmax(0,1fr)_300px] lg:grid-cols-[minmax(0,1fr)_360px]">
        <CheckoutForm
          values={values}
          errors={errors}
          status={status}
          submitError={submitError}
          onFieldChange={handleFieldChange}
          onSubmit={handleSubmit}
        />

        <div className="md:sticky md:top-20 md:self-start">
          <OrderSummary items={state.items} />
        </div>
      </div>
    </div>
  );
}
