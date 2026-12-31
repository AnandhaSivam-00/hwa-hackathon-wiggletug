import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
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
    paymentSessionId: null,
    orderId: null,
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
                return rejectWithValue(data.message ?? 'Request Failed');
            }

            return data;
        } 
        catch(error: unknown) {
            return rejectWithValue(error instanceof Error ? error.message : 'An unknown error occured');
        }
    },
    {
        condition: (_, { getState }) => {
            const status = getState().payment.status;
            return status !== 'creating_order' && status !== 'processing';
        },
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
            state.error = null;
            state.status = 'idle';
        },
        selectPaymentMethod: (state, action: PayloadAction<PaymentMethod>) => {
            state.method = action.payload;
        },
        setCardDetails: (state, action: PayloadAction<{ holderName: string; lastFour: string; brand: CardBrand }>) => {
            state.cardHolderName = action.payload.holderName;
            state.lastFourDigits = action.payload.lastFour;
            state.cardBrand = action.payload.brand;
        },
        setUpiDetails: (state, action: PayloadAction<{ upiId: string; bank: string }>) => {
            state.upiId = action.payload.upiId;
            state.selectedBank = action.payload.bank;
        },
        setOtpExpiresAt: (state, action: PayloadAction<number>) => {
            state.otpExpiresAt = action.payload;
        },
        paymentFailed: (state, action: PayloadAction<string>) => {
            state.status = 'failed';
            state.error = action.payload;
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(createOrder.pending, (state) => {
                state.error = null;
                state.paymentSessionId = null;
                state.orderId = null;
                state.status = 'creating_order';
            })
            .addCase(createOrder.fulfilled, (state, action) => {
                state.status = 'processing';
                state.paymentSessionId = action.payload.paymentSessionId;
                state.orderId = action.payload.orderId;

            })
            .addCase(createOrder.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.payload ?? action.error.message ?? 'An unknown error occurred';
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
    setOtpExpiresAt,
    paymentFailed
} = paymentSlice.actions;
export const paymentReducer = paymentSlice.reducer;