import { RootState } from "./store";

/** Control-panel button ids used by the product demo. */
export type BtnId = "power" | "lock" | "timer" | "spring" | "speed";

export type QuickStepsCardType = readonly {
    readonly number: string;
    readonly label: string;
    readonly href: string;
}[]

/** Redux store types */
export type PreviewItem = RootState['cart'][number]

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

export const emptyPromoState: PromoState = {
    code: null,
    rate: 0,
    status: 'idle',
    message: '',
}


/** Order checkout payments */
export type PaymentStatus = 'idle' | 'paid' | 'error'

export type PaymentField = 'cardholderName' | 'cardNumber' | 'cvv' | 'expiry' | 'password'

export type CardBrand = 'mastercard' | 'visa' | 'american-express' | 'discover' | 'other'

export interface PaymentState {
    status: PaymentStatus
    message?: string
}


/** Billing address form */
export type BillingState = 'Tamilnadu' | 'Keralam' | 'Pondicherry'

export type BillingAddressField =
    | 'country'
    | 'firstName'
    | 'lastName'
    | 'address'
    | 'city'
    | 'state'
    | 'zipCode'
    | 'phoneNumber'

/** Editable billing address values, with `state` empty until a state is picked. */
export interface BillingAddressValues {
    country: string
    firstName: string
    lastName: string
    address: string
    city: string
    state: BillingState | ''
    zipCode: string
    phoneNumber: string
}

/** Billing address form outcome reported by the submit action. */
export interface BillingAddressFormState {
    status: 'idle' | 'success' | 'error'
    errors: Partial<Record<BillingAddressField, string>>
    values: BillingAddressValues
    message: string
}
