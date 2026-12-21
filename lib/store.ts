import { configureStore } from "@reduxjs/toolkit"
import { rememberEnhancer, rememberReducer } from "redux-remember"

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

const rememberKeys = ['cart'] satisfies (keyof typeof reducers)[]

export const makeStore = () => {
    return configureStore({
        reducer: rememberReducer(reducers),
        enhancers: (getDefaultEnhancers) => {
            const enhancers = getDefaultEnhancers()
            if(typeof window === 'undefined') {
                return enhancers
            }
            else {
                return enhancers.concat(rememberEnhancer(window.localStorage, rememberKeys))
            }
        },
    })
}

export type AppStore = ReturnType<typeof makeStore>
export type RootState = ReturnType<AppStore['getState']>
export type AppDispatch = AppStore['dispatch']