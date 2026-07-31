// src/features/auth/AuthContext.tsx
import React, { createContext, useContext, useEffect, useState } from 'react';
import {
    User as FirebaseUser,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    sendPasswordResetEmail,
    GoogleAuthProvider,
    signInWithPopup
} from 'firebase/auth';
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from '@/core/config/firebase';
import { ADMIN_EMAILS } from '@/core/config/constants';
import { referralCodeGenerator } from '@/features/referrals/utils/referralCodeGenerator';
import { referralService } from '@/features/referrals/services/referralService';

// ============================================================
// TYPES
// ============================================================
export interface UserRoles {
    is_user: boolean;
    is_resident?: boolean;
    is_property_owner?: boolean;
    is_tenant?: boolean;
    is_champion?: boolean;
    is_caretaker?: boolean;
    is_landlord?: boolean;
    is_investor?: boolean;
    is_admin?: boolean;
}

export type AppRole = 'resident' | 'property_owner' | 'investor' | 'admin';

export const normalizeRole = (data: Pick<UserData, 'primary_role' | 'roles'> | null): AppRole => {
    if (!data) return 'resident';
    if (data.roles?.is_admin || data.primary_role === 'admin') return 'admin';
    if (data.roles?.is_investor || data.primary_role === 'investor') return 'investor';
    if (
        data.roles?.is_property_owner ||
        data.roles?.is_landlord ||
        data.roles?.is_caretaker ||
        data.roles?.is_champion ||
        ['property_owner', 'landlord', 'caretaker', 'champion'].includes(data.primary_role)
    ) return 'property_owner';
    return 'resident';
};

export interface UserData {
    uid: string;
    full_name: string;
    email: string;
    phone: string;
    current_room_number?: string;
    current_hostel_id?: string;
    current_hostel_name?: string;
    roles: UserRoles;
    primary_role: string;
    referral_code: string;
    referred_by?: string;
    questionnaire_completed: boolean;
    created_at: any;
    updated_at: any;
}

interface AuthContextType {
    currentUser: FirebaseUser | null;
    userData: UserData | null;
    loading: boolean;

    // Auth Methods
    signup: (email: string, password: string, userDetails: any, referralCode?: string) => Promise<void>;
    login: (email: string, password: string) => Promise<void>;
    loginWithGoogle: () => Promise<void>;
    logout: () => Promise<void>;
    resetPassword: (email: string) => Promise<void>;

    // Role Helpers - SIMPLIFIED
    hasRole: (role: string) => boolean;
    isAdmin: boolean;
    isInvestor: boolean;
    isResident: boolean;
    isPropertyOwner: boolean;
    isUser: boolean;
    primaryRole: AppRole;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) throw new Error('useAuth must be used within AuthProvider');
    return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [currentUser, setCurrentUser] = useState<FirebaseUser | null>(null);
    const [userData, setUserData] = useState<UserData | null>(null);
    const [loading, setLoading] = useState(true);

    // Helper to save user to localStorage
    const saveUserToLocalStorage = (user: FirebaseUser | null, data: UserData | null) => {
        if (user && data) {
            localStorage.setItem('edgeLinksUser', JSON.stringify({
                uid: user.uid,
                email: user.email,
                displayName: user.displayName,
                userData: data
            }));
            console.log('✅ User saved to localStorage:', user.email);
        } else {
            localStorage.removeItem('edgeLinksUser');
            console.log('❌ User removed from localStorage');
        }
    };

    // ============================================================
    // SIGNUP WITH EMAIL/PASSWORD
    // ============================================================
    const signup = async (email: string, password: string, userDetails: any, referralCode?: string) => {
        try {
            const { user } = await createUserWithEmailAndPassword(auth, email, password);

            const newReferralCode = referralCodeGenerator.generateFromUser(userDetails.fullName, user.uid);

            const requestedRole = userDetails.role || 'resident';
            const selectedRole: AppRole = ADMIN_EMAILS.includes(email)
                ? 'admin'
                : requestedRole === 'investor'
                    ? 'investor'
                    : ['property_owner', 'landlord', 'caretaker', 'champion'].includes(requestedRole)
                        ? 'property_owner'
                        : 'resident';
            const roles: UserRoles = {
                is_user: true,
                is_admin: selectedRole === 'admin',
                is_resident: selectedRole === 'resident',
                is_property_owner: selectedRole === 'property_owner',
                is_investor: selectedRole === 'investor'
            };

            // Legacy flags remain readable by older hostel-management code.
            if (selectedRole === 'resident') roles.is_tenant = true;
            if (selectedRole === 'property_owner') roles.is_landlord = true;

            const newUserData: UserData = {
                uid: user.uid,
                full_name: userDetails.fullName.toUpperCase(),
                email,
                phone: userDetails.phoneNumber || '',
                ...(userDetails.roomNumber && { current_room_number: userDetails.roomNumber.toUpperCase() }),
                roles,
                primary_role: selectedRole,
                referral_code: newReferralCode,
                ...(referralCode && { referred_by: referralCode }),
                questionnaire_completed: false,
                created_at: serverTimestamp(),
                updated_at: serverTimestamp()
            };

            await setDoc(doc(db, 'users', user.uid), newUserData);

            if (referralCode) {
                await referralService.trackReferral(referralCode, user.uid, userDetails.fullName);
            }

            setUserData(newUserData);
            saveUserToLocalStorage(user, newUserData);

        } catch (error: any) {
            console.error('Signup error:', error);
            if (error.code === 'auth/email-already-in-use') {
                throw new Error('This email is already registered. Please login instead.');
            } else if (error.code === 'auth/weak-password') {
                throw new Error('Password should be at least 6 characters.');
            } else if (error.code === 'auth/invalid-email') {
                throw new Error('Please enter a valid email address.');
            } else if (error.code === 'auth/network-request-failed') {
                throw new Error('Network error. Please check your internet connection.');
            } else {
                throw new Error(error.message || 'Failed to create account. Please try again.');
            }
        }
    };

    // ============================================================
    // LOGIN WITH GOOGLE
    // ============================================================
    const loginWithGoogle = async () => {
        try {
            const provider = new GoogleAuthProvider();
            const { user } = await signInWithPopup(auth, provider);

            const userDoc = await getDoc(doc(db, 'users', user.uid));

            let userData: UserData;

            if (!userDoc.exists()) {
                const newReferralCode = referralCodeGenerator.generateFromUser(user.displayName || 'User', user.uid);

                userData = {
                    uid: user.uid,
                    full_name: user.displayName?.toUpperCase() || 'USER',
                    email: user.email || '',
                    phone: user.phoneNumber || '',
                    roles: {
                        is_user: true,
                        is_admin: ADMIN_EMAILS.includes(user.email || ''),
                        is_resident: !ADMIN_EMAILS.includes(user.email || '')
                    },
                    primary_role: ADMIN_EMAILS.includes(user.email || '') ? 'admin' : 'resident',
                    referral_code: newReferralCode,
                    questionnaire_completed: false,
                    created_at: serverTimestamp(),
                    updated_at: serverTimestamp()
                };

                await setDoc(doc(db, 'users', user.uid), userData);
            } else {
                userData = userDoc.data() as UserData;
            }

            setUserData(userData);
            saveUserToLocalStorage(user, userData);

        } catch (error: any) {
            console.error('Google login error:', error);
            if (error.code === 'auth/popup-closed-by-user') {
                throw new Error('Google sign-in was cancelled. Please try again.');
            } else if (error.code === 'auth/popup-blocked') {
                throw new Error('Popup was blocked. Please allow popups for this site.');
            } else if (error.code === 'auth/unauthorized-domain') {
                const hostname = window.location.hostname;
                throw new Error(
                    `Google sign-in is not enabled for ${hostname}. Add ${hostname} in Firebase Authentication → Settings → Authorized domains.`
                );
            } else if (error.code === 'auth/network-request-failed') {
                throw new Error('Network error. Please check your internet connection.');
            } else {
                throw new Error('Failed to sign in with Google. Please try again.');
            }
        }
    };

    // ============================================================
    // LOGIN WITH EMAIL/PASSWORD
    // ============================================================
    const login = async (email: string, password: string) => {
        try {
            const result = await signInWithEmailAndPassword(auth, email, password);
            const user = result.user;

            const userDoc = await getDoc(doc(db, 'users', user.uid));
            if (userDoc.exists()) {
                const userData = userDoc.data() as UserData;
                setUserData(userData);
                saveUserToLocalStorage(user, userData);
            }
        } catch (error: any) {
            console.error('Login error:', error);
            if (error.code === 'auth/user-not-found' || error.code === 'auth/wrong-password' || error.code === 'auth/invalid-credential') {
                throw new Error('Invalid email or password. Please try again.');
            } else if (error.code === 'auth/invalid-email') {
                throw new Error('Please enter a valid email address.');
            } else if (error.code === 'auth/too-many-requests') {
                throw new Error('Too many failed attempts. Please try again later.');
            } else if (error.code === 'auth/network-request-failed') {
                throw new Error('Network error. Please check your internet connection.');
            } else {
                throw new Error('Failed to login. Please try again.');
            }
        }
    };

    // ============================================================
    // LOGOUT
    // ============================================================
    const logout = async () => {
        try {
            await signOut(auth);
            setUserData(null);
            saveUserToLocalStorage(null, null);
        } catch (error) {
            console.error('Logout error:', error);
            throw new Error('Failed to logout. Please try again.');
        }
    };

    // ============================================================
    // RESET PASSWORD
    // ============================================================
    const resetPassword = async (email: string) => {
        try {
            await sendPasswordResetEmail(auth, email);
        } catch (error: any) {
            console.error('Reset password error:', error);
            if (error.code === 'auth/user-not-found') {
                throw new Error('No account found with this email address.');
            } else if (error.code === 'auth/invalid-email') {
                throw new Error('Please enter a valid email address.');
            } else if (error.code === 'auth/network-request-failed') {
                throw new Error('Network error. Please check your internet connection.');
            } else {
                throw new Error('Failed to send reset email. Please try again.');
            }
        }
    };

    // ============================================================
    // FETCH USER DATA ON AUTH STATE CHANGE
    // ============================================================
    useEffect(() => {
        const unsubscribe = auth.onAuthStateChanged(async (user) => {
            console.log('🔥 Auth state changed:', user?.email);
            setCurrentUser(user);

            if (user) {
                try {
                    const userDoc = await getDoc(doc(db, 'users', user.uid));
                    if (userDoc.exists()) {
                        const userData = userDoc.data() as UserData;
                        setUserData(userData);
                        saveUserToLocalStorage(user, userData);
                    }
                } catch (error) {
                    console.error('Error fetching user data:', error);
                }
            } else {
                setUserData(null);
                saveUserToLocalStorage(null, null);
            }

            setLoading(false);
        });

        return unsubscribe;
    }, []);

    // ============================================================
    // ROLE HELPERS - SIMPLIFIED
    // ============================================================
    const hasRole = (role: string): boolean => {
        if (!userData) return false;
        if (!userData.roles) return false;

        const normalized = normalizeRole(userData);
        switch (role) {
            case 'admin': return normalized === 'admin';
            case 'investor': return normalized === 'investor';
            case 'resident': return normalized === 'resident';
            case 'property_owner': return normalized === 'property_owner';
            case 'user': return true;
            // Keep legacy roles for backward compatibility
            case 'tenant': return normalized === 'resident';
            case 'champion':
            case 'caretaker':
            case 'landlord': return normalized === 'property_owner';
            default: return false;
        }
    };

    // Simplified role checks
    const primaryRole = normalizeRole(userData);
    const isAdmin = primaryRole === 'admin';
    const isInvestor = primaryRole === 'investor';
    const isResident = primaryRole === 'resident';
    const isPropertyOwner = primaryRole === 'property_owner';
    const isUser = !isAdmin;

    const value = {
        currentUser,
        userData,
        loading,
        signup,
        login,
        loginWithGoogle,
        logout,
        resetPassword,
        hasRole,
        isAdmin,
        isInvestor,
        isResident,
        isPropertyOwner,
        primaryRole,
        isUser
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};
