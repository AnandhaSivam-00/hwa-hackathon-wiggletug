/** Inline SVG glyphs used by the checkout payment components. */

interface GlyphProps {
    className?: string;
}

/** Overlapping-circles card brand mark painted in the store palette. */
export function BrandMark({ className }: GlyphProps) {
    return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
            <circle cx="9.5" cy="12" r="6" fill="#c93b2b" opacity="0.9" />
            <circle cx="14.5" cy="12" r="6" fill="#dda15e" opacity="0.9" />
        </svg>
    );
}

/** Pencil glyph for the inline edit action. */
export function PencilGlyph({ className }: GlyphProps) {
    return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 20h9" />
            <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
        </svg>
    );
}

/** Tick glyph for the validated card-number state. */
export function TickGlyph({ className }: GlyphProps) {
    return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M20 6 9 17l-5-5" />
        </svg>
    );
}

/** Nine-dot keypad glyph for the secure fields. */
export function KeypadGlyph({ className }: GlyphProps) {
    return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
            <circle cx="5" cy="5" r="1.6" />
            <circle cx="12" cy="5" r="1.6" />
            <circle cx="19" cy="5" r="1.6" />
            <circle cx="5" cy="12" r="1.6" />
            <circle cx="12" cy="12" r="1.6" />
            <circle cx="19" cy="12" r="1.6" />
            <circle cx="5" cy="19" r="1.6" />
            <circle cx="12" cy="19" r="1.6" />
            <circle cx="19" cy="19" r="1.6" />
        </svg>
    );
}

/** Contactless-payment wave glyph for the mini card visual. */
export function ContactlessGlyph({ className }: GlyphProps) {
    return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
            <path d="M6 8a9 9 0 0 1 0 8" />
            <path d="M9.5 9.5a5.5 5.5 0 0 1 0 5" />
            <path d="M13 11a2.5 2.5 0 0 1 0 2" />
        </svg>
    );
}

/** Smart-card chip glyph for the mini card visual. */
export function ChipGlyph({ className }: GlyphProps) {
    return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
            <rect x="3" y="5" width="18" height="14" rx="3" />
            <path d="M8 5v14" />
            <path d="M16 5v14" />
            <path d="M3 12h18" />
        </svg>
    );
}

/** Paw glyph doubling as the store mark in the checkout brand bar. */
export function PawGlyph({ className }: GlyphProps) {
    return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
            <ellipse cx="12" cy="15.5" rx="5" ry="4.2" />
            <circle cx="5.4" cy="9.6" r="2" />
            <circle cx="9.4" cy="6.4" r="2" />
            <circle cx="14.6" cy="6.4" r="2" />
            <circle cx="18.6" cy="9.6" r="2" />
        </svg>
    );
}

/** Receipt glyph accenting the payable total row. */
export function ReceiptGlyph({ className }: GlyphProps) {
    return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 3h14v18l-2.3-1.6L14.4 21l-2.4-1.6L9.6 21l-2.3-1.6L5 21V3z" />
            <path d="M9 8h6" />
            <path d="M9 12h6" />
        </svg>
    );
}