export type ReferralStatus = 'pending' | 'registered' | 'converted';
export type ReferralSource = 'whatsapp' | 'email' | 'sms' | 'qr' | 'direct';

export interface Referral {
    id: string;
    referrer_id: string;
    referrer_name: string;
    referral_code: string;
    referred_id: string;
    referred_name: string;
    source: ReferralSource;
    status: ReferralStatus;
    registered_at: any;
    converted_at?: any;
    reward_amount: number;
    reward_paid: boolean;
    paid_at?: any;
    created_at: any;
}

export interface ReferralStats {
    totalReferrals: number;
    registeredCount: number;
    convertedCount: number;
    conversionRate: number;
    pendingRewards: number;
    totalRewardsEarned: number;
}

export interface ReferralLeaderboardEntry {
    name: string;
    referralCode: string;
    totalReferrals: number;
    convertedCount: number;
    conversionRate: number;
}