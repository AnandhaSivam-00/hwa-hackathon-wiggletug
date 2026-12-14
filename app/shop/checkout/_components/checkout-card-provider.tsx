'use client'

import { createContext, useContext, useState, type ReactNode } from 'react'

import type { CardBrand } from '@/lib/types'

export type CardPreviewState = {
    cardholderName: string
    lastFourDigits: string
    isCardNumberTouched: boolean
    cardBrand: CardBrand
    isExpiryTouched: boolean
    isExpiryValid: boolean
}

type CheckoutCardContextValue = {
    cardPreview: CardPreviewState
    updateCardPreview: (patch: Partial<CardPreviewState>) => void
    isEdit: boolean
    toggleEdit: () => void
}

const DEFAULT_CARD_PREVIEW: CardPreviewState = {
    cardholderName: '',
    lastFourDigits: '',
    isCardNumberTouched: false,
    cardBrand: 'mastercard',
    isExpiryTouched: false,
    isExpiryValid: false,
}

const CheckoutCardContext = createContext<CheckoutCardContextValue | null>(null)

interface CheckoutCardProviderProps {
    children: ReactNode
}

/**
 * Normalizes Basis Theory card brand strings into supported preview brand keys
 * @returns Normalized card brand identifier for the visual card mark
 */
export function resolveCardBrand(brand?: string | null): CardBrand {
    if(!brand) {
        return 'mastercard'
    }

    const normalized = brand.toLowerCase()

    if(normalized.includes('master')) {
        return 'mastercard'
    }
    if(normalized.includes('visa')) {
        return 'visa'
    }
    if(normalized.includes('amex') || normalized.includes('american')) {
        return 'american-express'
    }
    if(normalized.includes('discover')) {
        return 'discover'
    }

    return 'other'
}

/**
 * Shares live payment card preview and edit-mode state between the form, controls bar, and summary card
 * @returns Context provider wrapping the checkout form and order summary
 */
export function CheckoutCardProvider({ children }: CheckoutCardProviderProps) {
    const [cardPreview, setCardPreview] = useState<CardPreviewState>(DEFAULT_CARD_PREVIEW)
    const [isEdit, setIsEdit] = useState<boolean>(true)

    const updateCardPreview = (patch: Partial<CardPreviewState>) => {
        setCardPreview((current) => ({ ...current, ...patch }))
    }

    const toggleEdit = () => {
        setIsEdit((prev) => !prev)
    }

    return (
        <CheckoutCardContext value={{ cardPreview, updateCardPreview, isEdit, toggleEdit }}>
            {children}
        </CheckoutCardContext>
    )
}

/**
 * Reads the live checkout card preview and edit state when inside CheckoutCardProvider
 * @returns The checkout card context value or null if rendered standalone
 */
export function useCheckoutCard(): CheckoutCardContextValue | null {
    return useContext(CheckoutCardContext)
}