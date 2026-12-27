import { RootState } from "@/lib/store";
import { createSelector } from "@reduxjs/toolkit";
import { cartSelectors } from "./cart-slice";

export const selectSubTotal = (state: RootState) => {
    return cartSelectors.selectAll(state).reduce((acc, item) => acc + item.price * item.quantity, 0);
}

export const selectTotals = createSelector(selectSubTotal, (state: RootState) => state.checkout.promo, (subtotal, promo) => {
    const discount = Math.round(subtotal * promo.rate);
    const taxes = Math.round((subtotal - discount) * 0.18); // GST 18%
    return {
        subtotal,
        discount,
        taxes,
        total: subtotal - discount + taxes,
    }
});