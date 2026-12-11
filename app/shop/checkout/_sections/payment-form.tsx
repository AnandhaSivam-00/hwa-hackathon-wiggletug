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

import { Button } from '@/app/_components/ui/button'

import { cn } from '@/lib/utils'

import { DummyCreditCard } from '@/app/_assets/illustrations'
import { PaymentField, PaymentState } from '@/lib/types'

const EMPTY_PAYMENT: PaymentState = { status: 'idle' }

type FieldValidity = Record<PaymentField, boolean>
type FieldErrors = Record<PaymentField, string | null>

/**
 * Left-panel payment form composed of the card, security and password fields
 * @returns The payment form with the Pay Now action
 */
export function PaymentForm() {
    const { bt, error } = useBasisTheory()
    const cardNumberRef = useRef<CardNumberElementRef>(null)
    const cvvRef = useRef<CVVElementRef>(null)
    const expiryRef = useRef<ExpiryElementRef>(null)
    const passwordRef = useRef<TextElementRef>(null)

    const [validity, setValidity] = useState<FieldValidity>({
        cardNumber: false,
        cvv: false,
        expiry: false,
        password: false,
    })
    const [fieldErrors, setFieldErrors] = useState<FieldErrors>({
        cardNumber: null,
        cvv: null,
        expiry: null,
        password: null,
    })
    const [formError, setFormError] = useState<string | null>(null)
    const latestErrors = useRef<FieldErrors>({
        cardNumber: null,
        cvv: null,
        expiry: null,
        password: null,
    })
    const [isEdit, setIsEdit] = useState<boolean>(true)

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
        catch(error) {
            return {
                status: 'error',
                message: error instanceof Error ? error.message : 'Your card could not be tokenized. Please try again.',
            }
        }
    }

    const [payment, submitPayment, isSubmitting] = useActionState(tokenizeCard, EMPTY_PAYMENT)

    /**
     * Tracks the latest validity and keeps the error hidden while the user is typing
     * @returns Nothing; the pending error is stored for the blur handler
     */
    const handleFieldChange = (field: PaymentField, detail: ChangeEventDetail) => {
        setValidity((current) => (current[field] === detail.isValid ? current : { ...current, [field]: detail.isValid }))
        setFormError(null)
        latestErrors.current = { ...latestErrors.current, [field]: detail.error?.message ?? null }

        setFieldErrors((current) => {
            if (!current[field]) {
                return current
            }

            return { ...current, [field]: null }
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
            <p role="alert" className="rounded-xl bg-terracotta/10 px-4 py-3 text-xxx-small font-medium text-terracotta">
                The secure payment form is unavailable right now. Please refresh the page and try again.
            </p>
        )
    }

    return (
        <form action={submitPayment} className="flex flex-col gap-5 xl:px-20">

            {/* Card number input field */}
            <div className="flex flex-col gap-2">
                <div className="flex items-end justify-between gap-4">
                    <div className="flex flex-col gap-0.5">
                        <span className="font-semibold text-forest">Card Number</span>
                        <p className="text-xxx-small text-forest-soft">Enter the 16-digit card number on the card</p>
                    </div>
                    <Button
                        type="button"
                        variant="ghost"
                        onClick={() => setIsEdit((prev) => !prev)}
                        className="flex cursor-pointer items-center gap-1.5 font-semibold text-caramel! text-xxx-small hover:bg-none! hover:text-foreground!"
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
                </div>
                <div className="flex items-center gap-3">
                    <div
                        className={cn(
                            'flex h-12 min-w-0 flex-1 items-center gap-3 rounded-md bg-white px-4 shadow-sm ring-1 transition',
                            fieldErrors.cardNumber ? 'ring-terracotta' : 'ring-sand'
                        )}
                    >
                        <DummyCreditCard className="size-6 shrink-0" />
                        <CardNumberElement
                            ref={cardNumberRef}
                            ariaLabel="Card number"
                            placeholder="0000 0000 0000 0000"
                            conceal={!isEdit}
                            iconPosition="none"
                            className="h-full min-w-0 flex-1 "
                            onChange={(event) => handleFieldChange('cardNumber', event.detail)}
                            onBlur={() => handleFieldBlur('cardNumber')}
                            onError={(event) => setFormError(event.detail.message)}
                        />
                    </div>
                    <button
                        type="button"
                        aria-label="Validate card number"
                        onClick={() => cardNumberRef.current?.focus()}
                        className={cn(
                            'flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full shadow-soft transition-transform duration-200 hover:scale-105',
                            validity.cardNumber ? 'bg-moss text-white' : 'bg-sand text-forest-soft'
                        )}
                    >
                        <HugeiconsIcon
                            icon={CheckmarkBadge01Icon}
                            size={20}
                            strokeWidth={1.5}
                            aria-hidden={true}
                        />
                    </button>
                </div>

                {fieldErrors.cardNumber && (
                    <p role="alert" className="text-xs font-medium text-terracotta">
                        {fieldErrors.cardNumber}
                    </p>
                )}
            </div>
            
            {/* CVV number input field */}
            <div className="grid grid-cols-1 xs:grid-cols-2 gap-5">
                <div className="flex flex-col gap-2">
                    <span className="font-semibold text-forest">CVV Number</span>
                    <p className="text-xxx-small text-forest-soft">Enter the 3-digit number on the card</p>
                </div>
                <div className='flex flex-col gap-2'>
                    <div
                        className={cn(
                            'relative flex h-12 w-full items-center rounded-md bg-white pl-4 pr-11 shadow-sm ring-1 ring-inset transition focus-within:ring-2 focus-within:ring-olive/35',
                            fieldErrors.cvv ? 'ring-terracotta' : 'ring-sand'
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
                            className='pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-forest-soft/60'
                        />
                    </div>
                    {fieldErrors.cvv && (
                        <p role="alert" className="text-xs font-medium text-terracotta">
                            {fieldErrors.cvv}
                        </p>
                    )}
                </div>
            </div>
            
            {/* Card expiry date input field */}
            <div className="grid grid-cols-1 xs:grid-cols-2 gap-5">
                <div className="flex flex-col gap-2">
                    <span className="font-semibold text-forest">Expiry Date</span>
                    <p className="text-xxx-small text-forest-soft">Enter the expiry date of the card</p>
                </div>
                <div className='flex flex-col gap-2'>
                    <div
                        className={cn(
                            'flex h-12 w-full items-center rounded-md bg-white px-4 shadow-sm ring-1 ring-inset transition focus-within:ring-2 focus-within:ring-olive/35',
                            fieldErrors.expiry ? 'ring-terracotta' : 'ring-sand'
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
                        <p role="alert" className="text-xs font-medium text-terracotta">
                            {fieldErrors.expiry}
                        </p>
                    )}
                </div>
            </div>
            
            {/* Passcode input field */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex flex-col gap-2">
                    <span className="font-semibold text-forest">Password</span>
                    <p className="text-xxx-small text-forest-soft">Enter your Dynamic password</p>
                </div>
                <div className='flex flex-col gap-2'>
                    <div
                        className={cn(
                            'relative flex h-12 w-full items-center rounded-md bg-white pl-4 pr-11 shadow-sm ring-1 ring-inset transition focus-within:ring-2 focus-within:ring-olive/35',
                            fieldErrors.password ? 'ring-terracotta' : 'ring-sand'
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
                            className='pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-forest-soft/60'
                        />
                    </div>
                    {fieldErrors.password && (
                        <p role="alert" className="text-xs font-medium text-terracotta">
                            {fieldErrors.password}
                        </p>
                    )}
                </div>
            </div>

            {(formError || payment.status === 'error') && (
                <p role="alert" className="text-xs font-medium text-terracotta">
                    {formError ?? payment.message}
                </p>
            )}

            <Button
                type="submit"
                size="lg"
                className="mt-2 w-full"
                disabled={!isFormValid || isSubmitting || payment.status === 'paid'}
            >
                {payment.status === 'paid' ? 'Payment Confirmed' : isSubmitting ? 'Processing...' : 'Pay Now'}
            </Button>
        </form>
    )
}