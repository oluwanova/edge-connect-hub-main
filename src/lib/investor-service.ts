// src/lib/investor-service.ts
import { db } from "./firebase";
import { collection, addDoc, Timestamp, getDocs, query, where } from "firebase/firestore";

// Defined investment tiers for EdgeLinks
export type InvestmentModel = 'EQUITY' | 'ASSET_BACKED' | 'CLUSTER_SYNDICATE' | 'CLUSTER_OWNERSHIP' | 'JOINT_INVESTMENT' | 'DIRECT_INFRASTRUCTURE';
export type InvestorType = 'INDIVIDUAL' | 'VC' | 'ANGEL' | 'FAMILY_OFFICE' | 'CORPORATE' | 'INSTITUTIONAL';
export type TimelinePreference = 'IMMEDIATE' | '3_6_MONTHS' | '6_12_MONTHS' | 'STRATEGIC_2026';

export interface InvestorLead {
    // Basic Info
    fullName: string;
    email: string;
    phoneNumber?: string;
    firmName: string;
    investorType: InvestorType;
    website?: string;
    linkedin?: string;

    // Investment Intent
    investmentModel: InvestmentModel;
    budgetRange: string;
    timeline: TimelinePreference;

    // Calculator Context
    calculatorParameters?: {
        userCount: number;
        subscriptionPrice: number;
        hardwareCost: number;
        expectedROI: number;
        paybackPeriod: number;
        netProfitMargin: number;
    };

    // Strategic Questions
    preferredLocations?: string[];
    existingPortfolio?: string;
    investmentExperience?: string;
    coInvestmentInterest?: boolean;
    followOnInterest?: boolean;

    // Additional Info
    message: string;
    howHeard: string;

    // Status
    status: 'NEW' | 'REVIEWED' | 'SCHEDULED' | 'QUALIFIED' | 'DECLINED';
    priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';

    // Metadata
    submitted_at: Timestamp;
    ipAddress?: string;
    userAgent?: string;
}

/**
 * Saves investor prequalification data to Firestore.
 */
export const submitInvestorLead = async (data: Omit<InvestorLead, 'status' | 'priority' | 'submitted_at'>) => {
    try {
        const leadsRef = collection(db, "investor_leads");

        // Check if email already exists
        const existingQuery = query(leadsRef, where("email", "==", data.email));
        const existingDocs = await getDocs(existingQuery);

        if (!existingDocs.empty) {
            throw new Error("An investor with this email has already submitted an application.");
        }

        // Determine priority based on investment size
        let priority: InvestorLead['priority'] = 'MEDIUM';
        if (data.budgetRange.includes('$1M+') || data.budgetRange.includes('$250k')) {
            priority = 'HIGH';
        } else if (data.timeline === 'IMMEDIATE') {
            priority = 'URGENT';
        }

        const leadData: InvestorLead = {
            ...data,
            status: 'NEW',
            priority,
            submitted_at: Timestamp.fromDate(new Date()),
        };

        const docRef = await addDoc(leadsRef, leadData);
        return { success: true, id: docRef.id };
    } catch (error: any) {
        console.error("Error saving investor lead:", error);
        throw new Error(error.message || "Failed to submit investor application");
    }
};

/**
 * Get all investor leads (admin only)
 */
export const getInvestorLeads = async () => {
    try {
        const leadsRef = collection(db, "investor_leads");
        const querySnapshot = await getDocs(leadsRef);
        return querySnapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        }));
    } catch (error) {
        console.error("Error fetching investor leads:", error);
        return [];
    }
};