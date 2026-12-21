'use client'

import { createContext, useContext, useState, type ReactNode } from 'react'
import { Cashfree, type CustomStyle } from '@cashfreepayments/pg-react'

/**
 * Store palette and type tokens mirrored into the Cashfree secure card iframes.
 * The visible border, radius and shadow live on each field wrapper in the app,
 * so the iframe surfaces stay transparent to avoid double chrome.
 * @returns The custom style shared by every Cashfree card field
 */
export const cashfreeFieldStyle: CustomStyle = {
    fonts: [
        {
            cssSrc: 'https://fonts.googleapis.com/css2?family=Open+Sans:ital,wght@0,300..800;1,300..800&display=swap',
        },
    ],
    base: {
        fontSize: '1rem',
        fontFamily: "'Open Sans', ui-sans-serif, system-ui, sans-serif",
        backgroundColor: 'transparent',
        focusedBorder: 'none',
        border: 'none',
        borderRadius: '0px',
        padding: '10px 0px',
        color: '#283618',
    },
    invalidColor: '#c93b2b',
    backgroundColor: 'transparent',
    cardlayoutBackground: 'transparent',
}

type CashfreePaymentContextValue = {
    customStyle: CustomStyle
    isComplete: boolean
}

const CashfreePaymentContext = createContext<CashfreePaymentContextValue | null>(null)

interface CashfreePaymentProviderProps {
    children: ReactNode
}

/**
 * Authorizes the secure Cashfree card fields and shares their completion state
 * @returns The Cashfree provider wrapping the checkout payment content
 */
export default function CashfreePaymentProvider({ children }: CashfreePaymentProviderProps) {
    const [isComplete, setIsComplete] = useState(false)

    return (
        <div className="cashfree-checkout">
            <Cashfree
                theme="light"
                customStyle={cashfreeFieldStyle}
                onComplete={setIsComplete}
            >
                <CashfreePaymentContext value={{ customStyle: cashfreeFieldStyle, isComplete }}>
                    {children}
                </CashfreePaymentContext>
            </Cashfree>
        </div>
    )
}

export function useCashfreePayment(): CashfreePaymentContextValue | null {
    return useContext(CashfreePaymentContext)
}