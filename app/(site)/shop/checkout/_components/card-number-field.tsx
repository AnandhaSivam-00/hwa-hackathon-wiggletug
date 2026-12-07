interface CardNumberFieldProps {
    value: string;
    onChange: (value: string) => void;
}

/** Groups the raw digits into four-block chunks for display. */
const formatCardNumber = (raw: string) => {
    const digits = raw.replace(/\D/g, '').slice(0, 16);
    return digits.replace(/(.{4})/g, '$1 - ').trim().replace(/ - $/, '');
};

/**
 * Card-number group with the brand mark, inline input and validity check
 * @returns The card number field block
 */
export function CardNumberField({ value, onChange }: CardNumberFieldProps) {
    return (
        <div className="flex flex-col gap-2">
            <div className="flex items-end justify-between gap-4">
                <div className="flex flex-col gap-0.5">
                    <label htmlFor="card-number" className="font-semibold text-forest">Card Number</label>
                    <p className="text-xxx-small text-forest-soft">Enter the 16-digit card number on the card</p>
                </div>
                <button type="button" className="flex cursor-pointer items-center gap-1.5 font-semibold text-caramel underline-offset-4 text-xxx-small hover:underline">
                    <PencilGlyph className="size-3.5" />
                    Edit
                </button>
            </div>
            <div className="flex items-center gap-3">
                <div className="flex h-12 flex-1 items-center gap-3 rounded-xl border border-input bg-white px-4 shadow-sm transition-[border-color,box-shadow] focus-within:border-olive focus-within:ring-2 focus-within:ring-olive/35">
                    <BrandMark className="size-6 shrink-0" />
                    <input
                        id="card-number"
                        inputMode="numeric"
                        value={value}
                        onChange={(event) => onChange(formatCardNumber(event.target.value))}
                        placeholder="0000 - 0000 - 0000 - 0000"
                        className="h-full w-full bg-transparent text-x-small text-forest outline-none placeholder:text-forest-soft/45"
                    />
                </div>
                <button type="button" aria-label="Validate card number" className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-moss text-white shadow-soft transition-transform duration-200 hover:scale-105">
                    <TickGlyph className="size-5" />
                </button>
            </div>
        </div>
    );
}