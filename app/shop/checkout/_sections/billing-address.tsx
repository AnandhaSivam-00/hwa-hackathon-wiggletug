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
import { Checkbox } from '@/app/_components/ui/checkbox'
import { Field, FieldContent, FieldDescription, FieldGroup, FieldLabel } from '@/app/_components/ui/field'

import MobileActionBar from '../_components/mobile-action-bar'
import CheckoutSectionHeader from '../_components/section-header'

import { saveBillingAddress, setSameAsBilling } from '@/lib/features/checkout/checkout-slice'
import { RootState } from '@/lib/store'
import { useAppDispatch, useAppSelector } from '@/lib/hooks/store-hooks'
import { cn } from '@/lib/utils'
import { billingAddressSchema } from '@/lib/validations'
import type { 
    AddressField, 
    AddressFormState, 
    AddressValues
} from '@/lib/types'

import { ADDRESS_COUNTRY, ADDRESS_STATES, type AddressState } from '@/data/checkout'
import AddressTextField from '../_components/address-text-field'
import { ArrowRightIcon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'


type AddressFieldErrors = Partial<Record<AddressField, string>>

/**
 * Reads a trimmed string value from the submitted billing form data.
 * @param formData - The billing form data from the submit action
 * @param field - The billing field to read
 * @returns The trimmed field value, or an empty string when absent
 */
const readFormValue = (formData: FormData, field: AddressField): string => {
    const value = formData.get(field)

    return typeof value === 'string' ? value.trim() : ''
}

/**
 * Validates the submitted billing address and reports field errors or the saved values.
 * @returns The next billing form state rendered by the section
 */
const submitBillingAddress = (
    _previousState: AddressFormState,
    formData: FormData
): AddressFormState => {
    const values: AddressValues = {
        country: ADDRESS_COUNTRY,
        firstName: readFormValue(formData, 'firstName'),
        lastName: readFormValue(formData, 'lastName'),
        address: readFormValue(formData, 'address'),
        city: readFormValue(formData, 'city'),
        state: (readFormValue(formData, 'state') as AddressValues['state']),
        zipCode: readFormValue(formData, 'zipCode'),
        phoneNumber: readFormValue(formData, 'phoneNumber'),
        email: readFormValue(formData, 'email'),
        sameAsBilling: formData.get('sameAsBilling') === 'true'
    }

    const result = billingAddressSchema.safeParse(values)

    if(!result.success) {
        const fieldErrors = z.flattenError(result.error).fieldErrors
        const errors: AddressFieldErrors = {}

        for(const field of Object.keys(values) as AddressField[]) {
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
            country: result.data.country ?? ADDRESS_COUNTRY,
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
const validateBillingField = (field: AddressField, value: string): string | null => {
    if(field === 'country' || field === 'sameAsBilling') {
        return null
    }

    const result = billingAddressSchema.shape[field].safeParse(value)

    return result.success ? null : (result.error.issues[0]?.message ?? 'Please complete this field.')
}

/**
 * Billing address section with Zod-validated country, name, address, city, state, PIN code, and contact fields.
 * @param props - Optional wrapper class overrides
 * @returns The required-fields billing address form with inline validation errors
 */
const BillingAddress = ({ className }: { className?: string }) => {
    const router = useRouter()
    const dispatch = useAppDispatch()
    const storedBillingAddress = useAppSelector((state: RootState) => state.checkout.billingAddress)
    const storedSameAsBilling = useAppSelector((state: RootState) => state.checkout.sameAsBilling)
    const initialValues: AddressValues = {
        ...storedBillingAddress,
        sameAsBilling: storedSameAsBilling,
    }

    const [billingState, submitBillingAddressForm, isSaving] = useActionState(
        submitBillingAddress,
        {
            status: 'idle',
            errors: {},
            values: initialValues,
            message: '',
        } as AddressFormState
    )

    const [values, setValues] = useState<AddressValues>(initialValues)
    const [fieldErrors, setFieldErrors] = useState<AddressFieldErrors>({})
    // Syncs the trimmed values and submit errors back into the controlled fields when the action state changes
    const [previousBillingState, setPreviousBillingState] = useState(billingState)

    // Showing the toast message based on the status
    useEffect(() => {
        if(billingState.status === 'error') {
            toast.error(billingState.message)
        }
        else if(billingState.status === 'success' && (
            billingState.values.firstName !== storedBillingAddress.firstName ||
            billingState.values.lastName !== storedBillingAddress.lastName ||
            billingState.values.address !== storedBillingAddress.address ||
            billingState.values.city !== storedBillingAddress.city ||
            billingState.values.state !== storedBillingAddress.state ||
            billingState.values.zipCode !== storedBillingAddress.zipCode ||
            billingState.values.phoneNumber !== storedBillingAddress.phoneNumber ||
            billingState.values.email !== storedBillingAddress.email ||
            billingState.values.sameAsBilling !== storedSameAsBilling
        )) {
            toast.success(billingState.message)
        }
    }, [billingState.status, billingState.message, billingState.values, storedBillingAddress, storedSameAsBilling])

    // Saves a valid billing address and skips shipping when it matches billing
    useEffect(() => {
        if(billingState.status === 'success') {
            dispatch(saveBillingAddress(billingState.values))
            dispatch(setSameAsBilling(billingState.values.sameAsBilling || false))
            router.push(billingState.values.sameAsBilling
                ? '/shop/checkout?step=3'
                : '/shop/checkout?step=2')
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
    const handleFieldChange = (field: AddressField, value: string | boolean) => {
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
    const handleFieldBlur = (field: AddressField) => {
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
            aria-labelledby="billing-address" 
            className={cn('w-full h-full flex flex-col justify-between', className)}
        >
            <CheckoutSectionHeader
                heading="Billing Address"
                description="Fill the address that matches your card or payment method." 
            />

            <form 
                id="billing-address-form"
                onSubmit={handleSubmit}
                noValidate 
                className="mt-3 flex flex-col gap-2 md:mt-2 md:gap-0.5 lg:gap-1"
            >
                <div className="grid grid-cols-2 gap-4">
                    <AddressTextField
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
                    <AddressTextField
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

                <AddressTextField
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
                    <div className="mb-2 flex flex-col gap-1.5 md:mb-0">
                        <Label id="billing-country-label" htmlFor="billing-country" className="font-semibold text-foreground">
                            Country/Region
                        </Label>
                        <Select value={ADDRESS_COUNTRY} disabled>
                            <SelectTrigger
                                id="billing-country"
                                aria-labelledby="billing-country-label"
                                className="select-trigger-billing"
                            >
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value={ADDRESS_COUNTRY}>{ADDRESS_COUNTRY}</SelectItem>
                            </SelectContent>
                        </Select>
                        <input type="hidden" name="country" value={ADDRESS_COUNTRY} />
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
                            onValueChange={(value) => handleFieldChange('state', value as AddressState)}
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
                                {ADDRESS_STATES.map((state) => (
                                    <SelectItem key={state} value={state}>
                                        {state}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        {/* Submits the controlled state value so form resets cannot clear it */}
                        <input type="hidden" name="state" value={values.state} />
                        <p id="billing-state-error" role="alert" className="min-h-5 text-xs font-medium leading-4 text-destructive md:min-h-4 lg:min-h-3">
                            {fieldErrors.state}
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <AddressTextField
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
                    <AddressTextField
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
                    <AddressTextField
                        id="billing-email-id"
                        name="email"
                        label="Email"
                        hint="Valid email id (currently in use)"
                        required={true}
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
                    <AddressTextField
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

                <div className="mt-1 flex flex-col gap-4 md:mt-0.5 md:flex-row md:items-center md:justify-between">
                    <FieldGroup>
                        <Field orientation="horizontal">
                            <Checkbox
                                id="billing-same-as-shipping"
                                checked={values.sameAsBilling}
                                onCheckedChange={(checked) => handleFieldChange('sameAsBilling', checked === true)}
                                disabled={isSaving}
                            />
                            <FieldContent>
                                <FieldLabel htmlFor="billing-same-as-shipping">
                                    Use as shipping address also
                                </FieldLabel>
                                <FieldDescription className="md:hidden">Skip the shipping address step and continue to payment.</FieldDescription>
                            </FieldContent>
                        </Field>
                        <input
                            type="hidden"
                            name="sameAsBilling"
                            value={String(values.sameAsBilling)}
                        />
                    </FieldGroup>

                    <div className="hidden items-center justify-end gap-3 md:flex">
                        <Button
                            type="submit"
                            form="billing-address-form"
                            size="lg"
                            disabled={isSaving}
                            className="h-12 w-auto px-4 md:h-11"
                        >
                            {values.sameAsBilling ? 'Pay Now' : (
                                <>
                                    Next
                                    <HugeiconsIcon
                                        icon={ArrowRightIcon}
                                        size={20}
                                        strokeWidth={2.5}
                                        className="-me-2"
                                    />
                                </>
                            )}
                        </Button>
                    </div>
                </div>
            </form>


            <MobileActionBar
                formId="billing-address-form"
                label={values.sameAsBilling ? 'Proceed to Pay' : 'Next'}
            />
        </section>
    )
}

export default BillingAddress