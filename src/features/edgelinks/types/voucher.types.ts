// src/features/edgelinks/types/voucher.types.ts

export interface Voucher {
    id: string;
    code: string;
    userId: string;
    userEmail: string;
    userName?: string;
    planId: string;
    planName: string;
    price: number;
    status: 'active' | 'used' | 'expired' | 'pending';
    purchasedAt?: any;
    expiresAt: any;
    usedBy?: {
        userId: string;
        userEmail: string;
        userName?: string;
        usedAt: any;
    };
    createdAt: any;
    updatedAt: any;
}

export interface VoucherPlan {
    id: string;
    name: string;
    price: number;
    durationMs: number;
    data: string;
    description: string;
}

export const VOUCHER_PLANS: VoucherPlan[] = [
    {
        id: '12hour',
        name: '12 Hours',
        price: 500,
        durationMs: 12 * 60 * 60 * 1000,
        data: '5GB',
        description: '12-hour access with 5GB data'
    },
    {
        id: '24hour',
        name: '24 Hours',
        price: 1000,
        durationMs: 24 * 60 * 60 * 1000,
        data: '5GB',
        description: '24-hour access with 5GB data'
    },
    {
        id: 'weekly',
        name: 'Weekly (7 days)',
        price: 5000,
        durationMs: 7 * 24 * 60 * 60 * 1000,
        data: '30GB',
        description: '7-day access with 30GB data'
    },
    {
        id: 'monthly',
        name: 'Monthly (30 days)',
        price: 15000,
        durationMs: 30 * 24 * 60 * 60 * 1000,
        data: '100GB',
        description: '30-day access with 100GB data'
    },
    {
        id: 'unlimited',
        name: 'Monthly Unlimited',
        price: 25000,
        durationMs: 30 * 24 * 60 * 60 * 1000,
        data: 'Unlimited',
        description: '30-day access with unlimited data'
    }
];

export interface VoucherStats {
    totalVouchers: number;
    activeVouchers: number;
    usedVouchers: number;
    expiredVouchers: number;
    byPlan: {
        planId: string;
        planName: string;
        active: number;
        used: number;
    }[];
}

export interface UserVoucher {
    id: string;
    voucherCode: string;
    planName: string;
    price: number;
    status: 'active' | 'used' | 'expired';
    purchasedAt: any;
    expiresAt: any;
    data: string;
}