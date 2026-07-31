// src/features/edgelinks/services/voucherService.ts
import { collection, query, where, getDocs, doc, getDoc, addDoc, updateDoc, deleteDoc, serverTimestamp, orderBy, limit, writeBatch, increment } from 'firebase/firestore';
import { db } from '@/core/config/firebase';
import { Voucher, VoucherStats, VoucherPlan } from '../types/voucher.types';
import { VOUCHER_PLANS } from '../types/voucher.types';

// ============================================================
// GENERATE VOUCHER CODE
// ============================================================
const generateVoucherCode = (): string => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let code = '';
    for (let i = 0; i < 4; i++) {
        for (let j = 0; j < 4; j++) {
            code += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        if (i < 3) code += '-';
    }
    return code;
};

// ============================================================
// GET ALL ACTIVE VOUCHERS
// ============================================================
export const getAllActiveVouchers = async (): Promise<Voucher[]> => {
    try {
        const vouchersRef = collection(db, 'vouchers');
        const q = query(
            vouchersRef,
            where('status', '==', 'active'),
            orderBy('createdAt', 'desc')
        );
        const snapshot = await getDocs(q);

        const vouchers: Voucher[] = [];
        snapshot.forEach((doc) => {
            const data = doc.data();
            vouchers.push({
                id: doc.id,
                code: data.code || '',
                userId: data.userId || '',
                userEmail: data.userEmail || '',
                userName: data.userName || '',
                planId: data.planId || data.plan || 'monthly',
                planName: data.planName || data.plan || 'Monthly Plan',
                price: data.price || 0,
                status: data.status || 'active',
                purchasedAt: data.purchasedAt || null,
                expiresAt: data.expiresAt || null,
                usedBy: data.usedBy || null,
                createdAt: data.createdAt || null,
                updatedAt: data.updatedAt || null
            });
        });

        return vouchers;
    } catch (error) {
        console.error('Error fetching active vouchers:', error);
        return [];
    }
};

// ============================================================
// GET ALL USED VOUCHERS
// ============================================================
export const getAllUsedVouchers = async (): Promise<Voucher[]> => {
    try {
        const vouchersRef = collection(db, 'vouchers');
        const q = query(
            vouchersRef,
            where('status', '==', 'used'),
            orderBy('updatedAt', 'desc')
        );
        const snapshot = await getDocs(q);

        const vouchers: Voucher[] = [];
        snapshot.forEach((doc) => {
            const data = doc.data();
            vouchers.push({
                id: doc.id,
                code: data.code || '',
                userId: data.userId || '',
                userEmail: data.userEmail || '',
                userName: data.userName || '',
                planId: data.planId || data.plan || 'monthly',
                planName: data.planName || data.plan || 'Monthly Plan',
                price: data.price || 0,
                status: data.status || 'used',
                purchasedAt: data.purchasedAt || null,
                expiresAt: data.expiresAt || null,
                usedBy: data.usedBy || null,
                createdAt: data.createdAt || null,
                updatedAt: data.updatedAt || null
            });
        });

        return vouchers;
    } catch (error) {
        console.error('Error fetching used vouchers:', error);
        return [];
    }
};

// ============================================================
// GET VOUCHER STATS
// ============================================================
export const getVoucherStats = async (): Promise<VoucherStats> => {
    try {
        const vouchersRef = collection(db, 'vouchers');
        const snapshot = await getDocs(vouchersRef);

        let totalVouchers = 0;
        let activeVouchers = 0;
        let usedVouchers = 0;
        let expiredVouchers = 0;
        const byPlan: { planId: string; planName: string; active: number; used: number }[] = [];
        const planMap = new Map<string, { planName: string; active: number; used: number }>();

        snapshot.forEach((doc) => {
            const data = doc.data();
            totalVouchers++;

            const planId = data.planId || data.plan || 'monthly';
            const planName = data.planName || data.plan || 'Monthly Plan';

            if (!planMap.has(planId)) {
                planMap.set(planId, { planName, active: 0, used: 0 });
            }

            const planStats = planMap.get(planId)!;

            switch (data.status) {
                case 'active':
                    activeVouchers++;
                    planStats.active++;
                    break;
                case 'used':
                    usedVouchers++;
                    planStats.used++;
                    break;
                case 'expired':
                    expiredVouchers++;
                    break;
            }
        });

        planMap.forEach((value, key) => {
            byPlan.push({
                planId: key,
                planName: value.planName,
                active: value.active,
                used: value.used
            });
        });

        return {
            totalVouchers,
            activeVouchers,
            usedVouchers,
            expiredVouchers,
            byPlan
        };
    } catch (error) {
        console.error('Error fetching voucher stats:', error);
        return {
            totalVouchers: 0,
            activeVouchers: 0,
            usedVouchers: 0,
            expiredVouchers: 0,
            byPlan: []
        };
    }
};

// ============================================================
// GET VOUCHERS BY PLAN
// ============================================================
export const getVouchersByPlan = async (planId: string): Promise<Voucher[]> => {
    try {
        const vouchersRef = collection(db, 'vouchers');
        const q = query(
            vouchersRef,
            where('planId', '==', planId),
            where('status', '==', 'active'),
            orderBy('createdAt', 'desc')
        );
        const snapshot = await getDocs(q);

        const vouchers: Voucher[] = [];
        snapshot.forEach((doc) => {
            const data = doc.data();
            vouchers.push({
                id: doc.id,
                code: data.code || '',
                userId: data.userId || '',
                userEmail: data.userEmail || '',
                userName: data.userName || '',
                planId: data.planId || planId,
                planName: data.planName || 'Plan',
                price: data.price || 0,
                status: data.status || 'active',
                purchasedAt: data.purchasedAt || null,
                expiresAt: data.expiresAt || null,
                usedBy: data.usedBy || null,
                createdAt: data.createdAt || null,
                updatedAt: data.updatedAt || null
            });
        });

        return vouchers;
    } catch (error) {
        console.error('Error fetching vouchers by plan:', error);
        return [];
    }
};

// ============================================================
// ADD BULK VOUCHERS
// ============================================================
export const addBulkVouchers = async (codes: string[], planId: string): Promise<{ imported: number; failed: number }> => {
    let imported = 0;
    let failed = 0;

    try {
        const plan = VOUCHER_PLANS.find(p => p.id === planId);
        if (!plan) {
            throw new Error(`Plan "${planId}" not found`);
        }

        const batch = writeBatch(db);
        const vouchersRef = collection(db, 'vouchers');
        const now = new Date();
        const expiresAt = new Date(now.getTime() + plan.durationMs);

        for (const code of codes) {
            try {
                // Check if voucher code already exists
                const q = query(vouchersRef, where('code', '==', code));
                const snapshot = await getDocs(q);

                if (!snapshot.empty) {
                    failed++;
                    continue;
                }

                const docRef = doc(vouchersRef);
                batch.set(docRef, {
                    code: code,
                    planId: plan.id,
                    planName: plan.name,
                    price: plan.price,
                    status: 'active',
                    expiresAt: expiresAt,
                    createdAt: serverTimestamp(),
                    updatedAt: serverTimestamp()
                });
                imported++;
            } catch (error) {
                console.error('Error processing voucher:', code, error);
                failed++;
            }
        }

        await batch.commit();
        return { imported, failed };
    } catch (error) {
        console.error('Error adding bulk vouchers:', error);
        return { imported, failed };
    }
};

// ============================================================
// DELETE VOUCHER
// ============================================================
export const deleteVoucher = async (voucherId: string): Promise<void> => {
    try {
        const voucherRef = doc(db, 'vouchers', voucherId);
        await deleteDoc(voucherRef);
    } catch (error) {
        console.error('Error deleting voucher:', error);
        throw error;
    }
};

// ============================================================
// MARK VOUCHER AS USED
// ============================================================
export const markVoucherAsUsed = async (voucherId: string, userId: string, userEmail: string, userName?: string): Promise<void> => {
    try {
        const voucherRef = doc(db, 'vouchers', voucherId);
        await updateDoc(voucherRef, {
            status: 'used',
            userId: userId,
            userEmail: userEmail,
            userName: userName || '',
            usedBy: {
                userId: userId,
                userEmail: userEmail,
                userName: userName || '',
                usedAt: serverTimestamp()
            },
            updatedAt: serverTimestamp()
        });
    } catch (error) {
        console.error('Error marking voucher as used:', error);
        throw error;
    }
};

// ============================================================
// GET USER VOUCHERS
// ============================================================
export const getUserVouchers = async (userId: string): Promise<Voucher[]> => {
    try {
        const vouchersRef = collection(db, 'vouchers');
        const q = query(
            vouchersRef,
            where('userId', '==', userId),
            where('status', 'in', ['active', 'used']),
            orderBy('createdAt', 'desc')
        );
        const snapshot = await getDocs(q);

        const vouchers: Voucher[] = [];
        snapshot.forEach((doc) => {
            const data = doc.data();
            vouchers.push({
                id: doc.id,
                code: data.code || '',
                userId: data.userId || '',
                userEmail: data.userEmail || '',
                userName: data.userName || '',
                planId: data.planId || data.plan || 'monthly',
                planName: data.planName || data.plan || 'Monthly Plan',
                price: data.price || 0,
                status: data.status || 'active',
                purchasedAt: data.purchasedAt || null,
                expiresAt: data.expiresAt || null,
                usedBy: data.usedBy || null,
                createdAt: data.createdAt || null,
                updatedAt: data.updatedAt || null
            });
        });

        return vouchers;
    } catch (error) {
        console.error('Error fetching user vouchers:', error);
        return [];
    }
};