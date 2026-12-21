import { ShoppingBag01Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'

import { Button } from '../../_components/ui/button'
import { Badge } from '../../_components/ui/badge'

import CartDrawer from '../_sections/cart-drawer'
import { useAppSelector } from '@/lib/hooks/store-hooks'
import { useMounted } from '@/lib/hooks/use-mounted'
import { cartSelectors } from '@/lib/features/cart/cart-slice'

const CartButton = () => {
    const cart = useAppSelector(cartSelectors.selectEntities);
    const isMounted = useMounted();
    const count = isMounted ? Object.values(cart).length : 0;

    return (
        <CartDrawer>
            <Button type="button" size="default" variant="secondary" className="p-2 sm:px-4 sm:py-2 relative">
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