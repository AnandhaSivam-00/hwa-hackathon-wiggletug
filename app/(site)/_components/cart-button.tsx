import { useEffect, useState } from 'react'
import { ShoppingBag01Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'

import { Button } from '../../_components/ui/button'

import CartDrawer from '../_sections/cart-drawer'
import { useAppSelector } from '@/lib/hooks/store-hooks'
import { Badge } from '../../_components/ui/badge'

const CartButton = () => {
    const [count, setCount] = useState(0);
    const cart = useAppSelector((state) => state.cart);

    useEffect(() => {
        setCount(cart.length);
    }, [cart]);

    return (
        <CartDrawer>
            <Button type="button" size="default" variant="secondary" className="p-2 sm:px-4 sm:py-2 hover:bg-accent-soft relative">
                <HugeiconsIcon
                    icon={ShoppingBag01Icon}
                    size={18}
                    strokeWidth={1.9}
                />
                <span className="hidden text-sm font-semibold sm:inline">Cart</span>

                {count > 0 && (
                    <Badge variant="forest" className="absolute -top-2 -right-1">{count}</Badge>
                )}
            </Button>
        </CartDrawer>
    )
}

export default CartButton