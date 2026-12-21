'use client'

import Image from 'next/image'
import { HugeiconsIcon } from '@hugeicons/react'
import { Add01Icon, MinusIcon } from '@hugeicons/core-free-icons'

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

import { addToCart, cartSelectors, updateItemCount } from '@/lib/features/cart/cart-slice'
import { useAppDispatch, useAppSelector } from '@/lib/hooks/store-hooks'
import { useMounted } from '@/lib/hooks/use-mounted'

const ProductPage = () => {
    const dispatch = useAppDispatch();
    const cartItems = useAppSelector(cartSelectors.selectEntities);
    const isMounted = useMounted();

    return (
        <section className="u-container u-container--pad container-padding mt-5">
            <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div className="flex flex-col gap-3">
                    <h1>All Products</h1>
                    <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                        Everyday enrichment, built around real dog instincts. Explore the core toy and
                        the add-ons that keep play fresh.
                    </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                    <span className="rounded-sm border border-border bg-card px-4 py-2 text-sm font-medium text-foreground shadow-soft">
                        {PRODUCTS.length} products
                    </span>
                </div>
            </header>

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:gap-6">
                {PRODUCTS.map((product) => {
                    const cartItem = cartItems[product.id];
                    const isInCart = Boolean(cartItem);

                    return (
                        <Card
                            key={product.id}
                            className="mx-auto w-full max-w-sm h-100 rounded-lg relative group border border-transparent hover:border-accent/50 transition-all duration-300 ease-in-out shadow-lift"
                        >
                            <Image
                                src={product.image}
                                alt={product.alt}
                                placeholder='blur'
                                blurDataURL='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABkAAAAZCAYAAADE6YVjAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAOdEVYdFNvZnR3YXJlAEZpZ21hnrGWYwAAAJJJREFUeAHtlMEKgCAMhjfz0jGo16xrj9CzmnT1ohkFEcRcejCI/I6T8f+/zqFSqofMCHiBIlJE8iEhkVbqCcHX97r3aLRrR6onOQklcNSRru+wSSjXs+2Go1G4uhHLBBGwSUKud+xaGYjkxyMswZFX6AFNuCeRRl6PfQ7BE2wSzh13dodNoi39uVIpC7KIfFxkA/PLJmR25FUoAAAAAElFTkSuQmCC'
                                fill
                                sizes="(max-width: 639px) calc(100vw - 3rem), (max-width: 1023px) 50vw, min(33vw, 24rem)"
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
                                    {isMounted && isInCart ? (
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

                                            <span className='text-data font-semibold'>{cartItem?.itemCount}</span>
                                            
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
                                            onClick={() => dispatch(addToCart({ ...product, itemCount: 1 }))}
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