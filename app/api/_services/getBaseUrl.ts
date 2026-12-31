export const getCashfreeBaseUrl = () => {
    if(process.env.NEXT_PUBLIC_CASHFREE_MODE === "production") {
        return "https://api.cashfree.com/pg";
    }
    return "https://sandbox.cashfree.com/pg";
};