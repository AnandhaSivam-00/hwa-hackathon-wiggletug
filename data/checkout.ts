import { BillingState } from "@/lib/types";

/** Discount and promo related data */
export const PROMO_CODES: Record<string, number> = {
    GOODBOY10: 0.1,
    HAPPY10: 0.1,
};

/**
 * Billing related data
 */

/** States offered in the billing state dropdown. */
export const BILLING_STATES = ['Tamilnadu', 'Keralam', 'Pondicherry'] as const satisfies readonly BillingState[]
export const BILLING_COUNTRY = 'India'