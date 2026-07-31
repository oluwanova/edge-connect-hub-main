// src/features/investors/services/investorService.ts
import { db } from '@/core/config/firebase';
import {
    collection,
    addDoc,
    getDocs,
    query,
    where,
    orderBy,
    limit,
    doc,
    updateDoc,
    serverTimestamp,
    Timestamp
} from 'firebase/firestore';
import {
    InvestorLead,
    InvestmentScenario,
    InvestmentResults,
    OperationalCosts,
    INVESTMENT_SCENARIOS
} from '../types/investor.types';
import { COLLECTIONS } from '@/core/config/constants';

export const investorService = {
    // ============================================================
    // LEAD MANAGEMENT
    // ============================================================

    /**
     * Submit new investor lead
     */
    async submitLead(data: Omit<InvestorLead, 'id' | 'submitted_at' | 'updated_at' | 'status' | 'priority'>): Promise<string> {
        try {
            const leadData = {
                ...data,
                status: 'NEW',
                priority: 'MEDIUM',
                submitted_at: serverTimestamp(),
                updated_at: serverTimestamp()
            };

            const docRef = await addDoc(collection(db, COLLECTIONS.INVESTORS), leadData);
            return docRef.id;
        } catch (error) {
            console.error('Error submitting investor lead:', error);
            throw error;
        }
    },

    /**
     * Get all investor leads (admin only)
     */
    async getAllLeads(): Promise<InvestorLead[]> {
        try {
            const q = query(
                collection(db, COLLECTIONS.INVESTORS),
                orderBy('submitted_at', 'desc')
            );

            const snapshot = await getDocs(q);
            return snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            })) as InvestorLead[];
        } catch (error) {
            console.error('Error fetching investor leads:', error);
            return [];
        }
    },

    /**
     * Get qualified leads (priority HIGH or URGENT)
     */
    async getQualifiedLeads(): Promise<InvestorLead[]> {
        try {
            const q = query(
                collection(db, COLLECTIONS.INVESTORS),
                where('priority', 'in', ['HIGH', 'URGENT']),
                orderBy('submitted_at', 'desc')
            );

            const snapshot = await getDocs(q);
            return snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            })) as InvestorLead[];
        } catch (error) {
            console.error('Error fetching qualified leads:', error);
            return [];
        }
    },

    /**
     * Update lead status
     */
    async updateLeadStatus(leadId: string, status: InvestorLead['status'], priority?: InvestorLead['priority']): Promise<void> {
        try {
            const leadRef = doc(db, COLLECTIONS.INVESTORS, leadId);
            const updateData: any = {
                status,
                updated_at: serverTimestamp()
            };

            if (priority) {
                updateData.priority = priority;
            }

            await updateDoc(leadRef, updateData);
        } catch (error) {
            console.error('Error updating lead status:', error);
            throw error;
        }
    },

    /**
     * Calculate pipeline value from budget ranges
     */
    calculatePipelineValue(leads: InvestorLead[]): number {
        let total = 0;

        leads.forEach(lead => {
            const budget = lead.budgetRange;

            if (budget.includes('$')) {
                // USD ranges
                if (budget.includes('10k')) total += 1000000;
                else if (budget.includes('50k')) total += 5000000;
                else if (budget.includes('250k')) total += 25000000;
                else if (budget.includes('1M')) total += 100000000;
            } else {
                // NGN ranges
                if (budget.includes('5M')) total += 5000000;
                else if (budget.includes('10M')) total += 10000000;
                else if (budget.includes('50M')) total += 50000000;
                else if (budget.includes('100M')) total += 100000000;
            }
        });

        return total;
    },

    // ============================================================
    // ROI CALCULATOR
    // ============================================================

    /**
     * Get investment scenarios
     */
    getScenarios(): InvestmentScenario[] {
        return INVESTMENT_SCENARIOS;
    },

    /**
     * Calculate investment returns
     */
    calculateReturns(
        userCount: number,
        subPrice: number,
        hardwareCost: number,
        operationalBuffer: number,
        costs: OperationalCosts
    ): InvestmentResults {
        const monthlyRevenue = userCount * subPrice;
        const grossMargin = 0.55;
        const grossProfit = monthlyRevenue * grossMargin;
        const totalCostPercentage =
            costs.bandwidth +
            costs.security +
            costs.monitoring +
            costs.maintenance +
            costs.solar +
            costs.admin;
        const totalDirectCosts = monthlyRevenue * (totalCostPercentage / 100);
        const operationalCosts = grossProfit * (operationalBuffer / 100);
        const adjustedMonthlyProfit = grossProfit - operationalCosts;
        const annualProfit = adjustedMonthlyProfit * 12;
        const grossAnnualProfit = grossProfit * 12;

        const adjustedROI = hardwareCost > 0 ? (annualProfit / hardwareCost) * 100 : 0;
        const grossROI = hardwareCost > 0 ? (grossAnnualProfit / hardwareCost) * 100 : 0;
        const adjustedPayback = hardwareCost > 0 ? hardwareCost / adjustedMonthlyProfit : 0;
        const grossPayback = hardwareCost > 0 ? hardwareCost / grossProfit : 0;
        const netProfitMargin = monthlyRevenue > 0 ? (adjustedMonthlyProfit / monthlyRevenue) * 100 : 0;
        const cashFlowPerMonth = adjustedMonthlyProfit;
        const investmentMultiple = hardwareCost > 0 ? (annualProfit * 5) / hardwareCost : 0;

        return {
            monthlyRevenue,
            theoreticalProfit: grossProfit,
            operationalCosts,
            adjustedMonthlyProfit,
            annualROI: grossROI,
            adjustedAnnualROI: adjustedROI,
            paybackMonths: grossPayback,
            adjustedPaybackMonths: adjustedPayback,
            netProfitMargin,
            cashFlowPerMonth,
            investmentMultiple
        };
    },

    /**
     * Format currency for display
     */
    formatCurrency(val: number): string {
        if (val >= 1000000000) return `₦${(val / 1000000000).toFixed(1)}B`;
        if (val >= 1000000) return `₦${(val / 1000000).toFixed(1)}M`;
        if (val >= 1000) return `₦${(val / 1000).toFixed(1)}K`;
        return `₦${val.toLocaleString()}`;
    },

    /**
     * Format number with K/M suffix
     */
    formatNumber(num: number): string {
        if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
        if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
        return num.toLocaleString();
    },

    /**
     * Generate email for consultation - FIXED with better formatting
     */
    generateConsultationEmail(results: InvestmentResults, params: any): string {
        const subject = encodeURIComponent("Edgelinks Investment Consultation Request");
        const body = encodeURIComponent(
            `Hello Edgelinks Investment Team,\n\n` +
            `I've created an investment scenario using your calculator and would like to schedule a consultation.\n\n` +
            `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n` +
            `SCENARIO DETAILS\n` +
            `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n` +
            `• Users: ${params.userCount}\n` +
            `• Subscription: ₦${params.subPrice.toLocaleString()}/month\n` +
            `• Investment: ${this.formatCurrency(params.hardwareCost)}\n` +
            `• Projected ROI: ${results.adjustedAnnualROI.toFixed(1)}%\n` +
            `• Payback Period: ${results.adjustedPaybackMonths.toFixed(1)} months\n\n` +
            `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n` +
            `Please contact me to discuss this scenario further.\n\n` +
            `Best regards,\n` +
            `[Your Name]\n` +
            `[Your Phone Number]\n\n` +
            `---\n` +
            `Sent via Edgelinks Investor Portal`
        );

        return `mailto:edgelinks@gmail.com,sobosamuel@edgelinks.biz?subject=${subject}&body=${body}`;
    },

    /**
     * Export scenario data as JSON
     */
    exportScenario(data: any): string {
        const jsonString = JSON.stringify(data, null, 2);
        const blob = new Blob([jsonString], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `edgelinks-investment-scenario-${Date.now()}.json`;
        a.click();
        URL.revokeObjectURL(url);
        return url;
    }
};