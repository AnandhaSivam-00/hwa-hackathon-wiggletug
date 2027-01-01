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

        const { 
            billingAddress, 
            shippingAddress, 
            sameAsBilling, 
            promo 
        } = checkout;

        // Uses the billing address when marked as same, otherwise the saved shipping address
        const shippingSource = sameAsBilling ? billingAddress : shippingAddress ?? billingAddress;

        const resolvedShippingAddress = {
            country: shippingSource.country ?? billingAddress.country,
            firstName: shippingSource.firstName,
            lastName: shippingSource.lastName,
            address: shippingSource.address,
            city: shippingSource.city,
            state: shippingSource.state,
            zipCode: shippingSource.zipCode,
            ...(shippingSource.phoneNumber ? { phoneNumber: shippingSource.phoneNumber } : {}),
            ...(shippingSource.email ? { email: shippingSource.email } : {}),
        };

        return {
            cartItems: cartItems.map((item) => ({
                id: item.id,
                quantity: item.quantity,
            })),
            contactInfo: {
                name: `${billingAddress.firstName} ${billingAddress.lastName}`,
                phoneNumber: billingAddress.phoneNumber,
                email: billingAddress.email,
            },
            billingAddress: {
                address: billingAddress.address,
                city: billingAddress.city,
                state: billingAddress.state,
                zipCode: billingAddress.zipCode,
                country: billingAddress.country,
            },
            shippingAddress: resolvedShippingAddress,
            ...(promo.code ? { promo: { code: promo.code } } : {}),
        };
    }
);