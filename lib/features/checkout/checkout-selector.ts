import { createSelector } from "@reduxjs/toolkit";

import type { RootState } from "@/lib/store";
import type { CheckoutRequestType } from "@/lib/types";
import { cartSelectors } from "@/lib/features/cart/cart-slice";

/**
 * Builds the order-creation request payload from the cart and checkout slices.
 * @returns The checkout payload, or null when the cart is empty
 */
export const selectCheckoutPayload = createSelector(
    [
        (state: RootState) => cartSelectors.selectAll(state),
        (state: RootState) => state.checkout,
    ],
    (cartItems, checkout): CheckoutRequestType | null => {
        if(cartItems.length === 0) {
            return null;
        }

        const { billingAddress, shippingAddress, sameAsShipping, promo } = checkout;

        return {
            cartItems: cartItems.map((item) => ({
                id: item.id,
                quantity: item.quantity,
            })),
            contactInfo: {
                name: `${billingAddress.firstName} ${billingAddress.lastName}`,
                phoneNumber: billingAddress.phoneNumber,
                ...(billingAddress.email ? { email: billingAddress.email } : {}),
            },
            billingAddress: {
                address: billingAddress.address,
                city: billingAddress.city,
                state: billingAddress.state,
                zipCode: billingAddress.zipCode,
                country: billingAddress.country,
            },
            ...(!sameAsShipping && shippingAddress ? { shippingAddress } : {}),
            ...(promo.code ? { promo: { code: promo.code } } : {}),
        };
    }
);