'use client'

import { startTransition, useActionState, useEffect, useState, SubmitEvent, MouseEvent } from 'react'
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

import AddressTextField from '../_components/address-text-field'
import MobileActionBar from '../_components/mobile-action-bar'
import CheckoutSectionHeader from '../_components/section-header'

import {
    saveShippingAddress,
    setSameAsBilling,
} from '@/lib/features/checkout/checkout-slice'
import { RootState } from '@/lib/store'
import { useAppDispatch, useAppSelector } from '@/lib/hooks/store-hooks'
import { cn, emptyBillingAddress } from '@/lib/utils'
import { shippingAddressSchema } from '@/lib/validations'
import type {
    AddressField,
    AddressFormState,
    AddressValues,
} from '@/lib/types'

import { ADDRESS_COUNTRY, ADDRESS_STATES, type AddressState } from '@/data/checkout'
import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowLeftIcon } from '@hugeicons/core-free-icons'


type AddressFieldErrors = Partial<Record<AddressField, string>>

/**
 * Reads a trimmed string value from the submitted shipping form data.
 * @param formData - The shipping form data from the submit action
 * @param field - The shipping field to read
 * @returns The trimmed field value, or an empty string when absent
 */
const readFormValue = (formData: FormData, field: AddressField): string => {
    const value = formData.get(field)

    return typeof value === 'string' ? value.trim() : ''
}

/**
 * Validates the submitted shipping address and reports field errors or the saved values.
 * @returns The next shipping form state rendered by the section
 */
const submitShippingAddress = (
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
        sameAsBilling: formData.get('sameAsBilling') === 'true',
    }

    const result = shippingAddressSchema.safeParse(values)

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
            country: result.data.country ?? ADDRESS_COUNTRY,
            firstName: result.data.firstName,
            lastName: result.data.lastName,
            address: result.data.address,
            city: result.data.city,
            state: result.data.state,
            zipCode: result.data.zipCode,
            phoneNumber: result.data.phoneNumber ?? '',
            email: result.data.email ?? '',
            sameAsBilling: result.data.sameAsBilling,
        },
        message: 'Shipping address saved.',
    }
}

/**
 * Validates a single shipping field with its Zod schema for the blur handler.
 * @param field - The shipping field that lost focus
 * @param value - The current field value
 * @returns The first validation error message, or null when the value is valid
 */
const validateShippingField = (field: AddressField, value: string): string | null => {
    if(field === 'country' || field === 'sameAsBilling') {
        return null
    }

    const result = shippingAddressSchema.shape[field].safeParse(value)

    return result.success ? null : (result.error.issues[0]?.message ?? 'Please complete this field.')
}

/**
 * Shipping address section with Zod-validated country, name, address, city, state, and PIN code fields.
 * Email and phone are optional and fall back to the billing contact details.
 * @param props - Optional wrapper class overrides
 * @returns The required-fields shipping address form with inline validation errors
 */
const ShippingAddress = ({ className }: { className?: string }) => {
    const router = useRouter()
    const dispatch = useAppDispatch()
    const storedShippingAddress = useAppSelector((state: RootState) => state.checkout.shippingAddress)

    const initialValues: AddressValues = {
        ...emptyBillingAddress,
        ...(storedShippingAddress ? {
            country: storedShippingAddress.country ?? ADDRESS_COUNTRY,
            firstName: storedShippingAddress.firstName,
            lastName: storedShippingAddress.lastName,
            address: storedShippingAddress.address,
            city: storedShippingAddress.city,
            state: storedShippingAddress.state,
            zipCode: storedShippingAddress.zipCode,
            phoneNumber: storedShippingAddress.phoneNumber ?? '',
            email: storedShippingAddress.email ?? '',
        } : {}),
    }

    const [shippingState, submitShippingAddressForm, isSaving] = useActionState(
        submitShippingAddress,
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
    const [previousShippingState, setPreviousShippingState] = useState(shippingState)

    // Showing the toast message based on the status
    useEffect(() => {
        if(shippingState.status === 'error') {
            toast.error(shippingState.message)
        }
        else if(shippingState.status === 'success') {
            toast.success(shippingState.message)
        }
    }, [shippingState.status, shippingState.message])

    // Saves a valid shipping address and moves the checkout to the payment step
    useEffect(() => {
        if(shippingState.status === 'success') {
            const savedValues = shippingState.values

            dispatch(saveShippingAddress({
                country: savedValues.country,
                firstName: savedValues.firstName,
                lastName: savedValues.lastName,
                address: savedValues.address,
                city: savedValues.city,
                state: savedValues.state,
                zipCode: savedValues.zipCode,
                ...(savedValues.phoneNumber ? { phoneNumber: savedValues.phoneNumber } : {}),
                ...(savedValues.email ? { email: savedValues.email } : {}),
            }))
            router.push('/shop/checkout?step=3')
        }
    }, [shippingState.status, shippingState.values, dispatch, router])

    if(shippingState !== previousShippingState) {
        setPreviousShippingState(shippingState)

        if(shippingState.status === 'success') {
            setValues(shippingState.values)
            setFieldErrors({})
        }
        else if(shippingState.status === 'error') {
            setFieldErrors(shippingState.errors)
        }
    }

    /**
     * Updates a field value and clears its active validation error.
     * @param field - The shipping field being edited
     * @param value - The new field value
     * @returns Nothing; updates the controlled shipping values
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
     * @param field - The shipping field that lost focus
     * @returns Nothing; updates the field error state
     */
    const handleFieldBlur = (field: AddressField) => {
        const message = validateShippingField(field, String(values[field]))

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
    const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault()
        const formData = new FormData(e.currentTarget)

        startTransition(() => {
            submitShippingAddressForm(formData)
        })
    }

    const handleBack = (e: MouseEvent<HTMLButtonElement>) => {
        e.preventDefault()

        const draft: AddressValues = {
            country: ADDRESS_COUNTRY,
            firstName: values.firstName.trim(),
            lastName: values.lastName.trim(),
            address: values.address.trim(),
            city: values.city.trim(),
            state: values.state,
            zipCode: values.zipCode.trim(),
            phoneNumber: values.phoneNumber.trim(),
            email: values.email.trim(),
        }

        const hasInput = [
            draft.firstName,
            draft.lastName,
            draft.address,
            draft.city,
            draft.zipCode,
            draft.phoneNumber,
            draft.email,
        ].some((field) => field.trim().length > 0)

        const hasChanges = !storedShippingAddress || (
            draft.firstName !== storedShippingAddress.firstName ||
            draft.lastName !== storedShippingAddress.lastName ||
            draft.address !== storedShippingAddress.address ||
            draft.city !== storedShippingAddress.city ||
            draft.state !== storedShippingAddress.state ||
            draft.zipCode !== storedShippingAddress.zipCode ||
            draft.phoneNumber !== (storedShippingAddress.phoneNumber ?? '') ||
            draft.email !== (storedShippingAddress.email ?? '')
        )

        if(hasInput && hasChanges) {
            dispatch(saveShippingAddress(draft))
            toast.success('Saved!')
        }

        router.push('/shop/checkout?step=1')
    }

    return (
        <section
            aria-labelledby="shipping-address"
            className={cn('w-full', className)}
        >
            <CheckoutSectionHeader
                heading="Shipping Address"
                description="Fill the address you are willing to receive"
            />
            
            <form
                id="shipping-address-form"
                onSubmit={handleSubmit}
                noValidate
                className="mt-4 flex flex-col gap-2"
            >
                <div className="grid grid-cols-2 gap-4">
                    <AddressTextField
                        id="shipping-first-name"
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
                        id="shipping-last-name"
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
                    id="shipping-address"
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
                        <Label id="shipping-country-label" htmlFor="shipping-country" className="font-semibold text-foreground">
                            Country/Region
                        </Label>
                        <Select value={ADDRESS_COUNTRY} disabled>
                            <SelectTrigger
                                id="shipping-country"
                                aria-labelledby="shipping-country-label"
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
                        <Label id="shipping-state-label" htmlFor="shipping-state" className="font-semibold text-foreground">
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
                                id="shipping-state"
                                aria-labelledby="shipping-state-label"
                                aria-required={true}
                                aria-invalid={Boolean(fieldErrors.state)}
                                aria-describedby={fieldErrors.state ? 'shipping-state-error' : undefined}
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
                        <p id="shipping-state-error" role="alert" className="min-h-5 text-xs font-medium leading-4 text-destructive">
                            {fieldErrors.state}
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <AddressTextField
                        id="shipping-city"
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
                        id="shipping-zip-code"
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
                        id="shipping-email-id"
                        name="email"
                        label="Email"
                        hint="Valid email id (currently in use)"
                        required={false}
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
                        id="shipping-phone-number"
                        name="phoneNumber"
                        label="Phone Number"
                        hint="10-digit mobile number"
                        required={false}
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

                <div className="mt-1 hidden items-center justify-end gap-3 md:mt-0.5 md:flex">
                    <Button
                        type="button"
                        variant="secondary"
                        onClick={(e: MouseEvent<HTMLButtonElement>) => handleBack(e)}
                        size="lg"
                        disabled={isSaving}
                        className="w-auto px-4 h-12"
                    >
                        <HugeiconsIcon
                            icon={ArrowLeftIcon}
                            size={20}
                            strokeWidth={2.5}
                        />
                        Previous
                    </Button>
                    <Button
                        type="submit"
                        form="shipping-address-form"
                        size="lg"
                        disabled={isSaving}
                        className="w-auto px-4"
                    >
                        {isSaving ? 'Proceeding...' : 'Pay Now'}
                    </Button>
                </div>
            </form>


            <MobileActionBar 
                formId="shipping-address-form" 
                label="Pay Now" 
                isSaving={isSaving} 
                extraAction={handleBack}
            />
        </section>
    )
}

export default ShippingAddress