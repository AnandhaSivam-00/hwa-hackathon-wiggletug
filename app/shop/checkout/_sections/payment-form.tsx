'use client'

import { useEffect, type SubmitEvent } from 'react'

import type { CashfreeCreateOptions } from '@cashfreepayments/cashfree-js'
import { Button } from '@/app/_components/ui/button'

import CashfreeInputElement from '../_components/cashfree-input-element'
import MobileActionBar from '../_components/mobile-action-bar'
import CheckoutSectionHeader from '../_components/section-header'

import { 
    cashfreeCardNumberStyle, 
    globalCashfreeFont, 
    globalCashfreeInputStyle, 
    useCashfree 
} from '@/lib/hooks/use-cashfree'
import { useCashfreeElement } from '@/lib/hooks/use-cashfree-element'
import { useAppDispatch, useAppSelector } from '@/lib/hooks/store-hooks'

import { cn } from '@/lib/utils'

import { createOrder, setPaymentError, setStatus, verifyOrder } from '@/lib/features/checkout/payment-slice'
import { selectCheckoutPayload } from '@/lib/features/checkout/checkout-selector'

const cardNumberOptions: CashfreeCreateOptions<'cardNumber'> = {
    values: {
        placeholder: '1234 5678 9012 3456'
    },
    style: cashfreeCardNumberStyle,
    fonts: [globalCashfreeFont],
}

const cardCvvOptions: CashfreeCreateOptions<'cardCvv'> = {
    values: {
        cvvLength: 3,
        placeholder: '***'
    },
    style: globalCashfreeInputStyle,
    fonts: [globalCashfreeFont],
}

const cardExpiryOptions: CashfreeCreateOptions<'cardExpiry'> = {
    values: {
        cardExpiry: '',
        placeholder: 'MM/YY'
    },
    style: globalCashfreeInputStyle,
    fonts: [globalCashfreeFont],
}

const cardHolderOptions: CashfreeCreateOptions<'cardHolder'> = {
    values: {
        placeholder: 'John Doe'
    },
    style: globalCashfreeInputStyle,
    fonts: [globalCashfreeFont],
}


const PaymentForm = ({ className }: { className?: string }) => {
    const dispatch = useAppDispatch()
    const status = useAppSelector((state) => state.payment.status)
    const checkoutPayload = useAppSelector(selectCheckoutPayload)

    const isPaying = status === 'creating_order' || status === 'processing'

    const { cashfree, error } = useCashfree()
    
    const cardNumber = useCashfreeElement({
        instance: cashfree,
        type: 'cardNumber',
        options: cardNumberOptions
    })

    const cardCvv = useCashfreeElement({
        instance: cashfree,
        type: 'cardCvv',
        options: cardCvvOptions
    })

    const cardExpiry = useCashfreeElement({
        instance: cashfree,
        type: 'cardExpiry',
        options: cardExpiryOptions
    })

    const cardHolderName = useCashfreeElement({
        instance: cashfree,
        type: 'cardHolder',
        options: cardHolderOptions
    })

    useEffect(() => {
        if(!cardCvv.componentRef.current || !cardNumber.value?.cvvLength) return;

        cardCvv.componentRef.current.update({ 
            cvvLength: cardNumber.value.cvvLength 
        })
    }, [cardNumber.value?.cvvLength])

    const handleSubmitCardDetailsForm = async (e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        if(!cashfree || !checkoutPayload) return;

        try{
            const { paymentSessionId, orderId } = await dispatch(createOrder(checkoutPayload)).unwrap()

            const result = await cashfree.pay({
                paymentMethod: cardNumber.componentRef.current!,
                paymentSessionId,
                redirect: 'if_required'
            })

            if('error' in result) {
                dispatch(setPaymentError(result.error?.message || 'An unknown error occurred during payment.'))
            }
            else if(result.redirect) {
                dispatch(setStatus('pending'))
                return;
            }
            else {
                await dispatch(verifyOrder(orderId))
            }
        }
        catch(error: unknown) {
            console.error('Payment error:', error);
            dispatch(setPaymentError(error instanceof Error ? error.message : 'Payment failed'))
        }
    }

    const isAllCompleted = cardNumber.isComplete && 
        cardCvv.isComplete && 
        cardExpiry.isComplete && 
        cardHolderName.isComplete

    return (
        <section
            aria-labelledby="payment-form"
            className={cn('w-full flex flex-col gap-4', className)}
        >
            <CheckoutSectionHeader 
                heading="Payments" 
                description="Select a convenient payment method"
            />

            <form
                id="card-details-form"
                onSubmit={handleSubmitCardDetailsForm}
                className="mt-4 flex flex-col gap-8"
            >
                <CashfreeInputElement
                    inputRef={cardHolderName.containerRef}
                    id="card-holder-name"
                    label="Card Holder Name"
                    description="Enter your card holder name"
                    required
                    {...cardHolderName.errorMessage ? { error: cardHolderName.errorMessage } : {}}
                />

                <CashfreeInputElement
                    inputRef={cardNumber.containerRef}
                    id="card-number"
                    label="Card Number"
                    description="Enter your card number"
                    required
                    {...cardNumber.errorMessage ? { error: cardNumber.errorMessage } : {}}
                />
                
                <div className="grid grid-cols-2 gap-8">
                    <CashfreeInputElement
                        inputRef={cardExpiry.containerRef}
                        id="card-expiry"
                        label="Expiry Date"
                        description="Enter your expiry date"
                        required
                        {...cardExpiry.errorMessage ? { error: cardExpiry.errorMessage } : {}}
                    />

                    <CashfreeInputElement
                        inputRef={cardCvv.containerRef}
                        id="card-cvv"
                        label="CVV"
                        description="Enter your CVV"
                        required
                        {...cardCvv.errorMessage ? { error: cardCvv.errorMessage } : {}}
                    />
                </div>
            </form>
            
            <div className="mt-4 hidden items-center justify-end gap-3 md:flex">
                <Button
                    type="submit"
                    form="card-details-form"
                    size="lg"
                    disabled={isPaying || !isAllCompleted}
                    className="min-w-40"
                >
                    {isPaying ? "Processing" : "Pay Now"}
                </Button>
            </div>

            <MobileActionBar 
                formId="card-details-form" 
                isSaving={isPaying}
                disabled={isPaying || !isAllCompleted}
            />
        </section>
    )
}

export default PaymentForm