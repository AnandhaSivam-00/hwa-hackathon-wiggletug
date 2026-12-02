import { ReactNode } from 'react'
import {
    Drawer,
    DrawerClose,
    DrawerContent,
    DrawerHeader,
    DrawerTitle,
    DrawerTrigger
} from '../_components/ui/drawer'
import { HugeiconsIcon } from '@hugeicons/react'
import { Cancel01Icon } from '@hugeicons/core-free-icons'

const CartDrawer = ({ children }: { children: ReactNode }) => {
    return (
        <aside className="w-auto h-auto">
            <Drawer direction='right'>
                <DrawerTrigger asChild>
                    {children}
                </DrawerTrigger>

                <DrawerContent className="bg-background rounded-md!">
                    <DrawerClose className="hidden sm:block p-3 cursor-pointer ">
                        <HugeiconsIcon 
                            icon={Cancel01Icon} 
                            size={40} 
                            strokeWidth={1.8}
                            className="hover:bg-sand p-2 rounded-sm" 
                        />
                    </DrawerClose>
                    <DrawerHeader>
                        <DrawerTitle className="text-heading!">Cart Items</DrawerTitle>
                    </DrawerHeader>

                </DrawerContent>
            </Drawer>
        </aside>
    )
}

export default CartDrawer