import { initializeApp, getApp, getApps } from "firebase/app";
import { getFirestore, Firestore, Timestamp, GeoPoint, initializeFirestore, terminate } from "firebase/firestore";
import { getAuth, Auth } from "firebase/auth";

export type UserRole = 'tenant' | 'landlord' | 'caretaker' | 'admin';
export type PlanType = 'CLUSTER' | 'CUSTOM_DEDICATED';

export interface HostelData {
    id: string;
    name: string;
    normalizedName: string;
    school_id: string;
    planType: PlanType;
    address: {
        houseNumber: string;
        houseName: string;
        streetName: string;
        community: string;
    };
    approx_location: GeoPoint;
    max_capacity: number;
    target_signups: number;
    current_signups_count: number;
    status: 'AWARENESS' | 'MOMENTUM' | 'SURVEY_SCHEDULED' | 'LIVE';
    readiness_score: number;
    cluster_id: string;
    telegram_link: string;
    champion_uid: string;
    landlord_verified: boolean;
    created_at: Timestamp;
}

export interface UserProfile {
    uid: string;
    email: string;
    fullName: string;
    phoneNumber: string;
    role: UserRole;
    hostel_id: string | null;
    is_champion: boolean;
    questionnaire_completed: boolean;
    referral_code: string;
    created_at: Timestamp;
}

const firebaseConfig = {
    apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
    authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
    projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
    storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
    appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

// FIXED: initializeFirestore with experimentalForceLongPolling: true 
// This prevents the net::ERR_QUIC_PROTOCOL_ERROR on unstable connections.
export const db: Firestore = initializeFirestore(app, {
    experimentalForceLongPolling: true,
});

export const auth: Auth = getAuth(app);
export { app };