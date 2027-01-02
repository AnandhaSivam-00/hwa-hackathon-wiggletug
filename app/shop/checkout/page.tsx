import { Suspense } from 'react'

import { Skeleton } from '@/app/_components/ui/skeleton'

import { CheckoutCardProvider } from './_components/checkout-card-provider'
import { CheckoutFlow } from './checkout-flow'

import type { CheckoutFlowStep } from '@/lib/types'

type CheckoutSearchParams = Promise<{ step?: string | string[] }>

/**
 * Normalizes the `step` query parameter into a valid checkout step.
 * @param value - The raw `step` query value from the URL
 * @returns The matching flow step, or the billing step for missing or invalid values
 */
const parseCheckoutFlow = (value: string | string[] | undefined): CheckoutFlowStep => {
    const rawValue = Array.isArray(value) ? value[0] : value
    const step = Number(rawValue)
    const flowSteps: readonly CheckoutFlowStep[] = [1, 2, 3, 4] as const

    return flowSteps.includes(step as CheckoutFlowStep) ? (step as CheckoutFlowStep) : 1
}

const CheckoutFlowFallback = () => {
    return (
        <div aria-hidden="true" className="flex flex-col gap-6">
            <Skeleton className="h-8 w-48" />

            <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-12 md:gap-5 xl:gap-10">
                <div className="flex min-w-0 flex-col gap-5 md:col-span-8">
                    <Skeleton className="h-12 w-full" />
                    <Skeleton className="h-12 w-full" />
                    <Skeleton className="h-28 w-full" />
                </div>

                <div className="hidden min-w-0 flex-col gap-5 md:col-span-4 md:flex">
                    <Skeleton className="h-48 w-full" />
                </div>
            </div>
        </div>
    )
}

/**
 * Resolves the checkout step from URL search params inside the Suspense boundary.
 * @param props - Promise of the page search params
 * @returns The checkout card provider and active flow
 */
const CheckoutStepContent = async ({ searchParams }: { searchParams: CheckoutSearchParams }) => {
    const { step } = await searchParams

    return (
        <CheckoutCardProvider>
            <CheckoutFlow step={parseCheckoutFlow(step)} />
        </CheckoutCardProvider>
    )
}

export default function CheckoutPage({ searchParams }: { searchParams: CheckoutSearchParams }) {
    return (
        <section className="flex h-full min-h-0 grow flex-col justify-center container-hd px-5 pb-28 md:overflow-hidden md:pb-3 lg:px-10 lg:pb-2 xl:px-20">
            <Suspense fallback={<CheckoutFlowFallback />}>
                <CheckoutStepContent searchParams={searchParams} />
            </Suspense>
        </section>
    )
}