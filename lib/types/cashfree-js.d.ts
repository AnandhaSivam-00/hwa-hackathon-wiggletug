/**
 * Ambient types for the Cashfree JS loader and Element components.
 * The published `@cashfreepayments/cashfree-js` package does not ship declarations.
 */
declare module '@cashfreepayments/cashfree-js' {
    export type CashfreeMode = 'sandbox' | 'production' | 'qa'

    export type CashfreeUpiApp = 'gpay' | 'phonepe' | 'paytm' | 'default' | 'web'

    export type CashfreeComponentName =
        | 'cardHolder'
        | 'cardNumber'
        | 'cardExpiry'
        | 'cardCvv'
        | 'savePaymentInstrument'
        | 'upiCollect'
        | 'upiQr'
        | 'upiApp'
        | 'netbanking'

    export type CashfreeElementEventName =
        | 'ready'
        | 'change'
        | 'complete'
        | 'invalid'
        | 'empty'
        | 'focus'
        | 'blur'
        | 'loaderror'
        | 'click'
        | 'paymentrequested'

    export interface CashfreeError {
        type?: string
        code?: string
        message?: string
    }

    export interface CashfreeElementEvent {
        mode?: CashfreeMode
        value?: Record<string, unknown>
        error?: CashfreeError | null
        message?: Record<string, unknown>
        invalid?: boolean
        empty?: boolean
        complete?: boolean
        ready?: boolean
        loaderror?: boolean
        focus?: boolean
        disabled?: boolean
        componentName?: string
        mounted?: boolean
    }

    export type CashfreeElementEventHandler = (event: CashfreeElementEvent) => void

    export interface CashfreeElementClasses {
        base?: string
        complete?: string
        empty?: string
        focus?: string
        invalid?: string
        disabled?: string
    }

    export type CashfreeCssValue = string | number | Record<string, string | number>

    export interface CashfreeStyleState {
        [property: string]: CashfreeCssValue | undefined
    }

    export interface CashfreeElementStyle {
        base?: CashfreeStyleState
        complete?: CashfreeStyleState
        empty?: CashfreeStyleState
        invalid?: CashfreeStyleState
    }

    export type CashfreeFont =
        | { cssSrc: string }
        | {
              fontFamily: string
              src: string
              style?: string
              weight?: string
              unicodeRange?: string
              fontDisplay?: string
          }

    export interface CashfreeComponentValuesMap {
        cardHolder: {
            cardHolder?: string
            placeholder?: string
        }
        cardNumber: {
            placeholder?: string
            hideBrandIcon?: boolean
        }
        cardExpiry: {
            cardExpiry?: string
            placeholder?: string
        }
        cardCvv: {
            cvvLength?: string | number
            placeholder?: string
        }
        savePaymentInstrument: {
            label?: string
        }
        upiCollect: {
            upiId?: string
            placeholder?: string
        }
        upiQr: {
            size: string
        }
        upiApp: {
            upiApp: CashfreeUpiApp
            buttonText?: string
            buttonIcon?: boolean
        }
        netbanking: {
            netbankingBankName: string
            buttonText?: string
            buttonIcon?: boolean
        }
    }

    export interface CashfreeCreateOptions<TName extends CashfreeComponentName = CashfreeComponentName> {
        values?: CashfreeComponentValuesMap[TName]
        style?: CashfreeElementStyle
        classes?: CashfreeElementClasses
        fonts?: CashfreeFont[]
        disabled?: boolean
        loader?: boolean
    }

    export interface CashfreeElementData {
        mode?: CashfreeMode
        value?: Record<string, unknown>
        error?: CashfreeError | null
        message?: Record<string, unknown>
        invalid?: boolean
        empty?: boolean
        complete?: boolean
        ready?: boolean
        componentName?: string
        mounted?: boolean
        loaderror?: boolean
        focus?: boolean
        disabled?: boolean
    }

    export interface CashfreeElement {
        mount(selector: string | HTMLElement): void
        unmount(): void
        destroy(): void
        update(values: Record<string, unknown>): void
        on(event: CashfreeElementEventName, handler: CashfreeElementEventHandler): void
        isComplete(): boolean
        isInvalid(): boolean
        isEmpty(): boolean
        isDisabled(): boolean
        isMounted(): boolean
        isReady(): boolean
        data(): CashfreeElementData
        disable(): void
        enable(): void
        focus(): void
        blur(): void
        clear(): void
        click(): void
    }

    export interface CashfreePayOptions {
        paymentMethod: CashfreeElement
        paymentSessionId: string
        returnUrl?: string | null
        redirect?: 'always' | 'if_required'
        redirectTarget?: string | HTMLElement
        savePaymentInstrument?: CashfreeElement
        mode?: CashfreeMode
    }

    export interface CashfreePaymentDetailsMessage {
        paymentMessage?: string
        [key: string]: unknown
    }

    export interface CashfreePaySuccessResult {
        paymentDetails?: CashfreePaymentDetailsMessage
        redirect?: boolean
        redirectionLink?: string
    }

    export interface CashfreePayErrorResult {
        error: CashfreeError
    }

    export type CashfreePayResult = CashfreePaySuccessResult | CashfreePayErrorResult

    export interface CashfreeInstance {
        create<TName extends CashfreeComponentName>(
            name: TName,
            options: CashfreeCreateOptions<TName>
        ): CashfreeElement
        pay(options: CashfreePayOptions): Promise<CashfreePayResult>
    }

    export interface CashfreeLoadOptions {
        mode?: CashfreeMode
    }

    export function load(options?: CashfreeLoadOptions): Promise<CashfreeInstance | null>
}