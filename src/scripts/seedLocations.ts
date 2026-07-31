// src/scripts/seedLocations.ts
import { locationService } from '@/features/locations/services/locationService';
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

// Your Firebase config - USE THE CORRECT SYNTAX
const firebaseConfig = {
    apiKey: "AIzaSyCObHKn2SnDtCrt2KSc4Qw-3QcCj2zgRt8",        // ✅ Hardcode for script
    authDomain: "edge-links.firebaseapp.com",               // ✅ Hardcode for script
    projectId: "edge-links",                                // ✅ Hardcode for script
    storageBucket: "edge-links.firebasestorage.app",        // ✅ Hardcode for script
    messagingSenderId: "608225081625",                      // ✅ Hardcode for script
    appId: "1:608225081625:web:b0aa7cf4c9dbd48af2ad88"      // ✅ Hardcode for script
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

async function seedLocations() {
    console.log('🌱 Starting location seed...');
    console.log('📋 This will create: Nigeria → Lagos → Yaba → UNILAG, YABATECH, Akoka, Commercial Avenue');

    try {
        await locationService.seedInitialLocations();
        console.log('✅ Locations seeded successfully!');
        console.log('📍 You can now use LocationSelector in your forms');
    } catch (error) {
        console.error('❌ Seed failed:', error);
    }

    process.exit(0);
}

seedLocations();