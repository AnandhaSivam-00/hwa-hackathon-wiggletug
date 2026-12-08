'use client'

import Image from 'next/image'
import { useState } from 'react'
import { ImageNotFound01Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'

import { formatPrice } from '@/data/product'
import type { RootState } from '@/lib/store'
import { cn } from '@/lib/utils'
import { Badge } from '@/app/_components/ui/badge'

export type PreviewItem = RootState['cart'][number]

interface PreviewCardProps {
    item: PreviewItem
    className?: string
}

/**
 * Cards present in the checkout section
 */
const PreviewCard = ({ item, className }: PreviewCardProps) => {
    const [isImageBroken, setIsImageBroken] = useState(false)
    const lineTotal = item.price * item.itemCount

    return (
        <li
            className={cn(
                'group flex items-center gap-3 rounded-xl border border-transparent p-1.5 transition-colors duration-300 hover:border-sand hover:bg-cream-deep/40 sm:gap-4 sm:p-2',
                className
            )}
        >
            <div className="relative shrink-0">
                <div className="relative size-16 overflow-hidden rounded-lg bg-cream-deep sm:size-20">
                    {item.image && !isImageBroken ? (
                        <Image
                            src={item.image}
                            alt={item.alt}
                            fill
                            sizes="(max-width: 640px) 64px, 80px"
                            onError={() => setIsImageBroken(true)}
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                    ) : (
                        <span className="flex size-full flex-col items-center justify-center gap-0.5 text-forest-soft">
                            <HugeiconsIcon
                                icon={ImageNotFound01Icon}
                                size={18}
                                strokeWidth={1.6}
                                aria-hidden={true}
                            />
                            <span className="text-2xs font-semibold">No image</span>
                        </span>
                    )}
                </div>

                <Badge variant="forest" className='absolute -right-1.5 -top-1.5 grid min-w-6 place-items-center rounded-full border-2 border-cream px-1 py-0.5 font-semibold tabular-nums text-cream sm:min-w-7'>
                    {item.itemCount}
                </Badge>
                <span className="sr-only">Quantity: {item.itemCount}</span>
            </div>

            <div className="min-w-0 flex-1">
                <p className="line-clamp-2 text-sm font-semibold leading-snug text-forest sm:text-base">
                    {item.name}
                </p>
                <p className="mt-0.5 flex flex-wrap items-center gap-x-1.5 text-xs text-forest-soft">
                    <span>{item.isAttachement ? 'Add-on' : 'Core kit'}</span>
                </p>
            </div>

            <p className="shrink-0 self-center text-sm font-semibold tabular-nums text-forest sm:text-base">
                {formatPrice(lineTotal)}
            </p>
        </li>
    )
}

export default PreviewCard