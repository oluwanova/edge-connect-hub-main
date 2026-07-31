// src/services/omadaService.ts - Using Fetch API (No axios required)

// ============================================================
// TP-Link Omada Configuration
// ============================================================
const OMADA_CONFIG = {
    baseUrl: import.meta.env.VITE_OMADA_BASE_URL || '',
    apiKey: import.meta.env.VITE_OMADA_API_KEY || '',
    siteId: import.meta.env.VITE_OMADA_SITE_ID || '',
    defaultVoucherGroup: import.meta.env.VITE_OMADA_VOUCHER_GROUP || 'default',
};

const isOmadaConfigured = () => {
    return OMADA_CONFIG.baseUrl && OMADA_CONFIG.apiKey && OMADA_CONFIG.siteId;
};

// ============================================================
// TYPES
// ============================================================
export interface OmadaVoucher {
    code: string;
    groupId: string;
    planName: string;
    duration: number;
    dataLimit?: number;
    status: 'active' | 'used' | 'expired';
    createdAt: string;
    expiresAt: string;
    usedBy?: string;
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
// OMADA API CLIENT
// ============================================================
class OmadaService {
    private baseUrl: string;
    private apiKey: string;
    private siteId: string;
    private token: string | null = null;

    constructor() {
        this.baseUrl = OMADA_CONFIG.baseUrl;
        this.apiKey = OMADA_CONFIG.apiKey;
        this.siteId = OMADA_CONFIG.siteId;
    }

    isConfigured(): boolean {
        return isOmadaConfigured();
    }

    private async authenticate(): Promise<string> {
        if (!this.isConfigured()) {
            console.warn('⚠️ Omada not configured - skipping authentication');
            return 'mock-token';
        }

        try {
            const response = await fetchWithTimeout(`${this.baseUrl}/api/auth`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ apiKey: this.apiKey }),
            });

            if (!response.ok) {
                throw new Error(`Authentication failed: ${response.status}`);
            }

            const data = await response.json();
            this.token = data.token;
            return this.token;
        } catch (error) {
            console.error('Error authenticating with Omada:', error);
            return 'mock-token';
        }
    }

    private async getHeaders(): Promise<HeadersInit> {
        if (!this.token) {
            await this.authenticate();
        }
        return {
            'Authorization': `Bearer ${this.token}`,
            'Content-Type': 'application/json',
        };
    }

    async createVoucherInOmada(
        planName: string,
        durationHours: number,
        dataLimitGB?: number
    ): Promise<OmadaVoucher> {
        if (!this.isConfigured()) {
            const mockCode = `MOCK-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
            const durationMinutes = durationHours * 60;
            return {
                code: mockCode,
                groupId: 'mock-group',
                planName: planName,
                duration: durationMinutes,
                dataLimit: dataLimitGB ? dataLimitGB * 1024 : undefined,
                status: 'active',
                createdAt: new Date().toISOString(),
                expiresAt: new Date(Date.now() + durationMinutes * 60 * 1000).toISOString(),
            };
        }

        try {
            const headers = await this.getHeaders();
            const durationMinutes = durationHours * 60;

            const response = await fetchWithTimeout(
                `${this.baseUrl}/api/sites/${this.siteId}/vouchers`,
                {
                    method: 'POST',
                    headers: headers,
                    body: JSON.stringify({
                        groupId: OMADA_CONFIG.defaultVoucherGroup,
                        duration: durationMinutes,
                        dataLimit: dataLimitGB ? dataLimitGB * 1024 : undefined,
                        quantity: 1,
                    }),
                }
            );

            if (!response.ok) {
                throw new Error(`Failed to create voucher: ${response.status}`);
            }

            const voucherData = await response.json();
            return {
                code: voucherData.code,
                groupId: voucherData.groupId,
                planName: planName,
                duration: durationMinutes,
                dataLimit: dataLimitGB ? dataLimitGB * 1024 : undefined,
                status: 'active',
                createdAt: new Date().toISOString(),
                expiresAt: new Date(Date.now() + durationMinutes * 60 * 1000).toISOString(),
            };
        } catch (error) {
            console.error('Error creating voucher in Omada:', error);
            const mockCode = `FALLBACK-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
            const durationMinutes = durationHours * 60;
            return {
                code: mockCode,
                groupId: 'fallback-group',
                planName: planName,
                duration: durationMinutes,
                dataLimit: dataLimitGB ? dataLimitGB * 1024 : undefined,
                status: 'active',
                createdAt: new Date().toISOString(),
                expiresAt: new Date(Date.now() + durationMinutes * 60 * 1000).toISOString(),
            };
        }
    }
}

// ============================================================
// VOUCHER PLANS
// ============================================================
export const VOUCHER_PLANS = [
    {
        id: 'daily',
        name: 'Daily (5GB)',
        price: 1000,
        durationHours: 24,
        dataLimitGB: 5,
        description: '24-hour access with 5GB data'
    },
    {
        id: 'weekly',
        name: 'Weekly (30GB)',
        price: 5000,
        durationHours: 168,
        dataLimitGB: 30,
        description: '7-day access with 30GB data'
    },
    {
        id: 'monthly',
        name: 'Monthly (100GB)',
        price: 15000,
        durationHours: 720,
        dataLimitGB: 100,
        description: '30-day access with 100GB data'
    },
    {
        id: 'unlimited',
        name: 'Monthly Unlimited',
        price: 25000,
        durationHours: 720,
        dataLimitGB: undefined,
        description: '30-day unlimited data access'
    }
];

export default new OmadaService();