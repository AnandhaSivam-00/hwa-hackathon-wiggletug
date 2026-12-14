import type { ReactNode } from 'react'

import { cn } from '@/lib/utils'

interface SectionHeaderProps {
    heading: ReactNode
    children?: ReactNode
    className?: string
    headingClassName?: string
}

/**
 * Reusable section header with the heading on the left and an optional action on the right
 * @param props - The heading content, action children and optional class overrides
 * @returns A flex row: heading left, `children` right
 */
export function SectionHeader({ heading, children, className, headingClassName }: SectionHeaderProps) {
    return (
        <header className={cn('flex items-center justify-between gap-4', className)}>
            <div className={cn('min-w-0', headingClassName)}>
                {typeof heading === 'string' ? <h2>{heading}</h2> : heading}
            </div>
            {children}
        </header>
    )
}