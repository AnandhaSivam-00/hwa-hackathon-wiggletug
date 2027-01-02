'use client'

import { useRouter } from 'next/navigation'
import { useEffect, MouseEvent, type SubmitEvent } from 'react'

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
import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowLeftIcon } from '@hugeicons/core-free-icons'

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
    const router = useRouter()
    const dispatch = useAppDispatch()
    const status = useAppSelector((state) => state.payment.status)
    const isShippingSameAsBilling = useAppSelector((state) => state.checkout.sameAsBilling);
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

    const handleBack = (e: MouseEvent<HTMLButtonElement>) => {
        e.preventDefault()

        if(isShippingSameAsBilling) {
            router.push('/shop/checkout?step=1')
        }
        else {
            router.push('/shop/checkout?step=2')
        }
    }

    const isAllCompleted = cardNumber.isComplete && 
        cardCvv.isComplete && 
        cardExpiry.isComplete && 
        cardHolderName.isComplete

    return (
        <section
            aria-labelledby="payment-form"
            className={cn('w-full h-full flex flex-col justify-evenly gap-4', className)}
        >
            <CheckoutSectionHeader 
                heading="Payments" 
                description="Select a convenient payment method"
            />

            <form
                id="card-details-form"
                onSubmit={handleSubmitCardDetailsForm}
                className="mt-4 flex flex-col gap-8 md:mt-2"
            >
                <CashfreeInputElement
                    inputRef={cardHolderName.containerRef}
                    id="card-holder-name"
                    label="Holder Name"
                    description="Enter the card holder name (refer the card)"
                    required
                    {...cardHolderName.errorMessage ? { error: cardHolderName.errorMessage } : {}}
                />

                <CashfreeInputElement
                    inputRef={cardNumber.containerRef}
                    id="card-number"
                    label="Card Number"
                    description="Enter the 16-digit card number on the card"
                    required
                    {...cardNumber.errorMessage ? { error: cardNumber.errorMessage } : {}}
                />
                
                <div className="grid grid-cols-2 gap-8">
                    <CashfreeInputElement
                        inputRef={cardExpiry.containerRef}
                        id="card-expiry"
                        label="Expiry Date"
                        description="Enter your expiration date of the card"
                        required
                        {...cardExpiry.errorMessage ? { error: cardExpiry.errorMessage } : {}}
                    />

                    <CashfreeInputElement
                        inputRef={cardCvv.containerRef}
                        id="card-cvv"
                        label="CVV"
                        description="Enter the 3 or 4 digit number on the card"
                        required
                        {...cardCvv.errorMessage ? { error: cardCvv.errorMessage } : {}}
                    />
                </div>
            </form>
            
            <div className="mt-4 hidden items-center justify-end gap-3 md:mt-1 md:flex">
                <Button
                    type="button"
                    variant="secondary"
                    onClick={(e: MouseEvent<HTMLButtonElement>) => handleBack(e)}
                    size="lg"
                    disabled={isPaying}
                    className="h-12 w-auto px-4 md:h-11"
                >
                    <HugeiconsIcon
                        icon={ArrowLeftIcon}
                        size={20}
                        strokeWidth={2.5}
                        className="-ms-1.5"
                    />
                    Previous
                </Button>
                <Button
                    type="submit"
                    form="card-details-form"
                    size="lg"
                    disabled={isPaying || !isAllCompleted}
                    className="h-12 w-auto transition-all duration-500 ease-in-out md:h-11"
                >
                    {isPaying ? "Processing" : "Pay Now"}
                </Button>
            </div>

            <MobileActionBar
                formId="card-details-form"
                drawerPanel="payment-method"
                pendingLabel="Processing..."
                isSaving={isPaying}
                disabled={isPaying || !isAllCompleted}
                extraAction={handleBack}
            />
        </section>
    )
}

export default PaymentForm