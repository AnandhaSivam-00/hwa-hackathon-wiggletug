/** Control-panel button ids used by the product demo. */
export type BtnId = "power" | "lock" | "timer" | "spring" | "speed";

export type QuickStepsCardType = readonly {
    readonly number: string;
    readonly label: string;
    readonly href: string;
}[]

export type PaymentStatus = 'idle' | 'paid' | 'error'
export type PaymentField = 'cardNumber' | 'cvv' | 'expiry' | 'password'

export interface PaymentState {
    status: PaymentStatus
    message?: string
}
