import { createSlice, PayloadAction } from '@reduxjs/toolkit'

interface CartState {
    id: string;
    name: string;
    image: string;
    alt: string;
    price: number;
    isAttachement: boolean;
    itemCount: number;
}

const initialState: CartState[] = []

export const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        addToCart: (state, action) => {
            state.push({
                ...action.payload,
                itemCount: 1
            })
        },
        removeFromCart: (state, action: PayloadAction<string>) => {
            return state.filter(item => item.id !== action.payload)
        },
        updateItemCount: (state, action: PayloadAction<{ id: string, price: number, action: 'add' | 'remove' }>) => {
            const { id, price, action: itemAction } = action.payload;
            const item = state.find(item => item.id === id);
            if(item) {
                if(itemAction === 'add') {
                    item.price += price;
                    item.itemCount += 1;
                } 
                else {
                    if(item.itemCount <= 1) {
                        return state.filter(item => item.id !== id)
                    }
                    else {
                        item.price -= price;
                        item.itemCount -= 1;
                    }
                }
            }
            
        }
    }
})

export const { addToCart, removeFromCart, updateItemCount } = cartSlice.actions;
export const cartReducer = cartSlice.reducer;