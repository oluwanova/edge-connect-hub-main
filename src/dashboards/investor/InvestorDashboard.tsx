// src/dashboards/investor/InvestorDashboard.tsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/features/auth/AuthContext';
import {
    Wallet, TrendingUp, DollarSign, ArrowRight,
    Loader2, BarChart3, Briefcase, Shield,
    Calendar, Clock, CheckCircle, AlertCircle,
    Percent, PieChart, Download, Eye, RefreshCw
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { collection, query, where, getDocs, orderBy, limit } from 'firebase/firestore';
import { db } from '@/core/config/firebase';

interface Investment {
    id: string;
    planName: string;
    amount: number;
    returns: number;
    status: 'active' | 'pending' | 'completed';
    createdAt: any;
    nextPayout?: any;
}

interface InvestmentStats {
    totalInvested: number;
    totalReturns: number;
    activeInvestments: number;
    pendingInvestments: number;
    monthlyReturn: number;
}

export const InvestorDashboard = () => {
    const navigate = useNavigate();
    const { currentUser, userData, loading, isInvestor, isAdmin } = useAuth();
    const [investments, setInvestments] = useState<Investment[]>([]);
    const [stats, setStats] = useState<InvestmentStats>({
        totalInvested: 0,
        totalReturns: 0,
        activeInvestments: 0,
        pendingInvestments: 0,
        monthlyReturn: 0
    });
    const [dataLoading, setDataLoading] = useState(true);

    useEffect(() => {
        // Check if user has investor role
        if (!isInvestor && !isAdmin) {
            navigate('/dashboard');
            return;
        }
        fetchInvestments();
    }, [currentUser, isInvestor, isAdmin]);

    const fetchInvestments = async () => {
        if (!currentUser) return;

        setDataLoading(true);
        try {
            const investmentsRef = collection(db, 'investments');
            const q = query(
                investmentsRef,
                where('userId', '==', currentUser.uid),
                orderBy('createdAt', 'desc')
            );
            const snapshot = await getDocs(q);

            const investmentList: Investment[] = [];
            let totalInvested = 0;
            let totalReturns = 0;
            let active = 0;
            let pending = 0;

            snapshot.forEach((doc) => {
                const data = doc.data();
                const investment: Investment = {
                    id: doc.id,
                    planName: data.planName || 'Investment Plan',
                    amount: data.amount || 0,
                    returns: data.returns || 0,
                    status: data.status || 'pending',
                    createdAt: data.createdAt || null,
                    nextPayout: data.nextPayout || null
                };
                investmentList.push(investment);

                totalInvested += investment.amount;
                totalReturns += investment.returns || 0;
                if (investment.status === 'active') active++;
                if (investment.status === 'pending') pending++;
            });

            setInvestments(investmentList);
            setStats({
                totalInvested,
                totalReturns,
                activeInvestments: active,
                pendingInvestments: pending,
                monthlyReturn: totalInvested > 0 ? (totalReturns / totalInvested) * 100 : 0
            });
        } catch (error) {
            console.error('Error fetching investments:', error);
        } finally {
            setDataLoading(false);
        }
    };

    // Format currency
    const formatCurrency = (value: number) => {
        return new Intl.NumberFormat('en-NG', {
            style: 'currency',
            currency: 'NGN',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }).format(value);
    };

    // Format date
    const formatDate = (date: any) => {
        if (!date) return 'N/A';
        try {
            const d = date.toDate ? date.toDate() : new Date(date);
            return new Intl.DateTimeFormat('en-NG', {
                day: '2-digit',
                month: 'short',
                year: 'numeric'
            }).format(d);
        } catch {
            return 'N/A';
        }
    };

    if (loading || dataLoading) {
        return (
            <div className="min-h-screen bg-gradient-to-b from-slate-950 to-[#0A1929] text-white flex items-center justify-center">
                <Loader2 className="h-12 w-12 animate-spin text-gold-500" />
            </div>
        );
    }

    // Check if user has investor access
    if (!isInvestor && !isAdmin) {
        return (
            <div className="min-h-screen bg-gradient-to-b from-slate-950 to-[#0A1929] text-white flex items-center justify-center">
                <div className="text-center">
                    <Shield className="h-16 w-16 text-red-500 mx-auto mb-4" />
                    <h1 className="text-2xl font-bold text-white mb-2">Access Denied</h1>
                    <p className="text-gray-400">You need investor privileges to view this page.</p>
                    <Button
                        onClick={() => navigate('/dashboard')}
                        className="mt-4 bg-gradient-to-r from-gold-500 to-amber-600 text-slate-950 font-bold"
                    >
                        Return to Dashboard
                    </Button>
                </div>
            </div>
        );
    }

    const firstName = userData?.full_name?.split(' ')[0] || 'Investor';

    return (
        <div className="dashboard-page min-h-screen bg-[#f8fafc] text-slate-950">
            <Navbar />
            <div className="pt-24 pb-12 px-4">
                <div className="container mx-auto max-w-7xl">

                    {/* Header */}
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
                        <div>
                            <Badge className="bg-purple-500/20 text-purple-400 border-purple-500/30 mb-2">
                                INVESTOR DASHBOARD
                            </Badge>
                            <h1 className="text-3xl md:text-4xl font-semibold text-slate-950">
                                Welcome, <span>{firstName}</span>
                            </h1>
                            <p className="text-gray-400">Track your investments and returns</p>
                        </div>
                        <div className="flex gap-3">
                            <Button
                                onClick={() => navigate('/edgefunds/plans')}
                                className="bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-400 hover:to-pink-500 text-white font-bold"
                            >
                                <Briefcase className="h-4 w-4 mr-2" /> Invest Now
                            </Button>
                            <Button
                                onClick={fetchInvestments}
                                variant="outline"
                                className="border-slate-700 text-gray-400 hover:text-white"
                            >
                                <RefreshCw className="h-4 w-4 mr-2" /> Refresh
                            </Button>
                        </div>
                    </div>

                    {/* Stats Cards */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                        <Card className="bg-slate-900/30 border-slate-800">
                            <CardContent className="p-4 text-center">
                                <p className="text-xs text-gray-400 uppercase tracking-wider">Total Invested</p>
                                <p className="text-2xl font-oswald-black text-gold-500">{formatCurrency(stats.totalInvested)}</p>
                            </CardContent>
                        </Card>
                        <Card className="bg-slate-900/30 border-slate-800">
                            <CardContent className="p-4 text-center">
                                <p className="text-xs text-gray-400 uppercase tracking-wider">Total Returns</p>
                                <p className="text-2xl font-oswald-black text-emerald-400">{formatCurrency(stats.totalReturns)}</p>
                            </CardContent>
                        </Card>
                        <Card className="bg-slate-900/30 border-slate-800">
                            <CardContent className="p-4 text-center">
                                <p className="text-xs text-gray-400 uppercase tracking-wider">Monthly Return</p>
                                <p className="text-2xl font-oswald-black text-purple-400">{stats.monthlyReturn.toFixed(1)}%</p>
                            </CardContent>
                        </Card>
                        <Card className="bg-slate-900/30 border-slate-800">
                            <CardContent className="p-4 text-center">
                                <p className="text-xs text-gray-400 uppercase tracking-wider">Active Investments</p>
                                <p className="text-2xl font-oswald-black text-white">{stats.activeInvestments}</p>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Quick Actions */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                        <Card
                            className="bg-slate-900/30 border-slate-800 hover:border-purple-500/30 transition cursor-pointer group"
                            onClick={() => navigate('/edgefunds/plans')}
                        >
                            <CardContent className="p-4 flex items-center gap-3">
                                <div className="p-2 rounded-lg bg-purple-500/10">
                                    <Briefcase className="h-5 w-5 text-purple-500" />
                                </div>
                                <div>
                                    <p className="font-bold text-white text-sm">Investment Plans</p>
                                    <p className="text-xs text-gray-400">View available plans</p>
                                </div>
                                <ArrowRight className="h-4 w-4 text-gray-500 ml-auto group-hover:text-purple-400 transition" />
                            </CardContent>
                        </Card>

                        <Card
                            className="bg-slate-900/30 border-slate-800 hover:border-purple-500/30 transition cursor-pointer group"
                            onClick={() => navigate('/edgefunds/calculator')}
                        >
                            <CardContent className="p-4 flex items-center gap-3">
                                <div className="p-2 rounded-lg bg-purple-500/10">
                                    <BarChart3 className="h-5 w-5 text-purple-500" />
                                </div>
                                <div>
                                    <p className="font-bold text-white text-sm">ROI Calculator</p>
                                    <p className="text-xs text-gray-400">Calculate returns</p>
                                </div>
                                <ArrowRight className="h-4 w-4 text-gray-500 ml-auto group-hover:text-purple-400 transition" />
                            </CardContent>
                        </Card>

                        <Card
                            className="bg-slate-900/30 border-slate-800 hover:border-purple-500/30 transition cursor-pointer group"
                            onClick={() => navigate('/edgefunds/withdraw')}
                        >
                            <CardContent className="p-4 flex items-center gap-3">
                                <div className="p-2 rounded-lg bg-purple-500/10">
                                    <Wallet className="h-5 w-5 text-purple-500" />
                                </div>
                                <div>
                                    <p className="font-bold text-white text-sm">Withdraw</p>
                                    <p className="text-xs text-gray-400">Withdraw your earnings</p>
                                </div>
                                <ArrowRight className="h-4 w-4 text-gray-500 ml-auto group-hover:text-purple-400 transition" />
                            </CardContent>
                        </Card>
                    </div>

                    {/* Investment List */}
                    <h3 className="text-sm font-bold uppercase text-gray-400 tracking-widest mb-4">
                        Your Investments
                    </h3>

                    {investments.length === 0 ? (
                        <Card className="bg-slate-900/30 border-slate-800">
                            <CardContent className="p-8 text-center">
                                <Briefcase className="h-12 w-12 text-gray-600 mx-auto mb-4" />
                                <p className="text-gray-400">No investments yet</p>
                                <Button
                                    onClick={() => navigate('/edgefunds/plans')}
                                    className="mt-4 bg-gradient-to-r from-purple-500 to-pink-600 text-white"
                                >
                                    Start Investing
                                </Button>
                            </CardContent>
                        </Card>
                    ) : (
                        <div className="space-y-3">
                            {investments.map((investment) => (
                                <Card key={investment.id} className="bg-slate-900/30 border-slate-800 hover:border-purple-500/30 transition">
                                    <CardContent className="p-4">
                                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                                            <div>
                                                <h4 className="font-oswald-black text-white uppercase">{investment.planName}</h4>
                                                <div className="flex flex-wrap items-center gap-3 mt-1 text-xs">
                                                    <span className="text-gray-400">Amount: {formatCurrency(investment.amount)}</span>
                                                    <span className="text-emerald-400">Returns: {formatCurrency(investment.returns)}</span>
                                                    <span className="text-gray-500">Invested: {formatDate(investment.createdAt)}</span>
                                                    <Badge className={
                                                        investment.status === 'active' ? 'bg-emerald-500/20 text-emerald-400' :
                                                            investment.status === 'pending' ? 'bg-amber-500/20 text-amber-400' :
                                                                'bg-blue-500/20 text-blue-400'
                                                    }>
                                                        {investment.status.toUpperCase()}
                                                    </Badge>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-3">
                                                {investment.status === 'active' && investment.nextPayout && (
                                                    <div className="text-right">
                                                        <p className="text-xs text-gray-400">Next Payout</p>
                                                        <p className="text-sm font-bold text-gold-500">{formatDate(investment.nextPayout)}</p>
                                                    </div>
                                                )}
                                                <Button
                                                    variant="outline"
                                                    size="sm"
                                                    className="border-slate-700 text-gray-400 hover:text-white"
                                                    onClick={() => navigate(`/edgefunds/portfolio`)}
                                                >
                                                    <Eye className="h-4 w-4" />
                                                </Button>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    )}

                    {/* Disclaimer */}
                    <div className="mt-8 p-4 bg-amber-500/10 border border-amber-500/30 rounded-lg">
                        <div className="flex items-start gap-3">
                            <AlertCircle className="h-5 w-5 text-amber-500 mt-0.5 flex-shrink-0" />
                            <p className="text-xs text-amber-400">
                                <span className="font-bold">Note:</span> All returns are projections and not guaranteed.
                                Actual returns may vary. Past performance does not guarantee future results.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

// Add missing import for RefreshCw
const RefreshCw = ({ className }: { className?: string }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
    </svg>
);

// Default export for App.tsx
export default InvestorDashboard;
