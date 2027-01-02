'use client'

import BillingAddress from './_sections/billing-address'
import CartPreview from './_sections/cart-preview'
import PaymentForm from './_sections/payment-form'
import ShippingAddress from './_sections/shipping-address'
import MobileActionBar from './_components/mobile-action-bar'
import PaymentMethodSelection from './_sections/payment-method'

import type { CheckoutFlowStep } from '@/lib/types'

/**
 * Renders the checkout layout for the active step.
 * Step 1 collects the billing address, step 2 the shipping address, step 3 payment, and step 4 confirmation.
 * @param props - The active checkout flow step
 * @returns The flow-specific checkout content with its mobile action bar
 */
export function CheckoutFlow({ step }: { step: CheckoutFlowStep }) {
    if(step === 4) {
        return (
            <>
                {/* <OrderConfirmation method={method} /> */}
                <MobileActionBar label="Continue Shopping" href="/shop/product" />
            </>
        )
    }

    if(step === 3) {
        return (
            <div className="grid grid-cols-1 items-end gap-6 md:grid-cols-12 md:gap-10 lg:gap-15 xl:gap-20">
                <div className="flex min-w-0 flex-col gap-5 md:col-span-6 lg:col-span-7 xl:col-span-8">
                    <PaymentForm />
                </div>
                <div className="hidden min-w-0 flex-col gap-5 md:col-span-6 lg:col-span-5 xl:col-span-4 md:flex">
                    <PaymentMethodSelection />
                </div>
            </div>
        )
    }

    return (
        <div className="grid grid-cols-1 items-end gap-6 md:grid-cols-12 md:gap-5 xl:gap-10">
            <div className="flex min-w-0 flex-col gap-5 md:col-span-8">
                {step === 1 ? <BillingAddress /> : <ShippingAddress />}
            </div>
            <div className="hidden min-w-0 flex-col gap-5 md:col-span-4 md:flex">
                <CartPreview />
            </div>
        </div>
    )
}
