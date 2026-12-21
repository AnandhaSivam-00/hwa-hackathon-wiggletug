import { createEntityAdapter, createSlice, PayloadAction } from '@reduxjs/toolkit'
import { RootState } from '@/lib/store';
import type { CartItem } from '@/lib/types';

// Normalizing the cart state
const cartAdapter = createEntityAdapter<CartItem>();

const initialState = cartAdapter.getInitialState();

export const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        addToCart: cartAdapter.addOne,
        removeFromCart: cartAdapter.removeOne,
        updateItemCount: (state, action: PayloadAction<{ id: string, price: number, action: 'add' | 'remove' }>) => {
            const { id, action: itemAction } = action.payload;
            const item = state.entities[action.payload.id];
            if(item) {
                if(itemAction === 'add') {
                    item.itemCount += 1;
                } 
                else {
                    if(item.itemCount <= 1) {
                        return cartAdapter.removeOne(state, id);
                    }
                    else {
                        item.itemCount -= 1;
                    }
                }
            }
            
        },
        clearCart: cartAdapter.removeAll,
    }
})

export const { addToCart, removeFromCart, updateItemCount, clearCart } = cartSlice.actions;
export const cartReducer = cartSlice.reducer;
export const cartSelectors = cartAdapter.getSelectors((state: RootState) => state.cart);