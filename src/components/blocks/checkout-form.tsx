import type { ChangeEventHandler, FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { CheckoutErrors, CheckoutValues } from "@/lib/checkout";

/**
 * CheckoutForm — contact, shipping and sample payment fields.
 *
 * Dependencies: @/components/ui/input, @/components/ui/label,
 * @/components/ui/button, @/lib/checkout (value and error types).
 *
 * Fully controlled: the parent owns the values, validation error messages,
 * submit status and the submit handler. Input ids use the `idPrefix` prop
 * (default `checkout`), for example `checkout-firstName`, so a page can focus
 * the first invalid field. Pass a different prefix to render two forms on the
 * same page. Card fields are sample-only: never send or store them.
 * Validation lives outside the block (`validateCheckout`).
 */
export type CheckoutFormStatus = "idle" | "submitting" | "error";

interface CheckoutFieldProps {
  id: string;
  label: string;
  value: string;
  error?: string;
  type?: string;
  autoComplete?: string;
  inputMode?: "text" | "numeric" | "email" | "tel";
  placeholder?: string;
  required?: boolean;
  onChange: ChangeEventHandler<HTMLInputElement>;
}

function CheckoutField({
  id,
  label,
  value,
  error,
  type = "text",
  autoComplete,
  inputMode,
  placeholder,
  required = false,
  onChange,
}: CheckoutFieldProps) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      <Input
        id={id}
        type={type}
        value={value}
        onChange={onChange}
        autoComplete={autoComplete}
        inputMode={inputMode}
        placeholder={placeholder}
        required={required}
        aria-required={required}
        aria-invalid={error !== undefined}
        aria-describedby={error === undefined ? undefined : `${id}-error`}
        className="h-11"
      />
      {error !== undefined ? (
        <p id={`${id}-error`} className="text-sm text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}

interface CheckoutFormProps {
  values: CheckoutValues;
  errors: CheckoutErrors;
  status: CheckoutFormStatus;
  submitError?: string;
  /** Prefix for the field ids. Defaults to `checkout`. */
  idPrefix?: string;
  onFieldChange: (field: keyof CheckoutValues, value: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
}

export function CheckoutForm({
  values,
  errors,
  status,
  submitError,
  idPrefix = "checkout",
  onFieldChange,
  onSubmit,
}: CheckoutFormProps) {
  function handleChange(
    field: keyof CheckoutValues,
  ): ChangeEventHandler<HTMLInputElement> {
    return (event) => onFieldChange(field, event.target.value);
  }

  return (
    <form noValidate onSubmit={onSubmit} className="space-y-8">
      <fieldset className="space-y-4">
        <legend className="text-lg font-semibold">Contact</legend>
        <div className="grid gap-4 sm:grid-cols-2">
          <CheckoutField
            id={`${idPrefix}-firstName`}
            label="First name"
            value={values.firstName}
            error={errors.firstName}
            autoComplete="given-name"
            required
            onChange={handleChange("firstName")}
          />
          <CheckoutField
            id={`${idPrefix}-lastName`}
            label="Last name"
            value={values.lastName}
            error={errors.lastName}
            autoComplete="family-name"
            required
            onChange={handleChange("lastName")}
          />
        </div>
        <CheckoutField
          id={`${idPrefix}-email`}
          label="Email"
          type="email"
          value={values.email}
          error={errors.email}
          autoComplete="email"
          inputMode="email"
          required
          onChange={handleChange("email")}
        />
      </fieldset>

      <fieldset className="space-y-4">
        <legend className="text-lg font-semibold">Shipping address</legend>
        <CheckoutField
          id={`${idPrefix}-line1`}
          label="Street address"
          value={values.line1}
          error={errors.line1}
          autoComplete="address-line1"
          required
          onChange={handleChange("line1")}
        />
        <CheckoutField
          id={`${idPrefix}-line2`}
          label="Apartment, suite, etc. (optional)"
          value={values.line2}
          autoComplete="address-line2"
          onChange={handleChange("line2")}
        />
        <div className="grid gap-4 sm:grid-cols-2">
          <CheckoutField
            id={`${idPrefix}-city`}
            label="City"
            value={values.city}
            error={errors.city}
            autoComplete="address-level2"
            required
            onChange={handleChange("city")}
          />
          <CheckoutField
            id={`${idPrefix}-region`}
            label="State / region (optional)"
            value={values.region}
            autoComplete="address-level1"
            onChange={handleChange("region")}
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <CheckoutField
            id={`${idPrefix}-postalCode`}
            label="Postal code"
            value={values.postalCode}
            error={errors.postalCode}
            autoComplete="postal-code"
            required
            onChange={handleChange("postalCode")}
          />
          <CheckoutField
            id={`${idPrefix}-country`}
            label="Country"
            value={values.country}
            error={errors.country}
            autoComplete="country-name"
            required
            onChange={handleChange("country")}
          />
        </div>
      </fieldset>

      <fieldset className="space-y-4">
        <legend className="text-lg font-semibold">Payment (sample)</legend>

        <div
          role="note"
          className="rounded-lg border border-dashed bg-muted/40 p-4 text-sm"
        >
          <p className="font-medium">Demo payment fields</p>
          <p className="mt-1 text-muted-foreground">
            Do not enter real card details. No payment is processed and card
            values are never sent or stored.
          </p>
        </div>

        <CheckoutField
          id={`${idPrefix}-cardNumber`}
          label="Card number (sample)"
          value={values.cardNumber}
          error={errors.cardNumber}
          inputMode="numeric"
          autoComplete="off"
          placeholder="0000 0000 0000 0000"
          required
          onChange={handleChange("cardNumber")}
        />
        <div className="grid gap-4 sm:grid-cols-2">
          <CheckoutField
            id={`${idPrefix}-cardExpiry`}
            label="Expiry (sample, MM/YY)"
            value={values.cardExpiry}
            error={errors.cardExpiry}
            inputMode="numeric"
            autoComplete="off"
            placeholder="MM/YY"
            required
            onChange={handleChange("cardExpiry")}
          />
          <CheckoutField
            id={`${idPrefix}-cardCvc`}
            label="CVC (sample)"
            value={values.cardCvc}
            error={errors.cardCvc}
            inputMode="numeric"
            autoComplete="off"
            placeholder="123"
            required
            onChange={handleChange("cardCvc")}
          />
        </div>
      </fieldset>

      {status === "error" ? (
        <p role="alert" className="text-sm text-destructive">
          {submitError ?? "Could not place the order. Please try again."}
        </p>
      ) : null}

      <Button
        type="submit"
        size="lg"
        className="h-11 px-5"
        disabled={status === "submitting"}
      >
        {status === "submitting" ? "Placing demo order…" : "Place demo order"}
      </Button>
    </form>
  );
}
