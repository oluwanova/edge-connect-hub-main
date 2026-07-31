// ============================================================
// APPLICATION CONSTANTS
// ============================================================

export const APP_NAME = 'Edgelinks';
export const APP_URL = 'https://edgelinks.ng';

// ============================================================
// SUPPORT CONTACTS
// ============================================================
export const SUPPORT = {
    EMAIL: 'support@edgelinks.ng',
    PHONE: '+2348103141322',
    WHATSAPP: '+2348103141322',
    INVESTOR_EMAILS: ['edgelinks@gmail.com', 'sobosamuel@edgelinks.biz']
};

// ============================================================
// ADMIN EMAILS (from admin-emails.ts)
// ============================================================
export const ADMIN_EMAILS = [
    'edgelinks@gmail.com',
    'sobosamuel@edgelinks.biz'
];

// ============================================================
// FIREBASE COLLECTIONS
// ============================================================
export const COLLECTIONS = {
    USERS: 'users',
    TENANTS: 'tenants',
    CHAMPIONS: 'champions',
    CARETAKERS: 'caretakers',
    LANDLORDS: 'landlords',
    HOSTELS: 'hostels',
    LOCATIONS: 'locations',
    REFERRALS: 'referrals',
    INVESTORS: 'investors',
    ANNOUNCEMENTS: 'announcements',
    HOSTEL_UPDATES: 'hostel_updates'
} as const;

// ============================================================
// SUBSCRIPTION PRICES
// ============================================================
export const SUBSCRIPTION_PRICES = {
    LITE: 10000,
    PRO: 15000,
    MAX: 20000
} as const;

// ============================================================
// CAMPAIGN DEFAULTS
// ============================================================
export const CAMPAIGN = {
    DEFAULT_TARGET_SIGNUPS: 25,
    MIN_SIGNUPS_FOR_INSTALLATION: 18,
    READINESS_THRESHOLD: 75,
    DEPOSIT_AMOUNT: 2000
} as const;

// ============================================================
// LOCAL STORAGE KEYS
// ============================================================
export const STORAGE_KEYS = {
    THEME: 'edgelinks-theme',
    REFERRAL_CODE: 'edgelinks-ref',
    ONBOARDING_STATE: 'edgelinks-onboarding'
} as const;