export interface Customer {
  readonly id: string;
  readonly email: string;
  readonly firstName: string;
  readonly lastName: string;
  readonly phone?: string;
  /** ISO 8601 date string. */
  readonly createdAt: string;
}
