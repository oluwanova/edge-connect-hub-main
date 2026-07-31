// src/hooks/use-investor-stats.ts
import { useStats } from './use-stats';

export interface InvestorStats {
    activeCampaigns: number;
    readyForInstallation: number;
    newSignupsToday: number;
    monthlyRecurringRevenue: number;
    campaignSuccessRate: number;
    monthOverMonthGrowth: number;
    questionnaireRate: number;
    totalInvestorLeads: number;
    qualifiedLeads: number;
    totalPipelineValue: number;
    loading: boolean;
    formatCurrency: (val: number) => string;
    formatNumber: (num: number) => string;
}

export const useInvestorStats = (): InvestorStats => {
    const stats = useStats();

    return {
        activeCampaigns: stats.activeCampaigns,
        readyForInstallation: stats.readyForInstallation,
        newSignupsToday: stats.newSignupsToday,
        monthlyRecurringRevenue: stats.projectedMRR,
        campaignSuccessRate: stats.campaignSuccessRate,
        monthOverMonthGrowth: stats.monthOverMonthGrowth,
        questionnaireRate: stats.questionnaireRate,
        totalInvestorLeads: stats.totalInvestorLeads,
        qualifiedLeads: stats.qualifiedInvestorLeads,
        totalPipelineValue: stats.totalPipelineValue,
        loading: stats.loading,
        formatCurrency: stats.formatCurrency,
        formatNumber: stats.formatNumber
    };
};