/**
 * Creating a order using the cart items, promo code and customer details through Cashfree API
 */

import { NextResponse, NextRequest } from "next/server";
import { z } from "zod";
import { createHmac } from "node:crypto";

import { checkoutRequestSchema } from "@/lib/validations";
import { calculateCartSummary } from "@/lib/utils";

import { ADDRESS_COUNTRY, PROMO_CODES } from "@/data/checkout";
import { PRODUCTS } from "@/data/product";

import { getCashfreeBaseUrl } from "../../_services/getBaseUrl";

export async function POST(request: NextRequest): Promise<NextResponse> {
    try {
        const body = await request.json().catch(() => null);
        const parsed = checkoutRequestSchema.safeParse(body);

        if(!parsed.success) {
            return NextResponse.json({ 
                type: 'validation_error',
                errors: z.treeifyError(parsed.error),
            }, { status: 400 });
        }

        const { 
            cartItems, 
            contactInfo, 
            billingAddress,
            shippingAddress, 
            promo,  
            customerUid,
            customerBankDetails 
        } = parsed.data;

        let currentPriceAndQuantity: { price: number; quantity: number }[];
        const customerId = `cust_${createHmac('sha256', process.env.CASHFREE_APP_ID!)
            .update(contactInfo.phoneNumber.slice(-10))
            .digest('hex')
            .slice(0, 32)}`;

        try {
            currentPriceAndQuantity = cartItems.map((item) => {
                const currentProduct = PRODUCTS.find(p => p.id === item.id);

                if(!currentProduct) {
                    throw new Error("Product not found");
                }
                return {
                    price: currentProduct.price,
                    quantity: item.quantity
                };
            });
        }
        catch(error: unknown) {
            return NextResponse.json({ 
                type: 'not_found_error',
                error: error instanceof Error ? error.message : 'Product not found'
            }, { status: 404 });
        }


        const result = await fetch(`${getCashfreeBaseUrl()}/orders`, {
            method: 'POST',
            headers: {
                "x-client-id": process.env.CASHFREE_APP_ID!,
                "x-client-secret": process.env.CASHFREE_SECRET_KEY!,
                "x-api-version": "2026-01-01",
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                customer_details: {
                    customer_id: customerId,
                    customer_phone: contactInfo.phoneNumber,
                    customer_name: contactInfo.name,
                    ...(contactInfo.email && { customer_email: contactInfo.email }),
                    ...(customerUid && { customer_uid: customerUid }),
                },
                cart_details: {
                    customer_shipping_address: {
                        full_name: `${shippingAddress?.firstName} ${shippingAddress?.lastName}`,
                        country: shippingAddress?.country ?? ADDRESS_COUNTRY,
                        city: shippingAddress?.city,
                        state: shippingAddress?.state,
                        pincode: shippingAddress?.zipCode,
                        address_1: shippingAddress?.address
                    },
                    customer_billing_address: {
                        full_name: contactInfo.name,
                        country: billingAddress.country ?? ADDRESS_COUNTRY,
                        city: billingAddress.city,
                        state: billingAddress.state,
                        pincode: billingAddress.zipCode,
                        address_1: billingAddress.address
                    },
                    cart_items: cartItems.map(item => {
                        const currentProduct = PRODUCTS.find(p => p.id === item.id);

                        return {
                            item_id: item.id,
                            item_name: currentProduct?.name || "",
                            ...(currentProduct?.detail && { item_description: currentProduct.detail }),
                            item_original_unit_price: currentProduct?.price || 0,
                            item_quantity: item.quantity,
                            item_currency: "INR"
                        }
                    })
                },
                order_id: `order_${crypto.randomUUID()}`,
                order_amount: !promo ? calculateCartSummary(
                    currentPriceAndQuantity,
                    0
                ).total : calculateCartSummary(
                    currentPriceAndQuantity,
                    Number(PROMO_CODES[promo.code] ?? 0)
                ).total,
                order_currency: "INR",
                order_meta: {
                    return_url: "http://localhost:3000/shop/checkout/confirmed"
                },
                order_tags: {
                    ...(shippingAddress?.email ? { shipping_email: shippingAddress.email } : {}),
                    ...(shippingAddress?.phoneNumber ? { shipping_phone: shippingAddress.phoneNumber } : {}),
                },
                // order_expiry_time: "2025-10-15T10:30:00Z"
            })
        })

        if(!result.ok) {
            const errorData = await result.json();
            console.error('Cashfree create order failed:', result.status, errorData);

            return NextResponse.json({ 
                type: errorData.type,
                error: 'Failed to create order',
            }, { status: 500 });
        }

        const data = await result.json();
        return NextResponse.json({
            paymentSessionId: data.payment_session_id,
            orderId: data.order_id
        });
    }
    catch(error: unknown) {
        return NextResponse.json({
            type: 'api_error',
            error: 'Internal Server Error' 
        }, { status: 500 });
    }
}