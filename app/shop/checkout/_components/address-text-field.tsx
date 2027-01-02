import { Input } from "@/app/_components/ui/input"
import { Label } from "@/app/_components/ui/label"

import { AddressField } from "@/lib/types"
import { useFormStatus } from "react-dom"

interface AddressTextFieldProps {
    id: string  /** Unique field id linking the label, input, hint, and error */
    name: AddressField  /** Form field name submitted with the billing form */
    label: string  /** Visible field label */
    hint?: string  /** Optional hint shown beside the label */
    error?: string  /** Current validation error for the field */
    value: string  /** Controlled field value */
    required?: boolean  /** Whether the field is required */
    placeholder: string  /** Input placeholder text */
    type?: 'text' | 'tel' | 'email'  /** HTML input type */
    autoComplete: string  /** Browser autofill token for the field */
    inputMode?: 'text' | 'tel' | 'numeric' | 'email'  /** Mobile keyboard and input mode hint */
    maxLength?: number  /** Maximum accepted character length */
    onChange: (value: string) => void  /** Updates the controlled field value */
    onBlur: () => void  /** Runs field validation when the field loses focus */
}

/**
 * Labelled address text input with its hint and inline validation error.
 * @param props - The field identity, value, handlers, and error message
 * @returns The address text field row
 */
const AddressTextField = ({
    id,
    name,
    label,
    hint,
    error,
    value,
    required = false,
    placeholder,
    type = 'text',
    autoComplete,
    inputMode,
    maxLength,
    onChange,
    onBlur,
}: AddressTextFieldProps) => {
    const hintId = hint ? `${id}-hint` : undefined
    const errorId = `${id}-error`

    const { pending } = useFormStatus();

    return (
        <div className="flex flex-col justify-between gap-1.5">
            <div className="flex flex-col md:flex-row flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5">
                <Label htmlFor={id} className="font-semibold text-foreground">
                    {label}
                    {required && (<span aria-hidden={true} className="text-primary">
                        {' *'}
                    </span>)}
                </Label>
                {hint && (
                    <p id={hintId} className="text-xs text-muted-foreground">
                        {hint}
                    </p>
                )}
            </div>
            <Input
                id={id}
                name={name}
                type={type}
                required={required}
                aria-required={required}
                aria-invalid={Boolean(error)}
                aria-describedby={[hintId, errorId].filter(Boolean).join(' ') || undefined}
                placeholder={placeholder}
                autoComplete={autoComplete}
                inputMode={inputMode}
                maxLength={maxLength}
                value={value}
                onChange={(event) => onChange(event.target.value)}
                onBlur={onBlur}
                className="h-11 rounded-md bg-card text-xxx-small"
                disabled={pending}
            />

            <p id={errorId} role="alert" className="min-h-5 text-[10px] md:text-xs font-medium leading-4 text-destructive">
                {error}
            </p>
        </div>
    )
}

export default AddressTextField