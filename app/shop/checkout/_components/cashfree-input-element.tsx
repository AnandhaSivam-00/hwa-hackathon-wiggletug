import { Ref } from "react";
import { Field, FieldDescription, FieldError, FieldLabel } from "@/app/_components/ui/field";
import { cn } from "@/lib/utils";


interface CashfreeInputElementProps {
    inputRef: Ref<HTMLDivElement>;
    id: string;
    label: string;
    description?: string;
    required?: boolean;
    error?: string;
    className?: string;
}

const CashfreeInputElement = ({
    inputRef,
    id,
    label,
    description,
    required,
    error,
    className,
}: CashfreeInputElementProps) => {
    const hintId = description ? `${id}-hint` : undefined
    const errorId = `${id}-error`

    return (
        <Field className={cn("flex flex-col justify-between gap-1.5", className)}>
            <div className="flex flex-col md:flex-row flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5">
                <FieldLabel htmlFor={id} className="font-semibold text-foreground">
                    {label}
                    {required && (<span aria-hidden={true} className="text-primary">
                        {' *'}
                    </span>)}
                </FieldLabel>
                {description && (
                    <FieldDescription id={hintId} className="text-xs text-muted-foreground">
                        {description}
                    </FieldDescription>
                )}
            </div>

            <div
                ref={inputRef}
                aria-labelledby={`${id}-label`}
                className={cn(
                    "relative h-13 md:h-11 rounded-md bg-card text-xxx-small flex w-full cursor-text items-center gap-3 border border-input px-4 text-foreground shadow-[0_1px_2px_rgb(40_54_24/0.04)] transition-[color,box-shadow,border-color] outline-none",
                    "placeholder:text-muted-foreground/45",
                    "focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/35",
                    "aria-invalid:border-destructive aria-invalid:ring-2 aria-invalid:ring-destructive/25",
                    "disabled:cursor-not-allowed disabled:opacity-50",
                    "cashfree-field-host"
                )}
            ></div>

            <FieldError id={errorId} role="alert" className="min-h-5 text-[10px] md:text-xs font-medium leading-4 text-destructive">
                {error}
            </FieldError>
        </Field>
    )
}

export default CashfreeInputElement