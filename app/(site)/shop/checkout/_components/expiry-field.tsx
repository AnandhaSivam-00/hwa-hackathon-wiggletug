interface ExpiryFieldProps {
    month: string;
    year: string;
    onMonthChange: (value: string) => void;
    onYearChange: (value: string) => void;
}

/**
 * Expiry pair of month and year inputs split by a slash
 * @returns The expiry date field block
 */
export function ExpiryField({ month, year, onMonthChange, onYearChange }: ExpiryFieldProps) {
    const inputClass = 'h-12 w-16 rounded-xl border border-input bg-white text-center text-x-small text-forest shadow-sm outline-none transition-[border-color,box-shadow] focus-visible:border-olive focus-visible:ring-2 focus-visible:ring-olive/35';

    return (
        <div className="flex flex-col gap-2">
            <label htmlFor="expiry-month" className="font-semibold text-forest">Expiry Date</label>
            <p className="text-xxx-small text-forest-soft">Enter the expiry date of the card</p>
            <div className="flex items-center gap-2">
                <input
                    id="expiry-month"
                    inputMode="numeric"
                    maxLength={2}
                    value={month}
                    onChange={(event) => onMonthChange(event.target.value.replace(/\D/g, '').slice(0, 2))}
                    className={inputClass}
                />
                <span className="font-bold text-forest">/</span>
                <input
                    aria-label="Expiry year"
                    inputMode="numeric"
                    maxLength={2}
                    value={year}
                    onChange={(event) => onYearChange(event.target.value.replace(/\D/g, '').slice(0, 2))}
                    className={`${inputClass} border-2 border-olive/70 bg-cream/40`}
                />
            </div>
        </div>
    );
}