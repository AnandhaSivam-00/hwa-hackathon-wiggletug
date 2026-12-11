'use client'

import Image from 'next/image'
import { useState } from 'react'
import { Add01Icon, Delete03Icon, ImageNotFound01Icon, MinusIcon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'

import type { RootState } from '@/lib/store'
import { cn, formatPrice } from '@/lib/utils'

import { Button } from '../../_components/ui/button'
import { Badge } from '../../_components/ui/badge'

/** Single line stored in the Redux cart slice, where `price` is the line total. */
export type CartItemData = RootState['cart'][number]

interface CartItemProps {
    item: CartItemData;
    isPending: boolean;
    className?: string;
    handleRemove: () => void;
    handleIncrease: () => void;
    handleDecrease: () => void;
}

const CartItem = ({ 
    item, 
    isPending,
    className, 
    handleRemove, 
    handleIncrease, 
    handleDecrease
}: CartItemProps) => {
    const [isImageBroken, setIsImageBroken] = useState(false);

    return (
        <li
            className={cn(
                'group relative flex w-full shrink-0 list-none items-stretch gap-1.5 rounded-xl border border-border bg-card p-1.5 shadow-soft transition-[box-shadow,border-color] duration-300 hover:border-ring/30 hover:shadow-lift sm:gap-2.5 sm:p-2',
                className
            )}
        >
            <Button
                type="button"
                variant="ghost"
                size="default"
                disabled={isPending}
                onClick={handleRemove}
                aria-label={`Remove ${item.name} from cart`}
                className="h-auto min-h-0 w-9 shrink-0 self-stretch rounded-lg bg-destructive/80 px-0 shadow-none hover:bg-destructive text-background sm:w-10"
            >
                <HugeiconsIcon 
                    icon={Delete03Icon} 
                    size={19} 
                    strokeWidth={1.8} 
                    aria-hidden={true} 
                />
            </Button>

            {/* Thumbnail fills the card height so the segments stay flush like the sketch. */}
            <div className="relative w-16 shrink-0 self-stretch overflow-hidden rounded-lg bg-accent-soft xs:w-20 sm:w-24">
                {item.image && !isImageBroken ? (
                    <Image
                        src={item.image}
                        alt={item.alt}
                        fill
                        sizes="(max-width: 480px) 64px, (max-width: 640px) 80px, 96px"
                        onError={() => setIsImageBroken(true)}
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                ) : (
                    <span className="flex h-full w-full flex-col items-center justify-center gap-1 px-1 text-muted-foreground">
                        <HugeiconsIcon 
                            icon={ImageNotFound01Icon} 
                            size={20} 
                            strokeWidth={1.6} 
                            aria-hidden={true} 
                        />
                        <span className="text-2xs font-semibold tracking-wide">No image</span>
                    </span>
                )}
            </div>

            <div className="flex min-w-0 flex-1 flex-col justify-center gap-1 px-0.5 sm:px-1 transition-all duration-700 ease-out">
                <Badge variant="olive" className='px-2 inline-15 mb-auto'>
                    {item.isAttachement ? "Add-on" : "Core"}
                </Badge>
                <h5 className="text-foreground">
                    {item.name}
                </h5>

                <p className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
                    <span className="text-sm font-semibold text-muted-foreground sm:text-base">{formatPrice(item.price * item.itemCount)}</span>
                    {item.itemCount > 1 && (
                        <span className="text-xs text-muted-foreground/80 block! w-full mt-3">{formatPrice(item.price)} each</span>
                    )}
                </p>
            </div>

            <div
                role="group"
                aria-label={`Quantity for ${item.name}`}
                className="flex w-auto shrink-0 flex-col justify-center items-end gap-1.5 sm:w-10 mx-auto"
            >
                <Button
                    type="button"
                    variant="ghost"
                    size="iconSm"
                    disabled={isPending}
                    onClick={handleIncrease}
                    aria-label={`Increase quantity of ${item.name}`}
                    className="h-auto min-h-8 flex-1 rounded-sm bg-moss px-0 text-foreground shadow-none hover:translate-y-0 hover:bg-ring hover:text-background"
                >
                    <HugeiconsIcon 
                        icon={Add01Icon} 
                        size={17} 
                        strokeWidth={2} 
                        aria-hidden={true} 
                    />
                </Button>

                <span
                    aria-live="polite"
                    aria-atomic="true"
                    className="ms-0 sm:ms-2 self-center flex min-h-5 items-center justify-center text-sm font-bold text-foreground tabular-nums sm:text-base"
                >
                    <span className="sr-only">Quantity:</span>
                    {item.itemCount}
                </span>

                <Button
                    type="button"
                    variant="ghost"
                    size="iconSm"
                    disabled={isPending}
                    onClick={handleDecrease}
                    aria-label={item.itemCount <= 1
                        ? `Remove ${item.name} from cart`
                        : `Decrease quantity of ${item.name}`}
                    className="h-auto min-h-8 flex-1 rounded-sm bg-moss px-0 text-foreground shadow-none hover:translate-y-0 hover:bg-ring hover:text-background"
                >
                    <HugeiconsIcon 
                        icon={MinusIcon} 
                        size={17} 
                        strokeWidth={2} 
                        aria-hidden={true} 
                    />
                </Button>
            </div>
        </li>
    )
}

export default CartItem