'use client'

import Image from 'next/image'

import { ProgressiveBlur } from '@/app/_components/progressive-blur'
import { Button } from '@/app/_components/ui/button'
import {
    Card,
    CardContent,
    CardFooter,
    CardHeader,
    CardTitle
} from '@/app/_components/ui/card'
import { PRODUCTS } from '@/data/product'

import { addToCart, updateItemCount } from '@/lib/features/cart/cart-slice'
import { useAppDispatch, useAppSelector } from '@/lib/hooks/store-hooks'
import { useMemo } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Add01Icon, MinusIcon } from '@hugeicons/core-free-icons'

const ProductPage = () => {
    const dispatch = useAppDispatch();
    const cart = useAppSelector((state) => state.cart);

    const cartItemsId = useMemo(() => {
        return cart.map((item) => item.id);
    }, [cart])

    return (
        <section className="u-container u-container--pad container-padding mt-5">
            <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div className="flex flex-col gap-3">
                    <h1>All Products</h1>
                    <p className="max-w-xl text-base leading-relaxed text-forest-soft sm:text-lg">
                        Everyday enrichment, built around real dog instincts. Explore the core toy and
                        the add-ons that keep play fresh.
                    </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                    <span className="rounded-sm border border-sand bg-card px-4 py-2 text-sm font-medium text-forest shadow-soft">
                        {PRODUCTS.length} products
                    </span>
                </div>
            </header>

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:gap-6">
                {PRODUCTS.map((product) => {
                    const isInCart = cartItemsId.includes(product.id);

                    return (
                        <Card
                            key={product.id}
                            className="mx-auto w-full max-w-sm h-100 rounded-lg relative group border border-transparent hover:border-accent transition-all duration-300 ease-in-out shadow-soft"
                        >
                            <Image
                                src={product.image}
                                alt={product.alt}
                                placeholder='blur'
                                blurDataURL='data:image/png;base64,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'
                                fill
                                className="object-cover bg-origin-border absolute inset-0 z-0 w-full h-full"
                            />

                            <div className="absolute -bottom-100 group-hover:bottom-0 w-full pointer-events-none h-100 bg-linear-to-t from-background from-1% via-transparent via-60% to-transparent transition-all duration-700 ease-out"></div>

                            <ProgressiveBlur
                                direction='top'
                                className='absolute top-0 pointer-events-none w-full h-[20vh]'
                                blurIntensity={0.7}
                                blurLayers={12}
                            />

                            <CardHeader className="bg-transparent">
                                <CardTitle className="relative">
                                    <h5 className="text-white mix-blend-difference leading-8 mt-5 z-5">{product.name}</h5>
                                    <span className="text-white mix-blend-difference">₹ {product.price}</span>
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="relative bg-transparent mt-auto h-auto">
                                <p className="font-medium leading-relaxed translate-y-5 group-hover:translate-y-0 opacity-0 blur-sm group-hover:blur-none group-hover:opacity-100 transition-all duration-700 ease-out">{product.detail}</p>
                            </CardContent>
                            <CardFooter className="bg-transparent border-t-0 z-5">
                                <div className="w-full grid grid-cols-2 gap-3">
                                    {isInCart ? (
                                        <div className='w-auto flex flex-row justify-start items-center gap-3'>
                                            <Button
                                                variant="caramel"
                                                className="flex-1 px-0"
                                                onClick={() => dispatch(updateItemCount({
                                                    id: product.id,
                                                    price: product.price,
                                                    action: 'add'
                                                }))}
                                            >
                                                <HugeiconsIcon
                                                    icon={Add01Icon}
                                                    size={17}
                                                    strokeWidth={2}
                                                    aria-hidden={true}
                                                />
                                            </Button>

                                            <span className='text-data font-semibold'>{cart.find((item) => item.id === product.id)?.itemCount}</span>
                                            
                                            <Button
                                                variant="caramel"
                                                className="flex-1 px-0"
                                                onClick={() => dispatch(updateItemCount({
                                                    id: product.id,
                                                    price: product.price,
                                                    action: 'remove'
                                                }))}
                                            >
                                                <HugeiconsIcon
                                                    icon={MinusIcon}
                                                    size={17}
                                                    strokeWidth={2}
                                                    aria-hidden={true}
                                                />
                                            </Button>
                                        </div>
                                    ) : (
                                        <Button
                                            variant="caramel"
                                            className="w-auto"
                                            onClick={() => dispatch(addToCart(product))}
                                        >
                                            Add to Cart
                                        </Button>
                                    )}
                                    <Button variant="default" className="w-auto">Order Now</Button>
                                </div>
                            </CardFooter>
                        </Card>
                    )
                })}
            </div>
        </section>
    )
}

export default ProductPage