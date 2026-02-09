import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signInWithPopup,
    GoogleAuthProvider,
    signOut
} from "firebase/auth";
import { doc, setDoc, getDoc, Timestamp } from "firebase/firestore";
import { auth, db, UserProfile } from "./firebase";

// 1. Define required types
interface RegisterPayload {
    email: string;
    password: string;
    fullName: string;
    phoneNumber: string;
}

// Helper to generate a unique referral code
const generateReferralCode = (uid: string): string => uid.slice(0, 8).toUpperCase();

/**
 * Ensures the Firestore profile exists for any new user (Email/Password or Google).
 */
const ensureUserProfile = async (user: any, fullName?: string, phoneNumber?: string) => {
    const userRef = doc(db, "users", user.uid);
    const userSnap = await getDoc(userRef);

    if (!userSnap.exists()) {
        const profileData: UserProfile = {
            uid: user.uid,
            email: user.email || '',
            fullName: fullName || user.displayName || 'New User',
            phoneNumber: phoneNumber || '',
            role: 'tenant', // Default role upon creation
            hostel_id: null,
            is_champion: false,
            questionnaire_completed: false,
            referral_code: generateReferralCode(user.uid),
            created_at: Timestamp.fromDate(new Date()),
        };
        await setDoc(userRef, profileData);
    }
};

// 2. Email/Password Registration
export const registerUser = async ({ email, password, fullName, phoneNumber }: RegisterPayload) => {
    try {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        await ensureUserProfile(userCredential.user, fullName, phoneNumber);
        return userCredential.user;
    } catch (error) {
        if (error instanceof Error) throw new Error(error.message);
        throw new Error("An unknown error occurred during registration.");
    }
};

// 3. Email/Password Login
export const loginUser = async (email: string, password: string) => {
    try {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        return userCredential.user;
    } catch (error) {
        if (error instanceof Error) throw new Error(error.message);
        throw new Error("An unknown error occurred during login.");
    }
};

// 4. Google Sign-In (NEW)
export const signInWithGoogle = async () => {
    try {
        const provider = new GoogleAuthProvider();
        // Request the user's phone number if possible (though Firebase often requires manual input later)
        provider.addScope('profile');
        provider.addScope('email');

        const result = await signInWithPopup(auth, provider);

        // Ensure the profile is created/updated in Firestore
        await ensureUserProfile(result.user);

        return result.user;
    } catch (error) {
        if (error instanceof Error) throw new Error(error.message);
        throw new Error("An unknown error occurred during Google sign-in.");
    }
}

// 5. Sign Out
export const logoutUser = async () => {
    await signOut(auth);
};