import { NextRequest, NextResponse } from "next/server";

export function proxy(request: NextRequest) {
    if(
        !process.env.CASHFREE_APP_ID ||
        !process.env.CASHFREE_SECRET_KEY
    ) {
        return NextResponse.json({ 
            type: 'api_error',
            error: 'Credentials not configured' 
        }, { status: 500 });
    }

    return NextResponse.next();
}

export const config = {
    matcher: '/api/:path*'
}