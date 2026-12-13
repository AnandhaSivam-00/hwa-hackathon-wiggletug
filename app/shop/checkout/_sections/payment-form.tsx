'use client'

import { useActionState, useRef, useState } from 'react'
import {
    CardNumberElement,
    CVVElement,
    ExpiryElement,
    TextElement,
    useBasisTheory,
    type CardNumberElementRef,
    type ChangeEventDetail,
    type CVVElementRef,
    type ExpiryElementRef,
    type TextElementRef,
} from '@basis-theory/react-elements'
import { HugeiconsIcon } from '@hugeicons/react'
import { CheckmarkBadge01Icon, DialpadSquare02Icon, Edit03Icon } from '@hugeicons/core-free-icons'

import { DummyCreditCard } from '@/app/_assets/illustrations'
import { SectionHeader } from '@/app/_components/section-header'
import { Button } from '@/app/_components/ui/button'
import type { PaymentField, PaymentState } from '@/lib/types'
import { cn } from '@/lib/utils'

import { resolveCardBrand, useCheckoutCard } from '../_components/checkout-card-provider'
import { OtpTimer } from '../_components/otp-timer'

const EMPTY_PAYMENT: PaymentState = { status: 'idle' }

type FieldValidity = Record<PaymentField, boolean>
type FieldErrors = Record<PaymentField, string | null>

/**
 * Left-panel payment form with the OTP countdown/Edit-Save header above the cardholder, card, security, and password fields
 * @returns The payment form wired to live card preview updates and Pay Now action
 */
export function PaymentForm() {
    const { bt, error } = useBasisTheory()
    const checkoutCard = useCheckoutCard()
    const isEdit = checkoutCard?.isEdit ?? true

    const cardNumberRef = useRef<CardNumberElementRef>(null)
    const cvvRef = useRef<CVVElementRef>(null)
    const expiryRef = useRef<ExpiryElementRef>(null)
    const passwordRef = useRef<TextElementRef>(null)

    const [cardholderName, setCardholderName] = useState('')
    const [validity, setValidity] = useState<FieldValidity>({
        cardholderName: false,
        cardNumber: false,
        cvv: false,
        expiry: false,
        password: false,
    })
    const [fieldErrors, setFieldErrors] = useState<FieldErrors>({
        cardholderName: null,
        cardNumber: null,
        cvv: null,
        expiry: null,
        password: null,
    })
    const [formError, setFormError] = useState<string | null>(null)
    const latestErrors = useRef<FieldErrors>({
        cardholderName: null,
        cardNumber: null,
        cvv: null,
        expiry: null,
        password: null,
    })

    const isFormValid = Object.values(validity).every(Boolean)

    /**
     * Tokenizes the secure card fields and reports the payment outcome
     * @returns The next payment state rendered by the form
     */
    const tokenizeCard = async (): Promise<PaymentState> => {
        if(!bt) {
            return { status: 'error', message: 'The payment service is not ready yet. Please try again in a moment.' }
        }

        try {
            await bt.tokens.create({
                type: 'card',
                data: {
                    number: cardNumberRef.current,
                    expiration_month: expiryRef.current?.month(),
                    expiration_year: expiryRef.current?.year(),
                    cvc: cvvRef.current,
                },
            })

            return { status: 'paid' }
        }
        catch(err) {
            return {
                status: 'error',
                message: err instanceof Error ? err.message : 'Your card could not be tokenized. Please try again.',
            }
        }
    }

    const [payment, submitPayment, isSubmitting] = useActionState(tokenizeCard, EMPTY_PAYMENT)

    /**
     * Updates cardholder name state, clears active errors, and syncs the live card preview
     * @returns Nothing; updates controlled input and shared checkout card preview state
     */
    const handleCardholderChange = (value: string) => {
        setCardholderName(value)
        setFormError(null)
        const isValidName = value.trim().length >= 2

        setValidity((current) => (current.cardholderName === isValidName ? current : { ...current, cardholderName: isValidName }))
        latestErrors.current = {
            ...latestErrors.current,
            cardholderName: isValidName ? null : 'Please enter the cardholder name.',
        }

        if(fieldErrors.cardholderName) {
            setFieldErrors((current) => ({ ...current, cardholderName: null }))
        }

        checkoutCard?.updateCardPreview({ cardholderName: value })
    }

    /**
     * Tracks the latest validity and keeps the error hidden while the user is typing
     * @returns Nothing; the pending error is stored for the blur handler
     */
    const handleFieldChange = (field: PaymentField, detail: ChangeEventDetail) => {
        setValidity((current) => (current[field] === detail.isValid ? current : { ...current, [field]: detail.isValid }))
        setFormError(null)
        latestErrors.current = { ...latestErrors.current, [field]: detail.error?.message ?? null }

        setFieldErrors((current) => {
            if(!current[field]) {
                return current
            }

            return { ...current, [field]: null }
        })

        if(field === 'expiry') {
            checkoutCard?.updateCardPreview({
                isExpiryTouched: !detail.isEmpty,
                isExpiryValid: detail.isValid,
            })
        }
    }

    /**
     * Syncs card number validity plus PCI-safe last4 and brand metadata into the card preview
     * @returns Nothing; updates form validity and live preview state
     */
    const handleCardNumberChange = (detail: ChangeEventDetail) => {
        handleFieldChange('cardNumber', detail)

        const detailMeta = detail as ChangeEventDetail & {
            last4?: string | null
            cardBrand?: string
        }

        checkoutCard?.updateCardPreview({
            isCardNumberTouched: !detail.isEmpty,
            lastFourDigits: detailMeta.last4 ?? cardNumberRef.current?.last4 ?? '',
            cardBrand: resolveCardBrand(detailMeta.cardBrand ?? cardNumberRef.current?.cardBrand),
        })
    }

    /**
     * Surfaces the stored validation error once the user leaves the field
     * @returns Nothing; the field error is stored in the form state
     */
    const handleFieldBlur = (field: PaymentField) => {
        setFieldErrors((current) => ({ ...current, [field]: latestErrors.current[field] }))
    }

    if(error || !bt) {
        return (
            <p role="alert" className="rounded-xl bg-destructive/10 px-4 py-3 text-xxx-small font-medium text-destructive">
                The secure payment form is unavailable right now. Please refresh the page and try again.
            </p>
        )
    }

    return (
        <form action={submitPayment} className="flex flex-col gap-3.5">

            {/* OTP countdown (left) and Edit/Save toggle (right) */}
            <SectionHeader heading={<OtpTimer />}>
                <Button
                    type="button"
                    variant="ghost"
                    onClick={() => checkoutCard?.toggleEdit()}
                    className="flex cursor-pointer items-center gap-1.5 font-semibold text-brand-500! text-xxx-small hover:bg-none! hover:text-foreground!"
                >
                    {isEdit ? (
                        <>
                            <HugeiconsIcon
                                icon={CheckmarkBadge01Icon}
                                size={20}
                                strokeWidth={1.5}
                                aria-hidden={true}
                            />
                            Save
                        </>
                    ) : (
                        <>
                            <HugeiconsIcon
                                icon={Edit03Icon}
                                size={20}
                                strokeWidth={1.5}
                                aria-hidden={true}
                            />
                            Edit
                        </>
                    )}
                </Button>
            </SectionHeader>

            {/* Cardholder name input field */}
            <div className="flex flex-col gap-1.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <label htmlFor="cc-name" className="font-semibold text-foreground">
                        Cardholder Name
                    </label>
                    <p id="cc-name-hint" className="text-xxx-small text-muted-foreground">
                        Enter the full name printed on the card
                    </p>
                </div>
                <div
                    className={cn(
                        'flex h-11 w-full items-center rounded-md bg-card px-4 shadow-sm ring-1 ring-inset transition focus-within:ring-2 focus-within:ring-ring/35',
                        fieldErrors.cardholderName ? 'ring-destructive' : 'ring-border'
                    )}
                >
                    <input
                        id="cc-name"
                        name="cc-name"
                        type="text"
                        autoComplete="cc-name"
                        enterKeyHint="next"
                        maxLength={50}
                        required
                        placeholder="Jonathan Michael"
                        value={cardholderName}
                        aria-describedby={fieldErrors.cardholderName ? 'cc-name-hint cc-name-error' : 'cc-name-hint'}
                        aria-invalid={Boolean(fieldErrors.cardholderName)}
                        onChange={(event) => handleCardholderChange(event.target.value)}
                        onBlur={() => {
                            if(cardholderName.trim().length > 0 && cardholderName.trim().length < 2) {
                                setFieldErrors((current) => ({
                                    ...current,
                                    cardholderName: 'Please enter the cardholder name.',
                                }))
                            }
                        }}
                        className="size-full bg-transparent text-foreground outline-none placeholder:text-muted-foreground/50"
                    />
                </div>
                {fieldErrors.cardholderName && (
                    <p id="cc-name-error" role="alert" className="text-xs font-medium text-destructive">
                        {fieldErrors.cardholderName}
                    </p>
                )}
            </div>

            {/* Card number input field */}
            <div className="flex flex-col gap-1.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="font-semibold text-foreground">Card Number</span>
                    <p className="text-xxx-small text-muted-foreground">Enter the 16-digit card number on the card</p>
                </div>
                <div className="flex items-center gap-3">
                    <div
                        className={cn(
                            'flex h-11 min-w-0 flex-1 items-center gap-3 rounded-md bg-card px-4 shadow-sm ring-1 transition',
                            fieldErrors.cardNumber ? 'ring-destructive' : 'ring-border'
                        )}
                    >
                        <DummyCreditCard className="size-6 shrink-0" />
                        <CardNumberElement
                            ref={cardNumberRef}
                            ariaLabel="Card number"
                            placeholder="0000 0000 0000 0000"
                            conceal={!isEdit}
                            iconPosition="none"
                            className="h-full min-w-0 flex-1"
                            onChange={(event) => handleCardNumberChange(event.detail)}
                            onBlur={() => handleFieldBlur('cardNumber')}
                            onError={(event) => setFormError(event.detail.message)}
                        />
                    </div>
                    <button
                        type="button"
                        aria-label="Validate card number"
                        onClick={() => cardNumberRef.current?.focus()}
                        className={cn(
                            'flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full shadow-soft transition-transform duration-200 hover:scale-105',
                            validity.cardNumber ? 'bg-moss text-primary-foreground' : 'bg-secondary text-muted-foreground'
                        )}
                    >
                        <HugeiconsIcon
                            icon={CheckmarkBadge01Icon}
                            size={18}
                            strokeWidth={1.5}
                            aria-hidden={true}
                        />
                    </button>
                </div>

                {fieldErrors.cardNumber && (
                    <p role="alert" className="text-xs font-medium text-destructive">
                        {fieldErrors.cardNumber}
                    </p>
                )}
            </div>

            {/* CVV number input field */}
            <div className="grid grid-cols-1 items-center gap-3 xs:grid-cols-2">
                <div className="flex flex-col gap-0.5">
                    <span className="font-semibold text-foreground">CVV Number</span>
                    <p className="text-xxx-small text-muted-foreground">Enter the 3-digit number on the card</p>
                </div>
                <div className="flex flex-col gap-1">
                    <div
                        className={cn(
                            'relative flex h-11 w-full items-center rounded-md bg-card pl-4 pr-11 shadow-sm ring-1 ring-inset transition focus-within:ring-2 focus-within:ring-ring/35',
                            fieldErrors.cvv ? 'ring-destructive' : 'ring-border'
                        )}
                    >
                        <CVVElement
                            ref={cvvRef}
                            ariaLabel="CVV number"
                            placeholder="123"
                            conceal={!isEdit}
                            className="h-full w-full"
                            onChange={(event) => handleFieldChange('cvv', event.detail)}
                            onBlur={() => handleFieldBlur('cvv')}
                            onError={(event) => setFormError(event.detail.message)}
                        />
                        <HugeiconsIcon
                            icon={DialpadSquare02Icon}
                            size={20}
                            className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground/60"
                        />
                    </div>
                    {fieldErrors.cvv && (
                        <p role="alert" className="text-xs font-medium text-destructive">
                            {fieldErrors.cvv}
                        </p>
                    )}
                </div>
            </div>

            {/* Card expiry date input field */}
            <div className="grid grid-cols-1 items-center gap-3 xs:grid-cols-2">
                <div className="flex flex-col gap-0.5">
                    <span className="font-semibold text-foreground">Expiry Date</span>
                    <p className="text-xxx-small text-muted-foreground">Enter the expiry date of the card</p>
                </div>
                <div className="flex flex-col gap-1">
                    <div
                        className={cn(
                            'flex h-11 w-full items-center rounded-md bg-card px-4 shadow-sm ring-1 ring-inset transition focus-within:ring-2 focus-within:ring-ring/35',
                            fieldErrors.expiry ? 'ring-destructive' : 'ring-border'
                        )}
                    >
                        <ExpiryElement
                            ref={expiryRef}
                            ariaLabel="Expiry date"
                            placeholder="MM / YY"
                            className="h-full w-full"
                            onChange={(event) => handleFieldChange('expiry', event.detail)}
                            onBlur={() => handleFieldBlur('expiry')}
                            onError={(event) => setFormError(event.detail.message)}
                        />
                    </div>
                    {fieldErrors.expiry && (
                        <p role="alert" className="text-xs font-medium text-destructive">
                            {fieldErrors.expiry}
                        </p>
                    )}
                </div>
            </div>

            {/* Passcode input field */}
            <div className="grid grid-cols-1 items-center gap-3 sm:grid-cols-2">
                <div className="flex flex-col gap-0.5">
                    <span className="font-semibold text-foreground">Password</span>
                    <p className="text-xxx-small text-muted-foreground">Enter your Dynamic password</p>
                </div>
                <div className="flex flex-col gap-1">
                    <div
                        className={cn(
                            'relative flex h-11 w-full items-center rounded-md bg-card pl-4 pr-11 shadow-sm ring-1 ring-inset transition focus-within:ring-2 focus-within:ring-ring/35',
                            fieldErrors.password ? 'ring-destructive' : 'ring-border'
                        )}
                    >
                        <TextElement
                            ref={passwordRef}
                            ariaLabel="Dynamic password"
                            placeholder="••••••••"
                            password={true}
                            required={true}
                            maxLength={64}
                            className="h-full w-full"
                            onChange={(event) => handleFieldChange('password', event.detail)}
                            onBlur={() => handleFieldBlur('password')}
                            onError={(event) => setFormError(event.detail.message)}
                        />
                        <HugeiconsIcon
                            icon={DialpadSquare02Icon}
                            size={20}
                            className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground/60"
                        />
                    </div>
                    {fieldErrors.password && (
                        <p role="alert" className="text-xs font-medium text-destructive">
                            {fieldErrors.password}
                        </p>
                    )}
                </div>
            </div>

            {(formError || payment.status === 'error') && (
                <p role="alert" className="text-xs font-medium text-destructive">
                    {formError ?? payment.message}
                </p>
            )}

            <Button
                type="submit"
                size="lg"
                className="mt-1 w-full"
                disabled={!isFormValid || isSubmitting || payment.status === 'paid'}
            >
                {payment.status === 'paid' ? 'Payment Confirmed' : isSubmitting ? 'Processing...' : 'Pay Now'}
            </Button>
        </form>
    )
}