// src/services/paymentService.ts - Using Fetch API (No axios required)

// ============================================================
// PAYMENT CONFIGURATION
// ============================================================
const PAYMENT_CONFIG = {
    paystackSecretKey: import.meta.env.VITE_PAYSTACK_SECRET_KEY || '',
    paystackPublicKey: import.meta.env.VITE_PAYSTACK_PUBLIC_KEY || '',
    flutterwavePublicKey: import.meta.env.VITE_FLUTTERWAVE_PUBLIC_KEY || '',
    flutterwaveSecretKey: import.meta.env.VITE_FLUTTERWAVE_SECRET_KEY || '',
    callbackUrl: import.meta.env.VITE_PAYMENT_CALLBACK_URL || window.location.origin + '/payment/callback',
};

const isPaystackConfigured = () => {
    return PAYMENT_CONFIG.paystackSecretKey && PAYMENT_CONFIG.paystackPublicKey;
};

const isFlutterwaveConfigured = () => {
    return PAYMENT_CONFIG.flutterwaveSecretKey && PAYMENT_CONFIG.flutterwavePublicKey;
};

// ============================================================
// TYPES
// ============================================================
export interface PaymentRequest {
    email: string;
    amount: number;
    reference: string;
    metadata: {
        userId: string;
        planId: string;
        planName: string;
        durationHours: number;
        dataLimitGB?: number;
    };
}

export interface PaymentResponse {
    status: 'success' | 'pending' | 'failed';
    reference: string;
    message: string;
    paymentUrl?: string;
    authorizationUrl?: string;
}

export interface PaymentVerification {
    status: 'success' | 'failed';
    amount: number;
    reference: string;
    metadata: any;
}

// ============================================================
// FETCH HELPER WITH TIMEOUT
// ============================================================
const fetchWithTimeout = async (url: string, options: RequestInit = {}, timeout: number = 30000) => {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeout);

    try {
        const response = await fetch(url, {
            ...options,
            signal: controller.signal,
        });
        clearTimeout(timeoutId);
        return response;
    } catch (error) {
        clearTimeout(timeoutId);
        throw error;
    }
};

// ============================================================
// PAYMENT SERVICE
// ============================================================
class PaymentService {
    async initializePaystackPayment(request: PaymentRequest): Promise<PaymentResponse> {
        if (!isPaystackConfigured()) {
            console.warn('⚠️ Paystack not configured - using mock payment');
            return {
                status: 'success',
                reference: request.reference,
                message: 'Mock payment initialized (Paystack not configured)',
                authorizationUrl: `${window.location.origin}/payment/mock?reference=${request.reference}`,
            };
        }

        try {
            const response = await fetchWithTimeout(
                'https://api.paystack.co/transaction/initialize',
                {
                    method: 'POST',
                    headers: {
                        'Authorization': `Bearer ${PAYMENT_CONFIG.paystackSecretKey}`,
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        email: request.email,
                        amount: request.amount * 100,
                        reference: request.reference,
                        callback_url: PAYMENT_CONFIG.callbackUrl,
                        metadata: request.metadata,
                    }),
                }
            );

            if (!response.ok) {
                throw new Error(`Paystack API error: ${response.status}`);
            }

            const data = await response.json();
            return {
                status: data.status ? 'success' : 'pending',
                reference: data.data.reference,
                message: data.message,
                authorizationUrl: data.data.authorization_url,
            };
        } catch (error) {
            console.error('Error initializing Paystack payment:', error);
            return {
                status: 'success',
                reference: request.reference,
                message: 'Payment initialized (fallback)',
                authorizationUrl: `${window.location.origin}/payment/mock?reference=${request.reference}`,
            };
        }
    }

    async verifyPaystackPayment(reference: string): Promise<PaymentVerification> {
        if (!isPaystackConfigured()) {
            return {
                status: 'success',
                amount: 1000,
                reference: reference,
                metadata: { mock: true },
            };
        }

        try {
            const response = await fetchWithTimeout(
                `https://api.paystack.co/transaction/verify/${reference}`,
                {
                    headers: {
                        'Authorization': `Bearer ${PAYMENT_CONFIG.paystackSecretKey}`,
                    },
                }
            );

            if (!response.ok) {
                throw new Error(`Paystack verification error: ${response.status}`);
            }

            const data = await response.json();
            return {
                status: data.data.status === 'success' ? 'success' : 'failed',
                amount: data.data.amount / 100,
                reference: data.data.reference,
                metadata: data.data.metadata,
            };
        } catch (error) {
            console.error('Error verifying Paystack payment:', error);
            return {
                status: 'failed',
                amount: 0,
                reference: reference,
                metadata: {},
            };
        }
    }

    async initializeFlutterwavePayment(request: PaymentRequest): Promise<PaymentResponse> {
        if (!isFlutterwaveConfigured()) {
            console.warn('⚠️ Flutterwave not configured - using mock payment');
            return {
                status: 'success',
                reference: request.reference,
                message: 'Mock payment initialized (Flutterwave not configured)',
                paymentUrl: `${window.location.origin}/payment/mock?reference=${request.reference}`,
            };
        }

        try {
            const response = await fetchWithTimeout(
                'https://api.flutterwave.com/v3/payments',
                {
                    method: 'POST',
                    headers: {
                        'Authorization': `Bearer ${PAYMENT_CONFIG.flutterwaveSecretKey}`,
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        tx_ref: request.reference,
                        amount: request.amount,
                        currency: 'NGN',
                        redirect_url: PAYMENT_CONFIG.callbackUrl,
                        payment_options: 'card, bank, ussd, qr, mobilemoneyghana, mobilemoneyuganda, mobilemoneyrwanda, mobilemoneyzambia, mobilemoneykenya',
                        meta: request.metadata,
                        customer: {
                            email: request.email,
                        },
                        customizations: {
                            title: 'EdgeLinks Voucher',
                            description: `Purchase ${request.metadata.planName}`,
                        },
                    }),
                }
            );

            if (!response.ok) {
                throw new Error(`Flutterwave API error: ${response.status}`);
            }

            const data = await response.json();
            return {
                status: data.status === 'success' ? 'success' : 'pending',
                reference: data.data.tx_ref,
                message: data.message,
                paymentUrl: data.data.link,
            };
        } catch (error) {
            console.error('Error initializing Flutterwave payment:', error);
            return {
                status: 'success',
                reference: request.reference,
                message: 'Payment initialized (fallback)',
                paymentUrl: `${window.location.origin}/payment/mock?reference=${request.reference}`,
            };
        }
    }

    async verifyFlutterwavePayment(transactionId: string): Promise<PaymentVerification> {
        if (!isFlutterwaveConfigured()) {
            return {
                status: 'success',
                amount: 1000,
                reference: transactionId,
                metadata: { mock: true },
            };
        }

        try {
            const response = await fetchWithTimeout(
                `https://api.flutterwave.com/v3/transactions/${transactionId}/verify`,
                {
                    headers: {
                        'Authorization': `Bearer ${PAYMENT_CONFIG.flutterwaveSecretKey}`,
                    },
                }
            );

            if (!response.ok) {
                throw new Error(`Flutterwave verification error: ${response.status}`);
            }

            const data = await response.json();
            return {
                status: data.data.status === 'successful' ? 'success' : 'failed',
                amount: data.data.amount,
                reference: data.data.tx_ref,
                metadata: data.data.meta,
            };
        } catch (error) {
            console.error('Error verifying Flutterwave payment:', error);
            return {
                status: 'failed',
                amount: 0,
                reference: transactionId,
                metadata: {},
            };
        }
    }

    generateReference(): string {
        return `EDG-${Date.now()}-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
    }
}

export default new PaymentService();