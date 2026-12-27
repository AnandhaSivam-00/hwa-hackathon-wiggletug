'use client'

import { 
    CashfreeElementStyle, 
    CashfreeFont, 
    CashfreeInstance, 
    load 
} from "@cashfreepayments/cashfree-js"
import { useEffect, useState } from "react"

const cashfreeMode = process.env.NEXT_PUBLIC_CASHFREE_MODE === 'production' ? 'production' : 'sandbox';
let cashfreeInstance: Promise<CashfreeInstance | null> | null = null

/**
 * Loads the cashfree sdk
 * @returns cashfree instance
 */
export const useCashfree = (): { cashfree: CashfreeInstance | null; error: Error | null } => {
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

export const globalCashfreeFont: CashfreeFont = {
    cssSrc: 'https://fonts.googleapis.com/css2?family=Open+Sans:ital,wght@0,300..800;1,300..800&display=swap'
}

const cashfreeFontFamily = "'Open Sans', ui-sans-serif, system-ui, sans-serif"
const cashfreeForeground = 'oklch(0.3080 0.0516 130.08)'
const cashfreeMuted = 'oklch(0.5298 0.0981 130.48 / 0.55)'
const cashfreePrimary = 'oklch(0.5842 0.1610 36.71)'
const cashfreeDestructive = 'oklch(0.577 0.215 27.3)'


export const globalCashfreeInputStyle: CashfreeElementStyle = {
    base: {
        height: '42px',
        fontFamily: cashfreeFontFamily,
        color: cashfreeForeground,
        fontSize: '15px',
        fontWeight: '400',
        backgroundColor: 'transparent',
        border: 'none',
        borderRadius: '0px',
        boxSizing: 'border-box',
        paddingTop: '9px',
        paddingBottom: '9px',
        paddingLeft: '0px',
        paddingRight: '0px',
        lineHeight: '24px',
        boxShadow: 'none',
        outline: 'none',
        caretColor: cashfreePrimary,
        '::placeholder': {
            color: cashfreeMuted
        }
    },
    complete: {
        color: cashfreeForeground
    },
    empty: {},
    invalid: {
        color: cashfreeDestructive
    }
}

export const cashfreeCardNumberStyle = {
    ...globalCashfreeInputStyle,
    base: {
        ...globalCashfreeInputStyle.base,
        paddingRight: '2rem'
    }
}