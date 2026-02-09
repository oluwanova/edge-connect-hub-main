import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { doc, onSnapshot, collection, query, where, orderBy, getDocs, limit } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useAuthContext } from '@/hooks/use-auth';
import { Navigate } from 'react-router-dom';
import {
    Users,
    Building2,
    MapPin,
    Calendar,
    CheckCircle,
    Clock,
    Bell,
    MessageSquare,
    Target,
    TrendingUp,
    Copy,
    Share2,
    Zap,
    Wifi,
    BarChart3,
    Download,
    Upload,
    Activity,
    Award,
    Crown,
    Heart,
    Star,
    Home,
    Phone,
    Mail,
    MessageCircle,
    Shield,
    AlertCircle,
    ArrowUpRight,
    Users2,
    Percent,
    FileText, // ADDED
    Settings, // ADDED
    ChevronRight,
    Trash2 // ADDED
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '@/components/ui/skeleton';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
    getHostelMembers,
    getHostelStats,
    createHostelUpdate,
    deleteHostelUpdate,
    getHostelUpdates
} from '@/lib/admin-service';

interface HostelMember {
    id: string;
    fullName: string;
    email: string;
    phoneNumber: string;
    role: string;
    questionnaire_completed: boolean;
    created_at: any;
    room?: string;
    is_champion?: boolean;
}

interface HostelUpdateData {
    id: string;
    title: string;
    message: string;
    priority: 'LOW' | 'MEDIUM' | 'HIGH';
    created_at: any;
    created_by?: string;
}

interface HostelStats {
    name: string;
    capacity: number;
    currentMembers: number;
    pendingMembers: number;
    readinessScore: number;
    status: string;
    targetSignups: number;
    progress: number;
    lastUpdated: number;
}

export default function HostelDashboard() {
    const { hostelId } = useParams();
    const { profile, isLoading: authLoading } = useAuthContext();
    const { toast } = useToast();
    const navigate = useNavigate();

    const [hostel, setHostel] = useState<any>(null);
    const [members, setMembers] = useState<HostelMember[]>([]);
    const [updates, setUpdates] = useState<HostelUpdateData[]>([]);
    const [stats, setStats] = useState<HostelStats | null>(null);
    const [loading, setLoading] = useState(true);
    const [isChampion, setIsChampion] = useState(false);
    const [showUpdateModal, setShowUpdateModal] = useState(false);
    const [updateData, setUpdateData] = useState({
        title: '',
        message: '',
        priority: 'MEDIUM' as 'LOW' | 'MEDIUM' | 'HIGH'
    });

    useEffect(() => {
        if (!hostelId) return;

        // Load hostel data
        const unsubscribeHostel = onSnapshot(doc(db, "hostels", hostelId), (doc) => {
            if (doc.exists()) {
                const hostelData = { id: doc.id, ...doc.data() };
                setHostel(hostelData);
            }
        });

        // Load hostel members
        const loadMembers = async () => {
            try {
                const membersData = await getHostelMembers(hostelId);
                setMembers(membersData);

                // Check if current user is champion
                const currentUser = membersData.find(m => m.id === profile?.uid);
                setIsChampion(currentUser?.is_champion || false);
            } catch (error) {
                console.error("Error loading members:", error);
                toast({
                    title: "Error",
                    description: "Failed to load hostel members",
                    variant: "destructive"
                });
            }
        };

        // Load hostel stats
        const loadStats = async () => {
            try {
                const statsData = await getHostelStats(hostelId);
                setStats(statsData);
            } catch (error) {
                console.error("Error loading stats:", error);
            }
        };

        // Load hostel updates
        const loadUpdates = async () => {
            try {
                const updatesData = await getHostelUpdates(hostelId, 5);
                setUpdates(updatesData);
            } catch (error) {
                console.error("Error loading updates:", error);
            }
        };

        const loadAllData = async () => {
            await Promise.all([
                loadMembers(),
                loadStats(),
                loadUpdates()
            ]);
            setLoading(false);
        };

        loadAllData();

        return () => {
            unsubscribeHostel();
        };
    }, [hostelId, profile?.uid]);

    // Check if user belongs to this hostel
    if (!authLoading && profile?.hostel_id !== hostelId) {
        return <Navigate to="/dashboard" replace />;
    }

    const copyInviteLink = () => {
        const inviteLink = `${window.location.origin}/join/${hostelId}`;
        navigator.clipboard.writeText(inviteLink);
        toast({
            title: "Link Copied",
            description: "Invite link copied to clipboard!",
            variant: "success"
        });
    };

    const shareHostel = async () => {
        const shareData = {
            title: `Join ${hostel?.name} on EdgeLinks`,
            text: `Help us reach our goal of ${hostel?.target_signups} members for high-speed fiber internet!`,
            url: `${window.location.origin}/join/${hostelId}`
        };

        try {
            if (navigator.share) {
                await navigator.share(shareData);
            } else {
                copyInviteLink();
            }
        } catch (err) {
            console.log('Error sharing:', err);
        }
    };

    const handleSendUpdate = async () => {
        if (!updateData.title || !updateData.message) {
            toast({
                title: "Missing Fields",
                description: "Please fill in title and message",
                variant: "destructive"
            });
            return;
        }

        try {
            await createHostelUpdate(hostelId!, updateData, profile?.fullName);
            toast({
                title: "Update Sent",
                description: "Hostel update has been published.",
                variant: "success"
            });
            setShowUpdateModal(false);
            setUpdateData({
                title: '',
                message: '',
                priority: 'MEDIUM'
            });

            // Refresh updates
            const updatesData = await getHostelUpdates(hostelId!, 5);
            setUpdates(updatesData);
        } catch (error) {
            toast({
                title: "Error",
                description: "Failed to send update",
                variant: "destructive"
            });
        }
    };

    const handleDeleteUpdate = async (updateId: string) => {
        if (!confirm("Are you sure you want to delete this update?")) return;

        try {
            await deleteHostelUpdate(updateId);
            toast({
                title: "Update Deleted",
                description: "The update has been removed.",
                variant: "success"
            });

            // Refresh updates
            const updatesData = await getHostelUpdates(hostelId!, 5);
            setUpdates(updatesData);
        } catch (error) {
            toast({
                title: "Error",
                description: "Failed to delete update",
                variant: "destructive"
            });
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-gradient-to-b from-slate-950 to-[#0A1929] pt-20 pb-12 px-4">
                <div className="max-w-6xl mx-auto space-y-8">
                    <Skeleton className="h-12 w-64" />
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <Skeleton className="h-32 rounded-xl" />
                        <Skeleton className="h-32 rounded-xl" />
                        <Skeleton className="h-32 rounded-xl" />
                    </div>
                </div>
            </div>
        );
    }

    if (!hostel) {
        return (
            <div className="min-h-screen bg-gradient-to-b from-slate-950 to-[#0A1929] flex items-center justify-center">
                <div className="text-center">
                    <Building2 className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                    <h2 className="text-2xl font-bold text-white mb-2">Hostel Not Found</h2>
                    <p className="text-gray-400 mb-6">This hostel doesn't exist or you don't have access</p>
                    <Button
                        onClick={() => navigate('/dashboard')}
                        className="bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-slate-900 font-bold"
                    >
                        Return to Dashboard
                    </Button>
                </div>
            </div>
        );
    }

    const championMember = members.find(m => m.is_champion);
    const verifiedMembers = members.filter(m => m.questionnaire_completed);
    const pendingMembers = members.filter(m => !m.questionnaire_completed);
    const progress = stats?.progress || 0;

    return (
        <div className="min-h-screen bg-gradient-to-b from-slate-950 to-[#0A1929] text-white pt-20 pb-12 px-4">
            <div className="max-w-6xl mx-auto space-y-8">
                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                            <div className="p-2 rounded-lg bg-gradient-to-r from-gold-500/20 to-gold-600/20">
                                <Building2 className="w-6 h-6 text-gold-500" />
                            </div>
                            <div>
                                <Badge className="bg-gold-500/20 text-gold-400 border-gold-500/30 mb-1 uppercase text-xs">
                                    {hostel.status === 'LIVE' ? 'ACTIVE COMMUNITY' : 'CAMPAIGNING'}
                                </Badge>
                                <h1 className="text-3xl md:text-4xl font-bold text-white">{hostel.name}</h1>
                            </div>
                        </div>
                        <div className="flex flex-wrap items-center gap-4 text-slate-300/90 mt-2">
                            <span className="flex items-center gap-1">
                                <MapPin className="w-4 h-4" /> {hostel.address?.community}
                            </span>
                            <span className="hidden md:inline">•</span>
                            <span className="flex items-center gap-1">
                                <Target className="w-4 h-4" /> {members.length} of {hostel.target_signups} members
                            </span>
                            <span className="hidden md:inline">•</span>
                            <span className="flex items-center gap-1">
                                <Activity className="w-4 h-4" /> {verifiedMembers.length} verified
                            </span>
                        </div>
                    </div>

                    <div className="flex gap-3">
                        <Button
                            onClick={shareHostel}
                            variant="outline"
                            className="border-slate-700 text-gray-400 hover:text-white hover:bg-slate-800/50 group"
                        >
                            <Share2 className="w-4 h-4 mr-2 group-hover:text-gold-500 transition-colors" /> Invite
                        </Button>
                        {!profile?.questionnaire_completed && (
                            <Button
                                onClick={() => navigate('/questionnaire')}
                                className="bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-slate-900 font-bold"
                            >
                                Verify Your Account
                            </Button>
                        )}
                        {isChampion && (
                            <Button
                                onClick={() => setShowUpdateModal(true)}
                                className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-400 hover:to-blue-500 text-white"
                            >
                                <Bell className="w-4 h-4 mr-2" /> Post Update
                            </Button>
                        )}
                    </div>
                </div>

                {/* Progress Banner */}
                <Card className="bg-gradient-to-r from-slate-900/50 to-slate-950/50 border border-slate-800 overflow-hidden">
                    <CardContent className="p-0">
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 p-6">
                            <div className="space-y-2">
                                <div className="flex items-center justify-between">
                                    <p className="text-sm text-gray-400 font-bold">Campaign Progress</p>
                                    <Badge className="bg-gradient-to-r from-gold-500/20 to-gold-600/20 text-gold-400 border-gold-500/30">
                                        {Math.round(progress)}%
                                    </Badge>
                                </div>
                                <div className="flex items-end gap-2">
                                    <span className="text-3xl font-bold text-white">{verifiedMembers.length}</span>
                                    <span className="text-gray-500 text-lg">/ {hostel.target_signups}</span>
                                </div>
                                <Progress value={progress} className="h-2 bg-slate-700" indicatorClassName="bg-gradient-to-r from-gold-500 to-gold-600" />
                                <p className="text-xs text-gray-500">
                                    {hostel.target_signups - verifiedMembers.length} more verified members needed
                                </p>
                            </div>

                            <div className="space-y-2">
                                <p className="text-sm text-gray-400 font-bold">Community Status</p>
                                <div className="flex items-center gap-4">
                                    <div className="text-center">
                                        <div className="text-2xl font-bold text-white">{verifiedMembers.length}</div>
                                        <div className="text-xs text-gray-500">Active</div>
                                    </div>
                                    <Separator orientation="vertical" className="h-8 bg-slate-700" />
                                    <div className="text-center">
                                        <div className="text-2xl font-bold text-amber-400">{pendingMembers.length}</div>
                                        <div className="text-xs text-gray-500">Pending</div>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <p className="text-sm text-gray-400 font-bold">Readiness Score</p>
                                <div className="flex items-center gap-2">
                                    <div className="text-3xl font-bold text-gold-500">{hostel.readiness_score || 0}%</div>
                                    <TrendingUp className="w-6 h-6 text-emerald-500" />
                                </div>
                                <p className="text-xs text-gray-500">Community activation level</p>
                            </div>

                            <div className="space-y-2">
                                <p className="text-sm text-gray-400 font-bold">Member Since</p>
                                <div className="flex items-center gap-2">
                                    <Calendar className="w-5 h-5 text-blue-400" />
                                    <div>
                                        <div className="text-xl font-bold text-white">
                                            {profile?.created_at
                                                ? new Date(profile.created_at.seconds * 1000).toLocaleDateString('en-US', {
                                                    month: 'short',
                                                    year: 'numeric'
                                                })
                                                : 'N/A'
                                            }
                                        </div>
                                        <p className="text-xs text-gray-500">You joined</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Main Content */}
                <Tabs defaultValue="updates" className="w-full">
                    <TabsList className="bg-slate-900/50 border border-slate-800 p-1 rounded-xl backdrop-blur-sm">
                        <TabsTrigger value="updates" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-gold-500 data-[state=active]:to-gold-600 data-[state=active]:text-slate-900 rounded-lg px-6">
                            <Bell className="w-4 h-4 mr-2" /> Updates
                        </TabsTrigger>
                        <TabsTrigger value="members" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-gold-500 data-[state=active]:to-gold-600 data-[state=active]:text-slate-900 rounded-lg px-6">
                            <Users className="w-4 h-4 mr-2" /> Members
                        </TabsTrigger>
                        <TabsTrigger value="details" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-gold-500 data-[state=active]:to-gold-600 data-[state=active]:text-slate-900 rounded-lg px-6">
                            <Home className="w-4 h-4 mr-2" /> Details
                        </TabsTrigger>
                    </TabsList>

                    {/* UPDATES TAB */}
                    <TabsContent value="updates" className="mt-6">
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                            <div className="lg:col-span-2 space-y-6">
                                <Card className="bg-gradient-to-br from-slate-900/50 to-slate-950/50 border border-slate-800">
                                    <CardHeader className="border-b border-slate-800">
                                        <CardTitle className="text-white flex items-center gap-2">
                                            <Bell className="w-5 h-5 text-gold-500" /> Latest Updates
                                        </CardTitle>
                                        <CardDescription className="text-gray-500">
                                            Important announcements and progress reports
                                        </CardDescription>
                                    </CardHeader>
                                    <CardContent className="pt-6 space-y-4">
                                        {updates.length > 0 ? (
                                            updates.map(update => (
                                                <div key={update.id} className="p-4 bg-slate-900/30 rounded-xl border-l-4 border-gold-500 hover:bg-slate-900/50 transition-colors">
                                                    <div className="flex justify-between items-start mb-2">
                                                        <div>
                                                            <h4 className="font-bold text-white text-lg">{update.title}</h4>
                                                            <div className="flex items-center gap-2 mt-1">
                                                                <Clock className="w-4 h-4 text-gray-500" />
                                                                <span className="text-sm text-gray-500">
                                                                    {update.created_at?.toDate().toLocaleDateString('en-US', {
                                                                        month: 'short',
                                                                        day: 'numeric',
                                                                        year: 'numeric',
                                                                        hour: '2-digit',
                                                                        minute: '2-digit'
                                                                    })}
                                                                </span>
                                                                {update.created_by && (
                                                                    <>
                                                                        <span className="text-gray-600">•</span>
                                                                        <span className="text-sm text-gray-500">By {update.created_by}</span>
                                                                    </>
                                                                )}
                                                            </div>
                                                        </div>
                                                        <Badge className={
                                                            update.priority === 'HIGH' ? 'bg-red-600/20 text-red-400 border-red-600/30' :
                                                                update.priority === 'MEDIUM' ? 'bg-amber-600/20 text-amber-400 border-amber-600/30' :
                                                                    'bg-blue-600/20 text-blue-400 border-blue-600/30'
                                                        }>
                                                            {update.priority}
                                                        </Badge>
                                                    </div>
                                                    <p className="text-gray-300 mb-3 whitespace-pre-wrap">{update.message}</p>

                                                    {/* Admin controls */}
                                                    {(profile?.role === 'admin' || isChampion) && (
                                                        <div className="flex justify-end gap-2 mt-4">
                                                            <Button
                                                                size="sm"
                                                                variant="destructive"
                                                                onClick={() => handleDeleteUpdate(update.id)}
                                                            >
                                                                <Trash2 className="w-4 h-4 mr-2" />
                                                                Delete
                                                            </Button>
                                                        </div>
                                                    )}
                                                </div>
                                            ))
                                        ) : (
                                            <div className="text-center py-12">
                                                <Bell className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                                                <h3 className="text-xl font-bold text-white mb-2">No Updates Yet</h3>
                                                <p className="text-gray-500">Your hostel champion will post updates here</p>
                                            </div>
                                        )}
                                    </CardContent>
                                </Card>
                            </div>

                            {/* Sidebar - Quick Actions & Champion Info */}
                            <div className="space-y-6">
                                <Card className="bg-gradient-to-br from-slate-900/50 to-slate-950/50 border border-slate-800">
                                    <CardHeader>
                                        <CardTitle className="text-white">Hostel Champion</CardTitle>
                                        <CardDescription className="text-gray-500">
                                            Your community leader
                                        </CardDescription>
                                    </CardHeader>
                                    <CardContent className="space-y-4">
                                        {championMember ? (
                                            <div className="bg-slate-900/30 rounded-xl p-4">
                                                <div className="flex items-center gap-3 mb-3">
                                                    <div className="w-12 h-12 bg-gradient-to-r from-gold-500/20 to-gold-600/20 rounded-full flex items-center justify-center">
                                                        <Crown className="w-6 h-6 text-gold-500" />
                                                    </div>
                                                    <div>
                                                        <p className="font-bold text-white">{championMember.fullName}</p>
                                                        <p className="text-sm text-gray-500">Hostel Champion</p>
                                                    </div>
                                                </div>
                                                <div className="space-y-2 text-sm">
                                                    {championMember.phoneNumber && (
                                                        <div className="flex items-center gap-2 text-gray-400">
                                                            <Phone className="w-4 h-4" />
                                                            <span>{championMember.phoneNumber}</span>
                                                        </div>
                                                    )}
                                                    <div className="flex items-center gap-2 text-gray-400">
                                                        <Mail className="w-4 h-4" />
                                                        <span>{championMember.email}</span>
                                                    </div>
                                                </div>
                                            </div>
                                        ) : (
                                            <div className="text-center py-4">
                                                <AlertCircle className="w-8 h-8 text-amber-500 mx-auto mb-2" />
                                                <p className="text-gray-500">No champion assigned yet</p>
                                            </div>
                                        )}

                                        {hostel.telegram_link && (
                                            <Button
                                                onClick={() => window.open(hostel.telegram_link, '_blank')}
                                                className="w-full bg-gradient-to-r from-blue-500/10 to-blue-600/10 border border-blue-500/20 text-blue-400 hover:bg-blue-500/20"
                                            >
                                                <MessageCircle className="w-4 h-4 mr-2" /> Join Telegram Group
                                            </Button>
                                        )}
                                    </CardContent>
                                </Card>

                                <Card className="bg-gradient-to-br from-slate-900/50 to-slate-950/50 border border-slate-800">
                                    <CardHeader>
                                        <CardTitle className="text-white">Quick Actions</CardTitle>
                                    </CardHeader>
                                    <CardContent className="space-y-3">
                                        <Button
                                            onClick={shareHostel}
                                            variant="outline"
                                            className="w-full justify-start border-slate-700 text-gray-400 hover:text-white hover:bg-slate-800/50"
                                        >
                                            <Share2 className="w-4 h-4 mr-2" /> Invite Roommates
                                        </Button>
                                        <Button
                                            onClick={() => navigate('/help')}
                                            variant="outline"
                                            className="w-full justify-start border-slate-700 text-gray-400 hover:text-white hover:bg-slate-800/50"
                                        >
                                            <MessageSquare className="w-4 h-4 mr-2" /> Get Support
                                        </Button>
                                        <Button
                                            onClick={() => navigate('/settings')}
                                            variant="outline"
                                            className="w-full justify-start border-slate-700 text-gray-400 hover:text-white hover:bg-slate-800/50"
                                        >
                                            <Settings className="w-4 h-4 mr-2" /> Settings
                                        </Button>
                                        {isChampion && (
                                            <Button
                                                onClick={() => navigate(`/hostel/${hostelId}/manage`)}
                                                className="w-full bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-slate-900 font-bold"
                                            >
                                                <Crown className="w-4 h-4 mr-2" /> Manage Hostel
                                            </Button>
                                        )}
                                    </CardContent>
                                </Card>
                            </div>
                        </div>
                    </TabsContent>

                    {/* MEMBERS TAB */}
                    <TabsContent value="members" className="mt-6">
                        <Card className="bg-gradient-to-br from-slate-900/50 to-slate-950/50 border border-slate-800">
                            <CardHeader className="border-b border-slate-800">
                                <div className="flex justify-between items-center">
                                    <div>
                                        <CardTitle className="text-white flex items-center gap-2">
                                            <Users className="w-5 h-5 text-gold-500" /> Community Members
                                        </CardTitle>
                                        <CardDescription className="text-gray-500">
                                            {members.length} members in your hostel community
                                        </CardDescription>
                                    </div>
                                    <Badge className="bg-gradient-to-r from-gold-500/20 to-gold-600/20 text-gold-400 border-gold-500/30">
                                        {verifiedMembers.length} Verified • {pendingMembers.length} Pending
                                    </Badge>
                                </div>
                            </CardHeader>
                            <CardContent className="pt-6">
                                <div className="space-y-3">
                                    {members.map(member => (
                                        <div key={member.id} className="flex items-center justify-between p-4 bg-slate-900/30 rounded-xl hover:bg-slate-900/50 transition-colors group">
                                            <div className="flex items-center gap-3">
                                                <div className="w-12 h-12 bg-gradient-to-br from-slate-800 to-slate-900 rounded-full flex items-center justify-center relative">
                                                    <span className="font-bold text-gold-500 text-lg">
                                                        {member.fullName?.charAt(0) || 'A'}
                                                    </span>
                                                    {member.is_champion && (
                                                        <div className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-r from-gold-500 to-gold-600 rounded-full flex items-center justify-center">
                                                            <Crown className="w-3 h-3 text-slate-900" />
                                                        </div>
                                                    )}
                                                </div>
                                                <div>
                                                    <div className="flex items-center gap-2">
                                                        <p className="font-medium text-white">{member.fullName}</p>
                                                        {member.is_champion && (
                                                            <Badge className="bg-gradient-to-r from-gold-500/20 to-gold-600/20 text-gold-400 border-gold-500/30 text-xs">
                                                                Champion
                                                            </Badge>
                                                        )}
                                                    </div>
                                                    <div className="flex items-center gap-3 text-xs text-gray-500">
                                                        {member.room && <span>Room {member.room}</span>}
                                                        {member.room && <span>•</span>}
                                                        <span>Joined {member.created_at?.toDate().toLocaleDateString()}</span>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-3">
                                                {member.questionnaire_completed ? (
                                                    <Badge className="bg-gradient-to-r from-emerald-500/20 to-emerald-600/20 text-emerald-400 border-emerald-500/30">
                                                        <CheckCircle className="w-3 h-3 mr-1" /> Verified
                                                    </Badge>
                                                ) : (
                                                    <Badge className="bg-gradient-to-r from-amber-500/20 to-amber-600/20 text-amber-400 border-amber-500/30">
                                                        <Clock className="w-3 h-3 mr-1" /> Pending
                                                    </Badge>
                                                )}
                                                <Button
                                                    variant="ghost"
                                                    size="sm"
                                                    className="opacity-0 group-hover:opacity-100 transition-opacity"
                                                    onClick={() => {
                                                        navigator.clipboard.writeText(member.phoneNumber || member.email || '');
                                                        toast({ title: "Contact copied", variant: "success" });
                                                    }}
                                                >
                                                    <Copy className="w-4 h-4" />
                                                </Button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    {/* DETAILS TAB */}
                    <TabsContent value="details" className="mt-6">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            <Card className="bg-gradient-to-br from-slate-900/50 to-slate-950/50 border border-slate-800">
                                <CardHeader>
                                    <CardTitle className="text-white">Hostel Information</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div>
                                        <p className="text-sm text-gray-400 font-bold">School</p>
                                        <p className="text-white font-medium">{hostel.school_id}</p>
                                    </div>
                                    <Separator className="bg-slate-700" />
                                    <div>
                                        <p className="text-sm text-gray-400 font-bold">Address</p>
                                        <p className="text-white font-medium">{hostel.address?.houseName || 'N/A'}</p>
                                        <p className="text-gray-500 text-sm">{hostel.address?.streetName || ''}</p>
                                        <p className="text-gray-500 text-sm">{hostel.address?.community || ''}</p>
                                    </div>
                                    <Separator className="bg-slate-700" />
                                    <div>
                                        <p className="text-sm text-gray-400 font-bold">Plan Type</p>
                                        <Badge className="bg-blue-600/20 text-blue-400 border-blue-600/30 mt-1">
                                            {hostel.planType || 'Standard'}
                                        </Badge>
                                    </div>
                                    <Separator className="bg-slate-700" />
                                    <div>
                                        <p className="text-sm text-gray-400 font-bold">Capacity</p>
                                        <p className="text-white font-medium">{hostel.max_capacity || 0} maximum</p>
                                        <p className="text-gray-500 text-sm">{hostel.target_signups || 0} needed to launch</p>
                                    </div>
                                </CardContent>
                            </Card>

                            <Card className="bg-gradient-to-br from-slate-900/50 to-slate-950/50 border border-slate-800">
                                <CardHeader>
                                    <CardTitle className="text-white">Documents & Resources</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-3">
                                    <Button
                                        onClick={() => navigate('/documents')}
                                        variant="outline"
                                        className="w-full justify-start border-slate-700 text-gray-400 hover:text-white hover:bg-slate-800/50"
                                    >
                                        <FileText className="w-4 h-4 mr-2" /> View All Documents
                                    </Button>
                                    <Button
                                        onClick={() => window.open('/terms', '_blank')}
                                        variant="outline"
                                        className="w-full justify-start border-slate-700 text-gray-400 hover:text-white hover:bg-slate-800/50"
                                    >
                                        <FileText className="w-4 h-4 mr-2" /> Terms of Service
                                    </Button>
                                    <Button
                                        onClick={() => window.open('/privacy', '_blank')}
                                        variant="outline"
                                        className="w-full justify-start border-slate-700 text-gray-400 hover:text-white hover:bg-slate-800/50"
                                    >
                                        <FileText className="w-4 h-4 mr-2" /> Privacy Policy
                                    </Button>
                                    <Button
                                        onClick={() => window.open('/faq', '_blank')}
                                        variant="outline"
                                        className="w-full justify-start border-slate-700 text-gray-400 hover:text-white hover:bg-slate-800/50"
                                    >
                                        <FileText className="w-4 h-4 mr-2" /> FAQ & Help
                                    </Button>
                                </CardContent>
                            </Card>
                        </div>
                    </TabsContent>
                </Tabs>
            </div>

            {/* Update Modal */}
            {showUpdateModal && (
                <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50 backdrop-blur-sm">
                    <Card className="w-full max-w-lg bg-slate-900 border border-slate-700 shadow-2xl">
                        <CardHeader>
                            <CardTitle className="text-white flex items-center gap-2">
                                <Bell className="w-5 h-5 text-gold-500" /> Post Update to {hostel.name}
                            </CardTitle>
                            <CardDescription className="text-gray-500">This update will be visible to all hostel members</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="space-y-3">
                                <label className="text-sm font-medium text-gray-300">Priority</label>
                                <select
                                    value={updateData.priority}
                                    onChange={(e) => setUpdateData({ ...updateData, priority: e.target.value as any })}
                                    className="w-full bg-slate-800 border border-slate-700 text-white rounded-lg px-3 py-2 focus:ring-2 focus:ring-gold-500 focus:border-transparent"
                                >
                                    <option value="LOW">Low Priority</option>
                                    <option value="MEDIUM">Medium Priority</option>
                                    <option value="HIGH">High Priority</option>
                                </select>
                            </div>

                            <div className="space-y-3">
                                <label className="text-sm font-medium text-gray-300">Title</label>
                                <input
                                    value={updateData.title}
                                    onChange={(e) => setUpdateData({ ...updateData, title: e.target.value })}
                                    className="w-full bg-slate-800 border border-slate-700 text-white rounded-lg px-3 py-2 focus:ring-2 focus:ring-gold-500 focus:border-transparent"
                                    placeholder="Enter update title"
                                />
                            </div>

                            <div className="space-y-3">
                                <label className="text-sm font-medium text-gray-300">Message</label>
                                <textarea
                                    value={updateData.message}
                                    onChange={(e) => setUpdateData({ ...updateData, message: e.target.value })}
                                    className="w-full bg-slate-800 border border-slate-700 text-white rounded-lg px-3 py-2 min-h-[120px] focus:ring-2 focus:ring-gold-500 focus:border-transparent"
                                    placeholder="Enter your update message"
                                />
                            </div>

                            <div className='flex justify-between gap-4 pt-4'>
                                <Button
                                    onClick={() => setShowUpdateModal(false)}
                                    variant="outline"
                                    className="border-slate-700 text-gray-400 hover:bg-slate-800"
                                >
                                    Cancel
                                </Button>
                                <Button
                                    onClick={handleSendUpdate}
                                    className="bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-slate-900 font-bold"
                                >
                                    <Bell className="w-4 h-4 mr-2" /> Post Update
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            )}
        </div>
    );
}