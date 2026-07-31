export interface HostelAddress {
    community: string;
    streetName: string;
    houseName: string;
    houseNumber: string;
    state: string;
    country: string;
    landmark?: string;
}

export interface Hostel {
    id: string;
    name: string;
    normalizedName: string;
    nickname?: string;
    school_id: string;
    planType: 'LITE' | 'PRO' | 'MAX';
    address: HostelAddress;
    approx_location: any; // GeoPoint

    // Capacity
    max_capacity: number;
    total_rooms: number;
    target_signups: number;
    current_signups_count: number;

    // Status
    status: 'AWARENESS' | 'ACTIVE' | 'LIVE' | 'INSTALLED' | 'INACTIVE';
    readiness_score: number;

    // Ownership
    landlord_id?: string;
    champion_ids: string[];
    champion_uid?: string;
    caretaker_name?: string;
    caretaker_phone?: string;

    // Metadata
    created_by: string;
    created_at: any;
    updated_at: any;

    // Campaign
    telegram_link?: string;
    revenue: number;
    occupancy_rate: number;
}

export interface HostelStats {
    totalTenants: number;
    totalChampions: number;
    totalManagers: number;
    avgMonthlySpend: number;
    commonFrustrations: { frustration: string; count: number }[];
    commonProblems: { problem: string; count: number }[];
    activityBreakdown: { activity: string; count: number }[];
    commitmentRate: number;
    progress: number;
}

export interface HostelUpdate {
    id: string;
    title: string;
    message: string;
    priority: 'LOW' | 'MEDIUM' | 'HIGH';
    hostel_id: string;
    created_by: string;
    created_by_name: string;
    created_at: any;
    status: 'ACTIVE' | 'ARCHIVED' | 'DELETED';
}

export interface HostelMember {
    uid: string;
    fullName: string;
    email: string;
    phoneNumber: string;
    role: string;
    room?: string;
    is_champion: boolean;
    is_manager: boolean;
    questionnaire_completed: boolean;
    joined_at: any;
}