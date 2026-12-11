'use client'

import { BasisTheoryProvider } from '@basis-theory/react-elements'
import type { SDKOptions } from '@basis-theory/react-elements'
import type { ReactNode } from 'react'

/**
 * Store palette and type tokens mirrored into the Basis Theory element iframes.
 * The visible border, radius and shadow live on each element wrapper in the app,
 * so the iframe surfaces stay transparent to avoid double chrome.
 * @returns The SDK options shared by every secure payment field
 */
const elementOptions: SDKOptions = {
    themeMode: 'light',
    theme: {
        colors: {
            primary: '#606c38',
            error: '#c93b2b',
            success: '#283618',
            text: {
                primary: '#283618',
                secondary: '#4a553a',
                placeholder: 'rgba(74, 85, 58, 0.45)',
            },
            background: {
                default: 'transparent',
                hover: 'transparent',
                focus: 'transparent',
            },
            border: {
                default: '#e6dec3',
                hover: '#e6dec3',
                focus: 'transparent',
                error: '#c93b2b',
            },
        },
        typography: {
            fontFamily: "'Open Sans', ui-sans-serif, system-ui, sans-serif",
            fontSize: { sm: '0.8rem', base: '1.3rem',  },
            fontWeight: { normal: '400' },
        },
        spacing: { xs: '4px', sm: '8px', md: '0px', lg: '24px', xl: '32px' },
        sizing: { input: { height: '48px' } },
        borders: {
            radius: { base: '1rem', full: '9999px' },
            width: { base: '1px' },
        },
        shadows: { focus: 'none' },
        transitions: { base: '150ms ease' },
    },
}

interface BasisTheoryElementsProviderProps {
    apiKey: string
    children: ReactNode
}

/**
 * Authorizes the secure card fields with the tenant public key
 * @returns The Basis Theory provider wrapping the checkout content
 */
export default function BasisTheoryElementsProvider({ apiKey, children }: BasisTheoryElementsProviderProps) {
    return (
        <BasisTheoryProvider
            apiKey={apiKey}
            options={elementOptions}
            errorFallback={
                <p role="alert" className="rounded-md bg-destructive/10 px-4 py-3 text-xxx-small font-medium text-destructive">
                    The secure payment form could not load. Please refresh the page and try again.
                </p>
            }
        >
            {children}
        </BasisTheoryProvider>
    )
}
