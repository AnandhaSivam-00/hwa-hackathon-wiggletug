import { NextRequest, NextResponse } from "next/server";
import { getCashfreeBaseUrl } from "@/app/api/_services/getBaseUrl";
import { PaymentStatus } from "@/lib/types";

export async function GET(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
): Promise<NextResponse> {
    try {
        const { id: orderId } = await params;
        
        if(!orderId) {
            return NextResponse.json({
                type: 'api_error',
                error: 'Order ID is required'
            }, { status: 400 });
        }
        
        const result = await fetch(`${getCashfreeBaseUrl()}/pg/orders/${orderId}`, {
            method: 'GET',
            headers: {
                "x-client-id": process.env.CASHFREE_APP_ID!,
                "x-client-secret": process.env.CASHFREE_SECRET_KEY!,
                "x-api-version": "2026-01-01",
                'Content-Type': 'application/json'
            }
        })

        if(!result.ok) {
            const errorData = await result.json();
            console.error('Cashfree get orders failed:', result.status, errorData);

            return NextResponse.json({ 
                type: errorData.type,
                error: 'Failed to get orders',
            }, { status: 500 });
        }

        const data = await result.json();

        // Checking if the order is getting paid or not
        let orderStatus: PaymentStatus = 'processing';
        if(data.order_status === 'ACTIVE' || data.order_status === 'TERMINATION_REQUESTED') {
            orderStatus = 'pending'
        }
        else if(data.order_status === 'PAID') {
            orderStatus = 'paid'
        }
        else if(data.order_status === 'EXPIRED' || data.order_status === 'TERMINATED') {
            orderStatus = 'failed'
        }
        else {
            orderStatus = 'idle'
        }

        return NextResponse.json({
            cfOrderId: data.cf_order_id,
            currentOrderStatus: data.order_status,
            orderExpiredAt: data.order_expiry_time
        });
    }
    catch(error: unknown) {
        return NextResponse.json({
            type: 'api_error',
            error: 'Internal Server Error' 
        }, { status: 500 });
    }
}