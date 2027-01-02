import type { StaticImageData } from 'next/image'
import type { CheckoutPaymentMethod } from "@/lib/types";

import paymentMethodCard1 from '@/app/_assets/payment-methods/payment-method-card-1.svg'
import paymentMethodCard2 from '@/app/_assets/payment-methods/payment-method-card-2.svg'
import paymentMethodCard3 from '@/app/_assets/payment-methods/payment-method-card-3.svg'
import paymentMethodCard4 from '@/app/_assets/payment-methods/payment-method-card-4.svg'
import paymentMethodCard5 from '@/app/_assets/payment-methods/payment-method-card-5.svg'
import paymentMethodCard6 from '@/app/_assets/payment-methods/payment-method-card-6.svg'

/** Discount and promo related data */
export const PROMO_CODES: Record<string, number> = {
    GOODBOY10: 0.1,
    HAPPY10: 0.1,
};

/**
 * Billing related data
 */

/** States offered in the billing state dropdown. */
export const ADDRESS_STATES = ['Tamilnadu', 'Keralam', 'Pondicherry'] as const
export const ADDRESS_COUNTRY = 'India'

/** Billing state values accepted by the checkout address form. */
export type AddressState = (typeof ADDRESS_STATES)[number]

export const PAYMENT_METHODS: Record<CheckoutPaymentMethod, { 
    heading: string; 
    description: string;
    hint: string;
    image: StaticImageData;
}> = {
    'credit-card': {
        heading: 'Credit Card',
        description: 'Pay with a domestic or international credit card',
        hint: "Pay with credit card",
        image: paymentMethodCard1,
    },
    'debit-card': {
        heading: 'Debit Card',
        description: 'Pay directly from your bank account with a debit card',
        hint: "Pay with debit card",
        image: paymentMethodCard2,
    },
    'upi-id': {
        heading: 'UPI ID',
        description: 'Enter your UPI ID and approve the collect request in your UPI app.',
        hint: 'UPI id with approve the request in your app',
        image: paymentMethodCard3,
    },
    'upi-qr': {
        heading: 'UPI QR',
        description: 'Scan the secure QR code with any UPI app to complete the payment.',
        hint: "Scan the QR code with any UPI app to pay",
        image: paymentMethodCard4,
    },
    'upi-mobile': {
        heading: 'Mobile UPI Apps',
        description: 'Open your preferred UPI app to approve the payment.',
        hint: "Pay through the mobile apps",
        image: paymentMethodCard5,
    },
    'netbanking': {
        heading: 'Net Banking',
        description: 'Log in to your bank and pay (supported banks only)',
        hint: "Log in to your bank and pay",
        image: paymentMethodCard6,
    },
}

export interface NetBankingBank {
    displayName: string
    code: string
    netbankingName: string
}

/** Official Cashfree netbanking bank list from the Element appendix. */
export const NET_BANKING_BANKS: readonly NetBankingBank[] = [
    { displayName: 'AU Small Finance Bank', code: '3087', netbankingName: 'AUBLR' },
    { displayName: 'Airtel Payments Bank', code: '3123', netbankingName: 'AIRPR' },
    { displayName: 'Andhra Pragathi Grameena Bank', code: '3094', netbankingName: 'APGBR' },
    { displayName: 'Axis Bank', code: '3003', netbankingName: 'UTIBR' },
    { displayName: 'Axis Bank - Corporate', code: '3071', netbankingName: 'UTIBC' },
    { displayName: 'Bandhan Bank - Retail Banking', code: '3088', netbankingName: 'BDBLR' },
    { displayName: 'Bandhan Bank - Corporate Banking', code: '3079', netbankingName: 'BDBLC' },
    { displayName: 'Bank of Bahrain and Kuwait', code: '3095', netbankingName: 'BBKMR' },
    { displayName: 'Bank of Baroda - Corporate', code: '3060', netbankingName: 'BARBC' },
    { displayName: 'Bank of Baroda - Retail Banking', code: '3005', netbankingName: 'BARBR' },
    { displayName: 'Bank of India', code: '3006', netbankingName: 'BKIDR' },
    { displayName: 'Bank of India - Corporate', code: '3061', netbankingName: 'BKIDC' },
    { displayName: 'Bank of Maharashtra', code: '3007', netbankingName: 'MAHBR' },
    { displayName: 'Barclays Corporate - Corporate Banking', code: '3080', netbankingName: 'BARCC' },
    { displayName: 'Bassien Catholic Co-operative Bank', code: '3096', netbankingName: 'BACBC' },
    { displayName: 'CSB Bank Limited', code: '3010', netbankingName: 'CSBKR' },
    { displayName: 'Canara Bank', code: '3009', netbankingName: 'CNRBR' },
    { displayName: 'Capital Small Finance Bank', code: '3098', netbankingName: 'CLBLR' },
    { displayName: 'Central Bank of India', code: '3011', netbankingName: 'CBINR' },
    { displayName: 'City Union Bank', code: '3012', netbankingName: 'CIUBR' },
    { displayName: 'City Union Bank - Corporate', code: '3083', netbankingName: 'CIUBC' },
    { displayName: 'Cosmos Bank', code: '3097', netbankingName: 'COSBR' },
    { displayName: 'DBS Bank Ltd', code: '3017', netbankingName: 'DBSSR' },
    { displayName: 'DCB Bank - Corporate', code: '3062', netbankingName: 'DCBLC' },
    { displayName: 'DCB Bank - Personal', code: '3018', netbankingName: 'DCBLR' },
    { displayName: 'Deutsche Bank', code: '3016', netbankingName: 'DEUTR' },
    { displayName: 'Dhanlaxmi Bank', code: '3019', netbankingName: 'DLXBR' },
    { displayName: 'Dhanlaxmi Bank - Corporate', code: '3072', netbankingName: 'DLXBC' },
    { displayName: 'ESAF Small Finance Bank', code: '3100', netbankingName: 'ESMFR' },
    { displayName: 'Equitas Small Finance Bank', code: '3076', netbankingName: 'ESFBR' },
    { displayName: 'Federal Bank', code: '3020', netbankingName: 'FDRLR' },
    { displayName: 'Fincare Bank', code: '3101', netbankingName: 'FSFBR' },
    { displayName: 'Gujarat State Co-operative Bank Limited', code: '3091', netbankingName: 'GSCBR' },
    { displayName: 'HDFC Bank', code: '3021', netbankingName: 'HDFCR' },
    { displayName: 'HDFC Bank - Corporate', code: '3084', netbankingName: 'HDFCC' },
    { displayName: 'HSBC Retail NetBanking', code: '3092', netbankingName: 'HSBCR' },
    { displayName: 'ICICI Bank', code: '3022', netbankingName: 'ICICR' },
    { displayName: 'ICICI Bank - Corporate NetBanking', code: '3073', netbankingName: 'ICICC' },
    { displayName: 'IDBI Bank', code: '3023', netbankingName: 'IBKLR' },
    { displayName: 'IDFC FIRST Bank', code: '3024', netbankingName: 'IDFBR' },
    { displayName: 'Indian Bank', code: '3026', netbankingName: 'IDIBR' },
    { displayName: 'Indian Overseas Bank', code: '3027', netbankingName: 'IOBAR' },
    { displayName: 'Indian Overseas Bank - Corporate', code: '3081', netbankingName: 'IOBAC' },
    { displayName: 'IndusInd Bank', code: '3028', netbankingName: 'INDBR' },
    { displayName: 'Jammu and Kashmir Bank', code: '3029', netbankingName: 'JAKAR' },
    { displayName: 'Jana Small Finance Bank', code: '3102', netbankingName: 'JSFBR' },
    { displayName: 'Janata Sahakari Bank Ltd Pune', code: '3104', netbankingName: 'JSBPR' },
    { displayName: 'Jio Payments Bank', code: '3103', netbankingName: 'JIOPR' },
    { displayName: 'Kalyan Janata Sahakari Bank', code: '3105', netbankingName: 'KJSBR' },
    { displayName: 'Karnataka Bank Ltd', code: '3030', netbankingName: 'KARBR' },
    { displayName: 'Karnataka Gramin Bank', code: '3113', netbankingName: 'PKGBR' },
    { displayName: 'Karnataka Vikas Grameena Bank', code: '3107', netbankingName: 'KVGBR' },
    { displayName: 'Karur Vysya Bank', code: '3031', netbankingName: 'KVBLR' },
    { displayName: 'Kotak Mahindra Bank', code: '3032', netbankingName: 'KKBKR' },
    { displayName: 'Lakshmi Vilas Bank - Corporate', code: '3064', netbankingName: 'LAVBC' },
    { displayName: 'Lakshmi Vilas Bank - Retail NetBanking', code: '3033', netbankingName: 'LAVBR' },
    { displayName: 'Maharashtra Gramin Bank', code: '3108', netbankingName: 'MAHGR' },
    { displayName: 'Mehsana Urban Co-operative Bank', code: '3109', netbankingName: 'MSNUR' },
    { displayName: 'NKGSB Co-operative Bank', code: '3111', netbankingName: 'NKGSR' },
    { displayName: 'North East Small Finance Bank Ltd', code: '3110', netbankingName: 'NESFR' },
    { displayName: 'Nutan Nagarik Sahakari Bank Limited', code: '3112', netbankingName: 'NNSBR' },
    { displayName: 'Punjab & Sind Bank', code: '3037', netbankingName: 'PSIBR' },
    { displayName: 'Punjab National Bank - Corporate', code: '3065', netbankingName: 'PUNBC' },
    { displayName: 'Punjab National Bank - Retail Banking', code: '3038', netbankingName: 'PUNBR' },
    { displayName: 'RBL Bank', code: '3039', netbankingName: 'RATNR' },
    { displayName: 'RBL Bank - Corporate Banking', code: '3114', netbankingName: 'RATNC' },
    { displayName: 'SBM Bank India', code: '3115', netbankingName: 'STCBR' },
    { displayName: 'Saraswat Bank', code: '3040', netbankingName: 'SRCBR' },
    { displayName: 'Shamrao Vithal Bank - Corporate', code: '3075', netbankingName: 'SVCBC' },
    { displayName: 'Shamrao Vithal Co-operative Bank', code: '3041', netbankingName: 'SVCBR' },
    { displayName: 'Shivalik Bank', code: '3086', netbankingName: 'SMCBR' },
    { displayName: 'South Indian Bank', code: '3042', netbankingName: 'SIBLR' },
    { displayName: 'Standard Chartered Bank', code: '3043', netbankingName: 'SCBLR' },
    { displayName: 'State Bank of India', code: '3044', netbankingName: 'SBINR' },
    { displayName: 'State Bank of India - Corporate', code: '3066', netbankingName: 'SBINC' },
    { displayName: 'Suryoday Small Finance Bank', code: '3116', netbankingName: 'SURYR' },
    { displayName: 'TJSB Bank', code: '3119', netbankingName: 'TJSBR' },
    { displayName: 'Tamil Nadu State Co-operative Bank', code: '3051', netbankingName: 'TNSCR' },
    { displayName: 'Tamilnad Mercantile Bank Ltd', code: '3052', netbankingName: 'TMBLR' },
    { displayName: 'Thane Bharat Sahakari Bank Ltd', code: '3118', netbankingName: 'TBSBR' },
    { displayName: 'The Kalupur Commercial Co-operative Bank', code: '3106', netbankingName: 'KCCBR' },
    { displayName: "The Surat People's Co-operative Bank Limited", code: '3090', netbankingName: 'SPCBR' },
    { displayName: 'The Sutex Co-operative Bank Ltd', code: '3117', netbankingName: 'SUTBR' },
    { displayName: 'UCO Bank', code: '3054', netbankingName: 'UCBAR' },
    { displayName: 'UCO Bank - Corporate', code: '3122', netbankingName: 'UCBAC' },
    { displayName: 'Union Bank of India', code: '3055', netbankingName: 'UBINR' },
    { displayName: 'Union Bank of India - Corporate', code: '3067', netbankingName: 'UBINC' },
    { displayName: 'Utkarsh Small Finance Bank', code: '3089', netbankingName: 'UTKSR' },
    { displayName: 'Varachha Co-operative Bank Limited', code: '3120', netbankingName: 'VARAR' },
    { displayName: 'Yes Bank - Corporate', code: '3077', netbankingName: 'YESBC' },
    { displayName: 'Yes Bank Ltd', code: '3058', netbankingName: 'YESBR' },
    { displayName: 'Zoroastrian Co-operative Bank Ltd', code: '3121', netbankingName: 'ZCBLR' },
] as const

/** Short bank list shown as quick-pick chips above the full searchable list. */
export const POPULAR_NET_BANKING_NAMES = [
    'HDFCR',
    'ICICR',
    'SBINR',
    'UTIBR',
    'KKBKR',
    'PUNBR',
] as const

/** Popular banks resolved from the official Cashfree bank list. */
export const POPULAR_NET_BANKING_BANKS: readonly NetBankingBank[] = POPULAR_NET_BANKING_NAMES
    .map((name) => NET_BANKING_BANKS.find((bank) => bank.netbankingName === name))
    .filter((bank): bank is NetBankingBank => Boolean(bank))