'use client'

import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { useActionState, useEffect, useMemo, useState, MouseEvent } from 'react'
import { ArrowLeftIcon, ChevronUp, CreditCardIcon, ShoppingBag01Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'

import { Button } from '@/app/_components/ui/button'
import {
    Drawer,
    DrawerContent,
    DrawerDescription,
    DrawerHeader,
    DrawerTitle,
    DrawerTrigger,
} from '@/app/_components/ui/drawer'

import CartPreview, { applyPromoCode } from '../_sections/cart-preview'
import PaymentMethodSelection from '../_sections/payment-method'

import { cartSelectors } from '@/lib/features/cart/cart-slice'
import { selectSelectedPaymentMethod } from '@/lib/features/checkout/payment-slice'
import { useAppSelector } from '@/lib/hooks/store-hooks'

import { useMediaQuery } from '@/lib/hooks/use-media-query'
import { useMounted } from '@/lib/hooks/use-mounted'

import type { CartItem } from '@/lib/types'
import { getLenis } from '@/lib/lenis'
import { calculateCartSummary, cn, emptyPromoState, formatPrice } from '@/lib/utils'

import { PAYMENT_METHODS } from '@/data/checkout'

interface MobileActionBarProps {
    /** Form submitted by the action button when it acts as a submit button */
    formId?: string
    /** Action button label */
    label?: string
    /** Action button label while the form is pending */
    pendingLabel?: string
    isSaving?: boolean
    disabled?: boolean
    /** Click handler for button actions that are not form submits */
    onAction?: () => void
    /** Destination for link actions such as the confirmation step */
    href?: string
    /** Controls which checkout panel is shown inside the mobile drawer */
    drawerPanel?: 'order-summary' | 'payment-method'
    className?: string
    extraAction?: (e: MouseEvent<HTMLButtonElement>) => void
}

/**
 * Fixed mobile checkout bar with the order total or payment method drawer trigger and the current step action.
 * Hidden from the md breakpoint upward where each step renders its own desktop button.
 */
const MobileActionBar = ({
    formId = 'billing-address-form',
    label = 'Pay',
    pendingLabel = 'Proceeding...',
    isSaving = false,
    disabled = false,
    onAction,
    href,
    drawerPanel = 'order-summary',
    className,
    extraAction,
}: MobileActionBarProps) => {
    const [isDrawerOpen, setIsDrawerOpen] = useState(false)
    const isDesktop = useMediaQuery('(min-width: 48rem)')
    const [previousIsDesktop, setPreviousIsDesktop] = useState(isDesktop)
    const cart = useAppSelector(cartSelectors.selectAll)
    const selectedMethod = useAppSelector(selectSelectedPaymentMethod)
    const isMounted = useMounted()

    const searchParams = useSearchParams()
    const step = searchParams.get('step')

    // Closes the mobile drawer when the viewport grows into the desktop layout
    if(isDesktop !== previousIsDesktop) {
        setPreviousIsDesktop(isDesktop)

        if(isDesktop) {
            setIsDrawerOpen(false)
        }
    }

    // The persisted cart only exists after mount, so the server renders the empty total
    const cartItems = useMemo<CartItem[]>(() => isMounted ? cart : [], [isMounted, cart])
    const [promo, applyPromo, isApplyingPromo] = useActionState(applyPromoCode, emptyPromoState)
    const { quantity, total } = useMemo(
        () => calculateCartSummary(cartItems, promo.rate),
        [cartItems, promo.rate]
    )

    useEffect(() => {
        const lenis = getLenis()

        if(!lenis) {
            return
        }

        if(isDrawerOpen) {
            lenis.stop()
        }
        else {
            lenis.start()
        }

        return () => lenis.start()
    }, [isDrawerOpen])

    if(isDesktop) {
        return null
    }

    const isPaymentPanel = drawerPanel === 'payment-method'
    const selectedMethodLabel = selectedMethod
        ? PAYMENT_METHODS[selectedMethod].heading
        : 'Select method'
    const drawerId = isPaymentPanel ? 'mobile-payment-method-drawer' : 'mobile-cart-drawer'
    const drawerTitle = isPaymentPanel ? 'Payment Method' : 'Order Summary'
    const drawerDescription = isPaymentPanel
        ? 'Choose how you would like to pay.'
        : 'Review your items, discounts and total.'
    const totalLabel = `Open order summary. Total ${formatPrice(total)}${quantity > 0 ? ` for ${quantity} ${quantity === 1 ? 'item' : 'items'}` : ''}`
    const triggerLabel = isPaymentPanel
        ? `Open payment methods. ${selectedMethod ? `Selected ${selectedMethodLabel}` : 'No method selected yet'}`
        : totalLabel

    return (
        <>
            <nav
                role="navigation"
                aria-label="Checkout actions"
                className={cn(
                    'mobile-action-bar fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/80 pt-3 shadow-soft backdrop-blur-sm md:hidden',
                    className
                )}
            >
                <div className="mx-auto flex w-full max-w-2xl items-center justify-between gap-3 transition-all duration-300 ease-in-out">
                    <Drawer open={isDrawerOpen} onOpenChange={setIsDrawerOpen}>
                        <DrawerTrigger asChild>
                            <Button
                                type="button"
                                variant="secondary"
                                aria-label={triggerLabel}
                                aria-haspopup="dialog"
                                aria-controls={drawerId}
                                className="h-auto min-h-12 min-w-0 flex-1 justify-between gap-2 rounded-lg px-2 py-1.5 text-left active:scale-100"
                            >
                                <span className="flex min-w-0 items-center gap-2.5">
                                    <span className="grid size-9 shrink-0 place-items-center rounded-md bg-accent-soft text-foreground">
                                        <HugeiconsIcon
                                            icon={isPaymentPanel ? CreditCardIcon : ShoppingBag01Icon}
                                            size={18}
                                            strokeWidth={1.8}
                                            aria-hidden={true}
                                        />
                                    </span>
                                    <span className="flex min-w-0 flex-col gap-0.5">
                                        <span className="text-label leading-none text-muted-foreground capitalize">
                                            {isPaymentPanel ? 'Payment Method' : 'Total Payable'}
                                        </span>
                                        <span className="truncate text-xx-small font-bold leading-tight tabular-nums text-foreground">
                                            {isPaymentPanel ? selectedMethodLabel : formatPrice(total)}
                                        </span>
                                    </span>
                                </span>

                                <HugeiconsIcon
                                    icon={ChevronUp}
                                    size={16}
                                    strokeWidth={2}
                                    aria-hidden={true}
                                    className="shrink-0 text-muted-foreground"
                                />
                            </Button>
                        </DrawerTrigger>

                        <DrawerContent id={drawerId} className="bg-background">
                            <DrawerHeader className="gap-0.5 px-14 pb-4 pt-5">
                                <DrawerTitle className="text-heading!">{drawerTitle}</DrawerTitle>
                                <DrawerDescription>
                                    {drawerDescription}
                                </DrawerDescription>
                            </DrawerHeader>

                            {/* <DrawerClose asChild>
                                <Button
                                    type="button"
                                    variant="ghost"
                                    size="icon"
                                    aria-label="Close order summary"
                                    className="absolute right-3 top-4 size-11 rounded-full"
                                >
                                    <HugeiconsIcon
                                        icon={Cancel01Icon}
                                        size={18}
                                        strokeWidth={2}
                                        aria-hidden={true}
                                    />
                                </Button>
                            </DrawerClose> */}

                            <div
                                data-lenis-prevent
                                className="min-h-0 flex-1 overflow-y-auto overscroll-contain scrollbar-thin"
                            >
                                {isPaymentPanel ? (
                                    <PaymentMethodSelection
                                        idPrefix="mobile-payment-method"
                                        onSelect={() => setIsDrawerOpen(false)}
                                        className="px-5 pb-6"
                                    />
                                ) : (
                                    <CartPreview
                                        promoState={promo}
                                        promoAction={applyPromo}
                                        isPromoPending={isApplyingPromo}
                                    />
                                )}
                            </div>
                        </DrawerContent>
                    </Drawer>

                    {href ? (
                        <Button asChild size="lg" className="min-w-28 shrink-0 px-6 active:scale-100">
                            <Link href={href}>{label}</Link>
                        </Button>
                    ) : (
                            <>
                                {extraAction && Number(step) > 1 && (
                                    <Button
                                        type="button"
                                        variant="secondary"
                                        onClick={extraAction}
                                        size="lg"
                                        disabled={isSaving}
                                        className="w-auto px-3 h-12"
                                    >
                                        <HugeiconsIcon
                                            icon={ArrowLeftIcon}
                                            size={20}
                                            strokeWidth={2.5}
                                        />
                                    </Button>
                                )}
                                <Button
                                    type={onAction ? 'button' : 'submit'}
                                    form={onAction ? undefined : formId}
                                    onClick={onAction}
                                    size="lg"
                                    disabled={isSaving || disabled}
                                    className="w-auto shrink-0 px-6 active:scale-100 transition-all duration-500 ease-in-out"
                                >
                                    {isSaving ? pendingLabel : label}
                                </Button>
                            </>
                    )}
                </div>
            </nav>
        </>
    )
}

export default MobileActionBar