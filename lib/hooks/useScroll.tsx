'use client'

import { MouseEvent } from "react";
import { getLenis } from "../lenis";

type ScrollEventTriggerType = MouseEvent<HTMLAnchorElement> | MouseEvent<HTMLButtonElement>;

const useScroll = () => {
    const handleScroll = (e: ScrollEventTriggerType, id: string) => {
        e.preventDefault();

        const element = document.getElementById(id.replace('#', ''))
        if(element) {
            const lenis = getLenis();

            if(lenis) {
                lenis.scrollTo(element, {
                    lerp: 0.2,
                    lock: true,
                    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
                    offset: 100
                })
            }
            else {
                element.scrollIntoView({ behavior: 'smooth' })
            }
        }
    }

    return {
        handleScroll
    }
}

export default useScroll