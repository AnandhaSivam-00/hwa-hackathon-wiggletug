'use client'

import Image from 'next/image'
import { HugeiconsIcon } from '@hugeicons/react'
import { CheckmarkBadge01Icon } from '@hugeicons/core-free-icons'

import { RadioGroup, RadioGroupItem } from '@/app/_components/ui/radio-group'
import { Label } from '@/app/_components/ui/label'

import {
    selectPaymentMethod,
    selectSelectedPaymentMethod,
} from '@/lib/features/checkout/payment-slice'

import { useAppDispatch, useAppSelector } from '@/lib/hooks/store-hooks'

import type { PaymentMethod } from '@/lib/types'
import { cn } from '@/lib/utils'

import { PAYMENT_METHODS } from '@/data/checkout'

export interface PaymentMethodSelectionProps {
    value?: PaymentMethod | null
    className?: string
    idPrefix?: string
    onSelect?: (method: PaymentMethod) => void
}

/**
 * Renders the checkout payment methods as a responsive radio grid of illustrated cards.
 * The chosen method is stored in the payment slice so other checkout sections can read it.
 * @param props - Optional controlled value, id prefix, select callback, and wrapper class overrides
 * @returns The radio group of selectable payment method cards
 */
export function PaymentMethodSelection({
    value,
    className,
    idPrefix = 'payment-method',
    onSelect,
}: PaymentMethodSelectionProps) {
    const dispatch = useAppDispatch()
    const storedMethod = useAppSelector(selectSelectedPaymentMethod)
    const selectedMethod = value !== undefined ? value : storedMethod

    const handleValueChange = (nextValue: string) => {
        const nextMethod = nextValue as PaymentMethod
        dispatch(selectPaymentMethod(nextMethod))
        onSelect?.(nextMethod)
    }

    return (
        <section className={cn('flex w-full flex-col py-2 md:h-full md:min-h-0 md:justify-center', className)}>
            <RadioGroup
                aria-label="Payment method"
                value={selectedMethod ?? ''}
                onValueChange={handleValueChange}
                className="grid grid-cols-2 gap-4 md:max-h-full md:min-h-0 md:grid-rows-3 md:pe-2"
            >
                {Object.entries(PAYMENT_METHODS).map(([key, method]) => {
                    const radioId = `${idPrefix}-${key}`
                    const isSelected = selectedMethod === key

                    return (
                        <Label
                            key={key}
                            htmlFor={radioId}
                            className={cn(
                                'relative flex min-h-0 min-w-0 cursor-pointer select-none flex-col rounded-md border p-1.5 transition-colors duration-300 group has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring has-[:focus-visible]:ring-offset-2 has-[:focus-visible]:ring-offset-background md:h-full',
                                isSelected ? 'border-border bg-secondary/40' : 'border-transparent hover:bg-secondary/30'
                            )}
                        >
                            {isSelected && (
                                <HugeiconsIcon
                                    icon={CheckmarkBadge01Icon}
                                    size={25}
                                    strokeWidth={1.7}
                                    className="absolute -top-2 -right-2 text-forest-400 bg-background rounded-full p-0.5"
                                />
                            )}

                            <span className="flex aspect-5.5/6 w-full flex-col rounded-md bg-transparent tracking-normal overflow-hidden md:h-full md:min-h-0">
                                <span className="relative block min-h-0 flex-1 w-full bg-transparent">
                                    <span className={`${isSelected ? 'translate-y-1/10' : 'translate-y-3/10 group-hover:translate-y-1/10'} absolute left-1/2 w-2/3 -translate-x-1/2 transition-all duration-700 ease-out`}>
                                        <Image
                                            src={method.image}
                                            alt=""
                                            unoptimized
                                            className="block h-auto w-full"
                                        />
                                    </span>
                                </span>
                                <span className="relative flex h-10/20 shrink-0 items-center gap-3 p-2 rounded-t-md bg-transparent md:h-auto">
                                    <div className="absolute inset-0 pointer-events-none h-full w-full bg-linear-to-t from-secondary from-50% via-transparent via-80% to-transparent"></div>

                                    <RadioGroupItem
                                        id={radioId}
                                        value={key}
                                        className="sr-only"
                                    />
                                    <span className="flex min-w-0 flex-1 flex-col mt-auto gap-1 z-1">
                                        <span className="text-xxx-small font-semibold leading-tight text-foreground">
                                            {method.heading}
                                        </span>
                                        <span className="text-2xs xs:text-xs font-normal leading-snug text-foreground/80">
                                            {method.hint}
                                        </span>
                                    </span>
                                </span>
                            </span>
                        </Label>
                    )
                })}
            </RadioGroup>
        </section>
    )
}

export default PaymentMethodSelection