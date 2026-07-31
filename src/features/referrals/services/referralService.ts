import { db } from '@/core/config/firebase';
import {
    collection,
    query,
    where,
    getDocs,
    addDoc,
    updateDoc,
    doc,
    serverTimestamp,
    orderBy,
    limit
} from 'firebase/firestore';
import { Referral, ReferralStats } from '../types/referral.types';
import { userService } from '@/features/users/services/userService';
import { referralCodeGenerator } from '../utils/referralCodeGenerator';

export const referralService = {
    /**
     * Track when a new user signs up with a referral code
     */
    async trackReferral(referralCode: string, referredUserId: string, referredName: string): Promise<Referral | null> {
        try {
            const referrer = await userService.findUserByReferralCode(referralCode);
            if (!referrer) return null;

            const referralData = {
                referrer_id: referrer.uid,
                referrer_name: referrer.full_name,
                referral_code: referralCode,
                referred_id: referredUserId,
                referred_name: referredName,
                source: 'direct',
                status: 'registered',
                registered_at: serverTimestamp(),
                created_at: serverTimestamp(),
                reward_amount: 0,
                reward_paid: false
            };

            const docRef = await addDoc(collection(db, 'referrals'), referralData);
            return { id: docRef.id, ...referralData } as Referral;
        } catch (error) {
            console.error('Error tracking referral:', error);
            throw error;
        }
    },

    /**
     * Get all referrals made by a user
     */
    async getUserReferrals(userId: string): Promise<Referral[]> {
        try {
            const q = query(
                collection(db, 'referrals'),
                where('referrer_id', '==', userId),
                orderBy('created_at', 'desc')
            );

            const snapshot = await getDocs(q);
            return snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            })) as Referral[];
        } catch (error) {
            console.error('Error fetching user referrals:', error);
            throw error;
        }
    },

    /**
     * Get referral statistics for a user
     */
    async getUserReferralStats(userId: string): Promise<ReferralStats> {
        try {
            const referrals = await this.getUserReferrals(userId);

            const total = referrals.length;
            const registered = referrals.filter(r => r.status === 'registered').length;
            const converted = referrals.filter(r => r.status === 'converted').length;
            const pendingRewards = referrals
                .filter(r => r.status === 'converted' && !r.reward_paid)
                .reduce((sum, r) => sum + (r.reward_amount || 0), 0);

            return {
                totalReferrals: total,
                registeredCount: registered,
                convertedCount: converted,
                conversionRate: total > 0 ? (converted / total) * 100 : 0,
                pendingRewards,
                totalRewardsEarned: referrals
                    .filter(r => r.reward_paid)
                    .reduce((sum, r) => sum + (r.reward_amount || 0), 0)
            };
        } catch (error) {
            console.error('Error fetching referral stats:', error);
            throw error;
        }
    },

    /**
     * Convert a referral (when they pay first bill)
     */
    async convertReferral(referredUserId: string, rewardAmount: number = 1000): Promise<void> {
        try {
            const q = query(
                collection(db, 'referrals'),
                where('referred_id', '==', referredUserId),
                where('status', '==', 'registered')
            );

            const snapshot = await getDocs(q);
            const updates = snapshot.docs.map(async (docSnapshot) => {
                const ref = doc(db, 'referrals', docSnapshot.id);
                await updateDoc(ref, {
                    status: 'converted',
                    converted_at: serverTimestamp(),
                    reward_amount: rewardAmount
                });
            });

            await Promise.all(updates);
        } catch (error) {
            console.error('Error converting referral:', error);
            throw error;
        }
    },

    /**
     * Generate referral link
     */
    generateReferralLink(referralCode: string, source: 'whatsapp' | 'email' | 'sms' | 'qr' | 'direct' = 'direct'): string {
        const baseUrl = window.location.origin;
        return `${baseUrl}/signup?ref=${referralCode}&source=${source}`;
    },

    /**
     * Share referral via different channels
     */
    shareReferral(referralCode: string, method: 'whatsapp' | 'email' | 'sms' | 'qr'): string {
        switch (method) {
            case 'whatsapp':
                return referralCodeGenerator.generateWhatsAppLink(referralCode);
            case 'email':
                return referralCodeGenerator.generateEmailLink(referralCode);
            case 'sms':
                return referralCodeGenerator.generateSMSCode(referralCode);
            case 'qr':
                return referralCodeGenerator.generateQRCodeData(referralCode);
            default:
                return this.generateReferralLink(referralCode, method);
        }
    }
};