'use client'

import { useEffect, useState } from 'react'

const INITIAL_SECONDS = 79;

/**
 * Boxes-style countdown for the one-time password window
 * @returns The OTP timer starting from 01:19
 */
export function OtpTimer() {
    const [secondsLeft, setSecondsLeft] = useState(INITIAL_SECONDS);

    useEffect(() => {
        const timer = setInterval(() => {
            setSecondsLeft((value) => (value > 0 ? value - 1 : 0));
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    const minutes = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
    const seconds = String(secondsLeft % 60).padStart(2, '0');
    const digitBoxClass = 'flex size-9 items-center justify-center rounded-md bg-forest text-cream font-semibold shadow-soft';

    return (
        <div className="flex items-center gap-1.5" role="timer" aria-label={`OTP expires in ${minutes}:${seconds}`}>
            <span className={digitBoxClass}>{minutes[0]}</span>
            <span className={digitBoxClass}>{minutes[1]}</span>
            <span className="px-0.5 font-bold text-forest">:</span>
            <span className={digitBoxClass}>{seconds[0]}</span>
            <span className={digitBoxClass}>{seconds[1]}</span>
        </div>
    );
}