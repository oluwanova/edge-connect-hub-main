// src/features/hostels/services/hostelService.ts
import { db } from '@/core/config/firebase';
import {
    collection,
    doc,
    getDoc,
    getDocs,
    query,
    where,
    orderBy,
    limit,
    addDoc,
    updateDoc,
    deleteDoc,
    setDoc,
    serverTimestamp,
    increment,
    writeBatch,
    GeoPoint,
    Timestamp
} from 'firebase/firestore';
import { Hostel, HostelStats, HostelUpdate, HostelMember } from '../types/hostel.types';
import { COLLECTIONS, CAMPAIGN } from '@/core/config/constants';
import { auth } from '@/core/config/firebase'; // ✅ ADD THIS

export const hostelService = {
    // ============================================================
    // DUPLICATE CHECK - NEW METHOD
    // ============================================================
    /**
     * Check if hostel already exists
     */
    async findExistingHostel(hostelName: string, community: string): Promise<Hostel | null> {
        try {
            if (!hostelName || !community) return null;

            const normalizedName = hostelName.toUpperCase().trim();
            const normalizedCommunity = community.toUpperCase().trim();

            console.log('🔍 Checking for duplicate hostel:', { normalizedName, normalizedCommunity });

            const hostelsRef = collection(db, COLLECTIONS.HOSTELS);
            const snapshot = await getDocs(hostelsRef);

            // Manual filtering since Firestore can't do case-insensitive partial matches easily
            const existing = snapshot.docs
                .map(doc => ({ id: doc.id, ...doc.data() } as Hostel))
                .find(hostel => {
                    const hostelNameMatch = hostel.name?.toUpperCase().includes(normalizedName) || 
                                           normalizedName.includes(hostel.name?.toUpperCase() || '');
                    const communityMatch = hostel.address?.community?.toUpperCase().includes(normalizedCommunity) ||
                                          normalizedCommunity.includes(hostel.address?.community?.toUpperCase() || '');
                    
                    return hostelNameMatch && communityMatch;
                });

            if (existing) {
                console.log('⚠️ Found existing hostel:', existing.name, existing.id);
                return existing;
            }

            console.log('✅ No duplicate found');
            return null;
        } catch (error) {
            console.error('Error checking for duplicate hostel:', error);
            return null;
        }
    },

    /**
     * Find hostels by exact name match
     */
    async findHostelByExactName(hostelName: string): Promise<Hostel[]> {
        try {
            if (!hostelName) return [];

            const normalizedName = hostelName.toUpperCase().trim();
            
            const hostelsRef = collection(db, COLLECTIONS.HOSTELS);
            const snapshot = await getDocs(hostelsRef);
            
            const matches = snapshot.docs
                .map(doc => ({ id: doc.id, ...doc.data() } as Hostel))
                .filter(hostel => hostel.name?.toUpperCase() === normalizedName);

            return matches;
        } catch (error) {
            console.error('Error finding hostel by exact name:', error);
            return [];
        }
    },

    /**
     * Merge duplicate hostels - ADMIN ONLY
     */
    async mergeDuplicateHostels(sourceHostelId: string, targetHostelId: string): Promise<void> {
        try {
            console.log(`🔄 Merging hostel ${sourceHostelId} into ${targetHostelId}`);
            
            const batch = writeBatch(db);

            // Get all users in source hostel
            const usersQuery = query(
                collection(db, COLLECTIONS.USERS),
                where('current_hostel_id', '==', sourceHostelId)
            );
            const usersSnapshot = await getDocs(usersQuery);

            // Move users to target hostel
            usersSnapshot.docs.forEach(userDoc => {
                batch.update(userDoc.ref, {
                    current_hostel_id: targetHostelId,
                    current_hostel_name: null, // Will be updated by the hostel name
                    updated_at: serverTimestamp()
                });
            });

            // Get all questionnaire responses for source hostel
            const responsesQuery = query(
                collection(db, 'questionnaire_responses'),
                where('hostel_id', '==', sourceHostelId)
            );
            const responsesSnapshot = await getDocs(responsesQuery);

            // Update responses to point to target hostel
            responsesSnapshot.docs.forEach(responseDoc => {
                batch.update(responseDoc.ref, {
                    hostel_id: targetHostelId,
                    updated_at: serverTimestamp()
                });
            });

            // Update target hostel signup count
            const targetHostelRef = doc(db, COLLECTIONS.HOSTELS, targetHostelId);
            batch.update(targetHostelRef, {
                current_signups_count: increment(usersSnapshot.size),
                updated_at: serverTimestamp()
            });

            // Delete source hostel
            const sourceHostelRef = doc(db, COLLECTIONS.HOSTELS, sourceHostelId);
            batch.delete(sourceHostelRef);

            await batch.commit();
            console.log('✅ Successfully merged hostels');
        } catch (error) {
            console.error('Error merging hostels:', error);
            throw error;
        }
    },

    // ============================================================
    // BASIC CRUD OPERATIONS
    // ============================================================

    /**
     * Get hostel by ID
     */
    async getHostel(hostelId: string): Promise<Hostel | null> {
        try {
            if (!hostelId || hostelId.trim() === '') {
                console.error('❌ getHostel called with empty ID');
                return null;
            }

            console.log('📡 Fetching hostel with ID:', hostelId);
            const hostelRef = doc(db, COLLECTIONS.HOSTELS, hostelId);
            const hostelDoc = await getDoc(hostelRef);

            if (!hostelDoc.exists()) {
                console.log('❌ No hostel found with ID:', hostelId);
                return null;
            }

            const data = hostelDoc.data();
            console.log('✅ Hostel found:', data.name);

            return {
                id: hostelDoc.id,
                ...data
            } as Hostel;
        } catch (error) {
            console.error('Error fetching hostel:', error);
            throw error;
        }
    },

    /**
     * Get all hostels - NEW METHOD
     */
    async getAllHostels(): Promise<Hostel[]> {
        try {
            console.log('📡 Fetching all hostels');
            const snapshot = await getDocs(collection(db, COLLECTIONS.HOSTELS));
            
            const hostels = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            })) as Hostel[];
            
            console.log(`✅ Found ${hostels.length} hostels`);
            return hostels;
        } catch (error) {
            console.error('Error getting all hostels:', error);
            return [];
        }
    },

    /**
     * Create new hostel - WITH DUPLICATE PREVENTION
     */
    async createHostel(data: Partial<Hostel>): Promise<string> {
        try {
            // Check for duplicates first
            const hostelName = data.name || '';
            const community = data.address?.community || '';
            
            if (hostelName && community) {
                const existing = await this.findExistingHostel(hostelName, community);
                if (existing) {
                    console.log('⚠️ Duplicate hostel detected, returning existing ID:', existing.id);
                    
                    // Update signup count on existing hostel
                    await this.incrementSignups(existing.id);
                    
                    return existing.id;
                }
            }

            // Generate a new document reference
            const hostelRef = doc(collection(db, COLLECTIONS.HOSTELS));
            const hostelId = hostelRef.id;

            const hostelData = {
                ...data,
                id: hostelId,
                current_signups_count: data.current_signups_count || 1,
                status: 'AWARENESS',
                readiness_score: 10,
                created_at: serverTimestamp(),
                updated_at: serverTimestamp()
            };

            await setDoc(hostelRef, hostelData);
            console.log('✅ New hostel created with ID:', hostelId);
            return hostelId;
        } catch (error) {
            console.error('Error creating hostel:', error);
            throw error;
        }
    },

    /**
     * Update hostel
     */
    async updateHostel(hostelId: string, data: Partial<Hostel>): Promise<void> {
        try {
            const hostelRef = doc(db, COLLECTIONS.HOSTELS, hostelId);
            await updateDoc(hostelRef, {
                ...data,
                updated_at: serverTimestamp()
            });
        } catch (error) {
            console.error('Error updating hostel:', error);
            throw error;
        }
    },

    /**
     * Delete hostel (admin only)
     */
    async deleteHostel(hostelId: string): Promise<void> {
        try {
            const batch = writeBatch(db);

            // Delete hostel
            const hostelRef = doc(db, COLLECTIONS.HOSTELS, hostelId);
            batch.delete(hostelRef);

            // Remove hostel association from users
            const usersQuery = query(
                collection(db, COLLECTIONS.USERS),
                where('current_hostel_id', '==', hostelId)
            );
            const usersSnapshot = await getDocs(usersQuery);

            usersSnapshot.docs.forEach(userDoc => {
                batch.update(userDoc.ref, {
                    current_hostel_id: null,
                    current_hostel_name: null,
                    updated_at: serverTimestamp()
                });
            });

            await batch.commit();
        } catch (error) {
            console.error('Error deleting hostel:', error);
            throw error;
        }
    },

    // ============================================================
    // MERGE HOSTELS - NEW COMPREHENSIVE METHOD
    // ============================================================
    /**
     * Merge two hostels (move all data from source to target, delete source)
     */
    async mergeHostels(sourceId: string, targetId: string): Promise<void> {
        try {
            console.log(`🔄 Merging hostel ${sourceId} into ${targetId}`);
            
            const batch = writeBatch(db);

            // 1. Move all users from source to target
            const usersQuery = query(
                collection(db, COLLECTIONS.USERS),
                where('current_hostel_id', '==', sourceId)
            );
            const usersSnapshot = await getDocs(usersQuery);
            
            usersSnapshot.docs.forEach(userDoc => {
                batch.update(userDoc.ref, {
                    current_hostel_id: targetId,
                    updated_at: serverTimestamp()
                });
            });

            // 2. Move all questionnaire responses
            const responsesQuery = query(
                collection(db, 'questionnaire_responses'),
                where('hostel_id', '==', sourceId)
            );
            const responsesSnapshot = await getDocs(responsesQuery);
            
            responsesSnapshot.docs.forEach(responseDoc => {
                batch.update(responseDoc.ref, {
                    hostel_id: targetId,
                    updated_at: serverTimestamp()
                });
            });

            // 3. Update champion reference if exists
            const sourceHostel = await this.getHostel(sourceId);
            if (sourceHostel?.champion_uid) {
                batch.update(doc(db, COLLECTIONS.USERS, sourceHostel.champion_uid), {
                    current_hostel_id: targetId,
                    updated_at: serverTimestamp()
                });
            }

            // 4. Update target hostel stats
            const targetHostelRef = doc(db, COLLECTIONS.HOSTELS, targetId);
            batch.update(targetHostelRef, {
                current_signups_count: increment(usersSnapshot.size),
                updated_at: serverTimestamp()
            });

            // 5. Delete source hostel
            const sourceHostelRef = doc(db, COLLECTIONS.HOSTELS, sourceId);
            batch.delete(sourceHostelRef);

            // 6. Create merge history record
            const mergeRef = doc(collection(db, 'hostel_merges'));
            batch.set(mergeRef, {
                sourceId,
                targetId,
                sourceName: sourceHostel?.name,
                targetName: (await this.getHostel(targetId))?.name,
                usersMoved: usersSnapshot.size,
                responsesMoved: responsesSnapshot.size,
                mergedAt: serverTimestamp(),
                mergedBy: auth.currentUser?.uid || 'system'
            });

            await batch.commit();
            console.log('✅ Merge completed successfully');
            
        } catch (error) {
            console.error('Error merging hostels:', error);
            throw error;
        }
    },

    // ============================================================
    // MEMBERS MANAGEMENT
    // ============================================================

    /**
     * Get hostel members
     */
    async getMembers(hostelId: string): Promise<HostelMember[]> {
        try {
            if (!hostelId) return [];

            const q = query(
                collection(db, COLLECTIONS.USERS),
                where('current_hostel_id', '==', hostelId)
            );

            const snapshot = await getDocs(q);
            return snapshot.docs.map(doc => {
                const data = doc.data();
                return {
                    uid: doc.id,
                    fullName: data.full_name || '',
                    email: data.email || '',
                    phoneNumber: data.phone || '',
                    role: data.primary_role || 'user',
                    room: data.current_room_number || '',
                    is_champion: data.roles?.is_champion || false,
                    is_manager: data.roles?.is_caretaker || false,
                    questionnaire_completed: data.questionnaire_completed || false,
                    joined_at: data.created_at
                };
            });
        } catch (error) {
            console.error('Error fetching members:', error);
            return [];
        }
    },

    /**
     * Add member to hostel
     */
    async addMember(hostelId: string, userId: string, roomNumber?: string): Promise<void> {
        try {
            const batch = writeBatch(db);

            // Update user
            const userRef = doc(db, COLLECTIONS.USERS, userId);
            batch.update(userRef, {
                current_hostel_id: hostelId,
                current_room_number: roomNumber?.toUpperCase() || '',
                updated_at: serverTimestamp()
            });

            // Increment hostel signups
            const hostelRef = doc(db, COLLECTIONS.HOSTELS, hostelId);
            batch.update(hostelRef, {
                current_signups_count: increment(1),
                updated_at: serverTimestamp()
            });

            await batch.commit();
        } catch (error) {
            console.error('Error adding member:', error);
            throw error;
        }
    },

    /**
     * Remove member from hostel
     */
    async removeMember(hostelId: string, userId: string): Promise<void> {
        try {
            const batch = writeBatch(db);

            // Update user
            const userRef = doc(db, COLLECTIONS.USERS, userId);
            batch.update(userRef, {
                current_hostel_id: null,
                current_hostel_name: null,
                current_room_number: null,
                updated_at: serverTimestamp()
            });

            // Decrement hostel signups
            const hostelRef = doc(db, COLLECTIONS.HOSTELS, hostelId);
            batch.update(hostelRef, {
                current_signups_count: increment(-1),
                updated_at: serverTimestamp()
            });

            await batch.commit();
        } catch (error) {
            console.error('Error removing member:', error);
            throw error;
        }
    },

    // ============================================================
    // CHAMPION MANAGEMENT
    // ============================================================

    /**
     * Check if user is champion of hostel
     */
    async isUserChampion(hostelId: string, userId: string): Promise<boolean> {
        try {
            if (!hostelId || !userId) return false;

            const hostel = await this.getHostel(hostelId);
            if (hostel?.champion_uid === userId) return true;

            const userRef = doc(db, COLLECTIONS.USERS, userId);
            const userDoc = await getDoc(userRef);

            if (userDoc.exists()) {
                const userData = userDoc.data();
                if (userData.roles?.is_champion && userData.current_hostel_id === hostelId) {
                    return true;
                }
            }

            return false;
        } catch (error) {
            console.error('Error checking champion status:', error);
            return false;
        }
    },

    /**
     * Set user as champion
     */
    async setChampion(hostelId: string, userId: string): Promise<void> {
        try {
            const batch = writeBatch(db);

            const hostelRef = doc(db, COLLECTIONS.HOSTELS, hostelId);
            batch.update(hostelRef, {
                champion_uid: userId,
                updated_at: serverTimestamp()
            });

            const userRef = doc(db, COLLECTIONS.USERS, userId);
            batch.update(userRef, {
                'roles.is_champion': true,
                updated_at: serverTimestamp()
            });

            await batch.commit();
        } catch (error) {
            console.error('Error setting champion:', error);
            throw error;
        }
    },

    // ============================================================
    // STATS ENGINE
    // ============================================================

    /**
     * Get comprehensive hostel statistics
     */
    async getStats(hostelId: string): Promise<HostelStats | null> {
        try {
            const hostel = await this.getHostel(hostelId);
            if (!hostel) return null;

            const members = await this.getMembers(hostelId);

            const responsesQuery = query(
                collection(db, 'questionnaire_responses'),
                where('hostel_id', '==', hostelId)
            );
            const responsesSnapshot = await getDocs(responsesQuery);

            const verifiedMembers = members.filter(m => m.questionnaire_completed);
            const progress = hostel.target_signups > 0
                ? (verifiedMembers.length / hostel.target_signups) * 100
                : 0;

            let totalSpend = 0;
            let spendCount = 0;
            responsesSnapshot.docs.forEach(doc => {
                const data = doc.data();
                const spend = data.role_specific?.internetNeeds?.monthlySpend;
                if (spend) {
                    const numericSpend = parseFloat(spend.replace(/[^0-9.-]+/g, ''));
                    if (!isNaN(numericSpend)) {
                        totalSpend += numericSpend;
                        spendCount++;
                    }
                }
            });
            const avgMonthlySpend = spendCount > 0 ? totalSpend / spendCount : 0;

            const frustrations: Record<string, number> = {};
            const problems: Record<string, number> = {};
            const activities: Record<string, number> = {};

            responsesSnapshot.docs.forEach(doc => {
                const data = doc.data();
                const frustration = data.role_specific?.internetNeeds?.currentFrustration;
                if (frustration) frustrations[frustration] = (frustrations[frustration] || 0) + 1;

                const tenantProblems = data.role_specific?.internetNeeds?.currentProblems || [];
                tenantProblems.forEach((problem: string) => {
                    problems[problem] = (problems[problem] || 0) + 1;
                });

                const tenantActivities = data.role_specific?.internetNeeds?.primaryActivities || [];
                tenantActivities.forEach((activity: string) => {
                    activities[activity] = (activities[activity] || 0) + 1;
                });
            });

            let commitmentCount = 0;
            responsesSnapshot.docs.forEach(doc => {
                const data = doc.data();
                if (data.final_decision === 'READY TO JOIN') {
                    commitmentCount++;
                }
            });
            const commitmentRate = responsesSnapshot.size > 0
                ? (commitmentCount / responsesSnapshot.size) * 100
                : 0;

            const champions = members.filter(m => m.is_champion);
            const managers = members.filter(m => m.is_manager);

            return {
                totalTenants: members.length,
                totalChampions: champions.length,
                totalManagers: managers.length,
                avgMonthlySpend,
                commonFrustrations: Object.entries(frustrations)
                    .sort((a, b) => b[1] - a[1])
                    .slice(0, 5)
                    .map(([key, value]) => ({ frustration: key, count: value })),
                commonProblems: Object.entries(problems)
                    .sort((a, b) => b[1] - a[1])
                    .slice(0, 5)
                    .map(([key, value]) => ({ problem: key, count: value })),
                activityBreakdown: Object.entries(activities)
                    .sort((a, b) => b[1] - a[1])
                    .map(([key, value]) => ({ activity: key, count: value })),
                commitmentRate,
                progress: Math.min(100, progress)
            };
        } catch (error) {
            console.error('Error fetching hostel stats:', error);
            return null;
        }
    },

    /**
     * Increment signups count
     */
    async incrementSignups(hostelId: string): Promise<void> {
        try {
            if (!hostelId || hostelId.trim() === '') {
                console.error('❌ Cannot increment signups: hostelId is empty');
                throw new Error('Hostel ID is required');
            }

            console.log('📈 Incrementing signups for hostel:', hostelId);

            const hostelRef = doc(db, COLLECTIONS.HOSTELS, hostelId);
            await updateDoc(hostelRef, {
                current_signups_count: increment(1),
                updated_at: serverTimestamp()
            });

            this.calculateReadinessScore(hostelId).catch(err =>
                console.error('Error recalculating readiness score:', err)
            );

            console.log('✅ Successfully incremented signups');
        } catch (error) {
            console.error('Error incrementing signups:', error);
            throw error;
        }
    },

    /**
     * Calculate readiness score based on signups
     */
    async calculateReadinessScore(hostelId: string): Promise<void> {
        try {
            const hostel = await this.getHostel(hostelId);
            if (!hostel) return;

            const members = await this.getMembers(hostelId);
            const verifiedMembers = members.filter(m => m.questionnaire_completed);

            const score = hostel.target_signups > 0
                ? Math.min(100, (verifiedMembers.length / hostel.target_signups) * 100)
                : 0;

            const hostelRef = doc(db, COLLECTIONS.HOSTELS, hostelId);
            await updateDoc(hostelRef, {
                readiness_score: Math.round(score),
                updated_at: serverTimestamp()
            });
        } catch (error) {
            console.error('Error calculating readiness score:', error);
        }
    },

    // ============================================================
    // UPDATES MANAGEMENT
    // ============================================================

    /**
     * Create hostel update
     */
    async createUpdate(
        hostelId: string,
        data: { title: string; message: string; priority: 'LOW' | 'MEDIUM' | 'HIGH' },
        createdBy: string,
        createdByName: string
    ): Promise<string> {
        try {
            const updateData = {
                ...data,
                hostel_id: hostelId,
                created_by: createdBy,
                created_by_name: createdByName,
                created_at: serverTimestamp(),
                status: 'ACTIVE'
            };

            const docRef = await addDoc(collection(db, COLLECTIONS.HOSTEL_UPDATES), updateData);
            return docRef.id;
        } catch (error) {
            console.error('Error creating update:', error);
            throw error;
        }
    },

    /**
     * Get hostel updates
     */
    async getUpdates(hostelId: string, limitCount: number = 10): Promise<HostelUpdate[]> {
        try {
            const q = query(
                collection(db, COLLECTIONS.HOSTEL_UPDATES),
                where('hostel_id', '==', hostelId),
                where('status', '==', 'ACTIVE'),
                orderBy('created_at', 'desc'),
                limit(limitCount)
            );

            const snapshot = await getDocs(q);
            return snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            })) as HostelUpdate[];
        } catch (error) {
            console.error('Error fetching updates:', error);
            return [];
        }
    },

    /**
     * Delete hostel update
     */
    async deleteUpdate(updateId: string): Promise<void> {
        try {
            const updateRef = doc(db, COLLECTIONS.HOSTEL_UPDATES, updateId);
            await updateDoc(updateRef, {
                status: 'DELETED',
                updated_at: serverTimestamp()
            });
        } catch (error) {
            console.error('Error deleting update:', error);
            throw error;
        }
    },

    // ============================================================
    // SEARCH & UTILITY
    // ============================================================

    /**
     * Search hostels by name or location
     */
    async searchHostels(searchTerm: string): Promise<Hostel[]> {
        try {
            const snapshot = await getDocs(collection(db, COLLECTIONS.HOSTELS));

            let hostels = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            })) as Hostel[];

            if (searchTerm) {
                const term = searchTerm.toUpperCase();
                hostels = hostels.filter(h =>
                    h.name?.toUpperCase().includes(term) ||
                    h.address?.community?.toUpperCase().includes(term) ||
                    h.school_id?.toUpperCase().includes(term)
                );
            }

            return hostels.slice(0, 20);
        } catch (error) {
            console.error('Error searching hostels:', error);
            return [];
        }
    },

    /**
     * Get hostels by landlord
     */
    async getHostelsByLandlord(landlordId: string): Promise<Hostel[]> {
        try {
            const q = query(
                collection(db, COLLECTIONS.HOSTELS),
                where('landlord_id', '==', landlordId)
            );

            const snapshot = await getDocs(q);
            return snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            })) as Hostel[];
        } catch (error) {
            console.error('Error fetching landlord hostels:', error);
            return [];
        }
    },

    /**
     * Get hostels by location
     */
    async getHostelsByLocation(locationId: string): Promise<Hostel[]> {
        try {
            const snapshot = await getDocs(collection(db, COLLECTIONS.HOSTELS));
            
            const hostels = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            })) as Hostel[];

            return hostels.filter(h => 
                h.location_ids?.lga_id === locationId ||
                h.location_ids?.state_id === locationId ||
                h.location_ids?.country_id === locationId ||
                h.location_ids?.school_id === locationId ||
                h.location_ids?.community_id === locationId ||
                h.location_ids?.street_id === locationId
            );
        } catch (error) {
            console.error('Error fetching hostels by location:', error);
            return [];
        }
    },

    /**
     * Get overall platform stats
     */
    async getOverallStats(): Promise<any> {
        try {
            const hostelsSnapshot = await getDocs(collection(db, COLLECTIONS.HOSTELS));
            const tenantsSnapshot = await getDocs(collection(db, 'questionnaire_responses'));
            const usersSnapshot = await getDocs(collection(db, COLLECTIONS.USERS));

            const totalHostels = hostelsSnapshot.size;
            const activeHostels = hostelsSnapshot.docs.filter(doc =>
                ['AWARENESS', 'ACTIVE', 'LIVE'].includes(doc.data().status)
            ).length;

            const totalResponses = tenantsSnapshot.size;
            const uniqueUsers = new Set(tenantsSnapshot.docs.map(doc => doc.data().user_uid)).size;

            let totalPotentialRevenue = 0;
            tenantsSnapshot.docs.forEach(doc => {
                const data = doc.data();
                if (data.final_decision === 'READY TO JOIN') {
                    totalPotentialRevenue += 15000;
                }
            });

            return {
                totalHostels,
                activeHostels,
                totalResponses,
                uniqueUsers,
                totalUsers: usersSnapshot.size,
                totalPotentialRevenue,
                conversionRate: totalResponses > 0
                    ? (tenantsSnapshot.docs.filter(d => d.data().final_decision === 'READY TO JOIN').length / totalResponses) * 100
                    : 0,
                totalMembers: usersSnapshot.size,
                totalCapacity: totalHostels * 40 // Rough estimate
            };
        } catch (error) {
            console.error('Error fetching overall stats:', error);
            throw error;
        }
    },

    // ============================================================
    // ADMIN CLEANUP UTILITY
    // ============================================================
    /**
     * Find and list all duplicate hostels (ADMIN ONLY)
     */
    async findDuplicateHostels(): Promise<{ [key: string]: Hostel[] }> {
        try {
            const snapshot = await getDocs(collection(db, COLLECTIONS.HOSTELS));
            const hostels = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Hostel));
            
            const groups: { [key: string]: Hostel[] } = {};
            
            hostels.forEach(hostel => {
                if (!hostel.name || !hostel.address?.community) return;
                
                const key = `${hostel.name.toUpperCase().trim()}-${hostel.address.community.toUpperCase().trim()}`;
                
                if (!groups[key]) {
                    groups[key] = [];
                }
                groups[key].push(hostel);
            });
            
            // Return only groups with more than one hostel
            const duplicates: { [key: string]: Hostel[] } = {};
            Object.keys(groups).forEach(key => {
                if (groups[key].length > 1) {
                    duplicates[key] = groups[key];
                }
            });
            
            return duplicates;
        } catch (error) {
            console.error('Error finding duplicate hostels:', error);
            return {};
        }
    }
};