// src/features/tenants/types/tenant.types.ts
export interface InternetUsage {
    daily_usage: string;
    primary_activities: string[];
    current_frustration: string;
    current_provider: string;
    monthly_spend: string;
    current_problems: string[];
    subscribe_at_15k: string;
    priority_focus: string;
}

export interface Commitment {
    final_decision: string;
    additional_comments?: string;
}

export interface Tenant {
    uid: string;
    full_name: string;
    phone: string;
    email: string;
    room_number: string;
    hostel_id: string;
    hostel_name: string;
    internet_usage: InternetUsage;
    commitment: Commitment;
    created_at: any;
    updated_at: any;
}

export interface TenantFormData {
    // Personal Info
    fullName: string;
    phoneNumber: string;
    email: string;
    roomNumber: string;
    
    // Internet Usage
    dailyUsage: string;
    primaryActivities: string[];
    currentFrustration: string;
    currentProvider: string;
    monthlySpend: string;
    currentProblems: string[];
    subscribeAt15k: string;
    priorityFocus: string;
    
    // Final Decision
    finalDecision: string;
    additionalComments: string;
    
    // Hostel Info (derived)
    hostelId: string;
    hostelName: string;
}