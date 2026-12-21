import { createSlice } from "@reduxjs/toolkit";
import { 
    CardBrand, 
    PaymentMethod, 
    PaymentState, 
    PaymentStatus 
} from "@/lib/types";

const initialState: PaymentState = {
    method: null,
    status: 'idle',
    error: null,
}

export const paymentSlice = createSlice({
    name: 'payment',
    initialState,
    reducers: {
        setStatus: (state, action: { payload: PaymentStatus }) => {
            state.status = action.payload;
        },
        resetSession: () => {
            return initialState;
        },
        clearPaymentError: (state) => {
            state.error = null; // It only cleared the error but doesn't reset anything, and also the payment status is still in error. 
        },
        selectPaymentMethod: (state, action: { payload: PaymentMethod }) => {
            state.method = action.payload;
        },
        setCardDetails: (state, action: { payload: { holderName: string; lastFour: string; brand: CardBrand } }) => {
            state.cardHolderName = action.payload.holderName;
            state.lastFourDigits = action.payload.lastFour;
            state.cardBrand = action.payload.brand;
        },
        setUpiDetails: (state, action: { payload: { upiId: string; bank: string } }) => {
            state.upiId = action.payload.upiId;
            state.selectedBank = action.payload.bank;
        },
        setOtpExpiresAt: (state, action: { payload: number }) => {
            state.otpExpiresAt = action.payload;
        },
    }
})

export const { 
    setStatus, 
    resetSession, 
    clearPaymentError, 
    selectPaymentMethod, 
    setCardDetails, 
    setUpiDetails, 
    setOtpExpiresAt 
} = paymentSlice.actions;
export const paymentReducer = paymentSlice.reducer;