import { CheckoutState } from "@/lib/types";

export const selectBillingAddress = (state: { checkout: CheckoutState }) =>
  state.checkout.sameAsShipping
    ? state.checkout.shippingAddress
    : state.checkout.billingAddress;