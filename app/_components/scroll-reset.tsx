'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { getLenis } from '@/lib/lenis'

const ScrollReset = () => {
    const pathname = usePathname()

    useEffect(() => {
        const lenis = getLenis();
        if(lenis) {
            lenis.scrollTo(0, { 
                immediate: true, 
                force: true 
            });
        }
        else {
            window.scrollTo(0, 0);
        }

        // Re-measure every ScrollTrigger against the new page's geometry
        const raf = requestAnimationFrame(() => ScrollTrigger.refresh());

        return () => cancelAnimationFrame(raf);
    }, [pathname])

    return null
}

export default ScrollReset