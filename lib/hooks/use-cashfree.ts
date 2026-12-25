'use client'

import { CashfreeInstance, load } from "@cashfreepayments/cashfree-js"
import { useEffect, useState } from "react"

const cashfreeMode = process.env.NEXT_PUBLIC_CASHFREE_MODE === 'production' ? 'production' : 'sandbox';
let cashfreeInstance: Promise<CashfreeInstance | null> | null = null

/**
 * Loads the cashfree sdk
 * @returns cashfree instance
 */
export const useCashfree = () => {
    const [cashfree, setCashfree] = useState<CashfreeInstance | null>(null)
    const [error, setError] = useState<Error | null>(null)

    useEffect(() => {
        let active = true

        if(!cashfreeInstance) {
            cashfreeInstance = load({ mode: cashfreeMode })
        }

        cashfreeInstance
            .then((instance) => {
                if(!instance) {
                    throw new Error('Failed to load cashfree sdk');
                }

                if(active) {
                    setCashfree(instance)
                }
            })
            .catch((error: unknown) => {
                cashfreeInstance = null

                if(active) {
                    setCashfree(null);

                    setError(error as Error);
                }
            })


        return () => {
            active = false
        }
    }, [])

    return { cashfree, error }
}