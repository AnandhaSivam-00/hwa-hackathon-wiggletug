import Image from 'next/image'

import cardCurvedLines from '@/app/_assets/card-curved-lines.svg'
import emvChip from '@/app/_assets/emv-chip.svg'
import { NfcSymbol } from '@/app/_assets/illustrations'
import maskedDigits from '@/app/_assets/masked-digits.svg'
import mastercardCircles from '@/app/_assets/mastercard-circles.svg'
import type { CardBrand } from '@/lib/types'
import { cn } from '@/lib/utils'

interface PaymentCardVisualProps {
    cardholderName?: string
    lastFourDigits?: string
    expiryDate?: string
    cardBrand?: CardBrand
    className?: string
}

const BRAND_LABEL: Record<Exclude<CardBrand, 'mastercard'>, string> = {
    visa: 'VISA',
    'american-express': 'AMEX',
    discover: 'DISCOVER',
    other: 'CARD',
} as const

/**
 * Compact standalone payment card visual built from the Figma card-outer-frame design
 * @returns The responsive vertical payment card preview styled with Tailwind CSS
 */
export function PaymentCardVisual({
    cardholderName = 'Jonathan Michael',
    lastFourDigits = '3456',
    expiryDate = '09/22',
    cardBrand = 'mastercard',
    className,
}: PaymentCardVisualProps) {
    return (
        <div className={cn('@container relative isolate mx-auto w-full max-w-96', className)}>
            <div
                className="pointer-events-none absolute -bottom-6 -left-3 -right-3 top-2/5 -z-10 rounded-payment-ambient bg-black/80 opacity-25 blur-payment-ambient @sm:-bottom-10 @sm:-left-4 @sm:-right-4"
                aria-hidden="true"
            />
            <article
                className="relative z-10 flex aspect-payment-card w-full flex-col items-start justify-between rounded-payment-card border border-card-border bg-card-pearl bg-linear-115 from-white via-card-pearl-mid to-white px-5 pt-7 pb-5 shadow-payment-card @2xs:px-6 @2xs:pt-8 @2xs:pb-6 @xs:px-8 @xs:pt-10 @xs:pb-7 @sm:px-10 @sm:pt-12 @sm:pb-8"
                aria-label="Payment card preview"
            >
                <div
                    className="pointer-events-none absolute inset-0 z-0 overflow-hidden rounded-payment-card"
                    aria-hidden="true"
                >
                    <Image
                        src={cardCurvedLines}
                        alt=""
                        unoptimized
                        className="block size-full object-cover"
                    />
                </div>
                <div
                    className="pointer-events-none absolute -top-0.5 left-1/2 z-20 h-1.5 w-20 -translate-x-1/2 rounded-full bg-linear-to-b from-card-accent-top to-card-accent-bottom shadow-payment-accent @xs:h-2 @xs:w-24 @sm:w-28"
                    aria-hidden="true"
                />
                <div className="relative z-20 flex w-full items-center justify-between pl-1 pr-px @xs:pl-1.5">
                    <Image
                        src={emvChip}
                        alt=""
                        unoptimized
                        className="block h-auto w-9 shrink-0 @2xs:w-10 @xs:w-12 @sm:w-14"
                    />
                    <NfcSymbol
                        aria-hidden="true"
                        className="size-8 shrink-0 @2xs:size-9 @xs:size-10 @sm:size-12"
                    />
                </div>
                <div className="relative z-20 flex w-full flex-col items-start gap-4 @2xs:gap-5 @xs:gap-6 @sm:gap-8">
                    <div className="flex max-w-full flex-col items-start gap-1.5 @xs:gap-2 @sm:gap-3">
                        <p className="m-0 max-w-full truncate text-sm font-medium leading-tight text-card-ink-soft @2xs:text-base @xs:text-lg @sm:text-xl">
                            {cardholderName}
                        </p>
                        <div className="flex items-center gap-3 @xs:gap-4 @sm:gap-5">
                            <Image
                                src={maskedDigits}
                                alt=""
                                unoptimized
                                className="block h-auto w-11 shrink-0 @2xs:w-12 @xs:w-14 @sm:w-16"
                            />
                            <p className="m-0 whitespace-nowrap text-lg font-bold leading-none tabular-nums text-card-ink @2xs:text-xl @xs:text-2xl @sm:text-3xl">
                                <span className="sr-only">Card number ending in </span>
                                {lastFourDigits}
                            </p>
                        </div>
                    </div>
                    <div className="flex w-full items-center justify-between">
                        <p className="m-0 whitespace-nowrap text-base font-semibold leading-tight tabular-nums text-card-ink-muted @2xs:text-lg @xs:text-xl @sm:text-2xl">
                            {expiryDate}
                        </p>
                        {cardBrand === 'mastercard' ? (
                            <div className="flex shrink-0 flex-col items-center gap-0.5 @xs:gap-1" aria-label="Mastercard">
                                <Image
                                    src={mastercardCircles}
                                    alt=""
                                    unoptimized
                                    className="block h-auto w-12 @2xs:w-13 @xs:w-16 @sm:w-18"
                                />
                                <p
                                    className="m-0 whitespace-nowrap text-2xs font-semibold leading-tight tracking-tight text-card-wordmark @sm:text-xs"
                                    aria-hidden="true"
                                >
                                    mastercard
                                </p>
                            </div>
                        ) : (
                            <p
                                className="m-0 shrink-0 whitespace-nowrap text-base font-bold italic tracking-wider text-card-accent-top @xs:text-xl"
                                aria-label={BRAND_LABEL[cardBrand]}
                            >
                                {BRAND_LABEL[cardBrand]}
                            </p>
                        )}
                    </div>
                </div>
            </article>
        </div>
    )
}