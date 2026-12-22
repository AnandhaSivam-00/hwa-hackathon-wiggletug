'use client'

import { useActionState, useEffect, useMemo, useState } from 'react'
import { Cancel01Icon, ChevronUp, ShoppingBag01Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'

import { Button } from '@/app/_components/ui/button'
import {
    Drawer,
    DrawerClose,
    DrawerContent,
    DrawerDescription,
    DrawerHeader,
    DrawerTitle,
    DrawerTrigger,
} from '@/app/_components/ui/drawer'

import CartPreview, { applyPromoCode } from '../_sections/cart-preview'

import { cartSelectors } from '@/lib/features/cart/cart-slice'
import { useAppSelector } from '@/lib/hooks/store-hooks'

import { useMediaQuery } from '@/lib/hooks/use-media-query'
import { useMounted } from '@/lib/hooks/use-mounted'

import type { CartItem } from '@/lib/types'
import { getLenis } from '@/lib/lenis'
import { calculateCartSummary, cn, emptyPromoState, formatPrice } from '@/lib/utils'

interface MobileActionBarProps {
    formId?: string
    isSaving?: boolean
    className?: string
}

/**
 * Fixed mobile checkout bar with the order total drawer trigger and the form save action.
 * Hidden from the md breakpoint upward where the form renders its own save button.
 */
const MobileActionBar = ({
    formId = 'billing-address-form',
    isSaving = false,
    className,
}: MobileActionBarProps) => {
    const [isCartOpen, setIsCartOpen] = useState(false)
    const isDesktop = useMediaQuery('(min-width: 48rem)')
    const [previousIsDesktop, setPreviousIsDesktop] = useState(isDesktop)
    const cart = useAppSelector(cartSelectors.selectAll)
    const isMounted = useMounted()

    // Closes the mobile drawer when the viewport grows into the desktop layout
    if(isDesktop !== previousIsDesktop) {
        setPreviousIsDesktop(isDesktop)

        if(isDesktop) {
            setIsCartOpen(false)
        }
    }

    // The persisted cart only exists after mount, so the server renders the empty total
    const cartItems = useMemo<CartItem[]>(() => isMounted ? cart : [], [isMounted, cart])
    const [promo, applyPromo, isApplyingPromo] = useActionState(applyPromoCode, emptyPromoState)
    const { itemCount, total } = useMemo(
        () => calculateCartSummary(cartItems, promo.rate),
        [cartItems, promo.rate]
    )

    useEffect(() => {
        const lenis = getLenis()

        if(!lenis) {
            return
        }

        if(isCartOpen) {
            lenis.stop()
        }
        else {
            lenis.start()
        }

        return () => lenis.start()
    }, [isCartOpen])

    if(isDesktop) {
        return null
    }

    const totalLabel = `Open order summary. Total ${formatPrice(total)}${itemCount > 0 ? ` for ${itemCount} ${itemCount === 1 ? 'item' : 'items'}` : ''}`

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
                    <Drawer open={isCartOpen} onOpenChange={setIsCartOpen}>
                        <DrawerTrigger asChild>
                            <Button
                                type="button"
                                variant="secondary"
                                aria-label={totalLabel}
                                aria-haspopup="dialog"
                                aria-controls="mobile-cart-drawer"
                                className="h-auto min-h-12 min-w-0 flex-1 justify-between gap-2 rounded-lg px-2 py-1.5 text-left active:scale-100"
                            >
                                <span className="flex min-w-0 items-center gap-2.5">
                                    <span className="grid size-9 shrink-0 place-items-center rounded-md bg-accent-soft text-foreground">
                                        <HugeiconsIcon
                                            icon={ShoppingBag01Icon}
                                            size={18}
                                            strokeWidth={1.8}
                                            aria-hidden={true}
                                        />
                                    </span>
                                    <span className="flex min-w-0 flex-col gap-0.5">
                                        <span className="text-label leading-none text-muted-foreground capitalize">
                                            Total Payable
                                        </span>
                                        <span className="truncate text-xx-small font-bold leading-tight tabular-nums text-foreground">
                                            {formatPrice(total)}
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

                        <DrawerContent id="mobile-cart-drawer" className="bg-background">
                            <DrawerHeader className="gap-0.5 px-14 pb-4 pt-5">
                                <DrawerTitle className="text-heading!">Order Summary</DrawerTitle>
                                <DrawerDescription>
                                    Review your items, discounts and total.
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
                                <CartPreview
                                    promoState={promo}
                                    promoAction={applyPromo}
                                    isPromoPending={isApplyingPromo}
                                />
                            </div>
                        </DrawerContent>
                    </Drawer>

                    <Button
                        type="submit"
                        form={formId}
                        size="lg"
                        disabled={isSaving}
                        className="min-w-28 shrink-0 px-6 active:scale-100"
                    >
                        {isSaving ? 'Proceeding...' : 'Pay'}
                    </Button>
                </div>
            </nav>
        </>
    )
}

export default MobileActionBar