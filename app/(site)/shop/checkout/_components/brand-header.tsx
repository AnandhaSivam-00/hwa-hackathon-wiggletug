import { OtpTimer } from './otp-timer'
import { PawGlyph } from './payment-icons'

/**
 * Checkout brand bar with the store wordmark and the OTP countdown
 * @returns The brand header row of the payment panel
 */
export function BrandHeader() {
    return (
        <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-full bg-tangerine shadow-glow">
                    <PawGlyph className="size-5 text-white" />
                </span>
                <span className="font-display text-x-small tracking-wide text-forest">
                    WiggleTug <span className="text-caramel">Pay</span>
                </span>
            </div>
            <OtpTimer />
        </div>
    );
}