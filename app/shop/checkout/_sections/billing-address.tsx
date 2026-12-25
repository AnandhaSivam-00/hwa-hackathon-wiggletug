'use client'

import { startTransition, useActionState, useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { z } from 'zod'
import { toast } from 'sonner'

import { Button } from '@/app/_components/ui/button'
import { Label } from '@/app/_components/ui/label'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/app/_components/ui/select'

import BillingTextField from '../_components/billing-text-field'
import MobileActionBar from '../_components/mobile-action-bar'

import { saveBillingAddress } from '@/lib/features/checkout/checkout-slice'
import { RootState } from '@/lib/store'
import { useAppDispatch, useAppSelector } from '@/lib/hooks/store-hooks'
import { cn } from '@/lib/utils'
import { billingAddressSchema } from '@/lib/validations'
import type { 
    BillingAddressField, 
    BillingAddressFormState, 
    BillingAddressValues, 
    BillingState 
} from '@/lib/types'

import { BILLING_COUNTRY, BILLING_STATES } from '@/data/checkout'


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
        email: readFormValue(formData, 'email'),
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
            message: 'Please review the highlighted fields and try again.',
        }
    }

    return {
        status: 'success',
        errors: {},
        values: { 
            ...result.data, 
            country: result.data.country ?? BILLING_COUNTRY,
            email: result.data.email ?? ''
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

/**
 * Billing address section with Zod-validated country, name, address, city, state, PIN code, and phone fields.
 * @param props - Optional wrapper class overrides
 * @returns The required-fields billing address form with inline validation errors
 */
const BillingAddress = ({ className }: { className?: string }) => {
    const router = useRouter()
    const dispatch = useAppDispatch()
    const storedBillingAddress = useAppSelector((state: RootState) => state.checkout.billingAddress)
    
    const [billingState, submitBillingAddressForm, isSaving] = useActionState(
        submitBillingAddress,
        {
            status: 'idle',
            errors: {},
            values: storedBillingAddress,
            message: '',
        } as BillingAddressFormState
    )

    const [values, setValues] = useState<BillingAddressValues>(storedBillingAddress)
    const [fieldErrors, setFieldErrors] = useState<BillingFieldErrors>({})
    // Syncs the trimmed values and submit errors back into the controlled fields when the action state changes
    const [previousBillingState, setPreviousBillingState] = useState(billingState)

    // Showing the toast message based on the status
    useEffect(() => {
        if(billingState.status === 'error') {
            toast.error(billingState.message)
        }
        else if(billingState.status === 'success') {
            toast.success(billingState.message)
        }
    }, [billingState.status, billingState.message])

    // Saves a valid billing address and moves the checkout to the payment step
    useEffect(() => {
        if(billingState.status === 'success') {
            dispatch(saveBillingAddress(billingState.values))
            router.push('/shop/checkout?step=2')
        }
    }, [billingState.status, billingState.values, dispatch, router])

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

    /**
     * Handles the form submission with preventing the default behavior
     * Redirecting the flow to the form submission action hook
     * @param e Submit event
     */
    const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault()
        const formData = new FormData(e.currentTarget)
        
        startTransition(() => {
            submitBillingAddressForm(formData)
        })
    }

    return (
        <section 
            aria-labelledby="billing-address-title" 
            className={cn('w-full', className)}
        >
            <form 
                id="billing-address-form"
                onSubmit={handleSubmit}
                noValidate 
                className="mt-4 flex flex-col gap-2"
            >
                <div className="grid grid-cols-2 gap-4">
                    <BillingTextField
                        id="billing-first-name"
                        name="firstName"
                        label="First Name"
                        required={true}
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
                        required={true}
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
                    required={true}
                    error={fieldErrors.address}
                    value={values.address}
                    placeholder="42, Gandhi Nagar Main Road"
                    autoComplete="street-address"
                    maxLength={200}
                    onChange={(value) => handleFieldChange('address', value)}
                    onBlur={() => handleFieldBlur('address')}
                />

                <div className="grid grid-cols-1 gap-4 xs:grid-cols-2">
                    <div className="flex flex-col gap-1.5 mb-2">
                        <Label id="billing-country-label" htmlFor="billing-country" className="font-semibold text-foreground">
                            Country/Region
                        </Label>
                        <Select value={BILLING_COUNTRY} disabled>
                            <SelectTrigger
                                id="billing-country"
                                aria-labelledby="billing-country-label"
                                className="select-trigger-billing"
                            >
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value={BILLING_COUNTRY}>{BILLING_COUNTRY}</SelectItem>
                            </SelectContent>
                        </Select>
                        <input type="hidden" name="country" value={BILLING_COUNTRY} />
                    </div>

                    <div className="flex flex-col gap-1.5">
                        <Label id="billing-state-label" htmlFor="billing-state" className="font-semibold text-foreground">
                            State
                            <span aria-hidden={true} className="text-primary">
                                {' *'}
                            </span>
                        </Label>
                        <Select
                            required
                            value={values.state}
                            onValueChange={(value) => handleFieldChange('state', value as BillingState)}
                            disabled={isSaving}
                        >
                            <SelectTrigger
                                id="billing-state"
                                aria-labelledby="billing-state-label"
                                aria-required={true}
                                aria-invalid={Boolean(fieldErrors.state)}
                                aria-describedby={fieldErrors.state ? 'billing-state-error' : undefined}
                                onBlur={() => handleFieldBlur('state')}
                                className="select-trigger-billing"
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
                        {/* Submits the controlled state value so form resets cannot clear it */}
                        <input type="hidden" name="state" value={values.state} />
                        <p id="billing-state-error" role="alert" className="min-h-5 text-xs font-medium leading-4 text-destructive">
                            {fieldErrors.state}
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <BillingTextField
                        id="billing-city"
                        name="city"
                        label="City"
                        hint="Name of the District or Taluk"
                        required={true}
                        error={fieldErrors.city}
                        value={values.city}
                        placeholder="Chennai"
                        autoComplete="address-level2"
                        maxLength={50}
                        onChange={(value) => handleFieldChange('city', value)}
                        onBlur={() => handleFieldBlur('city')}
                    />
                    <BillingTextField
                        id="billing-zip-code"
                        name="zipCode"
                        label="ZIP Code"
                        hint="6-digit PIN code"
                        required={true}
                        error={fieldErrors.zipCode}
                        value={values.zipCode}
                        placeholder="600001"
                        autoComplete="postal-code"
                        inputMode="numeric"
                        maxLength={6}
                        onChange={(value) => handleFieldChange('zipCode', value.replace(/[^\d]/g, ''))}
                        onBlur={() => handleFieldBlur('zipCode')}
                    />
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <BillingTextField
                        id="billing-email-id"
                        name="email"
                        label="Email"
                        hint="Valid email id (currently in use)"
                        error={fieldErrors.email}
                        value={values.email}
                        placeholder="example@gmail.com"
                        type="email"
                        autoComplete="email"
                        inputMode="email"
                        maxLength={100}
                        onChange={(value) => handleFieldChange('email', value)}
                        onBlur={() => handleFieldBlur('email')}
                    />
                    <BillingTextField
                        id="billing-phone-number"
                        name="phoneNumber"
                        label="Phone Number"
                        hint="10-digit mobile number"
                        required={true}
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
            </form>

            <div className="mt-4 hidden items-center justify-end gap-3 md:flex">
                <Button
                    type="submit"
                    form="billing-address-form"
                    size="lg"
                    disabled={isSaving}
                    className="min-w-40"
                >
                    {isSaving ? 'Proceeding...' : 'Proceed to Pay'}
                </Button>
            </div>

            <MobileActionBar formId="billing-address-form" isSaving={isSaving} />
        </section>
    )
}

export default BillingAddress