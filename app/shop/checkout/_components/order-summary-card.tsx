'use client'

import { Invoice03Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'

import { BASE_PRICE } from '@/data/product'
import { cartSelectors } from '@/lib/features/cart/cart-slice'
import { useAppSelector } from '@/lib/hooks/store-hooks'
import { useMounted } from '@/lib/hooks/use-mounted'
import { useOrderNumber } from '@/lib/hooks/use-order-number'
import type { CartItem } from '@/lib/types'

import { useCheckoutCard } from './checkout-card-provider'
import { PaymentCardVisual } from './payment-card-visual'
import { formatPrice } from '@/lib/utils'

/**
 * Right-panel order summary integrating the compact overlapping payment card visual and receipt slip
 * @returns The order summary slip sized to fit cleanly within a single desktop viewport
 */
export function OrderSummaryCard() {
    const cart = useAppSelector(cartSelectors.selectAll)
    const isMounted = useMounted()

    // The persisted cart only exists after mount, so the server renders the base order summary
    const visibleCart: CartItem[] = isMounted ? cart : []
    const checkoutCard = useCheckoutCard()

    const orderNumber = useOrderNumber()
    const subtotal = visibleCart.length > 0
        ? visibleCart.reduce((sum, item) => sum + item.price * item.itemCount, 0)
        : BASE_PRICE
    const vat = Math.round(subtotal * 0.2)
    const total = subtotal + vat
    const productName = visibleCart.length > 0
        ? visibleCart.map((item) => item.name).join(', ')
        : 'WiggleTug Core'

    const summaryRows = [
        { label: 'Order Number', value: orderNumber },
        { label: 'Product', value: productName },
        { label: 'VAT (20%)', value: formatPrice(vat) },
    ] as const

    const cardPreview = checkoutCard?.cardPreview
    const displayCardholder = cardPreview?.cardholderName.trim() || 'Jonathan Michael'
    const displayLastFour = cardPreview?.lastFourDigits
        || (cardPreview?.isCardNumberTouched ? '••••' : '3456')
    const displayExpiry = cardPreview?.isExpiryTouched ? '••/••' : '09/22'
    const displayBrand = cardPreview?.cardBrand ?? 'mastercard'

    return (
        <aside className="@container mx-auto w-full max-w-sm" aria-label="Order summary">
            <div className="relative z-10 mx-auto w-2/3">
                <PaymentCardVisual
                    cardholderName={displayCardholder}
                    lastFourDigits={displayLastFour}
                    expiryDate={displayExpiry}
                    cardBrand={displayBrand}
                />
            </div>

            <div className="-mt-34 flex flex-col gap-2.5 rounded-t-3xl bg-secondary/60 px-6 pt-38 pb-3.5 @xs:-mt-40 @xs:px-7 @xs:pt-44 @sm:-mt-44 @sm:pt-48">
                <div className="flex items-center justify-between gap-4">
                    <span className="text-sm font-normal text-muted-foreground">Company</span>
                    <span className="flex items-center gap-2 text-sm font-semibold text-foreground">
                        Happy Dogs
                    </span>
                </div>

                {summaryRows.map((row) => (
                    <div key={row.label} className="flex items-center justify-between gap-4">
                        <span className="shrink-0 text-sm font-normal text-muted-foreground">{row.label}</span>
                        <span className="text-right text-sm font-semibold text-foreground tabular-nums">{row.value}</span>
                    </div>
                ))}
            </div>

            <div
                className="mask-ticket-notches flex h-6 items-center bg-secondary/60 px-6 @xs:px-7"
                aria-hidden="true"
            >
                <div className="w-full border-t-2 border-dashed border-foreground/15" />
            </div>

            <div className="flex items-center justify-between gap-4 rounded-b-3xl bg-secondary/60 px-6 pt-2 pb-5 @xs:px-7">
                <div className="flex flex-col gap-0.5">
                    <p className="text-sm font-normal leading-snug text-muted-foreground">You have to Pay</p>
                    <p className="flex items-baseline gap-1.5 leading-none text-foreground">
                        <span className="text-x-large font-bold leading-none tabular-nums">
                            {formatPrice(total)}
                        </span>
                        <span className="text-sm font-medium text-muted-foreground">INR</span>
                    </p>
                </div>

                <HugeiconsIcon
                    icon={Invoice03Icon}
                    size={28}
                    strokeWidth={1.6}
                    className="shrink-0 text-muted-foreground"
                    aria-hidden={true}
                />
            </div>
        </aside>
    )
}