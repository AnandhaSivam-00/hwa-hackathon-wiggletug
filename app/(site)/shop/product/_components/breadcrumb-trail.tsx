'use client'

import { usePathname } from 'next/navigation'

import {
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbSeparator
} from '../../../../_components/ui/breadcrumb'

const BreadcrumbTrail = () => {
    const pathname = usePathname()
    const segments = pathname.split('/').filter(Boolean)
    const slug = segments[0] === 'shop' && segments[1] === 'product' && segments.length > 2
        ? segments[2]
        : undefined

    if(!slug) {
        return <BreadcrumbItem className="font-semibold">Products</BreadcrumbItem>
    }

    return (
        <>
            <BreadcrumbItem>
                <BreadcrumbLink href="/shop/product" className="font-semibold">Products</BreadcrumbLink>
            </BreadcrumbItem>

            <BreadcrumbSeparator />

            <BreadcrumbItem className="font-semibold">{slug.replaceAll("-", " ")}</BreadcrumbItem>
        </>
    )
}

export default BreadcrumbTrail