'use client'

import { useActionState, useState } from 'react'
import { z } from 'zod'

import { Button } from '@/app/_components/ui/button'
import { Label } from '@/app/_components/ui/label'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/app/_components/ui/select'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/app/_components/ui/tooltip'

import { SectionHeader } from '@/app/_components/section-header'
import BillingTextField from '../_components/billing-text-field'

import { billingAddressSchema, cn } from '@/lib/utils'
import type { 
    BillingAddressField, 
    BillingAddressFormState, 
    BillingAddressValues, 
    BillingState 
} from '@/lib/types'
import { BILLING_COUNTRY, BILLING_STATES } from '@/data/checkout'

/** Initial billing values with the country prefilled and every other field empty. */
const emptyBillingValue: BillingAddressValues = {
    country: BILLING_COUNTRY,
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    phoneNumber: '',
}

type BillingFieldErrors = Partial<Record<BillingAddressField, string>>

/**
 * Reads a trimmed string value from the submitted billing form data.
 * @param formData - The billing form data from the submit action
 * @param field - The billing field to read
 * @returns The trimmed field value, or an empty string when absent
 */
const readFormValue = (formData: FormData, field: BillingAddressField): string => {
    const value = formData.get(field)

    return typeof value === 'string' ? value.trim() : ''
}

/**
 * Validates the submitted billing address and reports field errors or the saved values.
 * @returns The next billing form state rendered by the section
 */
const submitBillingAddress = (
    _previousState: BillingAddressFormState,
    formData: FormData
): BillingAddressFormState => {
    const values: BillingAddressValues = {
        country: readFormValue(formData, 'country') || BILLING_COUNTRY,
        firstName: readFormValue(formData, 'firstName'),
        lastName: readFormValue(formData, 'lastName'),
        address: readFormValue(formData, 'address'),
        city: readFormValue(formData, 'city'),
        state: (readFormValue(formData, 'state') as BillingAddressValues['state']),
        zipCode: readFormValue(formData, 'zipCode'),
        phoneNumber: readFormValue(formData, 'phoneNumber'),
    }

    const result = billingAddressSchema.safeParse(values)

    if(!result.success) {
        const fieldErrors = z.flattenError(result.error).fieldErrors
        const errors: BillingFieldErrors = {}

        for(const field of Object.keys(values) as BillingAddressField[]) {
            const message = fieldErrors[field]?.[0]

            if(message) {
                errors[field] = message
            }
        }

        return {
            status: 'error',
            errors,
            values,
            message: 'Please fix the highlighted fields and try again.',
        }
    }

    return {
        status: 'success',
        errors: {},
        values: { 
            ...result.data, 
            country: result.data.country ?? BILLING_COUNTRY 
        },
        message: 'Billing address saved.',
    }
}

/**
 * Validates a single billing field with its Zod schema for the blur handler.
 * @param field - The billing field that lost focus
 * @param value - The current field value
 * @returns The first validation error message, or null when the value is valid
 */
const validateBillingField = (field: BillingAddressField, value: string): string | null => {
    if(field === 'country') {
        return null
    }

    const result = billingAddressSchema.shape[field].safeParse(value)

    return result.success ? null : (result.error.issues[0]?.message ?? 'Please complete this field.')
}

interface BillingAddressProps {
    /** Extra classes for the billing address section wrapper */
    className?: string
}

/**
 * Billing address section with Zod-validated country, name, address, city, state, PIN code, and phone fields.
 * @param props - Optional wrapper class overrides
 * @returns The required-fields billing address form with inline validation errors
 */
const BillingAddress = ({ className }: BillingAddressProps) => {
    const [billingState, submitBillingAddressForm, isSaving] = useActionState(
        submitBillingAddress,
        {
            status: 'idle',
            errors: {},
            values: emptyBillingValue,
            message: '',
        } as BillingAddressFormState
    )

    const [values, setValues] = useState<BillingAddressValues>(emptyBillingValue)
    const [fieldErrors, setFieldErrors] = useState<BillingFieldErrors>({})
    // Syncs the trimmed values and submit errors back into the controlled fields when the action state changes
    const [previousBillingState, setPreviousBillingState] = useState(billingState)


    if(billingState !== previousBillingState) {
        setPreviousBillingState(billingState)

        if(billingState.status === 'success') {
            setValues(billingState.values)
            setFieldErrors({})
        }
        else if(billingState.status === 'error') {
            setFieldErrors(billingState.errors)
        }
    }

    /**
     * Updates a field value and clears its active validation error.
     * @param field - The billing field being edited
     * @param value - The new field value
     * @returns Nothing; updates the controlled billing values
     */
    const handleFieldChange = (field: BillingAddressField, value: string) => {
        setValues((current) => ({ ...current, [field]: value }))

        setFieldErrors((current) => {
            if(!current[field]) {
                return current
            }

            const nextErrors = { ...current }
            delete nextErrors[field]

            return nextErrors
        })
    }

    /**
     * Validates a field on blur and shows its Zod error message when invalid.
     * @param field - The billing field that lost focus
     * @returns Nothing; updates the field error state
     */
    const handleFieldBlur = (field: BillingAddressField) => {
        const message = validateBillingField(field, String(values[field]))

        setFieldErrors((current) => {
            if(message) {
                return { ...current, [field]: message }
            }

            if(!current[field]) {
                return current
            }

            const nextErrors = { ...current }
            delete nextErrors[field]

            return nextErrors
        })
    }

    const selectTriggerClassName = cn(
        'h-11! w-full text-foreground shadow-sm',
        'focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/35',
        'aria-invalid:border-destructive aria-invalid:ring-2 aria-invalid:ring-destructive/25',
        'disabled:cursor-not-allowed disabled:bg-secondary disabled:text-muted-foreground disabled:opacity-100'
    )

    /**
     * Scrolls to the order summary so mobile shoppers can check the final price and ordered items.
     * @returns Nothing; moves the viewport to the cart preview below the form
     */
    const handleDetailsClick = () => {
        document.getElementById('cart-preview')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }

    return (
        <section 
            aria-labelledby="billing-address-title" 
            className={cn('w-full', className)}
        >
            <SectionHeader heading="Billing Address" />

            <form 
                action={submitBillingAddressForm} 
                noValidate 
                className="mt-4 flex flex-col gap-2"
            >

                <div className="flex flex-col gap-1.5 mb-2">
                    <Label id="billing-country-label" htmlFor="billing-country" className="font-semibold text-foreground">
                        Country/Region
                    </Label>
                    <Select value={BILLING_COUNTRY} disabled>
                        <SelectTrigger
                            id="billing-country"
                            aria-labelledby="billing-country-label"
                            className={selectTriggerClassName}
                        >
                            <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value={BILLING_COUNTRY}>{BILLING_COUNTRY}</SelectItem>
                        </SelectContent>
                    </Select>
                    <input type="hidden" name="country" value={BILLING_COUNTRY} />
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <BillingTextField
                        id="billing-first-name"
                        name="firstName"
                        label="First Name"
                        error={fieldErrors.firstName}
                        value={values.firstName}
                        placeholder="Ananya"
                        autoComplete="given-name"
                        maxLength={50}
                        onChange={(value) => handleFieldChange('firstName', value)}
                        onBlur={() => handleFieldBlur('firstName')}
                    />
                    <BillingTextField
                        id="billing-last-name"
                        name="lastName"
                        label="Last Name"
                        error={fieldErrors.lastName}
                        value={values.lastName}
                        placeholder="Sharma"
                        autoComplete="family-name"
                        maxLength={50}
                        onChange={(value) => handleFieldChange('lastName', value)}
                        onBlur={() => handleFieldBlur('lastName')}
                    />
                </div>

                <BillingTextField
                    id="billing-address"
                    name="address"
                    label="Address"
                    hint="House number, street, and area"
                    error={fieldErrors.address}
                    value={values.address}
                    placeholder="42, Gandhi Nagar Main Road"
                    autoComplete="street-address"
                    maxLength={200}
                    onChange={(value) => handleFieldChange('address', value)}
                    onBlur={() => handleFieldBlur('address')}
                />

                <div className="grid gap-4 grid-cols-2">
                    <BillingTextField
                        id="billing-city"
                        name="city"
                        label="City"
                        error={fieldErrors.city}
                        value={values.city}
                        placeholder="Chennai"
                        autoComplete="address-level2"
                        maxLength={50}
                        onChange={(value) => handleFieldChange('city', value)}
                        onBlur={() => handleFieldBlur('city')}
                    />

                    <div className="flex flex-col gap-1.5">
                        <Label id="billing-state-label" htmlFor="billing-state" className="font-semibold text-foreground">
                            State
                            <span aria-hidden={true} className="text-primary">
                                {' *'}
                            </span>
                        </Label>
                        <Select
                            name="state"
                            required
                            value={values.state === '' ? undefined : values.state}
                            onValueChange={(value) => handleFieldChange('state', value as BillingState)}
                        >
                            <SelectTrigger
                                id="billing-state"
                                aria-labelledby="billing-state-label"
                                aria-required={true}
                                aria-invalid={Boolean(fieldErrors.state)}
                                aria-describedby={fieldErrors.state ? 'billing-state-error' : undefined}
                                onBlur={() => handleFieldBlur('state')}
                                className={selectTriggerClassName}
                            >
                                <SelectValue placeholder="Select state" />
                            </SelectTrigger>
                            <SelectContent position='popper'>
                                {BILLING_STATES.map((state) => (
                                    <SelectItem key={state} value={state}>
                                        {state}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        <p id="billing-state-error" role="alert" className="min-h-5 text-xs font-medium leading-4 text-destructive">
                            {fieldErrors.state}
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <BillingTextField
                        id="billing-zip-code"
                        name="zipCode"
                        label="ZIP Code"
                        hint="6-digit PIN code"
                        error={fieldErrors.zipCode}
                        value={values.zipCode}
                        placeholder="600001"
                        autoComplete="postal-code"
                        inputMode="numeric"
                        maxLength={6}
                        onChange={(value) => handleFieldChange('zipCode', value.replace(/[^\d]/g, ''))}
                        onBlur={() => handleFieldBlur('zipCode')}
                    />
                    <BillingTextField
                        id="billing-phone-number"
                        name="phoneNumber"
                        label="Phone Number"
                        hint="10-digit mobile number"
                        error={fieldErrors.phoneNumber}
                        value={values.phoneNumber}
                        placeholder="9876543210"
                        type="tel"
                        autoComplete="tel-national"
                        inputMode="tel"
                        maxLength={15}
                        onChange={(value) => handleFieldChange('phoneNumber', value)}
                        onBlur={() => handleFieldBlur('phoneNumber')}
                    />
                </div>

                {billingState.status === 'error' && billingState.message && (
                    <p role="alert" className="text-xs font-medium text-destructive">
                        {billingState.message}
                    </p>
                )}
                {billingState.status === 'success' && (
                    <p role="status" className="rounded-xl bg-ring/10 px-4 py-3 text-xs font-medium text-ring">
                        {billingState.message}
                    </p>
                )}

                <div className="flex items-center justify-end gap-3">
                    <TooltipProvider delayDuration={150}>
                        <Tooltip>
                            <TooltipTrigger asChild>
                                <Button
                                    type="button"
                                    size="lg"
                                    onClick={handleDetailsClick}
                                    className="bg-moss text-foreground shadow-soft hover:bg-ring hover:text-primary-foreground md:hidden"
                                >
                                    Details
                                </Button>
                            </TooltipTrigger>
                            <TooltipContent side="top" sideOffset={6} className="bg-foreground text-background">
                                Check the final price and the ordered product details
                            </TooltipContent>
                        </Tooltip>
                    </TooltipProvider>

                    <Button type="submit" size="lg" disabled={isSaving}>
                        {isSaving ? 'Saving...' : 'Save'}
                    </Button>
                </div>
            </form>
        </section>
    )
}

export default BillingAddress