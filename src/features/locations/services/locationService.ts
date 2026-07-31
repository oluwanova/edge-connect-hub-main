// src/features/locations/services/locationService.ts
import { db } from '@/core/config/firebase';
import { hostelService } from '@/features/hostels/services/hostelService';
import {
    collection,
    query,
    where,
    getDocs,
    doc,
    getDoc,
    addDoc,
    updateDoc,
    deleteDoc,
    orderBy,
    serverTimestamp,
    writeBatch
} from 'firebase/firestore';
import { Location, LocationType, LocationPath } from '../types/location.types';
import { COLLECTIONS } from '@/core/config/constants';

export const locationService = {
    // ============================================================
    // PUBLIC METHODS (Read-only)
    // ============================================================

    /**
     * Get all locations
     */
    async getAllLocations(): Promise<Location[]> {
        try {
            const snapshot = await getDocs(collection(db, COLLECTIONS.LOCATIONS));
            return snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            })) as Location[];
        } catch (error) {
            console.error('Error fetching all locations:', error);
            return [];
        }
    },

    /**
     * Get locations by type
     */
    async getLocationsByType(type: LocationType, parentId?: string): Promise<Location[]> {
        try {
            let q;
            
            if (parentId) {
                q = query(
                    collection(db, COLLECTIONS.LOCATIONS),
                    where('type', '==', type),
                    where('parent_id', '==', parentId)
                );
            } else {
                q = query(
                    collection(db, COLLECTIONS.LOCATIONS),
                    where('type', '==', type)
                );
            }

            const snapshot = await getDocs(q);
            return snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            })) as Location[];
        } catch (error) {
            console.error('Error fetching locations by type:', error);
            
            // Fallback: get all and filter manually
            try {
                const all = await this.getAllLocations();
                let filtered = all.filter(loc => loc.type === type);
                if (parentId) {
                    filtered = filtered.filter(loc => loc.parent_id === parentId);
                }
                return filtered.sort((a, b) => a.name.localeCompare(b.name));
            } catch {
                return [];
            }
        }
    },

    /**
     * Get location by ID
     */
    async getLocationById(locationId: string): Promise<Location | null> {
        try {
            const locationRef = doc(db, COLLECTIONS.LOCATIONS, locationId);
            const locationDoc = await getDoc(locationRef);
            return locationDoc.exists()
                ? { id: locationDoc.id, ...locationDoc.data() } as Location
                : null;
        } catch (error) {
            console.error('Error fetching location:', error);
            return null;
        }
    },

    /**
     * Get full path from root to a location
     */
    async getLocationPath(locationId: string): Promise<LocationPath | null> {
        try {
            const location = await this.getLocationById(locationId);
            if (!location) return null;

            return {
                id: location.id!,
                name: location.name,
                type: location.type,
                path: location.path || [],
                path_names: location.path_names || []
            };
        } catch (error) {
            console.error('Error fetching location path:', error);
            return null;
        }
    },

    /**
     * Search locations
     */
    async searchLocations(searchTerm: string, type?: LocationType): Promise<Location[]> {
        try {
            const all = await this.getAllLocations();
            
            let filtered = all.filter(loc =>
                loc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                loc.short_name?.toLowerCase().includes(searchTerm.toLowerCase())
            );

            if (type) {
                filtered = filtered.filter(loc => loc.type === type);
            }

            return filtered;
        } catch (error) {
            console.error('Error searching locations:', error);
            return [];
        }
    },

    // ============================================================
    // LOCATION GENERATION FROM DATA
    // ============================================================

    /**
     * Generate locations from existing hostel data
     */
    async generateLocationsFromData(): Promise<void> {
        try {
            console.log('📍 Generating locations from existing data...');
            
            // Get all hostels
            const hostels = await hostelService.getAllHostels();
            
            // Track unique locations
            const countries = new Map<string, { name: string, short_name: string }>();
            const states = new Map<string, Set<string>>();
            const lgas = new Map<string, Set<string>>();
            const communities = new Map<string, Set<string>>();
            const schools = new Map<string, Set<string>>();

            // Process each hostel
            for (const hostel of hostels) {
                const address = hostel.address || {};
                const locationIds = hostel.location_ids || {};
                
                // Country
                const countryName = address.country || 'Nigeria';
                const countryKey = countryName.toUpperCase();
                if (!countries.has(countryKey)) {
                    countries.set(countryKey, {
                        name: countryName,
                        short_name: countryName.substring(0, 2).toUpperCase()
                    });
                }

                // State
                if (address.state) {
                    const stateKey = `${countryKey}|${address.state.toUpperCase()}`;
                    if (!states.has(countryKey)) {
                        states.set(countryKey, new Set());
                    }
                    states.get(countryKey)!.add(address.state);
                }

                // LGA
                if (locationIds.lga_id && address.state) {
                    const stateKey = address.state.toUpperCase();
                    const lgaKey = `${countryKey}|${stateKey}|${locationIds.lga_id.toUpperCase()}`;
                    
                    const mapKey = `${countryKey}|${stateKey}`;
                    if (!lgas.has(mapKey)) {
                        lgas.set(mapKey, new Set());
                    }
                    lgas.get(mapKey)!.add(locationIds.lga_id);
                }

                // Community
                if (address.community && locationIds.lga_id) {
                    const communityKey = `${countryKey}|${address.state?.toUpperCase()}|${locationIds.lga_id.toUpperCase()}`;
                    
                    if (!communities.has(communityKey)) {
                        communities.set(communityKey, new Set());
                    }
                    communities.get(communityKey)!.add(address.community);
                }

                // School
                if (hostel.school_id && locationIds.lga_id) {
                    const schoolKey = `${countryKey}|${address.state?.toUpperCase()}|${locationIds.lga_id.toUpperCase()}`;
                    
                    if (!schools.has(schoolKey)) {
                        schools.set(schoolKey, new Set());
                    }
                    schools.get(schoolKey)!.add(hostel.school_id);
                }
            }

            console.log('📍 Found locations:', {
                countries: countries.size,
                states: states.size,
                lgas: lgas.size,
                communities: communities.size,
                schools: schools.size
            });

            const batch = writeBatch(db);

            // Create countries
            const countryIds = new Map<string, string>();
            for (const [key, country] of countries) {
                const countryRef = doc(collection(db, COLLECTIONS.LOCATIONS));
                countryIds.set(key, countryRef.id);
                
                batch.set(countryRef, {
                    name: country.name,
                    type: 'country',
                    short_name: country.short_name,
                    path: [],
                    path_names: [],
                    is_active: true,
                    created_at: serverTimestamp(),
                    updated_at: serverTimestamp()
                });
            }

            // Create states
            const stateIds = new Map<string, string>();
            for (const [countryKey, stateSet] of states) {
                const countryId = countryIds.get(countryKey);
                if (!countryId) continue;

                for (const stateName of stateSet) {
                    const stateRef = doc(collection(db, COLLECTIONS.LOCATIONS));
                    const stateKey = `${countryKey}|${stateName.toUpperCase()}`;
                    stateIds.set(stateKey, stateRef.id);

                    batch.set(stateRef, {
                        name: stateName,
                        type: 'state',
                        short_name: stateName.substring(0, 3).toUpperCase(),
                        parent_id: countryId,
                        path: [countryId],
                        path_names: [countries.get(countryKey)!.name],
                        is_active: true,
                        created_at: serverTimestamp(),
                        updated_at: serverTimestamp()
                    });
                }
            }

            // Create LGAs
            const lgaIds = new Map<string, string>();
            for (const [mapKey, lgaSet] of lgas) {
                const [countryKey, stateName] = mapKey.split('|');
                const stateKey = `${countryKey}|${stateName}`;
                const stateId = stateIds.get(stateKey);
                
                if (!stateId) continue;

                for (const lgaName of lgaSet) {
                    const lgaRef = doc(collection(db, COLLECTIONS.LOCATIONS));
                    const lgaKey = `${mapKey}|${lgaName.toUpperCase()}`;
                    lgaIds.set(lgaKey, lgaRef.id);

                    const path = [countryIds.get(countryKey)!, stateId];
                    const path_names = [
                        countries.get(countryKey)!.name,
                        stateName
                    ];

                    batch.set(lgaRef, {
                        name: lgaName,
                        type: 'lga',
                        short_name: lgaName.substring(0, 3).toUpperCase(),
                        parent_id: stateId,
                        path,
                        path_names,
                        is_active: true,
                        created_at: serverTimestamp(),
                        updated_at: serverTimestamp()
                    });
                }
            }

            // Create Communities
            for (const [mapKey, communitySet] of communities) {
                const [countryKey, stateName, lgaName] = mapKey.split('|');
                const lgaKey = `${countryKey}|${stateName}|${lgaName}`;
                const lgaId = lgaIds.get(lgaKey);
                
                if (!lgaId) continue;

                for (const communityName of communitySet) {
                    const communityRef = doc(collection(db, COLLECTIONS.LOCATIONS));

                    const path = [
                        countryIds.get(countryKey)!,
                        stateIds.get(`${countryKey}|${stateName}`)!,
                        lgaId
                    ];
                    const path_names = [
                        countries.get(countryKey)!.name,
                        stateName,
                        lgaName
                    ];

                    batch.set(communityRef, {
                        name: communityName,
                        type: 'community',
                        short_name: communityName.substring(0, 3).toUpperCase(),
                        parent_id: lgaId,
                        path,
                        path_names,
                        is_active: true,
                        created_at: serverTimestamp(),
                        updated_at: serverTimestamp()
                    });
                }
            }

            // Create Schools
            for (const [mapKey, schoolSet] of schools) {
                const [countryKey, stateName, lgaName] = mapKey.split('|');
                const lgaKey = `${countryKey}|${stateName}|${lgaName}`;
                const lgaId = lgaIds.get(lgaKey);
                
                if (!lgaId) continue;

                for (const schoolName of schoolSet) {
                    const schoolRef = doc(collection(db, COLLECTIONS.LOCATIONS));

                    const path = [
                        countryIds.get(countryKey)!,
                        stateIds.get(`${countryKey}|${stateName}`)!,
                        lgaId
                    ];
                    const path_names = [
                        countries.get(countryKey)!.name,
                        stateName,
                        lgaName
                    ];

                    batch.set(schoolRef, {
                        name: schoolName,
                        type: 'school',
                        short_name: schoolName.substring(0, 3).toUpperCase(),
                        parent_id: lgaId,
                        path,
                        path_names,
                        is_active: true,
                        created_at: serverTimestamp(),
                        updated_at: serverTimestamp()
                    });
                }
            }

            await batch.commit();
            console.log('✅ Locations generated successfully from hostel data');

        } catch (error) {
            console.error('Error generating locations:', error);
            throw error;
        }
    },

    /**
     * Seed initial base country only
     */
    async seedInitialLocations(): Promise<void> {
        try {
            // Check if already seeded
            const existing = await this.getLocationsByType('country');
            if (existing.length > 0) {
                console.log('Locations already seeded');
                return;
            }

            // Only create Nigeria as the base country
            await this.createLocation({
                name: 'Nigeria',
                type: 'country',
                short_name: 'NG'
            });

            console.log('✅ Base country created. Run generateLocationsFromData() to populate from hostels.');
            
        } catch (error) {
            console.error('Error seeding locations:', error);
            throw error;
        }
    },

    // ============================================================
    // ADMIN METHODS (Write)
    // ============================================================

    /**
     * Create new location (admin only)
     */
    async createLocation(data: Omit<Location, 'id' | 'created_at' | 'updated_at' | 'is_active' | 'path' | 'path_names'>): Promise<Location> {
        try {
            // Build path arrays
            let path: string[] = [];
            let path_names: string[] = [];

            if (data.parent_id) {
                const parent = await this.getLocationById(data.parent_id);
                if (parent) {
                    path = [...(parent.path || []), parent.id!];
                    path_names = [...(parent.path_names || []), parent.name];
                }
            }

            const locationData = {
                ...data,
                path,
                path_names,
                is_active: true,
                created_at: serverTimestamp(),
                updated_at: serverTimestamp()
            };

            const docRef = await addDoc(collection(db, COLLECTIONS.LOCATIONS), locationData);
            return { id: docRef.id, ...locationData } as Location;
        } catch (error) {
            console.error('Error creating location:', error);
            throw error;
        }
    },

    /**
     * Update location (admin only)
     */
    async updateLocation(locationId: string, data: Partial<Location>): Promise<void> {
        try {
            const locationRef = doc(db, COLLECTIONS.LOCATIONS, locationId);
            const updateData = {
                ...data,
                updated_at: serverTimestamp()
            };
            await updateDoc(locationRef, updateData);

            // If name changed, update all children's path_names
            if (data.name) {
                await this.updateChildrenPaths(locationId, data.name);
            }
        } catch (error) {
            console.error('Error updating location:', error);
            throw error;
        }
    },

    /**
     * Update children paths when parent name changes
     */
    async updateChildrenPaths(parentId: string, newParentName: string): Promise<void> {
        try {
            const children = await this.getLocationsByType('state', parentId);
            const batch = writeBatch(db);

            for (const child of children) {
                const childRef = doc(db, COLLECTIONS.LOCATIONS, child.id!);
                const pathNames = [...(child.path_names || [])];
                if (pathNames.length > 0) {
                    pathNames[pathNames.length - 1] = newParentName;
                }

                batch.update(childRef, {
                    path_names: pathNames,
                    updated_at: serverTimestamp()
                });
            }

            await batch.commit();
        } catch (error) {
            console.error('Error updating children paths:', error);
            throw error;
        }
    },

    /**
     * Deactivate location (soft delete)
     */
    async deactivateLocation(locationId: string): Promise<void> {
        try {
            const locationRef = doc(db, COLLECTIONS.LOCATIONS, locationId);
            await updateDoc(locationRef, {
                is_active: false,
                updated_at: serverTimestamp()
            });
        } catch (error) {
            console.error('Error deactivating location:', error);
            throw error;
        }
    }
};