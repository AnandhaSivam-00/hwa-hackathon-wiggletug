'use client'

import Link from 'next/link'
import { useActionState, useMemo } from 'react'
import {
    ArrowRight01Icon,
    Cancel01Icon,
    PawPrintIcon,
    TicketPercentIcon,
    Tick02Icon,
} from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'

import { Button } from '@/app/_components/ui/button'
import { Input } from '@/app/_components/ui/input'
import { Separator } from '@/app/_components/ui/separator'

import { useAppSelector } from '@/lib/hooks/store-hooks'

import PreviewCard from '../_components/preview-card'
import { cn, formatPrice } from '@/lib/utils'
import { emptyPromoState, PromoState } from '@/lib/types'
import { PROMO_CODES } from '@/data/checkout'

/**
 * Validates the submitted discount code against the storefront promo table.
 * @returns Applied rate, or an inline error message for the form
 */
const applyPromoCode = (_previous: PromoState, formData: FormData): PromoState => {
    if(formData.get('remove') === 'true') {
        return emptyPromoState
    }

    const code = String(formData.get('code') ?? '').trim().toUpperCase()

    if(!code) {
        return {
            ...emptyPromoState,
            status: 'invalid',
            message: 'Enter a code to apply.',
        }
    }

    const rate = PROMO_CODES[code]

    if(!rate) {
        return {
            ...emptyPromoState,
            status: 'invalid',
            message: 'That code is not valid. Try GOODBOY10.',
        }
    }

    return {
        code,
        rate,
        status: 'applied',
        message: `${code} applied - ${Math.round(rate * 100)}% off.`,
    }
}

interface CartPreviewProps {
    className?: string
}

/**
 * Checkout order summary built from the Redux cart.
 * Groups line items, discount code entry, totals and the free-shipping note.
 */
const CartPreview = ({ className }: CartPreviewProps) => {
    const cartItems = useAppSelector((state) => state.cart)
    const [promo, applyPromo, isApplying] = useActionState(applyPromoCode, emptyPromoState)

    const { itemCount, subtotal, discount, taxes, total } = useMemo(() => {
        const itemCount = cartItems.reduce((count, item) => count + item.itemCount, 0)
        const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.itemCount, 0)
        const discount = Math.round(subtotal * promo.rate)

        /** GST applied on the discounted order value. */
        const taxes = Math.round((subtotal - discount) * 0.18)

        return {
            itemCount,
            subtotal,
            discount,
            taxes,
            total: subtotal - discount + taxes,
        }
    }, [cartItems, promo.rate])

    const hasItems = cartItems.length > 0

    return (
        <section
            id="cart-preview"
            aria-labelledby="cart-preview-title"
            className={cn('w-full lg:sticky lg:top-24', className)}
        >
            <div className="overflow-hidden">
                <div className="px-5 py-3 sm:px-1 lg:px-6 max-h-85 overflow-y-auto scroll-fade scrollbar-thin">
                    {hasItems ? (
                        <ul aria-label="Items in your order" className="flex flex-col gap-1">
                            {cartItems.map((item) => (
                                <PreviewCard key={item.id} item={item} />
                            ))}
                        </ul>
                    ) : (
                        <div className="flex flex-col items-center gap-4 py-10 text-center">
                            <span className="grid size-12 place-items-center rounded-full bg-accent-soft text-muted-foreground">
                                <HugeiconsIcon
                                    icon={PawPrintIcon}
                                    size={22}
                                    strokeWidth={1.6}
                                    aria-hidden={true}
                                />
                            </span>
                            <div className="max-w-xs">
                                <p className="font-display text-lg leading-tight text-foreground">
                                    Your cart is feeling light
                                </p>
                                <p className="mt-1.5 text-sm leading-6 text-muted-foreground">
                                    Add the WiggleTug or an attachment to see your order summary.
                                </p>
                            </div>
                            <Button asChild variant="outline" size="sm">
                                <Link href="/shop/product">
                                    Explore products
                                    <HugeiconsIcon
                                        icon={ArrowRight01Icon}
                                        size={16}
                                        strokeWidth={2}
                                        aria-hidden={true}
                                    />
                                </Link>
                            </Button>
                        </div>
                    )}
                </div>

                {hasItems && (
                    <>
                        <Separator />

                        <div className="px-5 py-3 sm:px-1 lg:px-6 sticky bottom-0">
                            {promo.status === 'applied' && promo.code ? (
                                <div className="flex items-center justify-between gap-3 rounded-xl border border-ring/30 bg-ring/10 px-3 py-2">
                                    <div className="flex min-w-0 items-center gap-2">
                                        <HugeiconsIcon
                                            icon={Tick02Icon}
                                            size={16}
                                            strokeWidth={2.2}
                                            aria-hidden={true}
                                            className="shrink-0 text-ring"
                                        />
                                        <span className="truncate text-sm font-semibold text-ring">
                                            {promo.code}
                                        </span>
                                        <span className="shrink-0 text-xs text-muted-foreground">
                                            {Math.round(promo.rate * 100)}% off
                                        </span>
                                    </div>
                                    <form action={applyPromo}>
                                        <input type="hidden" name="remove" value="true" />
                                        <Button
                                            type="submit"
                                            variant="ghost"
                                            size="iconSm"
                                            aria-label={`Remove discount code ${promo.code}`}
                                            className="text-muted-foreground hover:text-destructive"
                                        >
                                            <HugeiconsIcon
                                                icon={Cancel01Icon}
                                                size={15}
                                                strokeWidth={2}
                                                aria-hidden={true}
                                            />
                                        </Button>
                                    </form>
                                </div>
                            ) : (
                                <form action={applyPromo} className="flex items-start gap-2">
                                    <div className="min-w-0 flex-1">
                                        <label htmlFor="discount-code" className="sr-only">
                                            Discount code
                                        </label>
                                        <div className="relative">
                                            <HugeiconsIcon
                                                icon={TicketPercentIcon}
                                                size={18}
                                                strokeWidth={1.8}
                                                aria-hidden={true}
                                                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground/70"
                                            />
                                            <Input
                                                id="discount-code"
                                                name="code"
                                                placeholder="Discount code"
                                                autoComplete="off"
                                                spellCheck={false}
                                                aria-invalid={promo.status === 'invalid'}
                                                aria-describedby={
                                                    promo.status === 'invalid'
                                                        ? 'discount-code-error'
                                                        : undefined
                                                }
                                                className="h-11 rounded-lg pl-10"
                                            />
                                        </div>
                                        {promo.status === 'invalid' && (
                                            <p
                                                id="discount-code-error"
                                                role="status"
                                                className="mt-1.5 text-xs font-medium text-destructive"
                                            >
                                                {promo.message}
                                            </p>
                                        )}
                                    </div>
                                    <Button
                                        type="submit"
                                        variant="forest"
                                        className="h-11 shrink-0 px-5"
                                        disabled={isApplying}
                                    >
                                        {isApplying ? 'Applying' : 'Apply'}
                                    </Button>
                                </form>
                            )}
                        </div>

                        <Separator />

                        <dl className="flex flex-col gap-3 text-sm px-5 py-3 sm:px-1 lg:px-6">
                            <div className="flex items-center justify-between gap-4">
                                <dt className="text-muted-foreground">Subtotal</dt>
                                <dd className="font-medium tabular-nums text-foreground">
                                    {formatPrice(subtotal)}
                                </dd>
                            </div>

                            {discount > 0 && (
                                <div className="flex items-center justify-between gap-4">
                                    <dt className="text-ring">Discount</dt>
                                    <dd className="font-medium tabular-nums text-ring">
                                        -{formatPrice(discount)}
                                    </dd>
                                </div>
                            )}

                            <div className="flex items-center justify-between gap-4">
                                <dt className="flex items-center gap-2 text-muted-foreground">
                                    Shipping
                                    <span className="rounded-sm bg-accent-soft px-1.5 py-0.5 text-2xs font-semibold uppercase tracking-wide text-muted-foreground">
                                        Standard
                                    </span>
                                </dt>
                                <dd className="font-semibold text-ring">Free</dd>
                            </div>

                            <div className="flex items-center justify-between gap-4">
                                <dt className="text-muted-foreground">GST (18%)</dt>
                                <dd className="font-medium tabular-nums text-foreground">
                                    {formatPrice(taxes)}
                                </dd>
                            </div>
                        </dl>

                        <div className="flex items-end justify-between gap-4 border-t border-border bg-secondary/40 px-5 py-3 sm:px-1 lg:px-6">
                            <div>
                                <p className="text-label text-muted-foreground">Total</p>
                                <p className="mt-1 text-xs text-muted-foreground">Incl. all taxes</p>
                            </div>
                            <p className="text-2xl font-bold tabular-nums leading-none text-foreground sm:text-3xl">
                                {formatPrice(total)}
                            </p>
                        </div>
                    </>
                )}
            </div>
        </section>
    )
}

export default CartPreview