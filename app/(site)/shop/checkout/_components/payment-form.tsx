'use client'

import { useState } from 'react'
import { Button } from '@/app/_components/ui/button'
import { CardNumberField } from './card-number-field'
import { CvvField } from './cvv-field'
import { ExpiryField } from './expiry-field'
import { PasswordField } from './password-field'

/**
 * Left-panel payment form composed of the card, security and password fields
 * @returns The payment form with the Pay Now action
 */
export function PaymentForm() {
    const [cardNumber, setCardNumber] = useState('2412 - 7512 - 3412 - 3456');
    const [cvv, setCvv] = useState('327');
    const [expiryMonth, setExpiryMonth] = useState('09');
    const [expiryYear, setExpiryYear] = useState('22');
    const [password, setPassword] = useState('dynamic-key');
    const [isPaid, setIsPaid] = useState(false);

    return (
        <form
            className="flex flex-col gap-5"
            onSubmit={(event) => {
                event.preventDefault();
                setIsPaid(true);
            }}
        >
            <CardNumberField value={cardNumber} onChange={setCardNumber} />
            <div className="grid grid-cols-1 gap-5 xs:grid-cols-2">
                <CvvField value={cvv} onChange={setCvv} />
                <ExpiryField
                    month={expiryMonth}
                    year={expiryYear}
                    onMonthChange={setExpiryMonth}
                    onYearChange={setExpiryYear}
                />
            </div>
            <PasswordField value={password} onChange={setPassword} />
            <Button type="submit" size="lg" className="mt-2 w-full" disabled={isPaid}>
                {isPaid ? 'Payment Confirmed' : 'Pay Now'}
            </Button>
        </form>
    );
}