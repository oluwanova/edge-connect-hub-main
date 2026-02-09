import { doc, Timestamp, collection, runTransaction, getDoc } from "firebase/firestore";
import { auth, db, HostelData } from "./firebase"; // Updated path and interface import

// Definition of the form data structure
export interface QuestionnaireData {
    section1: { firstName: string; lastName: string; room: string; phone: string; email: string };
    section2: { hours: string; usage: string[]; pain: string };
    section3: { type: string; spend: string; problems: string[] };
    section4: { understandsPricing: string; subscribe15k: string; subscribe10k: string };
    section5: { priority: string; peakHours: string; fairUse: string };
    section6: { subscribeLaunch: string; commitment3Months: string; payDeposit: string; encourage: string };
    section7: { finalDecision: string; comments: string };
}

/**
 * Saves questionnaire, updates User Profile, AND updates Hostel Readiness Score.
 * Returns 'success' or 'exists'.
 */
export const submitTenantQuestionnaire = async (hostelId: string, data: QuestionnaireData) => {
    const user = auth.currentUser;
    if (!user) throw new Error("Authentication required.");

    const userRef = doc(db, "users", user.uid);
    const hostelRef = doc(db, "hostels", hostelId);
    const responseRef = doc(collection(db, "questionnaire_responses"));

    try {
        await runTransaction(db, async (transaction) => {
            // 1. Check if user already completed it
            const userDoc = await transaction.get(userRef);
            if (userDoc.exists() && userDoc.data().questionnaire_completed === true) {
                throw new Error("ALREADY_COMPLETED");
            }

            // 2. Get Hostel Data to calculate new readiness score
            const hostelDoc = await transaction.get(hostelRef);
            if (!hostelDoc.exists()) throw new Error("Hostel not found");

            const hostelData = hostelDoc.data() as HostelData;

            // Logic: Increase readiness score (Max 100). 
            const currentReadiness = hostelData.readiness_score || 0;
            const target = hostelData.target_signups || 25;
            const incrementValue = Math.ceil(100 / target);
            const newReadiness = Math.min(100, currentReadiness + incrementValue);

            // 3. Perform Writes

            // Save the detailed response document
            transaction.set(responseRef, {
                user_uid: user.uid,
                hostel_id: hostelId,
                answers: data,
                submitted_at: Timestamp.fromDate(new Date()),
            });

            // Update User Profile (Mark as verified)
            transaction.update(userRef, {
                questionnaire_completed: true,
                fullName: `${data.section1.firstName.toUpperCase()} ${data.section1.lastName.toUpperCase()}`,
                phoneNumber: data.section1.phone,
                hostel_id: hostelId
            });

            // Update Hostel Metrics (Real-time progress)
            transaction.update(hostelRef, {
                readiness_score: newReadiness,
            });
        });

        return "success";

    } catch (error: any) {
        if (error.message === "ALREADY_COMPLETED") return "exists";
        throw new Error(error.message);
    }
};