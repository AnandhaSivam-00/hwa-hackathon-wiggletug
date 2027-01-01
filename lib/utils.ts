import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

import { 
    CartItem, 
    CartSummary, 
    StrengthId, 
    RopeId, 
    PromoState, 
    AddressValues, 
    ContactInfo 
} from "./types";

import { BASE_PRICE, STRENGTH_OPTIONS, ROPE_OPTIONS } from "@/data/product";
import { ADDRESS_COUNTRY } from "@/data/checkout";



export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

/** Formats a rupee amount for the storefront. */
export const formatPrice = (value: number) => `₹${value.toLocaleString("en-IN")}`;

/**
 * Calculates the checkout line count, subtotal, promo discount, GST, and final total.
 * @param cartItems - Normalized cart line items
 * @param promoRate - Applied promo discount rate between 0 and 1
 * @returns The derived cart totals shared by the preview and mobile bar
 */
export const calculateCartSummary = (cartItems: Pick<CartItem, 'quantity' | 'price'>[], promoRate: number): CartSummary => {
    const quantity = cartItems.reduce((count, item) => count + item.quantity, 0)
    const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
    const discount = Math.round(subtotal * promoRate)

    /** GST applied on the discounted order value. */
    const taxes = Math.round((subtotal - discount) * 0.18)

    return {
        quantity,
        subtotal,
        discount,
        taxes,
        total: subtotal - discount + taxes,
    }
}

/**
 * Price of the configured core unit before add-ons.
 * @param strength Selected tugger tier
 * @param rope Selected rope length
 * @returns Core price in rupees
 */
export function corePrice(strength: StrengthId, rope: RopeId): number {
    return (
        BASE_PRICE +
        (STRENGTH_OPTIONS.find((s) => s.id === strength)?.delta ?? 0) +
        (ROPE_OPTIONS.find((r) => r.id === rope)?.delta ?? 0)
    );
}

export const strengthName = (id: StrengthId) =>
    STRENGTH_OPTIONS.find((s) => s.id === id)?.name ?? id;
export const ropeName = (id: RopeId) =>
    ROPE_OPTIONS.find((r) => r.id === id)?.name ?? id;
// export const addonById = (id: AddonId) => ADDONS.find((a) => a.id === id)!;

/** Defining the empty states */

export const emptyPromoState: PromoState = {
    code: null,
    rate: 0,
    status: 'idle',
    message: '',
}

export const emptyBillingAddress: AddressValues = {
    country: ADDRESS_COUNTRY,
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    state: 'Tamilnadu',
    zipCode: '',
    phoneNumber: '',
    email: '',
    sameAsBilling: false
}

export const emptyContactInfo: ContactInfo = {
    name: '',
    email: '',
    phoneNumber: ''
}