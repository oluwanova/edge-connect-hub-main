// src/dashboards/UnifiedDashboard.tsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/features/auth/AuthContext';
import {
    Wifi, GraduationCap, Sun, TrendingUp, Briefcase,
    ArrowRight, Building2, User, Shield,
    BarChart3, Wallet, Zap, CheckCircle,
    Loader2, Users, Award, Clock,
    Sparkles, Globe, Crown, LogIn,
    ShoppingCart, Calculator, HelpCircle,
    Activity, Download, Upload, Signal,
    PieChart, DollarSign, Gift, Star,
    TrendingDown, CreditCard, Eye, Settings
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { doc, getDoc, updateDoc, collection, query, where, getDocs } from 'firebase/firestore';
import { db } from '@/core/config/firebase';

// Sub-brand configuration
const SUB_BRANDS = [
    {
        id: 'edgelinks',
        name: 'EdgeLinks',
        icon: Wifi,
        color: 'from-gold-500 to-amber-600',
        description: 'Smart WiFi',
        href: '/edgelinks',
    },
    {
        id: 'edgelab',
        name: 'EdgeLab',
        icon: GraduationCap,
        color: 'from-blue-500 to-cyan-600',
        description: 'Tech Academy',
        href: '/edgelab',
    },
    {
        id: 'edgeworks',
        name: 'EdgeWorks',
        icon: Sun,
        color: 'from-emerald-500 to-green-600',
        description: 'Solar Energy',
        href: '/edgeworks',
    },
    {
        id: 'edgefunds',
        name: 'EdgeFunds',
        icon: TrendingUp,
        color: 'from-purple-500 to-pink-600',
        description: 'Investments',
        href: '/edgefunds',
    },
    {
        id: 'edgegigs',
        name: 'EdgeGigs',
        icon: Briefcase,
        color: 'from-orange-500 to-red-600',
        description: 'Freelance',
        href: '/edgegigs',
    }
];

// Types
interface UserData {
    uid: string;
    full_name: string;
    email: string;
    phone: string;
    dataUsage?: {
        total: number;
        used: number;
    };
    earnings?: {
        total: number;
        available: number;
        pending: number;
    };
    investments?: {
        total: number;
        returns: number;
        active: number;
    };
    recentActivity?: Array<{
        id: string;
        action: string;
        date: string;
        amount: string;
    }>;
    primary_role: string;
    roles: any;
}

const UnifiedDashboard = () => {
    const navigate = useNavigate();
    const { currentUser, userData, loading, isAdmin, isInvestor, isPropertyOwner, primaryRole: appRole } = useAuth();
    const [dashboardData, setDashboardData] = useState<any>(null);
    const [dataLoading, setDataLoading] = useState(true);

    // Fetch user data from Firestore
    useEffect(() => {
        const fetchDashboardData = async () => {
            if (!currentUser) return;

            setDataLoading(true);
            try {
                const userDocRef = doc(db, 'users', currentUser.uid);
                const userDoc = await getDoc(userDocRef);

                if (userDoc.exists()) {
                    const data = userDoc.data();

                    // Get user's vouchers/usage data
                    const vouchersQuery = query(
                        collection(db, 'vouchers'),
                        where('userId', '==', currentUser.uid),
                        where('status', '==', 'active')
                    );
                    const vouchersSnapshot = await getDocs(vouchersQuery);
                    const activeVouchers = vouchersSnapshot.docs.length;

                    // Get user's gig earnings
                    const earningsQuery = query(
                        collection(db, 'gig_earnings'),
                        where('userId', '==', currentUser.uid)
                    );
                    const earningsSnapshot = await getDocs(earningsQuery);
                    let totalEarnings = 0;
                    let pendingEarnings = 0;
                    earningsSnapshot.docs.forEach(doc => {
                        const earning = doc.data();
                        totalEarnings += earning.amount || 0;
                        if (earning.status === 'pending') {
                            pendingEarnings += earning.amount || 0;
                        }
                    });

                    // Get user's investments
                    const investmentsQuery = query(
                        collection(db, 'investments'),
                        where('userId', '==', currentUser.uid)
                    );
                    const investmentsSnapshot = await getDocs(investmentsQuery);
                    let totalInvested = 0;
                    let totalReturns = 0;
                    let activeInvestments = 0;
                    investmentsSnapshot.docs.forEach(doc => {
                        const investment = doc.data();
                        totalInvested += investment.amount || 0;
                        totalReturns += investment.returns || 0;
                        if (investment.status === 'active') {
                            activeInvestments++;
                        }
                    });

                    // Build dashboard data
                    setDashboardData({
                        dataUsage: {
                            total: data.dataUsage?.total || 100,
                            used: data.dataUsage?.used || 0,
                            remaining: (data.dataUsage?.total || 100) - (data.dataUsage?.used || 0),
                            percentage: data.dataUsage?.total ? ((data.dataUsage?.used || 0) / data.dataUsage.total) * 100 : 0
                        },
                        earnings: {
                            total: totalEarnings,
                            pending: pendingEarnings,
                            available: totalEarnings - pendingEarnings
                        },
                        investments: {
                            total: totalInvested,
                            returns: totalReturns,
                            active: activeInvestments
                        },
                        recentActivity: data.recentActivity || [
                            { id: '1', action: 'Welcome to Edge', date: 'Just now', amount: '₦0' }
                        ],
                        activeVouchers: activeVouchers
                    });
                }
            } catch (error) {
                console.error('Error fetching dashboard data:', error);
                // Set fallback data
                setDashboardData({
                    dataUsage: { total: 100, used: 0, remaining: 100, percentage: 0 },
                    earnings: { total: 0, pending: 0, available: 0 },
                    investments: { total: 0, returns: 0, active: 0 },
                    recentActivity: [{ id: '1', action: 'Welcome to Edge', date: 'Just now', amount: '₦0' }],
                    activeVouchers: 0
                });
            } finally {
                setDataLoading(false);
            }
        };

        fetchDashboardData();
    }, [currentUser]);

    const firstName = userData?.full_name?.split(' ')[0] || 'User';
    const primaryRole = appRole;

    // Calculate derived data
    const dataUsage = dashboardData?.dataUsage || { total: 100, used: 0, remaining: 100, percentage: 0 };
    const earnings = dashboardData?.earnings || { total: 0, pending: 0, available: 0 };
    const investments = dashboardData?.investments || { total: 0, returns: 0, active: 0 };
    const recentActivity = dashboardData?.recentActivity || [];
    const activeVouchers = dashboardData?.activeVouchers || 0;

    if (loading || dataLoading) {
        return (
            <div className="min-h-screen bg-gradient-to-b from-slate-950 to-[#0A1929] text-white flex items-center justify-center">
                <Loader2 className="h-12 w-12 animate-spin text-gold-500" />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-b from-slate-950 to-[#0A1929] text-white">
            <Navbar />
            <div className="pt-24 pb-12 px-4">
                <div className="container mx-auto max-w-7xl">

                    {/* Welcome Section */}
                    <div className="mb-6">
                        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                            <div>
                                <h1 className="text-3xl md:text-4xl font-black uppercase text-white mb-1">
                                    Welcome, <span className="text-gold-500">{firstName}</span>
                                </h1>
                                <div className="flex items-center gap-2 flex-wrap">
                                    <Badge className="bg-gold-500/20 text-gold-400 border-gold-500/30 uppercase text-xs">
                                        {primaryRole.toUpperCase()}
                                    </Badge>
                                    {isInvestor && (
                                        <Badge className="bg-purple-500/20 text-purple-400 border-purple-500/30 uppercase text-xs">
                                            INVESTOR
                                        </Badge>
                                    )}
                                    {activeVouchers > 0 && (
                                        <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-500/30 uppercase text-xs">
                                            {activeVouchers} Active Vouchers
                                        </Badge>
                                    )}
                                    <span className="text-gray-400 text-sm">• Your Edge Dashboard</span>
                                </div>
                            </div>

                            <div className="flex items-center gap-3">
                                {isAdmin && (
                                    <Button
                                        onClick={() => navigate('/dashboard/admin')}
                                        className="bg-red-600 hover:bg-red-500 text-white font-bold text-sm"
                                    >
                                        <Shield className="h-4 w-4 mr-2" />
                                        Admin
                                    </Button>
                                )}
                                <Button
                                    onClick={() => navigate('/edgelinks/voucher')}
                                    className="bg-gradient-to-r from-gold-500 to-amber-600 hover:from-gold-400 hover:to-amber-500 text-slate-950 font-bold text-sm"
                                >
                                    <ShoppingCart className="h-4 w-4 mr-2" />
                                    Buy Voucher
                                </Button>
                                <Button
                                    variant="outline"
                                    onClick={() => navigate('/settings')}
                                    className="border-slate-700 text-gray-400 hover:text-white text-sm"
                                >
                                    <Settings className="h-4 w-4 mr-2" />
                                    Settings
                                </Button>
                            </div>
                        </div>
                    </div>

                    {/* ======================================== */}
                    {/* MAIN DASHBOARD CONTENT */}
                    {/* ======================================== */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">

                        {/* LEFT COLUMN - Main Stats */}
                        <div className="lg:col-span-2 space-y-6">

                            {/* Data Usage Card */}
                            <Card className="bg-gradient-to-br from-slate-900/50 to-slate-950/50 border border-slate-800">
                                <CardContent className="p-6">
                                    <div className="flex items-center justify-between mb-4">
                                        <div className="flex items-center gap-3">
                                            <div className="p-2 rounded-lg bg-blue-500/10">
                                                <Wifi className="h-5 w-5 text-blue-500" />
                                            </div>
                                            <div>
                                                <p className="text-sm text-gray-400">Data Usage</p>
                                                <p className="text-xl font-bold text-white">
                                                    {dataUsage.used}GB / {dataUsage.total}GB
                                                </p>
                                            </div>
                                        </div>
                                        <Badge className="bg-emerald-500/20 text-emerald-400 text-[8px] uppercase">
                                            {dataUsage.remaining}GB Remaining
                                        </Badge>
                                    </div>
                                    <Progress
                                        value={dataUsage.percentage}
                                        className="h-2 bg-slate-700"
                                    />
                                    <div className="flex justify-between text-xs text-gray-500 mt-2">
                                        <span>Used: {dataUsage.used}GB</span>
                                        <span>Remaining: {dataUsage.remaining}GB</span>
                                    </div>
                                </CardContent>
                            </Card>

                            {/* Quick Actions */}
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                                <Card
                                    className="bg-slate-900/30 border-slate-800 hover:border-gold-500/30 transition cursor-pointer group"
                                    onClick={() => navigate('/edgelinks/voucher')}
                                >
                                    <CardContent className="p-3 text-center">
                                        <ShoppingCart className="h-6 w-6 text-gold-500 mx-auto mb-1" />
                                        <p className="text-xs font-bold text-white">Buy Data</p>
                                    </CardContent>
                                </Card>
                                <Card
                                    className="bg-slate-900/30 border-slate-800 hover:border-gold-500/30 transition cursor-pointer group"
                                    onClick={() => navigate(isPropertyOwner ? '/edgelinks/for-landlords' : '/edgegigs/find')}
                                >
                                    <CardContent className="p-3 text-center">
                                        {isPropertyOwner ? <Building2 className="h-6 w-6 text-blue-500 mx-auto mb-1" /> : <Briefcase className="h-6 w-6 text-orange-500 mx-auto mb-1" />}
                                        <p className="text-xs font-bold text-white">{isPropertyOwner ? 'My Property' : 'Find Gigs'}</p>
                                    </CardContent>
                                </Card>
                                <Card
                                    className="bg-slate-900/30 border-slate-800 hover:border-gold-500/30 transition cursor-pointer group"
                                    onClick={() => navigate('/edgefunds/calculator')}
                                >
                                    <CardContent className="p-3 text-center">
                                        <Calculator className="h-6 w-6 text-purple-500 mx-auto mb-1" />
                                        <p className="text-xs font-bold text-white">ROI Calc</p>
                                    </CardContent>
                                </Card>
                                <Card
                                    className="bg-slate-900/30 border-slate-800 hover:border-gold-500/30 transition cursor-pointer group"
                                    onClick={() => navigate('/help')}
                                >
                                    <CardContent className="p-3 text-center">
                                        <HelpCircle className="h-6 w-6 text-blue-500 mx-auto mb-1" />
                                        <p className="text-xs font-bold text-white">Help</p>
                                    </CardContent>
                                </Card>
                            </div>

                            {/* Recent Activity */}
                            <Card className="bg-slate-900/30 border-slate-800">
                                <CardContent className="p-4">
                                    <h3 className="text-sm font-bold uppercase text-gray-400 tracking-widest mb-3">
                                        Recent Activity
                                    </h3>
                                    <div className="space-y-2">
                                        {recentActivity.length > 0 ? (
                                            recentActivity.map((item: any) => (
                                                <div key={item.id} className="flex items-center justify-between p-2 bg-slate-800/30 rounded-lg">
                                                    <div>
                                                        <p className="text-sm text-white">{item.action}</p>
                                                        <p className="text-xs text-gray-500">{item.date}</p>
                                                    </div>
                                                    <span className="text-sm font-bold text-gold-500">{item.amount}</span>
                                                </div>
                                            ))
                                        ) : (
                                            <p className="text-center text-gray-500 text-sm py-4">No recent activity</p>
                                        )}
                                    </div>
                                </CardContent>
                            </Card>
                        </div>

                        {/* RIGHT COLUMN - Earnings & Status */}
                        <div className="space-y-6">

                            {/* Earnings Card */}
                            <Card className="bg-gradient-to-br from-gold-900/20 to-amber-900/20 border-gold-500/20">
                                <CardContent className="p-4">
                                    <div className="flex items-center gap-2 mb-3">
                                        <Wallet className="h-5 w-5 text-gold-500" />
                                        <h3 className="text-sm font-bold uppercase text-white">Earnings</h3>
                                    </div>
                                    <div className="space-y-2">
                                        <div className="flex justify-between">
                                            <span className="text-xs text-gray-400">Total Earned</span>
                                            <span className="text-sm font-bold text-white">₦{earnings.total.toLocaleString()}</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-xs text-gray-400">Available</span>
                                            <span className="text-sm font-bold text-emerald-400">₦{earnings.available.toLocaleString()}</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-xs text-gray-400">Pending</span>
                                            <span className="text-sm font-bold text-amber-400">₦{earnings.pending.toLocaleString()}</span>
                                        </div>
                                        <Button
                                            onClick={() => navigate('/edgegigs/earnings')}
                                            variant="outline"
                                            className="w-full border-slate-700 hover:border-gold-500 text-white text-xs h-8"
                                        >
                                            View Details
                                        </Button>
                                    </div>
                                </CardContent>
                            </Card>

                            {/* INVESTOR SECTION - Only shows if user is investor */}
                            {isInvestor && (
                                <Card className="bg-gradient-to-br from-purple-900/20 to-pink-900/20 border-purple-500/20">
                                    <CardContent className="p-4">
                                        <div className="flex items-center gap-2 mb-3">
                                            <TrendingUp className="h-5 w-5 text-purple-500" />
                                            <h3 className="text-sm font-bold uppercase text-white">Investments</h3>
                                        </div>
                                        <div className="space-y-2">
                                            <div className="flex justify-between">
                                                <span className="text-xs text-gray-400">Total Invested</span>
                                                <span className="text-sm font-bold text-white">₦{investments.total.toLocaleString()}</span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span className="text-xs text-gray-400">Returns</span>
                                                <span className="text-sm font-bold text-emerald-400">₦{investments.returns.toLocaleString()}</span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span className="text-xs text-gray-400">Active</span>
                                                <span className="text-sm font-bold text-white">{investments.active} investments</span>
                                            </div>
                                            <Button
                                                onClick={() => navigate('/dashboard')}
                                                className="w-full bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-400 hover:to-pink-500 text-white text-xs h-8"
                                            >
                                                Go to Investor Portal
                                            </Button>
                                        </div>
                                    </CardContent>
                                </Card>
                            )}
                        </div>
                    </div>

                    {/* ======================================== */}
                    {/* SUB-BRANDS - SMALL CARDS */}
                    {/* ======================================== */}
                    <div className="mt-8">
                        <h3 className="text-sm font-bold uppercase text-gray-400 tracking-widest mb-4">
                            Explore Our Brands
                        </h3>
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
                            {SUB_BRANDS.map((brand) => (
                                <div
                                    key={brand.id}
                                    className="bg-slate-900/30 border border-slate-800 rounded-xl p-3 hover:border-gold-500/30 transition-all cursor-pointer group text-center"
                                    onClick={() => navigate(brand.href)}
                                >
                                    <div className={`inline-flex p-2 rounded-lg bg-gradient-to-br ${brand.color} mb-2`}>
                                        <brand.icon className="h-5 w-5 text-white" />
                                    </div>
                                    <h4 className="text-xs font-bold uppercase text-white group-hover:text-gold-500 transition">
                                        {brand.name}
                                    </h4>
                                    <p className="text-[8px] text-gray-500">{brand.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UnifiedDashboard;
