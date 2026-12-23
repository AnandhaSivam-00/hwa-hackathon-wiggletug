import { configureStore } from "@reduxjs/toolkit"
import { rememberEnhancer, rememberReducer, type Driver } from "redux-remember"

import { cartReducer } from "./features/cart/cart-slice"
import { checkoutReducer } from "./features/checkout/checkout-slice"
import { paymentReducer } from "./features/checkout/payment-slice"
import { orderReducer } from "./features/orders/order-slice"

const reducers = {
    cart: cartReducer,
    checkout: checkoutReducer,
    payment: paymentReducer,
    order: orderReducer
}

const rememberKeys = ['cart', 'checkout'] satisfies (keyof typeof reducers)[];

/**
 * Creates a custom driver for redux-remember to persist specific slices of the store on session & local storage
 */
const createPersistDriver = (): Driver => {
    const sessionPersistKeys = ['@@remember-checkout'];

    return {
        getItem: (key: string) => {
            if(sessionPersistKeys.includes(key)) {
                return sessionStorage.getItem(key)
            }
            return localStorage.getItem(key)
        },
        setItem: (key: string, value: string) => {
            if(sessionPersistKeys.includes(key)) {
                sessionStorage.setItem(key, value)
            }
            else {
                localStorage.setItem(key, value)
            }
        }
    }
}

export const makeStore = () => {
    return configureStore({
        reducer: rememberReducer(reducers),
        enhancers: (getDefaultEnhancers) => {
            const enhancers = getDefaultEnhancers()
            if(typeof window === 'undefined') {
                return enhancers
            }
            else {
                return enhancers.concat(rememberEnhancer(createPersistDriver(), rememberKeys))
            }
        },
    })
}

export type AppStore = ReturnType<typeof makeStore>
export type RootState = ReturnType<AppStore['getState']>
export type AppDispatch = AppStore['dispatch']