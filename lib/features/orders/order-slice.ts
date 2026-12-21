import { createSlice } from "@reduxjs/toolkit";
import { CheckoutState, PaymentState, PreviewItem } from "@/lib/types";
import { emptyBillingAddress, emptyPromoState } from "@/lib/utils";

interface OrderState extends Omit<CheckoutState, 'stage'>, Omit<PaymentState, 'status' | 'error'> {
    orderId: string;
    status: 'idle' | 'placed' | 'failed';
    items: PreviewItem;
    totals: {
        subtotal: number,
        discount: number,
        taxes: number,
        total: number,
    }
    token?: string; // Cashfree payment session token
    createdAt: string;
}

const initialState: OrderState = {
    orderId: '',
    status: 'idle',
    promo: emptyPromoState,
    billingAddress: emptyBillingAddress,
    sameAsShipping: true,
    shippingAddress: null,
    method: null,
    items: [],
    totals: {
        subtotal: 0,
        discount: 0,
        taxes: 0,
        total: 0,
    },
    token: '',
    createdAt: '',
}

export const orderSlice = createSlice({
    name: 'order',
    initialState,
    reducers: {
        setOrder: (_state, action: { payload: OrderState }) => {
            return action.payload;
        },
        resetOrder: () => {
            return initialState;
        },
    },
});

export const { setOrder, resetOrder } = orderSlice.actions;
export const orderReducer = orderSlice.reducer;