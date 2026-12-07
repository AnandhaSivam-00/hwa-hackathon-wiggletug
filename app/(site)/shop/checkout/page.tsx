import { BrandHeader } from './_components/brand-header'
import { PaymentForm } from './_components/payment-form'
import { OrderSummaryCard } from './_components/order-summary-card'

/**
 * WiggleTug Pay checkout page mirroring the reference payment design
 * @returns The two-column checkout with the card form and the order summary
 */
const CheckoutPage = () => {
    return (
        <section className="u-container u-container--pad container-padding mt-5">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-5 lg:gap-10">
                <div className="flex flex-col gap-7 lg:col-span-3">
                    <BrandHeader />
                    <PaymentForm />
                </div>
                <div className="lg:col-span-2">
                    <OrderSummaryCard />
                </div>
            </div>
        </section>
    );
};

export default CheckoutPage;