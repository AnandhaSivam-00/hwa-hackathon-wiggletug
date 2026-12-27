import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { 
    CardBrand, 
    CheckoutRequestType, 
    CheckoutResponseType, 
    PaymentMethod, 
    PaymentState, 
    PaymentStatus 
} from "@/lib/types";

const initialState: PaymentState = {
    method: null,
    status: 'idle',
    error: null,
}

export const createOrder = createAsyncThunk<
    CheckoutResponseType,
    CheckoutRequestType,
    { rejectValue: string, state: { payment: PaymentState }}
>(
    'payment/createOrder',
    async (body, { rejectWithValue }) => {
        try {
            const response = await fetch('/api/payments/checkout', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(body),
            })

            const data = await response.json()

            if(!response.ok) {
                return rejectWithValue(data.message);
            }

            return data;
        } 
        catch(error: any) {
            return rejectWithValue(error.message || 'An unknown error occured');
        }
    },
    {
        
    }
)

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
    },
    extraReducers: (builder) => {
        builder
            .addCase(createOrder.pending, (state) => {
                state.status = 'creating_order';
            })
            .addCase(createOrder.fulfilled, (state, action) => {
                state.status = 'processing';
            })
            .addCase(createOrder.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.payload as string | null;
            });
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