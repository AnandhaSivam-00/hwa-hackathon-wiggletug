'use client'

import { useMemo } from 'react'
import { useAppSelector } from '@/lib/hooks/store-hooks'
import { BASE_PRICE, formatPrice } from '@/data/product'
import { PaymentCardVisual } from './payment-card-visual'
import { PawGlyph, ReceiptGlyph } from './payment-icons'

/**
 * Right-panel order summary wired to the live cart state
 * @returns The order summary card with the payable total
 */
export function OrderSummaryCard() {
    const cart = useAppSelector((state) => state.cart);

    const orderNumber = useMemo(() => Math.floor(100000 + Math.random() * 900000), []);
    const subtotal = cart.length > 0
        ? cart.reduce((sum, item) => sum + item.price * item.itemCount, 0)
        : BASE_PRICE;
    const vat = Math.round(subtotal * 0.2);
    const total = subtotal + vat;
    const productName = cart.length > 0
        ? cart.map((item) => item.name).join(', ')
        : 'WiggleTug Core';

    const summaryRows = [
        { label: 'Order Number', value: String(orderNumber) },
        { label: 'Product', value: productName },
        { label: 'VAT (20%)', value: formatPrice(vat) },
    ];

    return (
        <div className="flex flex-col gap-5 rounded-xl bg-card p-5 shadow-lift ring-1 ring-foreground/10">
            <PaymentCardVisual />
            <div className="flex items-center justify-between">
                <span className="text-xxx-small text-forest-soft">Company</span>
                <span className="flex items-center gap-2 font-semibold text-forest">
                    <span className="flex size-5 items-center justify-center rounded-full bg-cream-deep ring-1 ring-sand">
                        <PawGlyph className="size-3 text-olive" />
                    </span>
                    Happy Dogs
                </span>
            </div>
            {summaryRows.map((row) => (
                <div key={row.label} className="flex items-center justify-between gap-4">
                    <span className="shrink-0 text-xxx-small text-forest-soft">{row.label}</span>
                    <span className="text-right font-semibold text-forest">{row.value}</span>
                </div>
            ))}
            <div className="border-t border-sand pt-4">
                <p className="text-xxx-small text-forest-soft">You have to Pay</p>
                <div className="mt-1 flex items-end justify-between gap-4">
                    <p className="text-x-large font-bold leading-none text-forest">
                        {formatPrice(total)}
                        <span className="ml-1 text-xxx-small font-semibold text-forest-soft">INR</span>
                    </p>
                    <span className="flex size-9 items-center justify-center rounded-lg bg-tangerine/10 text-tangerine">
                        <ReceiptGlyph className="size-5" />
                    </span>
                </div>
            </div>
        </div>
    );
}