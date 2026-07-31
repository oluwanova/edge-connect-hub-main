// Global type definitions for the entire application

// ============= ENVIRONMENT =============
declare global {
    interface ImportMetaEnv {
        readonly VITE_FIREBASE_API_KEY: string;
        readonly VITE_FIREBASE_AUTH_DOMAIN: string;
        readonly VITE_FIREBASE_PROJECT_ID: string;
        readonly VITE_FIREBASE_STORAGE_BUCKET: string;
        readonly VITE_FIREBASE_MESSAGING_SENDER_ID: string;
        readonly VITE_FIREBASE_APP_ID: string;
    }

    interface ImportMeta {
        readonly env: ImportMetaEnv;
    }
}

// ============= UTILITY TYPES =============
export type Timestamp = {
    seconds: number;
    nanoseconds: number;
};

export type Status = 'idle' | 'loading' | 'success' | 'error';

export type Option<T = string> = {
    label: string;
    value: T;
    disabled?: boolean;
};

// ============= COMMON =============
export interface Address {
    street?: string;
    city?: string;
    state?: string;
    country: string;
    postalCode?: string;
}

export interface Contact {
    name: string;
    phone: string;
    email?: string;
    relationship?: string;
}

// ============= RESPONSES =============
export interface ApiResponse<T = any> {
    success: boolean;
    data?: T;
    error?: string;
    message?: string;
}

// ============= PAGINATION =============
export interface PaginationParams {
    page: number;
    limit: number;
    orderBy?: string;
    orderDir?: 'asc' | 'desc';
}

export interface PaginatedResponse<T> {
    items: T[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
}

// ============= FILTERS =============
export interface DateRange {
    startDate: Date;
    endDate: Date;
}

export interface SearchParams {
    query: string;
    filters?: Record<string, any>;
}

// Export all feature types
export * from '../features/users/types/user.types';
export * from '../features/tenants/types/tenant.types';
export * from '../features/champions/types/champion.types';
export * from '../features/caretakers/types/caretaker.types';
export * from '../features/landlords/types/landlord.types';
export * from '../features/hostels/types/hostel.types';
export * from '../features/locations/types/location.types';
export * from '../features/referrals/types/referral.types';