import BasisTheoryElementsProvider from '@/lib/providers/basis-theory-elements-provider'

import { CheckoutCardProvider } from './_components/checkout-card-provider'
import { OrderSummaryCard } from './_components/order-summary-card'
import { PaymentForm } from './_sections/payment-form'
import BillingAddress from './_sections/billing-address'
import CartPreview from './_sections/cart-preview'

/**
 * Checkout page pairing the timer/edit header and payment form with the compact card summary slip
 * @returns The responsive two-column checkout view sized to fit within a single viewport
 */
export default function CheckoutPage() {
    return (
        <section className="container-hd px-5 py-2 lg:px-10 lg:py-4 xl:px-20">
            <CheckoutCardProvider>
                {/* <div className="grid items-center grid-cols-5 gap-10">
                    <div className="flex flex-col gap-5 col-span-3 px-10">
                        <BasisTheoryElementsProvider apiKey={process.env.BASIS_THEORY_TENANT_PUBLIC_API_KEY ?? ''}>
                            <PaymentForm />
                        </BasisTheoryElementsProvider>
                    </div>
                    <div className="col-span-2">
                        <OrderSummaryCard />
                        <CartPreview />
                    </div>
                </div> */}
                        <BillingAddress />
            </CheckoutCardProvider>
        </section>
    )
}