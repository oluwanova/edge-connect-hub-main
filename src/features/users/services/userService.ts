import { db } from '@/core/config/firebase';
import {
    collection,
    query,
    where,
    getDocs,
    doc,
    getDoc,
    updateDoc,
    serverTimestamp
} from 'firebase/firestore';
import { User, UserRoles } from '../types/user.types';

export const userService = {
    /**
     * Get user by UID
     */
    async getUser(uid: string): Promise<User | null> {
        try {
            const userRef = doc(db, 'users', uid);
            const userDoc = await getDoc(userRef);
            return userDoc.exists()
                ? { uid: userDoc.id, ...userDoc.data() } as User
                : null;
        } catch (error) {
            console.error('Error fetching user:', error);
            throw error;
        }
    },

    /**
     * Find user by referral code
     */
    async findUserByReferralCode(referralCode: string): Promise<User | null> {
        try {
            const q = query(
                collection(db, 'users'),
                where('referral_code', '==', referralCode)
            );
            const snapshot = await getDocs(q);
            if (snapshot.empty) return null;
            const doc = snapshot.docs[0];
            return { uid: doc.id, ...doc.data() } as User;
        } catch (error) {
            console.error('Error finding user by referral code:', error);
            throw error;
        }
    },

    /**
     * Update user's hostel association
     */
    async updateHostelAssociation(uid: string, hostelId: string, hostelName: string): Promise<void> {
        try {
            const userRef = doc(db, 'users', uid);
            await updateDoc(userRef, {
                current_hostel_id: hostelId,
                current_hostel_name: hostelName,
                updated_at: serverTimestamp()
            });
        } catch (error) {
            console.error('Error updating hostel association:', error);
            throw error;
        }
    },

    /**
     * Add role to user
     */
    async addRole(uid: string, role: string): Promise<void> {
        try {
            const userRef = doc(db, 'users', uid);
            await updateDoc(userRef, {
                [`roles.is_${role}`]: true,
                updated_at: serverTimestamp()
            });
        } catch (error) {
            console.error('Error adding role:', error);
            throw error;
        }
    },

    /**
     * Remove role from user
     */
    async removeRole(uid: string, role: string): Promise<void> {
        try {
            const userRef = doc(db, 'users', uid);
            await updateDoc(userRef, {
                [`roles.is_${role}`]: false,
                updated_at: serverTimestamp()
            });
        } catch (error) {
            console.error('Error removing role:', error);
            throw error;
        }
    },

    /**
     * Get all users (admin only)
     */
    async getAllUsers(): Promise<User[]> {
        try {
            const snapshot = await getDocs(collection(db, 'users'));
            return snapshot.docs.map(doc => ({
                uid: doc.id,
                ...doc.data()
            })) as User[];
        } catch (error) {
            console.error('Error fetching all users:', error);
            throw error;
        }
    },

    /**
     * Get users by role
     */
    async getUsersByRole(role: string): Promise<User[]> {
        try {
            const q = query(
                collection(db, 'users'),
                where(`roles.is_${role}`, '==', true)
            );
            const snapshot = await getDocs(q);
            return snapshot.docs.map(doc => ({
                uid: doc.id,
                ...doc.data()
            })) as User[];
        } catch (error) {
            console.error('Error fetching users by role:', error);
            throw error;
        }
    },

    /**
     * Update user profile
     */
    async updateUser(uid: string, data: Partial<User>): Promise<void> {
        try {
            const userRef = doc(db, 'users', uid);
            await updateDoc(userRef, {
                ...data,
                updated_at: serverTimestamp()
            });
        } catch (error) {
            console.error('Error updating user:', error);
            throw error;
        }
    },

    /**
     * Mark questionnaire as completed
     */
    async completeQuestionnaire(uid: string): Promise<void> {
        try {
            const userRef = doc(db, 'users', uid);
            await updateDoc(userRef, {
                questionnaire_completed: true,
                updated_at: serverTimestamp()
            });
        } catch (error) {
            console.error('Error completing questionnaire:', error);
            throw error;
        }
    }
};