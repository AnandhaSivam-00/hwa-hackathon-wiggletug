import z from "zod";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

import { 
    CartItem, 
    CartSummary, 
    StrengthId, 
    RopeId, 
    PromoState, 
    BillingAddressValues, 
    ContactInfoType 
} from "./types";

import { BASE_PRICE, STRENGTH_OPTIONS, ROPE_OPTIONS } from "@/data/product";
import { BILLING_COUNTRY, BILLING_STATES } from "@/data/checkout";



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
export const calculateCartSummary = (cartItems: CartItem[], promoRate: number): CartSummary => {
    const itemCount = cartItems.reduce((count, item) => count + item.itemCount, 0)
    const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.itemCount, 0)
    const discount = Math.round(subtotal * promoRate)

    /** GST applied on the discounted order value. */
    const taxes = Math.round((subtotal - discount) * 0.18)

    return {
        itemCount,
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


// Zod form vaildations

/**
 * Builds the required name schema shared by the first name, last name, and city fields.
 * @param label - Human-readable field label used in the error messages
 * @returns A trimmed string schema requiring at least two valid characters
 */
const nameFieldSchema = (label: string) =>
    z
        .string({ error: `Please enter your ${label}.` })
        .trim()
        .min(1, { error: `Please enter your ${label}.` })
        .min(2, { error: `Please enter a valid ${label}.` })
        .max(50, { error: `${label} must be 50 characters or fewer.` })
        .regex(/^[\p{L}][\p{L}\s.'-]*$/u, { error: `Please enter a valid ${label}.` }) /** Person or place name pattern: letters, spaces, and common punctuation only. */

export const billingAddressSchema = z.object({
    country: z.literal(BILLING_COUNTRY, { error: 'Please select your country/region.' }).optional(),
    firstName: nameFieldSchema('first name'),
    lastName: nameFieldSchema('last name'),
    address: z
        .string({ error: 'Please enter your address.' })
        .trim()
        .min(1, { error: 'Please enter your address.' })
        .min(8, { error: 'Please enter your complete address, including house number and street.' })
        .max(200, { error: 'Address must be 200 characters or fewer.' }),
    city: nameFieldSchema('city'),
    state: z.enum(BILLING_STATES, { error: 'Please select your state.' }),
    zipCode: z
        .string({ error: 'Please enter your PIN code.' })
        .trim()
        .min(1, { error: 'Please enter your PIN code.' })
        .regex(/^[1-9][0-9]{5}$/, { error: 'Enter a valid 6-digit PIN code.' }),
    phoneNumber: z
        .string({ error: 'Please enter your phone number.' })
        .trim()
        .min(1, { error: 'Please enter your phone number.' })
        .transform((value) => value.replace(/[\s-]/g, ''))
        .pipe(
            z
                .string()
                .regex(/^(\+91|91|0)?[6-9][0-9]{9}$/, {
                    error: 'Enter a valid 10-digit Indian mobile number.',
                })
        ),
    email: z.email({ error: 'Please enter a valid email address.' }).optional()
})


/** Defining the empty states */

export const emptyPromoState: PromoState = {
    code: null,
    rate: 0,
    status: 'idle',
    message: '',
}

export const emptyBillingAddress: BillingAddressValues = {
    country: BILLING_COUNTRY,
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    phoneNumber: '',
    email: ''
}

export const emptyContactInfo: ContactInfoType = {
    name: '',
    email: '',
    phoneNumber: ''
}