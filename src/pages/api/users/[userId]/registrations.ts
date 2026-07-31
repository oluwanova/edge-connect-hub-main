// pages/api/users/[userId]/registrations.ts
import type { NextApiRequest, NextApiResponse } from 'next';
import { adminDb } from '@/lib/firebase-admin'; // You need to set up Firebase Admin SDK

export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse
) {
    const { userId } = req.query;
    const { role } = req.query;

    if (!userId || typeof userId !== 'string') {
        return res.status(400).json({ error: 'User ID is required' });
    }

    try {
        // Get user's registrations from Firestore
        const registrationsRef = adminDb.collection('questionnaire_responses');

        let query = registrationsRef
            .where('user_uid', '==', userId)
            .orderBy('submitted_at', 'desc');

        // Filter by role if provided
        if (role && typeof role === 'string') {
            query = query.where('role', '==', role);
        }

        const snapshot = await query.get();

        if (snapshot.empty) {
            return res.status(200).json({
                success: true,
                registrations: [],
                message: 'No registrations found'
            });
        }

        const registrations = snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data(),
            submitted_at: doc.data().submitted_at?.toDate() || null
        }));

        return res.status(200).json({
            success: true,
            registrations,
            count: registrations.length
        });
    } catch (error) {
        console.error('Error fetching user registrations:', error);
        return res.status(500).json({
            error: 'Failed to fetch user registrations',
            details: error instanceof Error ? error.message : 'Unknown error'
        });
    }
}