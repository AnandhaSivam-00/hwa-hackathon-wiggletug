import type { ReactNode } from "react";
import { z } from "zod";

import type { BILLING_COUNTRY, BillingState } from "@/data/checkout";

import type {
    checkoutRequestSchema,
    contactInfoSchema,
    shippingAddressPayloadSchema,
} from "./validations";

export type { BillingState } from "@/data/checkout";

export interface ContextProviderProps {
    children: ReactNode
}

/** Control-panel button ids used by the product demo. */
export type BtnId = "power" | "lock" | "timer" | "spring" | "speed";

export type QuickStepsCardType = readonly {
    readonly number: string;
    readonly label: string;
    readonly href: string;
}[]

/**
 * A single normalized line stored in the Redux cart slice, where `price` is the unit price
 * and the line total is `price * quantity`.
 */
export interface CartItem {
    id: string;
    name: string;
    image: string;
    alt: string;
    price: number;
    isAttachement: boolean;
    quantity: number;
}

/** Derived checkout totals shared by the cart preview and mobile action bar. */
export interface CartSummary {
    quantity: number
    subtotal: number
    discount: number
    taxes: number
    total: number
}

export type StrengthId = "standard" | "heavy";
export type RopeId = "apartment" | "extended";
// export type AddonId = "chew-pack" | "rope-kit" | "suction-pack";

/** Promo Coupens and Discounts */
type PromoStatus = 'idle' | 'applied' | 'invalid'

export interface PromoState {
    code: string | null
    rate: number
    status: PromoStatus
    message: string
}


/** Order checkout payments */
export type PaymentStatus =
    | "idle" // Initial state
    | "creating_order" // Creating order with payment gateway
    | "processing" // Payment processing
    | "pending" // Payment pending
    | "paid" // Paid successful
    | "failed"; // Payment failed

export type PaymentField = 'cardholderName' | 'cardNumber' | 'cvv' | 'expiry'

export type CardBrand = 'mastercard' | 'visa' | 'american-express' | 'discover' | 'other'

/** Payment options shown in the custom checkout. */
export type CheckoutPaymentMethod =
    | 'upi-id'
    | 'upi-qr'
    | 'upi-mobile'
    | 'credit-card'
    | 'debit-card'
    | 'netbanking'

export type PaymentMethod = CheckoutPaymentMethod // No cash on delivery options

export type PaymentSelection =
    | { method: "upi-id"; upiId: string }
    | { method: "upi-qr" }
    | { method: "upi-mobile"; app: string }
    | { method: "credit-card" | "debit-card"; saveCard: boolean }
    | { method: "netbanking"; bankCode: string };

export type CheckoutFlowStep = 1 | 2 | 3 | 4

export interface PaymentState {
    method: PaymentMethod | null;
    status: PaymentStatus;
    error: string | null;
    message?: string;
    paymentSessionId: string | null;
    orderId: string | null;
    selectedBank?: string;
    otpExpiresAt?: number;
}

/** Billing address form */
export type BillingAddressField =
    | 'country'
    | 'firstName'
    | 'lastName'
    | 'address'
    | 'city'
    | 'state'
    | 'zipCode'
    | 'phoneNumber'
    | 'email'

/** Editable billing address values, with `state` empty until a state is picked. */
export interface BillingAddressValues {
    country: typeof BILLING_COUNTRY;
    firstName: string;
    lastName: string;
    address: string;
    city: string;
    state: BillingState;
    zipCode: string;
    phoneNumber: string;
    email: string;
}

/** Billing address form outcome reported by the submit action. */
export interface BillingAddressFormState {
    status: 'idle' | 'success' | 'error'
    errors: Partial<Record<BillingAddressField, string>>
    values: BillingAddressValues
    message: string
}

export type ContactInfo = z.infer<typeof contactInfoSchema>;
export type ShippingAddress = z.infer<typeof shippingAddressPayloadSchema>;

export interface CheckoutState {
    stage: 'address' | 'review' | 'payment-method' | 'payment-details' | 'success' | 'failed';
    promo: PromoState;
    billingAddress: BillingAddressValues;
    sameAsShipping: boolean;
    shippingAddress: ShippingAddress | null;
    orderId: string | null;
    payment: null;
    status: PaymentStatus;
    error: string | null;
}

export type CheckoutRequestType = z.infer<typeof checkoutRequestSchema>
export type CheckoutResponseType = {
    paymentSessionId: string;
    orderId: string;
}
export type VerifyOrderResponseType = {
    cfOrderId: string;
    currentOrderStatus: PaymentStatus;
    orderExpiredAt: string;
}