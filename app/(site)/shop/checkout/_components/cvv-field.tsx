import { KeypadGlyph } from './payment-icons'

interface CvvFieldProps {
    value: string;
    onChange: (value: string) => void;
}

/**
 * CVV field with the keypad hint on the trailing edge
 * @returns The CVV field block
 */
export function CvvField({ value, onChange }: CvvFieldProps) {
    return (
        <div className="flex flex-col gap-2">
            <label htmlFor="cvv" className="font-semibold text-forest">CVV Number</label>
            <p className="text-xxx-small text-forest-soft">Enter the 3-digit number on the card</p>
            <div className="relative">
                <input
                    id="cvv"
                    inputMode="numeric"
                    maxLength={3}
                    value={value}
                    onChange={(event) => onChange(event.target.value.replace(/\D/g, '').slice(0, 3))}
                    className="h-12 w-full rounded-xl border border-input bg-white px-4 pr-11 text-x-small text-forest shadow-sm outline-none transition-[border-color,box-shadow] focus-visible:border-olive focus-visible:ring-2 focus-visible:ring-olive/35"
                />
                <KeypadGlyph className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-forest-soft/60" />
            </div>
        </div>
    );
}