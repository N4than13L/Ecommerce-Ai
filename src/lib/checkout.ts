export interface CheckoutValues {
  firstName: string;
  lastName: string;
  email: string;
  line1: string;
  line2: string;
  city: string;
  region: string;
  postalCode: string;
  country: string;
  /** Sample-only field. Never send it to a server or store it. */
  cardNumber: string;
  /** Sample-only field. Never send it to a server or store it. */
  cardExpiry: string;
  /** Sample-only field. Never send it to a server or store it. */
  cardCvc: string;
}

export type CheckoutErrors = Partial<Record<keyof CheckoutValues, string>>;

export const emptyCheckoutValues: CheckoutValues = {
  firstName: "",
  lastName: "",
  email: "",
  line1: "",
  line2: "",
  city: "",
  region: "",
  postalCode: "",
  country: "",
  cardNumber: "",
  cardExpiry: "",
  cardCvc: "",
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const CARD_NUMBER_PATTERN = /^\d{16}$/;
const CARD_EXPIRY_PATTERN = /^(0[1-9]|1[0-2])\/\d{2}$/;
const CARD_CVC_PATTERN = /^\d{3,4}$/;

/**
 * Validates the simulated checkout form. Card fields are sample-only and must
 * never be captured, stored or logged as real card data.
 */
export function validateCheckout(values: CheckoutValues): CheckoutErrors {
  const errors: CheckoutErrors = {};

  if (values.firstName.trim() === "") {
    errors.firstName = "Enter your first name.";
  }
  if (values.lastName.trim() === "") {
    errors.lastName = "Enter your last name.";
  }
  if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = "Enter a valid email address.";
  }
  if (values.line1.trim() === "") {
    errors.line1 = "Enter your street address.";
  }
  if (values.city.trim() === "") {
    errors.city = "Enter your city.";
  }
  if (values.postalCode.trim() === "") {
    errors.postalCode = "Enter your postal code.";
  }
  if (values.country.trim() === "") {
    errors.country = "Enter your country.";
  }

  if (!CARD_NUMBER_PATTERN.test(values.cardNumber.replace(/\s/g, ""))) {
    errors.cardNumber = "Enter 16 sample digits. Do not use a real card.";
  }
  if (!CARD_EXPIRY_PATTERN.test(values.cardExpiry.trim())) {
    errors.cardExpiry = "Use MM/YY.";
  }
  if (!CARD_CVC_PATTERN.test(values.cardCvc.trim())) {
    errors.cardCvc = "Use 3 or 4 digits.";
  }

  return errors;
}
