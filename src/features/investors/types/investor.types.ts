// ============================================================
// INVESTOR TYPES
// Matches architecture report: investors collection schema
// ============================================================

export type InvestmentModel = 'DIRECT' | 'SYNDICATE' | 'EQUITY';
export type InvestmentTimeline = 'WITHIN_1_MONTH' | '1_3_MONTHS' | '3_6_MONTHS' | '6+_MONTHS';
export type BudgetRange = '$10k-$50k' | '$50k-$250k' | '$250k-$1M' | '$1M+';
export type NGNBudgetRange = '₦5M-₦10M' | '₦10M-₦50M' | '₦50M-₦100M' | '₦100M+';

export interface InvestorLead {
    id?: string;
    firmName: string;
    fullName: string;
    email: string;
    phone: string;
    budgetRange: BudgetRange | NGNBudgetRange;
    investmentModel: InvestmentModel;
    timeline: InvestmentTimeline;
    message?: string;
    status: 'NEW' | 'QUALIFIED' | 'NEGOTIATION' | 'CLOSED' | 'LOST';
    priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';
    submitted_at: any;
    updated_at: any;
}

export interface InvestmentScenario {
    id: string;
    name: string;
    description: string;
    userCount: number;
    subPrice: number;
    hardwareCost: number;
    internetHardwareCost: number;
    powerHardwareCost: number;
    operationalBuffer: number;
    expectedROI: number;
    paybackMonths: number;
    icon: string;
    color: string;
    note: string;
}

export interface InvestmentResults {
    monthlyRevenue: number;
    theoreticalProfit: number;
    operationalCosts: number;
    adjustedMonthlyProfit: number;
    annualROI: number;
    adjustedAnnualROI: number;
    paybackMonths: number;
    adjustedPaybackMonths: number;
    netProfitMargin: number;
    cashFlowPerMonth: number;
    investmentMultiple: number;
}

export interface OperationalCosts {
    bandwidth: number;
    security: number;
    monitoring: number;
    maintenance: number;
    solar: number;
    admin: number;
}

// ============================================================
// CONSTANTS
// ============================================================

export const INVESTMENT_MODELS: { value: InvestmentModel; label: string; description: string }[] = [
    {
        value: 'DIRECT',
        label: 'Direct Cluster',
        description: 'Own a specific cluster'
    },
    {
        value: 'SYNDICATE',
        label: 'Join Syndicate',
        description: 'Pool with other investors'
    },
    {
        value: 'EQUITY',
        label: 'Platform Equity',
        description: 'Invest in Edgelinks equity'
    }
];

export const INVESTMENT_TIMELINES: { value: InvestmentTimeline; label: string }[] = [
    { value: 'WITHIN_1_MONTH', label: 'Within 1 month' },
    { value: '1_3_MONTHS', label: '1-3 months' },
    { value: '3_6_MONTHS', label: '3-6 months' },
    { value: '6+_MONTHS', label: '6+ months' }
];

export const USD_BUDGET_RANGES: { value: BudgetRange; label: string }[] = [
    { value: '$10k-$50k', label: '$10k - $50k' },
    { value: '$50k-$250k', label: '$50k - $250k' },
    { value: '$250k-$1M', label: '$250k - $1M' },
    { value: '$1M+', label: '$1M+' }
];

export const NGN_BUDGET_RANGES: { value: NGNBudgetRange; label: string }[] = [
    { value: '₦5M-₦10M', label: '₦5M - ₦10M' },
    { value: '₦10M-₦50M', label: '₦10M - ₦50M' },
    { value: '₦50M-₦100M', label: '₦50M - ₦100M' },
    { value: '₦100M+', label: '₦100M+' }
];

// ============================================================
// INVESTMENT SCENARIOS - EXACTLY FROM CALCULATOR
// ============================================================

export const INVESTMENT_SCENARIOS: InvestmentScenario[] = [
    {
        id: 'single-cluster',
        name: 'Single Cluster',
        description: '100-student hostel cluster with full infrastructure',
        userCount: 100,
        subPrice: 15000,
        hardwareCost: 2800000,
        internetHardwareCost: 1500000,
        powerHardwareCost: 1300000,
        operationalBuffer: 25,
        expectedROI: 198,
        paybackMonths: 6,
        icon: 'Building',
        color: 'text-blue-500',
        note: 'Fastest ROI'
    },
    {
        id: 'multi-cluster',
        name: 'Multi-Cluster',
        description: '3 clusters across different campuses',
        userCount: 300,
        subPrice: 15000,
        hardwareCost: 7500000,
        internetHardwareCost: 4000000,
        powerHardwareCost: 3500000,
        operationalBuffer: 22,
        expectedROI: 180,
        paybackMonths: 7,
        icon: 'Network',
        color: 'text-purple-500',
        note: 'Best Value'
    },
    {
        id: 'campus-network',
        name: 'Campus Network',
        description: 'Full campus coverage (5+ clusters)',
        userCount: 1000,
        subPrice: 15000,
        hardwareCost: 20000000,
        internetHardwareCost: 11000000,
        powerHardwareCost: 9000000,
        operationalBuffer: 20,
        expectedROI: 150,
        paybackMonths: 9,
        icon: 'Globe',
        color: 'text-green-500',
        note: 'Maximum Scale'
    }
];