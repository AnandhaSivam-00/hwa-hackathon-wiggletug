import { Suspense } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Home07Icon } from '@hugeicons/core-free-icons'

import {
    Breadcrumb,
    BreadcrumbList,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbSeparator
} from '../../../../_components/ui/breadcrumb'
import BreadcrumbTrail from './breadcrumb-trail'

const BreadcrumbNav = () => {
    return (
        <nav className="u-container u-container--pad">
            <Breadcrumb>
                <BreadcrumbList>
                    <BreadcrumbItem>
                        <BreadcrumbLink href="/" className="font-semibold">
                            <HugeiconsIcon
                                icon={Home07Icon}
                                size={20}
                                strokeWidth={1.5}
                            />
                        </BreadcrumbLink>
                    </BreadcrumbItem>

                    <BreadcrumbSeparator />

                    <Suspense fallback={<BreadcrumbItem className="font-semibold">Products</BreadcrumbItem>}>
                        <BreadcrumbTrail />
                    </Suspense>
                </BreadcrumbList>
            </Breadcrumb>
        </nav>
    )
}

export default BreadcrumbNav
