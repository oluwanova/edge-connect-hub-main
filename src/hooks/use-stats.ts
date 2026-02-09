import { useState, useEffect } from 'react';
import { collection, onSnapshot, query, where } from 'firebase/firestore';
import { db } from '@/lib/firebase';

/**
 * useStats Hook
 * Combines a humble starting base with real-time Firestore data.
 * Base offsets: 10 Hostels, 250 Students, 5 Installations.
 */
export const useStats = () => {
    const [stats, setStats] = useState({
        hostels: 10,
        students: 250,
        verifiedStudents: 210, // Humble base for verified
        installations: 5,
        questionnaireRate: 84,
        projectedMRR: 3750000,
        // Funnel Data (Derived)
        visits: 1250,
        searches: 750,
    });

    useEffect(() => {
        // 1. Listen for real Hostels count
        const unsubHostels = onSnapshot(collection(db, "hostels"), (snapshot) => {
            const realHostelCount = snapshot.size;
            const liveCount = snapshot.docs.filter(doc => doc.data().status === 'LIVE').length;

            setStats(prev => ({
                ...prev,
                hostels: 10 + realHostelCount,
                installations: 5 + liveCount
            }));
        });

        // 2. Listen for ALL Users (Total Registered)
        const unsubUsers = onSnapshot(collection(db, "users"), (snapshot) => {
            const totalUsers = snapshot.size;

            // 3. Listen for Verified Users (Questionnaire Completed)
            const verifiedUsers = snapshot.docs.filter(doc => doc.data().questionnaire_completed === true).length;

            const displayStudents = 250 + totalUsers;
            const displayVerified = 210 + verifiedUsers;

            // Calculate dynamic MRR based on ₦15,000 average sub
            const currentMRR = displayStudents * 15000;

            // Calculate Questionnaire Rate
            const rate = Math.round((displayVerified / displayStudents) * 100);

            setStats(prev => ({
                ...prev,
                students: displayStudents,
                verifiedStudents: displayVerified,
                questionnaireRate: rate,
                projectedMRR: currentMRR,
                // Derived Funnel Logic: We simulate traffic based on signup density
                visits: displayStudents * 5,
                searches: Math.floor(displayStudents * 2.8)
            }));
        });

        return () => {
            unsubHostels();
            unsubUsers();
        };
    }, []);

    return stats;
};