'use client'

import { usePathname, useRouter } from 'next/navigation'
import { ReactNode, useEffect, useState } from 'react'
import { useMediaQuery } from '@/lib/hooks/use-media-query'
import {
    Drawer,
    DrawerClose,
    DrawerContent,
    DrawerDescription,
    DrawerFooter,
    DrawerHeader,
    DrawerTitle,
    DrawerTrigger
} from '../../_components/ui/drawer'
import { HugeiconsIcon } from '@hugeicons/react'
import { Cancel01Icon, PawPrintIcon, ShoppingCartRemove01Icon } from '@hugeicons/core-free-icons'

import CartItem from '../_components/cart-item'
import { Button } from '../../_components/ui/button'

import { useAppDispatch, useAppSelector } from '@/lib/hooks/store-hooks'
import { useMounted } from '@/lib/hooks/use-mounted'
import { cartSelectors, removeFromCart, updateItemCount } from '@/lib/features/cart/cart-slice'
import { getLenis } from '@/lib/lenis'
import { useLinkStatus } from 'next/link'

const CartDrawer = ({ children }: { children: ReactNode }) => {
    const [isOpen, setIsOpen] = useState(false);
    const cartItems = useAppSelector(cartSelectors.selectEntities);
    const isMounted = useMounted();

    // The persisted cart only exists after mount, so the server renders the empty state
    const visibleItems = isMounted ? cartItems : {};
    const dispatch = useAppDispatch();
    const isDesktop = useMediaQuery('(min-width: 48rem)');

    const pathname = usePathname();
    const router = useRouter();
    const { pending } = useLinkStatus();

    useEffect(() => {
        const lenis = getLenis();
        if(!lenis) return;

        if(isOpen) {
            lenis.stop();
        }
        else {
            lenis.start();
        }

        return () => lenis.start();
    }, [isOpen]);

    return (
        <aside className="w-auto h-auto">
            <Drawer
                direction={isDesktop ? 'right' : 'bottom'}
                open={isOpen}
                onOpenChange={setIsOpen}
            >
                <DrawerTrigger asChild>
                    {children}
                </DrawerTrigger>

                <DrawerContent className="bg-background">
                    <DrawerClose className="hidden md:block p-3 cursor-pointer" disabled={pending}>
                        <HugeiconsIcon 
                            icon={Cancel01Icon} 
                            size={40} 
                            strokeWidth={1.5}
                            className="hover:bg-secondary p-2 rounded-sm" 
                        />
                    </DrawerClose>
                    <DrawerHeader>
                        <DrawerTitle className="text-heading!">Cart Items</DrawerTitle>
                        <DrawerDescription className=''>Manage the cart items here</DrawerDescription>
                    </DrawerHeader>
                    
                    <ul
                        data-lenis-prevent
                        className="scroll-fade flex min-h-0 w-full flex-1 flex-col justify-start gap-3 overflow-y-auto overscroll-contain scrollbar-thin px-4 py-2"
                    >
                        {Object.values(visibleItems).length > 0 ? (
                            Object.values(visibleItems).map((item) => (
                                <CartItem 
                                    key={item.id}
                                    item={item}
                                    isPending={pending}
                                    handleRemove={() => dispatch(removeFromCart(item.id))}
                                    handleIncrease={() => dispatch(updateItemCount({ 
                                        id: item.id, 
                                        price: item.price, 
                                        action: 'add' 
                                    }))}
                                    handleDecrease={() => {
                                        if(item.itemCount <= 1) {
                                            dispatch(removeFromCart(item.id))
                                        }
                                        else {
                                            dispatch(updateItemCount({ 
                                                id: item.id, 
                                                price: item.price, 
                                                action: 'remove' 
                                            }))
                                        }
                                    }}
                                />
                            ))
                        ) : (
                            <li className="grid flex-1 place-items-center list-none px-6 text-center">
                                <div className='w-full flex flex-col justify-center items-center gap-y-5'>
                                    <HugeiconsIcon 
                                        icon={ShoppingCartRemove01Icon} 
                                        size={40}
                                        strokeWidth={1.80}
                                        className='text-muted-foreground'
                                    />
                                    <p className="text-sm font-medium text-muted-foreground">
                                        Your cart is empty. Add a WiggleTug or an attachment to get started.
                                    </p>
                                </div>
                            </li>
                        )}
                    </ul>

                    <DrawerFooter>
                        <Button
                            variant='default'
                            className=''
                            disabled={Object.values(visibleItems).length === 0 || pending}
                            onClick={() => router.replace('/shop/checkout?step=1', {
                                scroll: false
                            })}
                        >
                            <HugeiconsIcon 
                                icon={PawPrintIcon}
                                size={20}
                                strokeWidth={1.3}
                            />
                            Place Orders
                        </Button>
                    </DrawerFooter>
                </DrawerContent>
            </Drawer>
        </aside>
    )
}

export default CartDrawer