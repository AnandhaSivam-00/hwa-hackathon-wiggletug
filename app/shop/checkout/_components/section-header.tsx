import type { ReactNode } from 'react'

import { cn } from '@/lib/utils'

interface CheckoutSectionHeaderProps {
    heading: ReactNode;
    children?: ReactNode;
    className?: string;
    headingClassName?: string;
    description?: string;
}

/**
 * Reusable checkout section header with the heading on the left and an optional action on the right
 * @param props - The heading content, action children and optional class overrides
 * @returns A flex row: heading left, `children` right
 */
export default function CheckoutSectionHeader({ 
    heading, 
    children, 
    className, 
    headingClassName,
    description
}: CheckoutSectionHeaderProps) {
    return (
        <header className={cn('flex items-center justify-between gap-4', className)}>
            <div className={cn('min-w-0', headingClassName)}>
                {typeof heading === 'string' ? <h3>{heading}</h3> : heading}
                {description && <p className="text-xxx-small">{description}</p>}
            </div>
            {children}
        </header>
    )
}