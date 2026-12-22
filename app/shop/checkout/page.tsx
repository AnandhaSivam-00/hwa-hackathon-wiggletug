import { CheckoutCardProvider } from './_components/checkout-card-provider'
import { CheckoutFlow } from './checkout-flow'

import type { CheckoutFlowStep } from '@/lib/types'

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

export default async function CheckoutPage({ searchParams }: { searchParams: Promise<{ step?: string | string[] }> }) {
    const { step } = await searchParams

    return (
        <section className="container-hd px-5 pb-28 md:pb-4 lg:px-10 lg:pb-4 xl:px-20">
            <CheckoutCardProvider>
                <CheckoutFlow step={parseCheckoutFlow(step)} />
            </CheckoutCardProvider>
        </section>
    )
}