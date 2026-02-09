import { db } from "./firebase";
import {
    doc,
    updateDoc,
    deleteDoc,
    collection,
    query,
    where,
    getDocs,
    writeBatch,
    Timestamp,
    addDoc,
    getDoc,
    runTransaction,
    orderBy, // Add this import
    limit // Add this import
} from "firebase/firestore";

// --- HOSTEL MANAGEMENT ---
export const toggleHostelStatus = async (id: string, currentStatus: string) => {
    try {
        const newStatus = currentStatus === 'LIVE' ? 'AWARENESS' : 'LIVE';
        await updateDoc(doc(db, "hostels", id), { status: newStatus });

        // Clear cache for this hostel
        clearHostelStatsCache(id);

        return { success: true, newStatus };
    } catch (error) {
        console.error("Error toggling hostel status:", error);
        throw error;
    }
};

export const updateHostelDetails = async (id: string, name: string, maxCapacity: number) => {
    try {
        const hostelRef = doc(db, "hostels", id);
        const newTarget = Math.floor(maxCapacity * 0.75);

        await updateDoc(hostelRef, {
            name: name.toUpperCase(),
            normalizedName: name.toUpperCase().replace(/[^A-Z0-9]/g, ''),
            max_capacity: maxCapacity,
            target_signups: newTarget
        });

        // Clear cache for this hostel
        clearHostelStatsCache(id);

        return { success: true };
    } catch (error) {
        console.error("Error updating hostel details:", error);
        throw error;
    }
};

export const deleteHostelAndCleanup = async (id: string) => {
    try {
        const batch = writeBatch(db);

        // 1. Get all users linked to this hostel
        const usersRef = collection(db, "users");
        const usersQuery = query(usersRef, where("hostel_id", "==", id));
        const userSnap = await getDocs(usersQuery);

        // 2. Remove hostel_id from all users
        userSnap.forEach(userDoc => {
            batch.update(userDoc.ref, {
                hostel_id: null,
                is_champion: false
            });
        });

        // 3. Delete the hostel
        batch.delete(doc(db, "hostels", id));

        // 4. Delete associated questionnaire responses
        const responsesRef = collection(db, "questionnaire_responses");
        const responsesQuery = query(responsesRef, where("hostel_id", "==", id));
        const responsesSnap = await getDocs(responsesQuery);

        responsesSnap.forEach(responseDoc => {
            batch.delete(responseDoc.ref);
        });

        await batch.commit();

        // Clear cache for this hostel
        clearHostelStatsCache(id);

        return { success: true };
    } catch (error) {
        console.error("Error deleting hostel:", error);
        throw error;
    }
};

// --- LANDLORD MANAGEMENT ---
export const verifyLandlordApplication = async (appId: string, userId: string) => {
    try {
        // 1. Mark application as verified
        await updateDoc(doc(db, "landlord_applications", appId), {
            status: 'VERIFIED',
            verified_at: Timestamp.fromDate(new Date()),
            verified_by: 'admin'
        });

        // 2. Update user role to landlord
        await updateDoc(doc(db, "users", userId), {
            role: 'landlord',
            landlord_verified: true
        });

        return { success: true };
    } catch (error) {
        console.error("Error verifying landlord application:", error);
        throw error;
    }
};

// --- ANNOUNCEMENTS & UPDATES ---
export interface AnnouncementData {
    title: string;
    message: string;
    link?: string;
    type: 'GLOBAL' | 'HOSTEL' | 'SCHOOL';
    targetHostelId?: string;
    targetSchoolId?: string;
}

export const createAnnouncement = async (data: AnnouncementData) => {
    try {
        const announcementRef = collection(db, "announcements");

        const announcementData = {
            ...data,
            created_at: Timestamp.fromDate(new Date()),
            expires_at: Timestamp.fromDate(new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)), // 7 days
            is_active: true
        };

        const docRef = await addDoc(announcementRef, announcementData);
        return { success: true, id: docRef.id };
    } catch (error) {
        console.error("Error creating announcement:", error);
        throw error;
    }
};

// --- USER MANAGEMENT ---
export const updateUserRole = async (userId: string, newRole: string) => {
    try {
        await updateDoc(doc(db, "users", userId), { role: newRole });
        return { success: true };
    } catch (error) {
        console.error("Error updating user role:", error);
        throw error;
    }
};

export const resetUserQuestionnaire = async (userId: string, hostelId?: string) => {
    try {
        const userRef = doc(db, "users", userId);
        const userDoc = await getDoc(userRef);

        if (!userDoc.exists()) {
            throw new Error("User not found");
        }

        const userData = userDoc.data();
        const hostelToClear = hostelId || userData.hostel_id;

        await updateDoc(userRef, {
            questionnaire_completed: false,
            hostel_id: null
        });

        // If user had a hostel, clear that hostel's cache
        if (hostelToClear) {
            clearHostelStatsCache(hostelToClear);
        }

        return { success: true };
    } catch (error) {
        console.error("Error resetting user questionnaire:", error);
        throw error;
    }
};

// --- HOSTEL SPECIFIC FUNCTIONS ---
export const getHostelMembers = async (hostelId: string) => {
    try {
        const usersRef = collection(db, "users");
        const membersQuery = query(
            usersRef,
            where("hostel_id", "==", hostelId)
        );

        const snapshot = await getDocs(membersQuery);
        return snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data(),
            created_at: doc.data().created_at || Timestamp.now()
        }));
    } catch (error) {
        console.error("Error getting hostel members:", error);
        throw error;
    }
};

// --- OPTIMIZED STATISTICS ---
export interface HostelStats {
    name: string;
    capacity: number;
    currentMembers: number;
    pendingMembers: number;
    readinessScore: number;
    status: string;
    targetSignups: number;
    progress: number;
    lastUpdated: number;
}

// Cache for hostel stats with TTL (Time To Live)
const hostelStatsCache = new Map<string, { data: HostelStats; timestamp: number }>();
const CACHE_DURATION = 30000; // 30 seconds cache

// Clear cache for a specific hostel
export const clearHostelStatsCache = (hostelId: string) => {
    hostelStatsCache.delete(hostelId);
};

// Clear all cache
export const clearAllHostelStatsCache = () => {
    hostelStatsCache.clear();
};

// Optimized function to get hostel statistics with caching
export const getHostelStats = async (hostelId: string): Promise<HostelStats> => {
    try {
        // Check cache first
        const cached = hostelStatsCache.get(hostelId);
        const now = Date.now();

        if (cached && now - cached.timestamp < CACHE_DURATION) {
            console.log(`Cache hit for hostel ${hostelId}`);
            return cached.data;
        }

        console.log(`Cache miss for hostel ${hostelId}, fetching from Firestore...`);

        // Get hostel document
        const hostelRef = doc(db, "hostels", hostelId);
        const hostelDoc = await getDoc(hostelRef);

        if (!hostelDoc.exists()) {
            throw new Error("Hostel not found");
        }

        const hostelData = hostelDoc.data();

        // Single query to get all users for this hostel
        const usersRef = collection(db, "users");
        const usersQuery = query(
            usersRef,
            where("hostel_id", "==", hostelId)
        );
        const usersSnap = await getDocs(usersQuery);

        // Calculate counts from single snapshot
        let currentMembers = 0;
        let pendingMembers = 0;

        usersSnap.forEach(userDoc => {
            const userData = userDoc.data();
            if (userData.questionnaire_completed === true) {
                currentMembers++;
            } else {
                pendingMembers++;
            }
        });

        const targetSignups = hostelData.target_signups || hostelData.max_capacity || 0;
        const progress = targetSignups > 0 ? (currentMembers / targetSignups) * 100 : 0;

        const stats: HostelStats = {
            name: hostelData.name || "Unknown Hostel",
            capacity: hostelData.max_capacity || 0,
            currentMembers,
            pendingMembers,
            readinessScore: hostelData.readiness_score || 0,
            status: hostelData.status || "UNKNOWN",
            targetSignups,
            progress: Math.min(Math.round(progress * 100) / 100, 100), // Round to 2 decimals, cap at 100%
            lastUpdated: now
        };

        // Cache the results
        hostelStatsCache.set(hostelId, {
            data: stats,
            timestamp: now
        });

        return stats;
    } catch (error) {
        console.error("Error fetching hostel stats:", error);

        // Return default stats on error
        return {
            name: "Error Loading",
            capacity: 0,
            currentMembers: 0,
            pendingMembers: 0,
            readinessScore: 0,
            status: "ERROR",
            targetSignups: 0,
            progress: 0,
            lastUpdated: Date.now()
        };
    }
};

// Get stats for multiple hostels at once (more efficient with parallel requests)
export const getMultipleHostelStats = async (hostelIds: string[]) => {
    try {
        const uniqueIds = [...new Set(hostelIds)]; // Remove duplicates
        const promises = uniqueIds.map(id => getHostelStats(id));
        return await Promise.all(promises);
    } catch (error) {
        console.error("Error fetching multiple hostel stats:", error);
        throw error;
    }
};

// Get aggregated statistics for all hostels
export const getAllHostelsSummary = async () => {
    try {
        const hostelsRef = collection(db, "hostels");
        const hostelsSnapshot = await getDocs(hostelsRef);

        const hostelIds = hostelsSnapshot.docs.map(doc => doc.id);
        const stats = await getMultipleHostelStats(hostelIds);

        const summary = {
            totalHostels: stats.length,
            activeHostels: stats.filter(s => s.status === 'LIVE').length,
            totalMembers: stats.reduce((sum, s) => sum + s.currentMembers, 0),
            totalPending: stats.reduce((sum, s) => sum + s.pendingMembers, 0),
            totalCapacity: stats.reduce((sum, s) => sum + s.capacity, 0),
            averageProgress: stats.length > 0
                ? stats.reduce((sum, s) => sum + s.progress, 0) / stats.length
                : 0,
            hostels: stats.map((stat, index) => ({
                id: hostelIds[index],
                ...stat
            }))
        };

        return summary;
    } catch (error) {
        console.error("Error fetching all hostels summary:", error);
        throw error;
    }
};

// --- HOSTEL UPDATES MANAGEMENT ---
export interface HostelUpdateData {
    id?: string;
    title: string;
    message: string;
    priority: 'LOW' | 'MEDIUM' | 'HIGH';
    hostel_id: string;
    created_by?: string;
    created_at: Timestamp;
    status: 'ACTIVE' | 'ARCHIVED' | 'DELETED';
}

// Create hostel update with timestamp preservation
export const createHostelUpdate = async (hostelId: string, data: {
    title: string;
    message: string;
    priority: 'LOW' | 'MEDIUM' | 'HIGH';
}, createdBy?: string) => {
    try {
        const hostelUpdatesRef = collection(db, "hostel_updates");

        const updateData: HostelUpdateData = {
            ...data,
            hostel_id: hostelId,
            created_by: createdBy || 'System',
            created_at: Timestamp.fromDate(new Date()),
            status: 'ACTIVE'
        };

        const docRef = await addDoc(hostelUpdatesRef, updateData);
        return { success: true, id: docRef.id, data: updateData };
    } catch (error) {
        console.error("Error creating hostel update:", error);
        throw error;
    }
};

// Get hostel updates with proper timestamp
export const getHostelUpdates = async (hostelId: string, limitCount: number = 10) => {
    try {
        const updatesRef = collection(db, "hostel_updates");
        const updatesQuery = query(
            updatesRef,
            where("hostel_id", "==", hostelId),
            where("status", "==", "ACTIVE"),
            orderBy("created_at", "desc"),
            limit(limitCount)
        );

        const snapshot = await getDocs(updatesQuery);
        return snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data(),
            created_at: doc.data().created_at || Timestamp.now()
        } as HostelUpdateData));
    } catch (error) {
        console.error("Error fetching hostel updates:", error);
        throw error;
    }
};

// Admin-only: Delete hostel update
export const deleteHostelUpdate = async (updateId: string) => {
    try {
        const updateRef = doc(db, "hostel_updates", updateId);
        const updateDoc = await getDoc(updateRef);

        if (!updateDoc.exists()) {
            throw new Error("Update not found");
        }

        // Instead of deleting, mark as deleted (preserve history)
        await updateDoc(updateRef, {
            status: 'DELETED',
            deleted_at: Timestamp.fromDate(new Date())
        });

        return { success: true };
    } catch (error) {
        console.error("Error deleting hostel update:", error);
        throw error;
    }
};

// Get all updates for admin view (including archived/deleted)
export const getAllHostelUpdates = async (hostelId?: string) => {
    try {
        const updatesRef = collection(db, "hostel_updates");
        let updatesQuery;

        if (hostelId) {
            updatesQuery = query(
                updatesRef,
                where("hostel_id", "==", hostelId),
                orderBy("created_at", "desc")
            );
        } else {
            updatesQuery = query(
                updatesRef,
                orderBy("created_at", "desc"),
                limit(100)
            );
        }

        const snapshot = await getDocs(updatesQuery);
        return snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data(),
            created_at: doc.data().created_at || Timestamp.now()
        } as HostelUpdateData));
    } catch (error) {
        console.error("Error fetching all updates:", error);
        throw error;
    }
};

// Helper function to update user's hostel assignment
export const assignUserToHostel = async (userId: string, hostelId: string | null) => {
    try {
        const userRef = doc(db, "users", userId);
        const currentDoc = await getDoc(userRef);

        if (!currentDoc.exists()) {
            throw new Error("User not found");
        }

        const currentData = currentDoc.data();
        const previousHostelId = currentData.hostel_id;

        await updateDoc(userRef, {
            hostel_id: hostelId,
            ...(hostelId ? { questionnaire_completed: true } : {})
        });

        // Clear cache for both previous and new hostel
        if (previousHostelId) {
            clearHostelStatsCache(previousHostelId);
        }
        if (hostelId) {
            clearHostelStatsCache(hostelId);
        }

        return { success: true };
    } catch (error) {
        console.error("Error assigning user to hostel:", error);
        throw error;
    }
};

// Get user statistics
export const getUserStats = async () => {
    try {
        const usersRef = collection(db, "users");
        const usersSnapshot = await getDocs(usersRef);

        const stats = {
            totalUsers: usersSnapshot.size,
            usersByRole: {} as Record<string, number>,
            usersWithHostel: 0,
            completedQuestionnaire: 0
        };

        usersSnapshot.forEach(doc => {
            const userData = doc.data();
            const role = userData.role || 'user';

            // Count by role
            stats.usersByRole[role] = (stats.usersByRole[role] || 0) + 1;

            // Count users with hostel assignment
            if (userData.hostel_id) {
                stats.usersWithHostel++;
            }

            // Count users with completed questionnaire
            if (userData.questionnaire_completed) {
                stats.completedQuestionnaire++;
            }
        });

        return stats;
    } catch (error) {
        console.error("Error fetching user stats:", error);
        throw error;
    }
};