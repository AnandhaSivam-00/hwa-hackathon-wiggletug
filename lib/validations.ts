
import { z } from "zod";
import { ADDRESS_COUNTRY, ADDRESS_STATES } from "@/data/checkout";
import { PRODUCTS } from "@/data/product";

/**
 * Shared name rule reused by customer and address fields.
 * @example
 * ```txt
 * Matches: Anna, José García, O'Brien, Jean-Pierre, 李明, Nguyễn Thị Lan
 * Rejects: "" (empty), "123ABC" (digits not allowed), "-John" (must start with a letter), "Anna@" (@ not allowed), " Anna" (leading space)
 * ```
 */
const nameFieldSchema = (label: string) =>
    z
        .string({ error: `Please enter your ${label}.` })
        .trim()
        .min(1, { error: `Please enter your ${label}.` })
        .min(2, { error: `Please enter a valid ${label}.` })
        .max(50, { error: `${label} must be 50 characters or fewer.` })
        .regex(/^[\p{L}][\p{L}\s.'-]*$/u, { error: `Please enter a valid ${label}.` }) /** Person or place name pattern: letters, spaces, and common punctuation only. */

/**
 * Indian mobile number normalized to digits with an optional country prefix. 
 * @example
 * ```txt
 * Matches: 
 * 9876543210 (plain 10-digit)
 * 09876543210 (with trunk 0)
 * 919876543210 (with 91)
 * +919876543210 (with +91)
 * Rejects:
 * 5876543210 (mobiles start 6–9)
 * 987654321 (only 9 digits)
 * +91 98765 43210 (spaces/dashes not allowed)
 * +9198765432101 (too many digits)
 * ```
 */
export const phoneNumberFieldSchema = z.string({ error: 'Please enter your phone number.' })
    .trim()
    .min(1, { error: 'Please enter your phone number.' })
    .transform((value) => value.replace(/[\s-]/g, '')) // remove the spaces and dashes
    .pipe(
        z
            .string()
            .regex(/^(\+91|91|0)?[6-9][0-9]{9}$/, {
                error: 'Enter a valid 10-digit Indian mobile number.',
            })
    )

export const emailFieldSchema = z.email({ error: 'Please enter a valid email address.' })

/** Treats an empty shipping contact field as omitted while still validating non-empty values. */
const optionalShippingPhoneFieldSchema = z.preprocess(
    (value) => (typeof value === 'string' && value.trim() === '' ? undefined : value),
    phoneNumberFieldSchema.optional()
)

/** Treats an empty shipping email as omitted while still validating non-empty values. */
const optionalShippingEmailFieldSchema = z.preprocess(
    (value) => (typeof value === 'string' && value.trim() === '' ? undefined : value),
    emailFieldSchema.optional()
)

export const streetAddressFieldSchema = z
    .string({ error: 'Please enter your address.' })
    .trim()
    .min(1, { error: 'Please enter your address.' })
    .min(8, { error: 'Please enter your complete address, including house number and street.' })
    .max(200, { error: 'Address must be 200 characters or fewer.' })

export const zipCodeFieldSchema = z
    .string({ error: 'Please enter your PIN code.' })
    .trim()
    .min(1, { error: 'Please enter your PIN code.' })
    .regex(/^[1-9][0-9]{5}$/, { error: 'Enter a valid 6-digit PIN code.' })

export const addressFieldSchema = z.object({
    country: z.literal(ADDRESS_COUNTRY, { error: 'Please select your country/region.' }).optional(),
    firstName: nameFieldSchema('first name'),
    lastName: nameFieldSchema('last name'),
    address: streetAddressFieldSchema,
    city: nameFieldSchema('city'),
    state: z.enum(ADDRESS_STATES, { error: 'Please select your state.' }),
    zipCode: zipCodeFieldSchema,
    phoneNumber: phoneNumberFieldSchema,
    email: emailFieldSchema
})

export const billingAddressSchema = z.object({
    ...addressFieldSchema.shape,
    sameAsBilling: z.boolean(),
})

export const billingAddressPayloadSchema = z.strictObject({
    ...addressFieldSchema.omit({ 
        firstName: true,
        lastName: true,
        phoneNumber: true, 
        email: true 
    }).shape,
})

export const shippingAddressPayloadSchema = z.strictObject({
    ...addressFieldSchema.omit({
        phoneNumber: true,
        email: true,
    }).shape,
    phoneNumber: optionalShippingPhoneFieldSchema,
    email: optionalShippingEmailFieldSchema,
})

export const shippingAddressSchema = z.object({
    ...shippingAddressPayloadSchema.shape,
    sameAsBilling: z.boolean(),
})

// Customer contact details attached to the order.
export const contactInfoSchema = z.object({
    name: nameFieldSchema('name'),
    email: emailFieldSchema.optional(),
    phoneNumber: phoneNumberFieldSchema,
})

export const customerBankDetailsSchema = z.object({
    accountNumber: z.string().trim().min(1).max(20),
    ifscCode: z.string().trim().min(1).max(11),
    bankCode: z.number().min(1).max(999999),
})

export const productIdSchema = z
    .string({ error: "Product id is required" })
    .trim()
    .min(1)
    .refine(
        (id) => PRODUCTS.some((product) => product.id === id),
        { error: "Unknown product you inputed" }
    )

export const cartItemSchema = z.strictObject({
    id: productIdSchema,
    name: z.string().trim().min(3).max(100),
    description: z.string().trim().min(1).max(500).optional(),
    quantity: z.number().int().min(1).max(10),
    price: z.number().min(50, { error: "Price must be at least 50 rupees" }),
})

export const cartItemPayloadSchema = z.array(z.strictObject({ 
    id: productIdSchema,
    quantity: cartItemSchema.shape.quantity,
})).min(1).max(10)

export const checkoutRequestSchema = z.strictObject({
    cartItems: cartItemPayloadSchema,
    contactInfo: contactInfoSchema,
    billingAddress: billingAddressPayloadSchema,
    shippingAddress: shippingAddressPayloadSchema,
    promo: z.strictObject({
        code: z.string().trim().min(1).max(32),
    }).optional(),
    customerUid: z.string().trim().min(3).max(64).optional(),
    customerBankDetails: customerBankDetailsSchema.optional(),
})