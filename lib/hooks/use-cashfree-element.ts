import { useEffect, useRef, useState } from "react";
import { CashfreeComponentValuesMap, CashfreeCreateOptions, CashfreeElement, CashfreeElementData, CashfreeElementEvent, CashfreeInstance } from "@cashfreepayments/cashfree-js";

interface UseCashfreeElementProps {
    instance: CashfreeInstance | null;
    type: 'cardNumber' | 'cardCvv' | 'cardExpiry' | 'cardHolder';
    options: CashfreeCreateOptions;
}

export const useCashfreeElement = ({
    instance,
    type,
    options
}: UseCashfreeElementProps) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const componentRef = useRef<CashfreeElement>(null);

    const [value, setValue] = useState<CashfreeElementData['value'] | null>(null);
    const [isComplete, setIsComplete] = useState(false);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);

    useEffect(() => {
        if(!instance || !containerRef.current) {
            return;
        }

        const component = instance.create(type, options)
        componentRef.current = component;
        
        component.on('change', (data) => {
            setValue(data.value ?? null)
            setIsComplete(component.isComplete())
            setErrorMessage(null)
        })
        component.on('invalid', (event: CashfreeElementEvent) => setErrorMessage(event.error?.message || null))

        component.mount(containerRef.current)

        return () => { 
            component.destroy()
            componentRef.current = null
        }
    }, [instance, type])

    return {
        value,
        containerRef,
        componentRef,
        isComplete,
        errorMessage
    }
};