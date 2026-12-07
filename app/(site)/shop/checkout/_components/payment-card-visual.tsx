import { BrandMark, ChipGlyph, ContactlessGlyph } from './payment-icons'

/**
 * Mini credit-card visual rendered in the dark glass treatment
 * @returns The card preview shown at the top of the order summary
 */
export function PaymentCardVisual() {
    return (
        <div className="oled-glass oled-scanlines relative overflow-hidden rounded-xl p-5 text-cream shadow-device">
            <div className="flex items-start justify-between">
                <ChipGlyph className="size-8 text-honey" />
                <ContactlessGlyph className="size-5 text-cream/80" />
            </div>
            <div className="mt-6 flex flex-col gap-1">
                <p className="text-xxx-small text-cream/85">Jonathan Michael</p>
                <p className="text-x-small font-semibold tracking-widest text-glow-cream">&bull;&bull;&bull;&bull; 3456</p>
                <p className="text-2xs text-cream/70">09 / 22</p>
            </div>
            <BrandMark className="absolute bottom-5 right-5 size-8" />
        </div>
    );
}