import { db } from "@/lib/firebase";
import {
    doc, updateDoc, deleteDoc, collection, query, where,
    getDocs, writeBatch, Timestamp, addDoc, getDoc, serverTimestamp
} from "firebase/firestore";

export const adminService = {
    // HOSTEL CONTROL
    async toggleHostelStatus(id: string, currentStatus: string) {
        const newStatus = currentStatus === 'LIVE' ? 'AWARENESS' : 'LIVE';
        await updateDoc(doc(db, "hostels", id), { status: newStatus, updated_at: serverTimestamp() });
        return newStatus;
    },

    async deleteHostelAndCleanup(id: string) {
        const batch = writeBatch(db);
        // 1. Unlink users (Check both old and new schema fields)
        const usersRef = collection(db, "users");
        const userSnap = await getDocs(query(usersRef, where("active_hostel_id", "==", id)));
        userSnap.forEach(u => batch.update(u.ref, { active_hostel_id: null, "roles.is_champion": false }));

        // 2. Delete the building
        batch.delete(doc(db, "hostels", id));
        await batch.commit();
    },

    // USER OVERLORD CONTROL
    async updateUserRole(userId: string, role: string, isActive: boolean) {
        const userRef = doc(db, "users", userId);
        await updateDoc(userRef, {
            primary_role: role,
            [`roles.is_${role}`]: isActive,
            updated_at: serverTimestamp()
        });
    },

    async resetUserProgress(userId: string) {
        await updateDoc(doc(db, "users", userId), {
            questionnaire_completed: false,
            active_hostel_id: null,
            updated_at: serverTimestamp()
        });
    },

    // BROADCAST SYSTEM
    async createAnnouncement(data: any) {
        await addDoc(collection(db, "announcements"), {
            ...data,
            created_at: serverTimestamp(),
            is_active: true
        });
    }
};