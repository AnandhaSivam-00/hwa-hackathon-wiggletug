import { KeypadGlyph } from './payment-icons'

interface PasswordFieldProps {
    value: string;
    onChange: (value: string) => void;
}

/**
 * Dynamic password field with the keypad hint on the trailing edge
 * @returns The password field block
 */
export function PasswordField({ value, onChange }: PasswordFieldProps) {
    return (
        <div className="flex flex-col gap-2">
            <label htmlFor="payment-password" className="font-semibold text-forest">Password</label>
            <p className="text-xxx-small text-forest-soft">Enter your Dynamic password</p>
            <div className="relative">
                <input
                    id="payment-password"
                    type="password"
                    value={value}
                    onChange={(event) => onChange(event.target.value)}
                    className="h-12 w-full rounded-xl border border-input bg-white px-4 pr-11 text-x-small tracking-widest text-forest shadow-sm outline-none transition-[border-color,box-shadow] focus-visible:border-olive focus-visible:ring-2 focus-visible:ring-olive/35"
                />
                <KeypadGlyph className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-forest-soft/60" />
            </div>
        </div>
    );
}