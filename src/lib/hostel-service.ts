import { db, HostelData, UserProfile, PlanType } from "./firebase";
import { collection, doc, setDoc, getDocs, query, where, GeoPoint, Timestamp, runTransaction, getDoc } from "firebase/firestore";

// --- HELPERS ---

/** 
 * Clean text for IDs (Removes spaces/special chars): 
 */
const cleanForId = (text: string): string => {
    return text.toUpperCase().replace(/[^A-Z0-9]/g, '');
};

/**
 * Generates a deterministic ID: SCHOOL-COMMUNITY-HOUSENAME
 */
const generateHostelId = (school: string, community: string, houseName: string): string => {
    const s = cleanForId(school).substring(0, 15);
    const c = cleanForId(community).substring(0, 15);
    const n = cleanForId(houseName);
    return `${s}-${c}-${n}`;
};

/** Normalizes text for display: Trimmed, Uppercase */
const normalizeText = (text: string): string => {
    return text.toUpperCase().trim().replace(/[^A-Z0-9 ]/g, '');
};

interface StructuredAddress {
    houseNumber: string;
    streetName: string;
    community: string;
}

/**
 * Finds or Creates a hostel using DETERMINISTIC IDs.
 */
export const findOrCreateHostel = async (
    championUid: string,
    championProfile: UserProfile,
    houseName: string,
    coords: { lat: number, lng: number },
    schoolId: string,
    addressData: StructuredAddress,
    selectedMaxCapacity: number,
    planType: PlanType
): Promise<{ hostelId: string, isNew: boolean }> => {

    // 1. Generate the Custom Deterministic ID
    const customHostelId = generateHostelId(schoolId, addressData.community, houseName);
    const hostelRef = doc(db, "hostels", customHostelId);

    // 2. Check if this ID already exists
    const hostelSnap = await getDoc(hostelRef);

    if (hostelSnap.exists()) {
        // --- JOIN EXISTING CAMPAIGN ---
        const userRef = doc(db, "users", championUid);

        await runTransaction(db, async (transaction) => {
            const freshHostelDoc = await transaction.get(hostelRef);
            if (!freshHostelDoc.exists()) throw "Hostel vanished";

            const freshData = freshHostelDoc.data() as HostelData;

            // PREVENT BANDWIDTH RUIN
            if (freshData.current_signups_count >= freshData.max_capacity) {
                throw new Error("This cluster is at maximum capacity. Please contact admin to start a parallel node.");
            }

            // Update User Profile
            transaction.update(userRef, {
                hostel_id: customHostelId,
                is_champion: false,
            });

            // Increment Count
            transaction.update(hostelRef, {
                current_signups_count: freshData.current_signups_count + 1
            });
        });

        return { hostelId: customHostelId, isNew: false };
    }

    // --- CREATE NEW CAMPAIGN (New ID) ---

    const calculatedTarget = Math.floor(selectedMaxCapacity * 0.75);

    const normHouseName = normalizeText(houseName);
    const normSchool = normalizeText(schoolId);

    const newHostelData: HostelData = {
        id: customHostelId,
        name: normHouseName,
        normalizedName: normHouseName,
        school_id: normSchool,
        planType: planType,
        address: {
            houseNumber: normalizeText(addressData.houseNumber),
            houseName: normHouseName,
            streetName: normalizeText(addressData.streetName),
            community: normalizeText(addressData.community),
        },
        approx_location: new GeoPoint(coords.lat, coords.lng),
        max_capacity: selectedMaxCapacity,
        target_signups: calculatedTarget,
        current_signups_count: 1,
        status: 'AWARENESS',
        readiness_score: 0,
        cluster_id: normSchool,
        telegram_link: "https://t.me/edgelinks_community_default",
        champion_uid: championUid,
        landlord_verified: false,
        created_at: Timestamp.fromDate(new Date()),
    };

    await runTransaction(db, async (transaction) => {
        transaction.set(hostelRef, newHostelData);
        const userRef = doc(db, "users", championUid);
        transaction.update(userRef, {
            hostel_id: customHostelId,
            is_champion: true
        });
    });

    return { hostelId: customHostelId, isNew: true };
};

export const searchHostels = async (schoolId: string) => {
    const hostelsRef = collection(db, "hostels");
    const q = query(hostelsRef, where("school_id", "==", schoolId.toUpperCase()));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() as HostelData }));
};