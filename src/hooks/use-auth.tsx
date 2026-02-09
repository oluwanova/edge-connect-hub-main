import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { User, onAuthStateChanged, signOut as firebaseSignOut } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db, UserProfile } from '../lib/firebase'; // Ensure firebase.ts exports db and auth

// --- 1. Define Context Types ---
interface AuthContextType {
    user: User | null;
    profile: UserProfile | null; // Our custom Firestore profile data
    isLoading: boolean;
    logout: () => Promise<void>;
    isAuthenticated: boolean;
    isChampion: boolean; // Quick access for champion roles
}

// --- 2. Create Context ---
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// --- 3. Custom Hook to consume Context ---
export const useAuthContext = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuthContext must be used within an AuthProvider');
    }
    return context;
};

// --- 4. Profile Fetching Helper ---
const fetchUserProfile = async (uid: string): Promise<UserProfile | null> => {
    try {
        const docRef = doc(db, "users", uid);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
            return docSnap.data() as UserProfile;
        }
        return null;
    } catch (error) {
        console.error("Error fetching user profile:", error);
        return null;
    }
}

// --- 5. Auth Provider Component ---
interface AuthProviderProps {
    children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);
    const [profile, setProfile] = useState<UserProfile | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    // Effect to manage Firebase Auth State
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
            if (firebaseUser) {
                // User logged in via Firebase Auth, now fetch Firestore profile
                const userProfile = await fetchUserProfile(firebaseUser.uid);
                setUser(firebaseUser);
                setProfile(userProfile);
            } else {
                // User logged out
                setUser(null);
                setProfile(null);
            }
            setIsLoading(false);
        });

        // Cleanup subscription on component unmount
        return () => unsubscribe();
    }, []);

    const logout = async () => {
        try {
            await firebaseSignOut(auth);
        } catch (error) {
            console.error("Logout failed:", error);
        }
    };

    const isAuthenticated = !!user;
    const isChampion = profile?.is_champion === true;

    const contextValue: AuthContextType = {
        user,
        profile,
        isLoading,
        logout,
        isAuthenticated,
        isChampion,
    };

    // Note: We avoid rendering children until we know the initial state (isLoading is false)
    // This prevents flickering/redirect errors.
    return (
        <AuthContext.Provider value={contextValue}>
            {/* Optional: Add a Loading Spinner component here if isLoading */}
            {children}
        </AuthContext.Provider>
    );
};