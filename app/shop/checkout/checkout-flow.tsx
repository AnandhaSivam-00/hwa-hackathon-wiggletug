'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

import { SectionHeader } from '@/app/_components/section-header'
import BillingAddress from './_sections/billing-address'
import CartPreview from './_sections/cart-preview'
import PaymentForm from './_sections/payment-form'
// import OrderConfirmation from './_sections/order-confirmation'
// import PaymentDetails from './_sections/payment-details'
// import PaymentMethods from './_sections/payment-methods'
import MobileActionBar from './_components/mobile-action-bar'

import { useMediaQuery } from '@/lib/hooks/use-media-query'
import type { CheckoutFlowStep, CheckoutPaymentMethod } from '@/lib/types'
import { cn } from '@/lib/utils'

const PAYMENT_DETAILS_FORM_ID = 'payment-details-form'

/**
 * Renders the checkout layout for the active step.
 * Desktop merges method selection and details into one two-column payment step, while mobile splits them into separate steps.
 * @param props - The active checkout flow step
 * @returns The flow-specific checkout content with its mobile action bar
 */
export function CheckoutFlow({ step }: { step: CheckoutFlowStep }) {
    const router = useRouter()
    const isDesktop = useMediaQuery('(min-width: 48rem)')
    // const [method, setMethod] = useState<CheckoutPaymentMethod>('upi')

    /**
     * Sends the shopper to another checkout step through the URL flow parameter.
     * @param nextStep - The checkout step to render next
     * @returns Nothing; updates the checkout route
     */
    const goToStep = (nextStep: CheckoutFlowStep) => {
        router.push(`/shop/checkout?step=${nextStep}`)
    }

    /**
     * Selects a payment option, and on mobile advances to the matching details step.
     * @param nextMethod - The payment option that was picked
     * @returns Nothing; updates the selected method and may navigate
     */
    const handleSelectMethod = (nextMethod: CheckoutPaymentMethod) => {
        // setMethod(nextMethod)

        // Mobile lists payment methods on their own step, so picking one moves to its fields
        if(!isDesktop) {
            goToStep(3)
        }
    }

    if(step === 4) {
        return (
            <>
                {/* <OrderConfirmation method={method} /> */}
                <MobileActionBar label="Continue Shopping" href="/shop/product" />
            </>
        )
    }

    if(step === 2 || step === 3) {
        return (
            <>
                <SectionHeader heading="Payments" />
                <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12 md:gap-5 xl:gap-10">
                    <div
                        className={cn(
                            'flex min-w-0 flex-col gap-5 md:col-span-8',
                            step === 2 && 'hidden md:flex'
                        )}
                    >
                        {/* <PaymentDetails method={method} onPay={() => goToStep(4)} /> */}
                        <PaymentForm />
                    </div>

                    <div
                        className={cn(
                            'flex min-w-0 flex-col gap-5 md:col-span-4',
                            step === 3 && 'hidden md:flex'
                        )}
                    >
                        {/* <PaymentMethods selected={method} onSelect={handleSelectMethod} /> */}
                    </div>
                </div>

                {step === 2 ? (
                    <MobileActionBar label="Continue" onAction={() => goToStep(3)} />
                ) : (
                    <MobileActionBar formId={PAYMENT_DETAILS_FORM_ID} label="Pay Now" />
                )}
            </>
        )
    }

    return (
        <>
            <SectionHeader heading="Billing Address" />
            
            <div className="grid grid-cols-1 items-end gap-6 md:grid-cols-12 md:gap-5 xl:gap-10">
                <div className="flex min-w-0 flex-col gap-5 md:col-span-8">
                    <BillingAddress />
                </div>
                <div className="hidden min-w-0 flex-col gap-5 md:col-span-4 md:flex">
                    <CartPreview />
                </div>
            </div>
        </>
    )
}
