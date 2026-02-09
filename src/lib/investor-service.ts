import { db } from "./firebase";
import { collection, addDoc, Timestamp } from "firebase/firestore";

// Defined investment tiers for EdgeLinks
export type InvestmentModel = 'EQUITY' | 'ASSET_BACKED' | 'CLUSTER_SYNDICATE';

export interface InvestorLead {
    fullName: string;
    email: string;
    firmName: string;
    investmentModel: InvestmentModel;
    budgetRange: string;
    timeline: string;
    message: string;
    status: 'NEW' | 'CONTACTED' | 'QUALIFIED' | 'REJECTED';
    submitted_at: Timestamp;
}

/**
 * Saves investor prequalification data to Firestore.
 * This is used to build the "Verified Deal Flow" for Showball's EdgeLinks.
 */
export const submitInvestorLead = async (data: {
    fullName: string;
    email: string;
    firmName: string;
    investmentModel: InvestmentModel;
    budgetRange: string;
    timeline: string;
    message: string;
}) => {
    try {
        const leadsRef = collection(db, "investor_leads");

        await addDoc(leadsRef, {
            ...data,
            status: 'NEW',
            submitted_at: Timestamp.fromDate(new Date()),
        });

        return true;
    } catch (error) {
        console.error("Error saving investor lead:", error);
        throw error;
    }
};