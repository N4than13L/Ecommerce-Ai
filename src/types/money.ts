/**
 * Money is always stored as an integer amount in the currency's minor unit
 * (for example cents for EUR/USD). Never use floating point amounts for money.
 *
 * Format it for display with `Intl.NumberFormat` and the currency code.
 */
export interface Money {
  /** Integer amount in the minor unit, e.g. 1999 means 19.99. */
  readonly amount: number;
  /** ISO 4217 currency code, e.g. "EUR". */
  readonly currency: string;
}
