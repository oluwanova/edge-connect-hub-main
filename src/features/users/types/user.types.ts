export interface UserRoles {
    is_user: boolean;
    is_resident?: boolean;
    is_property_owner?: boolean;
    is_tenant?: boolean;
    is_champion?: boolean;
    is_caretaker?: boolean;
    is_landlord?: boolean;
    is_investor?: boolean;
    is_admin?: boolean;
}

export interface User {
    uid: string;
    full_name: string;
    email: string;
    phone: string;
    current_room_number?: string;
    current_hostel_id?: string;
    current_hostel_name?: string;
    roles: UserRoles;
    primary_role: string;
    referral_code: string;
    referred_by?: string;
    questionnaire_completed: boolean;
    created_at: any;
    updated_at: any;
}

export interface UserProfile {
    uid: string;
    displayName: string;
    email: string;
    phoneNumber: string;
    photoURL?: string;
}
