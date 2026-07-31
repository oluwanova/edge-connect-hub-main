// src/features/tenants/services/tenantService.ts
import { db } from '@/core/config/firebase';
import {
    doc,
    setDoc,
    getDoc,
    updateDoc,
    serverTimestamp
} from 'firebase/firestore';
import { Tenant, TenantFormData } from '../types/tenant.types';
import { COLLECTIONS } from '@/core/config/constants';

export const tenantService = {
    /**
     * Create new tenant document
     */
    async createTenant(data: Omit<Tenant, 'created_at' | 'updated_at'>): Promise<Tenant> {
        try {
            // ✅ FIX: Validate required fields
            if (!data.uid) throw new Error('User ID is required');
            if (!data.hostel_id) throw new Error('Hostel ID is required');
            
            const tenantRef = doc(db, COLLECTIONS.TENANTS, data.uid);

            const tenantData = {
                ...data,
                created_at: serverTimestamp(),
                updated_at: serverTimestamp()
            };

            await setDoc(tenantRef, tenantData);
            return tenantData as Tenant;
        } catch (error) {
            console.error('Error creating tenant:', error);
            throw error;
        }
    },

    /**
     * Get tenant by UID
     */
    async getTenant(uid: string): Promise<Tenant | null> {
        try {
            const tenantRef = doc(db, COLLECTIONS.TENANTS, uid);
            const tenantDoc = await getDoc(tenantRef);
            return tenantDoc.exists()
                ? { uid: tenantDoc.id, ...tenantDoc.data() } as Tenant
                : null;
        } catch (error) {
            console.error('Error fetching tenant:', error);
            throw error;
        }
    },

    /**
     * Update tenant
     */
    async updateTenant(uid: string, data: Partial<Tenant>): Promise<void> {
        try {
            const tenantRef = doc(db, COLLECTIONS.TENANTS, uid);
            await updateDoc(tenantRef, {
                ...data,
                updated_at: serverTimestamp()
            });
        } catch (error) {
            console.error('Error updating tenant:', error);
            throw error;
        }
    },

    /**
     * Transform form data to tenant document - FIXED with null checks
     */
    transformFormData(formData: TenantFormData, uid: string): Omit<Tenant, 'created_at' | 'updated_at'> {
        // ✅ FIX: Provide defaults and validate
        if (!formData.hostelId) {
            console.error('❌ transformFormData: hostelId is missing!', formData);
            throw new Error('Hostel ID is required');
        }

        return {
            uid,
            full_name: formData.fullName?.toUpperCase?.() || 'UNKNOWN',
            phone: formData.phoneNumber || '',
            email: formData.email?.toLowerCase?.() || '',
            room_number: formData.roomNumber?.toUpperCase?.() || '',
            hostel_id: formData.hostelId, // ✅ This must NOT be undefined
            hostel_name: formData.hostelName?.toUpperCase?.() || '',
            internet_usage: {
                daily_usage: formData.dailyUsage || '',
                primary_activities: formData.primaryActivities || [],
                current_frustration: formData.currentFrustration || '',
                current_provider: formData.currentProvider || '',
                monthly_spend: formData.monthlySpend || '',
                current_problems: formData.currentProblems || [],
                subscribe_at_15k: formData.subscribeAt15k || '',
                priority_focus: formData.priorityFocus || ''
            },
            commitment: {
                final_decision: formData.finalDecision || '',
                additional_comments: formData.additionalComments?.toUpperCase?.() || ''
            }
        };
    }
};