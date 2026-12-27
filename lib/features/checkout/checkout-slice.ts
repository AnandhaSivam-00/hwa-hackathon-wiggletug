import { createSlice } from "@reduxjs/toolkit";
import type {
    BillingAddressValues,
    CheckoutState,
    ShippingAddress,
} from "@/lib/types";
import { emptyPromoState, emptyBillingAddress } from "@/lib/utils";

const initialState: CheckoutState = {
    stage: 'address',
    promo: emptyPromoState,
    billingAddress: emptyBillingAddress,
    // contact: emptyContactInfo,
    sameAsShipping: true,
    shippingAddress: null,
    orderId: null,
    payment: null,
    status: 'idle',
    error: null
}

export const checkoutSlice = createSlice({
    name: 'checkout',
    initialState,
    reducers: {
        clearPromo: (state) => {
            state.promo = emptyPromoState;
        },
        resetCheckout: () => {
            return initialState;
        },
        setStage: (state, action: { payload: CheckoutState['stage'] }) => { // used for the save button
            state.stage = action.payload;
        },
        toggleSameAsShipping: (state) => {
            state.sameAsShipping = !state.sameAsShipping;
        },
        saveBillingAddress: (state, action: { payload: BillingAddressValues }) => {
            return {
                ...state,
                billingAddress: action.payload,
            }
        },
        saveShippingAddress: (state, action: { payload: ShippingAddress }) => {
            state.shippingAddress = action.payload;
        },
    }
})

export const {
    clearPromo,
    resetCheckout,
    setStage,
    toggleSameAsShipping,
    saveBillingAddress,
    saveShippingAddress
} = checkoutSlice.actions;
export const checkoutReducer = checkoutSlice.reducer;