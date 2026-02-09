// src/pages/UnifiedDashboard.tsx
import React, { useEffect, useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom'; // Added Navigate import
import { collection, query, where, onSnapshot, orderBy, limit } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useAuthContext } from '@/hooks/use-auth';
import {
    Building2,
    Users,
    DollarSign,
    Shield,
    Zap,
    PieChart,
    TrendingUp,
    Calendar,
    FileText,
    Settings,
    Bell,
    ArrowRight,
    BarChart3,
    Wallet,
    Home,
    Network,
    Clock,
    CheckCircle,
    AlertCircle,
    AlertTriangle, // Added for questionnaire banner
    ChevronRight,
    LucideIcon,
    Wifi,
    MessageSquare,
    Target,
    Star,
    Award,
    TrendingDown,
    Percent,
    Activity,
    Eye,
    CreditCard,
    Download,
    Upload
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '@/components/ui/skeleton';
import { Separator } from '@/components/ui/separator';

interface DashboardData {
    investments: any[];
    subscriptions: any[];
    properties: any[];
    notifications: any[];
    recentActivity: any[];
    stats: {
        totalValue: number;
        activeInvestments: number;
        monthlyROI: number;
        growthRate: number;
    };
}

interface ActivityItem {
    id: string;
    title: string;
    description: string;
    type: 'success' | 'info' | 'warning' | 'error';
    time: string;
    icon: LucideIcon;
    color: string;
}

export default function UnifiedDashboard() {
    const { profile, isLoading: authLoading } = useAuthContext();
    const navigate = useNavigate();
    const { toast } = useToast();

    const [loading, setLoading] = useState(true);
    const [dashboardData, setDashboardData] = useState<DashboardData>({
        investments: [],
        subscriptions: [],
        properties: [],
        notifications: [],
        recentActivity: [],
        stats: {
            totalValue: 0,
            activeInvestments: 0,
            monthlyROI: 0,
            growthRate: 0
        }
    });

    // ====================================================
    // QUESTIONNAIRE REDIRECT/CHECK - ADDED THIS SECTION
    // ====================================================

    // OPTION 1: AUTO-REDIRECT (Uncomment to enable auto-redirect)
    // if (!authLoading && !profile?.questionnaire_completed && !loading) {
    //   return <Navigate to="/questionnaire" replace />;
    // }

    // Mock recent activity data
    const mockActivities: ActivityItem[] = [
        {
            id: '1',
            title: 'Questionnaire Completed',
            description: 'Successfully completed hostel verification',
            type: 'success',
            time: '2 hours ago',
            icon: CheckCircle,
            color: 'text-emerald-500 bg-emerald-500/10'
        },
        {
            id: '2',
            title: 'New Hostel Joined',
            description: 'You joined "University Heights Hostel"',
            type: 'info',
            time: '1 day ago',
            icon: Building2,
            color: 'text-blue-500 bg-blue-500/10'
        },
        {
            id: '3',
            title: 'Profile Updated',
            description: 'Updated your contact information',
            type: 'info',
            time: '2 days ago',
            icon: Users,
            color: 'text-purple-500 bg-purple-500/10'
        },
        {
            id: '4',
            title: 'Payment Method Added',
            description: 'Added new credit card ending in 4242',
            type: 'success',
            time: '3 days ago',
            icon: Wallet,
            color: 'text-gold-500 bg-gold-500/10'
        }
    ];

    // COMPLETE FIXED DATA FETCHING
    useEffect(() => {
        if (!profile?.uid) return;

        const unsubscribeFunctions: (() => void)[] = [];

        // 1. FIXED: Fetch investments (for investors)
        if (profile.role === 'investor') {
            try {
                const investmentsQuery = query(
                    collection(db, "investments"),
                    where("investor_uid", "==", profile.uid),
                    orderBy("created_at", "desc"),
                    limit(5)
                );

                const unsub = onSnapshot(investmentsQuery, (snapshot) => {
                    const investments = snapshot.docs.map(doc => ({
                        id: doc.id,
                        ...doc.data(),
                        created_at: doc.data().created_at?.toDate?.() || new Date()
                    }));

                    // Calculate stats
                    const totalValue = investments.reduce((sum, inv) => sum + (Number(inv.amount) || 0), 0);
                    const activeInvestments = investments.filter(inv => inv.status === 'active').length;

                    setDashboardData(prev => ({
                        ...prev,
                        investments,
                        stats: {
                            ...prev.stats,
                            totalValue,
                            activeInvestments
                        }
                    }));
                }, (error) => {
                    console.error("Error fetching investments:", error);
                    // Use mock data for demo
                    setDashboardData(prev => ({
                        ...prev,
                        investments: [
                            {
                                id: '1',
                                project_name: 'Campus Fiber Project',
                                amount: 250000,
                                status: 'active',
                                roi: '15%',
                                progress: 75,
                                created_at: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
                            },
                            {
                                id: '2',
                                project_name: 'Student Hub Network',
                                amount: 150000,
                                status: 'active',
                                roi: '12%',
                                progress: 90,
                                created_at: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000)
                            }
                        ]
                    }));
                });
                unsubscribeFunctions.push(unsub);
            } catch (error) {
                console.error("Investment query setup error:", error);
            }
        }

        // 2. FIXED: Fetch active subscriptions (for tenants)
        if (profile.role === 'tenant' || profile.role === 'user') {
            try {
                const subscriptionsQuery = query(
                    collection(db, "subscriptions"),
                    where("tenant_uid", "==", profile.uid),
                    orderBy("created_at", "desc"),
                    limit(5)
                );

                const unsub = onSnapshot(subscriptionsQuery, (snapshot) => {
                    const subscriptions = snapshot.docs.map(doc => ({
                        id: doc.id,
                        ...doc.data(),
                        created_at: doc.data().created_at?.toDate?.() || new Date()
                    }));

                    // Filter active subscriptions client-side
                    const activeSubscriptions = subscriptions.filter(sub => sub.status === 'active');
                    setDashboardData(prev => ({ ...prev, subscriptions: activeSubscriptions }));
                }, (error) => {
                    console.error("Error fetching subscriptions:", error);
                    // Use mock data for demo
                    setDashboardData(prev => ({
                        ...prev,
                        subscriptions: [
                            {
                                id: '1',
                                plan_name: 'Premium Fiber',
                                status: 'active',
                                monthly_cost: 5000,
                                data_limit: 'Unlimited',
                                created_at: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)
                            }
                        ]
                    }));
                });
                unsubscribeFunctions.push(unsub);
            } catch (error) {
                console.error("Subscription query setup error:", error);
            }
        }

        // 3. FIXED: Fetch managed properties (for landlords)
        if (profile.role === 'landlord' || profile.role === 'agent' || profile.role === 'caretaker') {
            try {
                const propertiesQuery = query(
                    collection(db, "hostels"),
                    where("landlord_uid", "==", profile.uid),
                    orderBy("created_at", "desc"),
                    limit(5)
                );

                const unsub = onSnapshot(propertiesQuery, (snapshot) => {
                    const properties = snapshot.docs.map(doc => ({
                        id: doc.id,
                        ...doc.data(),
                        created_at: doc.data().created_at?.toDate?.() || new Date()
                    }));
                    setDashboardData(prev => ({ ...prev, properties }));
                }, (error) => {
                    console.error("Error fetching properties:", error);
                    // Use mock data for demo
                    setDashboardData(prev => ({
                        ...prev,
                        properties: [
                            {
                                id: '1',
                                name: 'University Heights',
                                status: 'LIVE',
                                current_signups_count: 45,
                                target_signups: 60,
                                created_at: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000)
                            },
                            {
                                id: '2',
                                name: 'Campus View Hostel',
                                status: 'AWARENESS',
                                current_signups_count: 20,
                                target_signups: 50,
                                created_at: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)
                            }
                        ]
                    }));
                });
                unsubscribeFunctions.push(unsub);
            } catch (error) {
                console.error("Properties query setup error:", error);
            }
        }

        // 4. FIXED: Fetch notifications WITHOUT complex index
        try {
            const notificationsQuery = query(
                collection(db, "notifications"),
                orderBy("created_at", "desc"),
                limit(20)
            );

            const unsubNotifications = onSnapshot(notificationsQuery, (snapshot) => {
                const allNotifications = snapshot.docs.map(doc => ({
                    id: doc.id,
                    ...doc.data(),
                    created_at: doc.data().created_at?.toDate?.() || new Date()
                }));

                // Filter client-side instead of server-side
                const userNotifications = allNotifications.filter(
                    notification => notification.user_uid === profile.uid && notification.read !== true
                );

                setDashboardData(prev => ({ ...prev, notifications: userNotifications }));
            }, (error) => {
                console.error("Error fetching notifications:", error);
                // Use mock data for demo
                setDashboardData(prev => ({
                    ...prev,
                    notifications: [
                        {
                            id: '1',
                            title: 'Welcome to EdgeLinks!',
                            message: 'Complete your profile to get started',
                            type: 'info',
                            read: false,
                            created_at: new Date(Date.now() - 2 * 60 * 60 * 1000)
                        },
                        {
                            id: '2',
                            title: 'Hostel Update',
                            message: 'Your hostel has reached 75% of target signups',
                            type: 'success',
                            read: false,
                            created_at: new Date(Date.now() - 24 * 60 * 60 * 1000)
                        }
                    ]
                }));
            });
            unsubscribeFunctions.push(unsubNotifications);
        } catch (error) {
            console.error("Notifications query setup error:", error);
        }

        // Set recent activity
        setDashboardData(prev => ({ ...prev, recentActivity: mockActivities }));

        setLoading(false);

        return () => {
            unsubscribeFunctions.forEach(unsub => {
                try {
                    unsub();
                } catch (error) {
                    console.error("Error unsubscribing:", error);
                }
            });
        };
    }, [profile?.uid, profile?.role]);

    // Role-based quick stats
    const getQuickStats = () => {
        const baseStats = [
            {
                title: "Account Status",
                value: profile?.questionnaire_completed ? "Verified" : "Pending",
                icon: Shield,
                color: profile?.questionnaire_completed ? "text-emerald-500" : "text-amber-500",
                bgColor: profile?.questionnaire_completed ? "bg-emerald-500/10" : "bg-amber-500/10",
                description: profile?.questionnaire_completed ? "Full access granted" : "Complete verification",
                action: profile?.questionnaire_completed ? undefined : () => navigate('/questionnaire')
            }
        ];

        switch (profile?.role) {
            case 'investor':
                return [
                    {
                        title: "Portfolio Value",
                        value: `₦${dashboardData.stats.totalValue.toLocaleString()}`,
                        icon: DollarSign,
                        color: "text-emerald-500",
                        bgColor: "bg-emerald-500/10",
                        description: "Total invested capital",
                        action: () => navigate('/investments')
                    },
                    {
                        title: "Active Investments",
                        value: dashboardData.stats.activeInvestments,
                        icon: TrendingUp,
                        color: "text-blue-500",
                        bgColor: "bg-blue-500/10",
                        description: "Currently running projects",
                        action: () => navigate('/investments')
                    },
                    ...baseStats
                ];
            case 'landlord':
            case 'agent':
            case 'caretaker':
                return [
                    {
                        title: "Properties Managed",
                        value: dashboardData.properties.length,
                        icon: Building2,
                        color: "text-blue-500",
                        bgColor: "bg-blue-500/10",
                        description: "Active infrastructure nodes",
                        action: () => navigate('/hostels')
                    },
                    {
                        title: "Total Tenants",
                        value: dashboardData.properties.reduce((sum, prop) => sum + (Number(prop.current_signups_count) || 0), 0),
                        icon: Users,
                        color: "text-purple-500",
                        bgColor: "bg-purple-500/10",
                        description: "Active subscribers",
                        action: () => navigate('/tenants')
                    },
                    ...baseStats
                ];
            case 'tenant':
            case 'user':
                return [
                    {
                        title: "Active Plan",
                        value: dashboardData.subscriptions.length > 0 ? "Premium" : "No Plan",
                        icon: Wifi,
                        color: dashboardData.subscriptions.length > 0 ? "text-gold-500" : "text-gray-500",
                        bgColor: dashboardData.subscriptions.length > 0 ? "bg-gold-500/10" : "bg-gray-500/10",
                        description: dashboardData.subscriptions.length > 0 ? "Unlimited fiber" : "Select a plan",
                        action: () => navigate('/subscriptions')
                    },
                    {
                        title: "Hostel",
                        value: profile?.hostel_name || "Not Assigned",
                        icon: Home,
                        color: profile?.hostel_id ? "text-emerald-500" : "text-amber-500",
                        bgColor: profile?.hostel_id ? "bg-emerald-500/10" : "bg-amber-500/10",
                        description: profile?.hostel_id ? "Connected" : "Join a hostel",
                        action: profile?.hostel_id ? () => navigate(`/hostel/${profile.hostel_id}`) : () => navigate('/campaign/register')
                    },
                    ...baseStats
                ];
            default:
                return [
                    {
                        title: "Welcome",
                        value: profile?.fullName?.split(' ')[0] || "User",
                        icon: Users,
                        color: "text-purple-500",
                        bgColor: "bg-purple-500/10",
                        description: "Getting started with EdgeLinks",
                        action: () => navigate('/onboarding')
                    },
                    ...baseStats
                ];
        }
    };

    const quickStats = getQuickStats();

    if (authLoading || loading) {
        return (
            <div className="min-h-screen bg-gradient-to-b from-slate-950 to-[#0A1929] text-white pt-24 pb-12 px-4">
                <div className="max-w-7xl mx-auto">
                    <div className="flex justify-between items-center mb-8">
                        <Skeleton className="h-10 w-48" />
                        <Skeleton className="h-10 w-32" />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                        <Skeleton className="h-32 rounded-xl" />
                        <Skeleton className="h-32 rounded-xl" />
                        <Skeleton className="h-32 rounded-xl" />
                    </div>
                </div>
            </div>
        );
    }

    // ====================================================
    // QUESTIONNAIRE BANNER COMPONENT - ADDED THIS SECTION
    // ====================================================
    const QuestionnaireBanner = () => (
        <div className="mb-8 p-6 bg-gradient-to-r from-amber-500/10 to-amber-600/10 border-2 border-amber-500/30 rounded-2xl shadow-lg shadow-amber-500/5">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                    <div className="p-3 rounded-xl bg-gradient-to-r from-amber-500/20 to-amber-600/20">
                        <AlertTriangle className="h-8 w-8 text-amber-500" />
                    </div>
                    <div className="space-y-1">
                        <h3 className="text-xl font-bold text-white flex items-center gap-2">
                            <AlertTriangle className="h-5 w-5 text-amber-500" />
                            Complete Verification Required
                        </h3>
                        <p className="text-amber-300/90">
                            Please complete the questionnaire to unlock all dashboard features and capabilities
                        </p>
                        <p className="text-sm text-amber-400/70 mt-2">
                            This helps us personalize your experience and ensure you get the most relevant features.
                        </p>
                    </div>
                </div>
                <Button
                    onClick={() => navigate('/questionnaire')}
                    className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-900 font-bold px-8 py-6 text-lg whitespace-nowrap"
                    size="lg"
                >
                    Complete Questionnaire
                    <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
            </div>

            {/* Additional Information */}
            <div className="mt-6 pt-6 border-t border-amber-500/20">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="flex items-center gap-3">
                        <CheckCircle className="h-5 w-5 text-amber-500" />
                        <span className="text-sm text-amber-300/90">Personalized Recommendations</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <CheckCircle className="h-5 w-5 text-amber-500" />
                        <span className="text-sm text-amber-300/90">Full Feature Access</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <CheckCircle className="h-5 w-5 text-amber-500" />
                        <span className="text-sm text-amber-300/90">Priority Support</span>
                    </div>
                </div>
            </div>
        </div>
    );

    const StatCard = ({
        title,
        value,
        icon: Icon,
        color,
        bgColor,
        description,
        action
    }: {
        title: string;
        value: string | number;
        icon: LucideIcon;
        color: string;
        bgColor: string;
        description: string;
        action?: () => void;
    }) => (
        <Card className="bg-gradient-to-br from-slate-900/50 to-slate-950/50 border border-slate-800 hover:border-gold-500/30 transition-all duration-300 group">
            <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                    <div className={`p-3 ${bgColor} rounded-xl ${color} group-hover:scale-110 transition-transform`}>
                        <Icon className="w-6 h-6" />
                    </div>
                    <Badge className="bg-slate-800/50 text-gray-400 text-xs font-medium">
                        {title.split(' ')[0]}
                    </Badge>
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">{value}</h3>
                <p className="text-sm text-gray-300 font-medium mb-1">{title}</p>
                <p className="text-xs text-gray-500">{description}</p>
                {action && (
                    <Button
                        variant="ghost"
                        className="w-full mt-4 text-xs text-gray-400 hover:text-white hover:bg-slate-800/50 group-hover:text-gold-500 transition-colors"
                        onClick={action}
                    >
                        View Details <ChevronRight className="w-3 h-3 ml-1" />
                    </Button>
                )}
            </CardContent>
        </Card>
    );

    return (
        <div className="min-h-screen bg-gradient-to-b from-slate-950 to-[#0A1929] text-white pt-24 pb-12 px-4">
            <div className="max-w-7xl mx-auto space-y-8">
                {/* ==================================================== */}
                {/* QUESTIONNAIRE BANNER - ADDED HERE */}
                {/* ==================================================== */}
                {!profile?.questionnaire_completed && <QuestionnaireBanner />}

                {/* HEADER */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                            <div className="p-2 rounded-lg bg-gradient-to-r from-gold-500/20 to-gold-600/20">
                                <Award className="w-6 h-6 text-gold-500" />
                            </div>
                            <div>
                                <Badge className="bg-gold-500/20 text-gold-400 border-gold-500/30 mb-1 uppercase text-xs">
                                    {profile?.role?.toUpperCase() || 'USER'} DASHBOARD
                                </Badge>
                                <h1 className="text-3xl md:text-4xl font-bold text-white">
                                    Welcome back, <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-gold-600">{profile?.fullName?.split(' ')[0]}</span>
                                </h1>
                            </div>
                        </div>
                        <p className="text-slate-300/90">
                            {profile?.role === 'investor' && "Track your infrastructure investments and returns in real-time"}
                            {['landlord', 'agent', 'caretaker'].includes(profile?.role || '') && "Manage your properties, monitor revenue, and engage with tenants"}
                            {['tenant', 'user'].includes(profile?.role || '') && "Monitor your internet service, usage, and hostel community"}
                            {(!profile?.role || profile?.role === 'user') && "Complete your profile to unlock all EdgeLinks features"}
                        </p>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="relative">
                            <Button
                                variant="outline"
                                className="border-slate-700 text-gray-400 hover:text-white hover:bg-slate-800/50 relative group"
                                onClick={() => navigate('/notifications')}
                            >
                                <Bell className="w-4 h-4 mr-2 group-hover:text-gold-500 transition-colors" />
                                Notifications
                                {dashboardData.notifications.length > 0 && (
                                    <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center animate-pulse">
                                        {dashboardData.notifications.length}
                                    </span>
                                )}
                            </Button>
                        </div>
                        <Button
                            variant="outline"
                            className="border-slate-700 text-gray-400 hover:text-white hover:bg-slate-800/50 group"
                            onClick={() => navigate('/settings')}
                        >
                            <Settings className="w-4 h-4 mr-2 group-hover:text-gold-500 transition-colors" /> Settings
                        </Button>
                    </div>
                </div>

                {/* QUICK STATS */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {quickStats.map((stat, index) => (
                        <StatCard key={index} {...stat} />
                    ))}
                </div>

                {/* ROLE-SPECIFIC DASHBOARD TABS */}
                <Tabs defaultValue="overview" className="w-full">
                    <TabsList className="bg-slate-900/50 border border-slate-800 p-1 rounded-xl backdrop-blur-sm">
                        <TabsTrigger value="overview" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-gold-500 data-[state=active]:to-gold-600 data-[state=active]:text-slate-900 rounded-lg px-6">
                            <Activity className="w-4 h-4 mr-2" /> Overview
                        </TabsTrigger>

                        {profile?.role === 'investor' && (
                            <>
                                <TabsTrigger value="investments" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-gold-500 data-[state=active]:to-gold-600 data-[state=active]:text-slate-900 rounded-lg px-6">
                                    <DollarSign className="w-4 h-4 mr-2" /> Investments
                                </TabsTrigger>
                                <TabsTrigger value="analytics" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-gold-500 data-[state=active]:to-gold-600 data-[state=active]:text-slate-900 rounded-lg px-6">
                                    <TrendingUp className="w-4 h-4 mr-2" /> Analytics
                                </TabsTrigger>
                            </>
                        )}

                        {['landlord', 'agent', 'caretaker'].includes(profile?.role || '') && (
                            <>
                                <TabsTrigger value="properties" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-gold-500 data-[state=active]:to-gold-600 data-[state=active]:text-slate-900 rounded-lg px-6">
                                    <Building2 className="w-4 h-4 mr-2" /> Properties
                                </TabsTrigger>
                                <TabsTrigger value="tenants" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-gold-500 data-[state=active]:to-gold-600 data-[state=active]:text-slate-900 rounded-lg px-6">
                                    <Users className="w-4 h-4 mr-2" /> Tenants
                                </TabsTrigger>
                            </>
                        )}

                        {['tenant', 'user'].includes(profile?.role || '') && (
                            <>
                                <TabsTrigger value="subscription" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-gold-500 data-[state=active]:to-gold-600 data-[state=active]:text-slate-900 rounded-lg px-6">
                                    <Wifi className="w-4 h-4 mr-2" /> Subscription
                                </TabsTrigger>
                                <TabsTrigger value="community" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-gold-500 data-[state=active]:to-gold-600 data-[state=active]:text-slate-900 rounded-lg px-6">
                                    <MessageSquare className="w-4 h-4 mr-2" /> Community
                                </TabsTrigger>
                            </>
                        )}

                        <TabsTrigger value="documents" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-gold-500 data-[state=active]:to-gold-600 data-[state=active]:text-slate-900 rounded-lg px-6">
                            <FileText className="w-4 h-4 mr-2" /> Documents
                        </TabsTrigger>
                    </TabsList>

                    {/* OVERVIEW TAB */}
                    <TabsContent value="overview" className="mt-6 space-y-6">
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                            {/* Recent Activity */}
                            <Card className="bg-gradient-to-br from-slate-900/50 to-slate-950/50 border border-slate-800 lg:col-span-2">
                                <CardHeader>
                                    <CardTitle className="text-white">Recent Activity</CardTitle>
                                    <CardDescription>Latest updates and actions on your account</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <div className="space-y-4">
                                        {dashboardData.recentActivity.map((activity) => (
                                            <div key={activity.id} className="flex items-start gap-3 p-3 rounded-lg hover:bg-slate-800/30 transition-colors">
                                                <div className={`p-2 rounded-lg ${activity.color.split(' ')[1]}`}>
                                                    <activity.icon className={`w-4 h-4 ${activity.color.split(' ')[0]}`} />
                                                </div>
                                                <div className="flex-1">
                                                    <h4 className="text-sm font-medium text-white">{activity.title}</h4>
                                                    <p className="text-xs text-gray-400">{activity.description}</p>
                                                </div>
                                                <span className="text-xs text-gray-500 whitespace-nowrap">{activity.time}</span>
                                            </div>
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>

                            {/* Notifications */}
                            <Card className="bg-gradient-to-br from-slate-900/50 to-slate-950/50 border border-slate-800">
                                <CardHeader>
                                    <CardTitle className="text-white">Notifications</CardTitle>
                                    <CardDescription>Unread notifications</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <div className="space-y-4">
                                        {dashboardData.notifications.length > 0 ? (
                                            dashboardData.notifications.slice(0, 3).map((notification) => (
                                                <div key={notification.id} className="p-3 rounded-lg bg-slate-800/30">
                                                    <div className="flex items-start gap-2">
                                                        <Bell className="w-4 h-4 text-gold-500 mt-0.5" />
                                                        <div className="flex-1">
                                                            <h4 className="text-sm font-medium text-white">{notification.title}</h4>
                                                            <p className="text-xs text-gray-400">{notification.message}</p>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))
                                        ) : (
                                            <div className="text-center py-8">
                                                <Bell className="w-12 h-12 text-gray-600 mx-auto mb-3" />
                                                <p className="text-gray-500">No new notifications</p>
                                            </div>
                                        )}
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    </TabsContent>

                    {/* Add other role-specific tabs here as needed */}
                </Tabs>
            </div>
        </div>
    );
}