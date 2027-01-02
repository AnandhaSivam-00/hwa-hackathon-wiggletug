import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { 
    CardBrand, 
    CheckoutRequestType, 
    CheckoutResponseType, 
    PaymentMethod, 
    PaymentState, 
    PaymentStatus, 
    VerifyOrderResponseType
} from "@/lib/types";

const initialState: PaymentState = {
    method: 'credit-card',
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

export const verifyOrder = createAsyncThunk<
    VerifyOrderResponseType,
    string,
    { rejectValue: string }
>(
    'payment/verifyOrder',
    async (orderId, { rejectWithValue }) => {
        try {
            const response = await fetch(`/api/payments/checkout/${orderId}`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                },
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
        setPaymentError: (state, action: PayloadAction<string>) => {
            state.error = action.payload;
            state.status = 'failed';
        },
        selectPaymentMethod: (state, action: PayloadAction<PaymentMethod>) => {
            state.method = action.payload;
        },
        setOtpExpiresAt: (state, action: PayloadAction<number>) => {
            state.otpExpiresAt = action.payload;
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
            .addCase(createOrder.fulfilled, (state, action: PayloadAction<CheckoutResponseType>) => {
                state.status = 'processing';
                state.paymentSessionId = action.payload.paymentSessionId;
                state.orderId = action.payload.orderId;

            })
            .addCase(createOrder.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.payload ?? action.error.message ?? 'An unknown error occurred';
            })
            .addCase(verifyOrder.pending, (state) => {
                state.error = null;
                state.status = 'processing';
            })
            .addCase(verifyOrder.fulfilled, (state, action: PayloadAction<VerifyOrderResponseType>) => {
                state.status = action.payload.currentOrderStatus;
            })
            .addCase(verifyOrder.rejected, (state, action) => {
                state.status = 'pending';
                state.error = action.payload ?? action.error.message ?? 'An unknown error occurred';
            })
    }
})

export const { 
    setStatus, 
    resetSession, 
    clearPaymentError, 
    selectPaymentMethod,  
    setOtpExpiresAt,
    setPaymentError
} = paymentSlice.actions;
export const paymentReducer = paymentSlice.reducer;

/**
 * Selects the payment method currently chosen on the checkout payment step.
 * @param state - The Redux root state containing the payment slice
 * @returns The selected payment method, or null when none has been chosen
 */
export const selectSelectedPaymentMethod = (state: { payment: PaymentState }): PaymentMethod | null =>
    state.payment.method;