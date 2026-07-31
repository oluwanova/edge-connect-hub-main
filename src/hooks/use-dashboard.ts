// src/hooks/use-dashboard.ts - COMPLETELY FIXED - PROPER FIELD NAMES
import { useState, useEffect } from 'react';
import { DashboardService } from '@/lib/dashboard-service';

export const useDashboard = (userId?: string, userRole?: string) => {
    const [dashboardData, setDashboardData] = useState({
        quickStats: {
            totalInvestments: 0,
            activeInvestments: 0,
            totalProperties: 0,
            totalTenants: 0,
            activeSubscription: false
        },
        investments: [] as any[],
        subscriptions: [] as any[],
        properties: [] as any[],
        notifications: [] as any[],
        userHostel: null as any,
        loading: true,
        error: null as string | null
    });

    useEffect(() => {
        const fetchDashboardData = async () => {
            if (!userId) {
                setDashboardData(prev => ({
                    ...prev,
                    loading: false
                }));
                return;
            }

            try {
                setDashboardData(prev => ({ ...prev, loading: true, error: null }));

                const [
                    dashboardData,
                    userHostel
                ] = await Promise.all([
                    DashboardService.getUserDashboard(userId, userRole),
                    DashboardService.getUserHostel(userId)
                ]);

                setDashboardData({
                    ...dashboardData,
                    userHostel,
                    loading: false,
                    error: null
                });
            } catch (error: any) {
                console.error('Error fetching dashboard data:', error);
                setDashboardData(prev => ({
                    ...prev,
                    loading: false,
                    error: error.message || 'Failed to load dashboard data'
                }));
            }
        };

        fetchDashboardData();
    }, [userId, userRole]);

    const refetch = async () => {
        if (!userId) return;

        try {
            setDashboardData(prev => ({ ...prev, loading: true, error: null }));

            const [
                dashboardData,
                userHostel
            ] = await Promise.all([
                DashboardService.getUserDashboard(userId, userRole),
                DashboardService.getUserHostel(userId)
            ]);

            setDashboardData({
                ...dashboardData,
                userHostel,
                loading: false,
                error: null
            });
        } catch (error: any) {
            console.error('Error refetching dashboard data:', error);
            setDashboardData(prev => ({
                ...prev,
                loading: false,
                error: error.message || 'Failed to refetch dashboard data'
            }));
        }
    };

    return {
        ...dashboardData,
        refetch
    };
};