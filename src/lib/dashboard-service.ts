// src/lib/dashboard-service.ts - COMPLETELY FIXED - PROPER FIELD NAMES
import {
    collection,
    query,
    where,
    orderBy,
    limit,
    getDocs,
    doc,
    getDoc
} from 'firebase/firestore';
import { db } from '@/core/config/firebase';  // ✅ NEW PATH
export interface DashboardData {
    quickStats: {
        totalInvestments: number;
        activeInvestments: number;
        totalProperties: number;
        totalTenants: number;
        activeSubscription: boolean;
    };
    investments: any[];
    subscriptions: any[];
    properties: any[];
    notifications: any[];
}

export interface QuickStats {
    totalInvestments: number;
    activeInvestments: number;
    totalProperties: number;
    totalTenants: number;
    activeSubscription: boolean;
}

export class DashboardService {
    static async getUserDashboard(userId: string, userRole?: string): Promise<DashboardData> {
        try {
            const [
                investments,
                subscriptions,
                properties,
                notifications
            ] = await Promise.all([
                this.getUserInvestments(userId),
                this.getUserSubscriptions(userId),
                this.getUserProperties(userId),
                this.getUserNotifications(userId)
            ]);

            const quickStats = this.calculateQuickStats({
                investments,
                subscriptions,
                properties,
                userRole
            });

            return {
                quickStats,
                investments,
                subscriptions,
                properties,
                notifications
            };
        } catch (error) {
            console.error("Error fetching dashboard data:", error);
            throw error;
        }
    }

    static async getUserInvestments(userId: string) {
        try {
            const q = query(
                collection(db, "investments"),
                where("investor_uid", "==", userId),
                orderBy("created_at", "desc"),
                limit(5)
            );
            const snapshot = await getDocs(q);
            return snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data(),
                created_at: doc.data().created_at?.toDate?.() || null
            }));
        } catch (error) {
            console.error("Error fetching investments:", error);
            return [];
        }
    }

    static async getUserSubscriptions(userId: string) {
        try {
            const q = query(
                collection(db, "subscriptions"),
                where("tenant_uid", "==", userId),
                where("status", "==", "active"),
                orderBy("created_at", "desc"),
                limit(5)
            );
            const snapshot = await getDocs(q);
            return snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data(),
                created_at: doc.data().created_at?.toDate?.() || null
            }));
        } catch (error) {
            console.error("Error fetching subscriptions:", error);
            return [];
        }
    }

    /**
     * FIXED: Query landlord_id NOT landlord_uid
     */
    static async getUserProperties(userId: string) {
        try {
            // FIXED: Use landlord_id field
            const q = query(
                collection(db, "hostels"),
                where("landlord_id", "==", userId),
                orderBy("created_at", "desc"),
                limit(5)
            );
            const snapshot = await getDocs(q);
            return snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data(),
                created_at: doc.data().created_at?.toDate?.() || null
            }));
        } catch (error) {
            console.error("Error fetching properties:", error);
            return [];
        }
    }

    static async getUserNotifications(userId: string) {
        try {
            const q = query(
                collection(db, "notifications"),
                where("user_uid", "==", userId),
                where("read", "==", false),
                orderBy("created_at", "desc"),
                limit(10)
            );
            const snapshot = await getDocs(q);
            return snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data(),
                created_at: doc.data().created_at?.toDate?.() || null
            }));
        } catch (error) {
            console.error("Error fetching notifications:", error);
            return [];
        }
    }

    /**
     * FIXED: Query active_hostel_id NOT hostel_id
     */
    static async getUserHostel(userId: string) {
        try {
            if (!userId) return null;

            const userRef = doc(db, "users", userId);
            const userDoc = await getDoc(userRef);

            if (!userDoc.exists()) return null;

            // FIXED: Check active_hostel_id, not hostel_id
            const userData = userDoc.data();
            if (!userData.active_hostel_id) return null;

            const hostelRef = doc(db, "hostels", userData.active_hostel_id);
            const hostelDoc = await getDoc(hostelRef);

            if (hostelDoc.exists()) {
                return { id: hostelDoc.id, ...hostelDoc.data() };
            }

            return null;
        } catch (error) {
            console.error("Error fetching user hostel:", error);
            return null;
        }
    }

    static calculateQuickStats(data: {
        investments: any[];
        subscriptions: any[];
        properties: any[];
        userRole?: string;
    }): QuickStats {
        const totalInvestments = data.investments.reduce((sum, inv) => sum + (Number(inv.amount) || 0), 0);
        const activeInvestments = data.investments.filter(inv => inv.status === 'active').length;

        const totalProperties = data.properties.length;
        const totalTenants = data.properties.reduce((sum, prop) => sum + (Number(prop.current_signups_count) || 0), 0);

        const activeSubscription = data.subscriptions.length > 0;

        return {
            totalInvestments,
            activeInvestments,
            totalProperties,
            totalTenants,
            activeSubscription
        };
    }
}