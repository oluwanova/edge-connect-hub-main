import React, { useEffect, useState } from 'react';
import {
    collection,
    query,
    orderBy,
    onSnapshot,
    doc,
    updateDoc,
    Timestamp,
    addDoc,
    where,
    limit,
    getDocs // ADDED THIS IMPORT
} from 'firebase/firestore';
import { db, HostelData, UserProfile } from '@/lib/firebase';
import { useAuthContext } from '@/hooks/use-auth';
import { useNavigate, Navigate } from 'react-router-dom';
import {
    Building2,
    Users,
    Shield,
    DollarSign,
    Loader2,
    CheckCircle,
    AlertTriangle,
    Search,
    MapPin,
    Briefcase,
    Trash2,
    Edit,
    Save,
    Bell,
    MessageSquare,
    Send,
    UserCheck,
    UserX,
    TrendingUp,
    Target,
    BarChart3,
    FileText
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import {
    toggleHostelStatus,
    verifyLandlordApplication,
    deleteHostelAndCleanup,
    updateHostelDetails,
    updateUserRole,
    resetUserQuestionnaire,
    createAnnouncement,
    createHostelUpdate,
    getHostelMembers,
    getHostelStats
} from '@/lib/admin-service';

interface AnnouncementFormData {
    title: string;
    message: string;
    link: string;
    type: 'GLOBAL' | 'HOSTEL' | 'SCHOOL';
    targetHostelId: string;
    targetSchoolId: string;
}

interface HostelUpdateFormData {
    title: string;
    message: string;
    priority: 'LOW' | 'MEDIUM' | 'HIGH';
}

interface HostelMember {
    id: string;
    fullName: string;
    email: string;
    phoneNumber: string;
    role: string;
    questionnaire_completed: boolean;
    created_at: Timestamp;
    room?: string;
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
}

export default function AdminDashboard() {
    const { profile, isLoading: authLoading } = useAuthContext();
    const { toast } = useToast();
    const navigate = useNavigate();

    // Data State
    const [hostels, setHostels] = useState<HostelData[]>([]);
    const [users, setUsers] = useState<UserProfile[]>([]);
    const [investors, setInvestors] = useState<any[]>([]);
    const [landlords, setLandlords] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [activeTab, setActiveTab] = useState("hostels");

    // Hostel Management State
    const [selectedHostel, setSelectedHostel] = useState<HostelData | null>(null);
    const [hostelMembers, setHostelMembers] = useState<HostelMember[]>([]);
    const [hostelStats, setHostelStats] = useState<HostelStats | null>(null);
    const [isEditing, setIsEditing] = useState(false);
    const [editName, setEditName] = useState('');
    const [editCapacity, setEditCapacity] = useState(0);

    // Announcement State
    const [showAnnouncementModal, setShowAnnouncementModal] = useState(false);
    const [announcementData, setAnnouncementData] = useState<AnnouncementFormData>({
        title: '',
        message: '',
        link: '',
        type: 'GLOBAL',
        targetHostelId: '',
        targetSchoolId: ''
    });

    // Hostel Update State
    const [showHostelUpdateModal, setShowHostelUpdateModal] = useState(false);
    const [hostelUpdateData, setHostelUpdateData] = useState<HostelUpdateFormData>({
        title: '',
        message: '',
        priority: 'MEDIUM'
    });

    // --- ACCESS CONTROL ---
    if (authLoading) return <div className="min-h-screen bg-[#0A1929] flex items-center justify-center"><Loader2 className="text-gold-500 animate-spin w-10 h-10" /></div>;
    if (profile?.role !== 'admin') return <Navigate to="/" replace />;

    // --- DATA FETCHING ---
    useEffect(() => {
        // 1. Hostels
        const unsubHostels = onSnapshot(query(collection(db, "hostels"), orderBy("created_at", "desc")), (snap) => {
            setHostels(snap.docs.map(d => ({ id: d.id, ...d.data() } as HostelData)));
        });

        // 2. Users
        const unsubUsers = onSnapshot(query(collection(db, "users"), orderBy("created_at", "desc")), (snap) => {
            setUsers(snap.docs.map(d => ({ uid: d.id, ...d.data() } as UserProfile)));
        });

        // 3. Investor Leads
        const unsubInvestors = onSnapshot(query(collection(db, "investor_leads"), orderBy("submitted_at", "desc")), (snap) => {
            setInvestors(snap.docs.map(d => ({ id: d.id, ...d.data() })));
        });

        // 4. Landlord Apps
        const unsubLandlords = onSnapshot(query(collection(db, "landlord_applications"), orderBy("submitted_at", "desc")), (snap) => {
            setLandlords(snap.docs.map(d => ({ id: d.id, ...d.data() })));
            setLoading(false);
        });

        return () => {
            unsubHostels();
            unsubUsers();
            unsubInvestors();
            unsubLandlords();
        };
    }, []);

    // Load hostel members when hostel is selected
    useEffect(() => {
        if (selectedHostel) {
            loadHostelMembers(selectedHostel.id);
            loadHostelStats(selectedHostel.id);
        }
    }, [selectedHostel]);

    const loadHostelMembers = async (hostelId: string) => {
        try {
            const membersQuery = query(
                collection(db, "users"),
                where("hostel_id", "==", hostelId)
            );
            const snapshot = await getDocs(membersQuery);
            const members = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            } as HostelMember));
            setHostelMembers(members);
        } catch (error) {
            console.error("Error loading hostel members:", error);
            toast({ title: "Error", description: "Failed to load hostel members", variant: "destructive" });
        }
    };

    const loadHostelStats = async (hostelId: string) => {
        try {
            const stats = await getHostelStats(hostelId);
            setHostelStats(stats);
        } catch (error: any) {
            console.error("Error loading hostel stats:", error);
            if (error.code === 'permission-denied') {
                toast({
                    title: "Permission Error",
                    description: "You don't have permission to view hostel stats",
                    variant: "destructive"
                });
            }
        }
    };

    // --- ACTIONS ---
    const handleDeleteHostel = async (id: string) => {
        if (!confirm("Are you sure you want to delete this hostel? This will unlink all users and cannot be undone.")) return;
        try {
            await deleteHostelAndCleanup(id);
            toast({ title: "Hostel Deleted", description: "Hostel and all user links have been cleared.", variant: "success" });
            setSelectedHostel(null);
        } catch (e: any) {
            toast({ title: "Error", description: e.message || "Failed to delete hostel", variant: "destructive" });
        }
    };

    const handleEditSave = async () => {
        if (!selectedHostel || !editName || !editCapacity) return;
        try {
            await updateHostelDetails(selectedHostel.id, editName, editCapacity);
            toast({ title: "Hostel Updated", description: "Hostel details have been updated.", variant: "success" });
            setIsEditing(false);
        } catch (e: any) {
            toast({ title: "Error", description: e.message || "Failed to update hostel", variant: "destructive" });
        }
    };

    const handleOpenEdit = (hostel: HostelData) => {
        setSelectedHostel(hostel);
        setEditName(hostel.name);
        setEditCapacity(hostel.max_capacity);
        setIsEditing(true);
    };

    const handleUpdateUserRole = async (userId: string, newRole: string) => {
        try {
            await updateUserRole(userId, newRole);
            toast({ title: "Role Updated", description: `User role changed to ${newRole}`, variant: "success" });
            // Refresh members list
            if (selectedHostel) loadHostelMembers(selectedHostel.id);
        } catch (e: any) {
            toast({ title: "Error", description: e.message || "Failed to update user role", variant: "destructive" });
        }
    };

    const handleResetQuestionnaire = async (userId: string) => {
        if (!confirm("Reset this user's questionnaire? They will need to complete it again.")) return;
        try {
            await resetUserQuestionnaire(userId);
            toast({ title: "Questionnaire Reset", description: "User can now complete questionnaire again.", variant: "success" });
            if (selectedHostel) loadHostelMembers(selectedHostel.id);
        } catch (e: any) {
            toast({ title: "Error", description: e.message || "Failed to reset questionnaire", variant: "destructive" });
        }
    };

    const handleSendAnnouncement = async () => {
        if (!announcementData.title || !announcementData.message) {
            toast({ title: "Missing Fields", description: "Please fill in title and message", variant: "destructive" });
            return;
        }

        try {
            await createAnnouncement(announcementData);
            toast({ title: "Announcement Sent", description: "Your announcement has been published.", variant: "success" });
            setShowAnnouncementModal(false);
            setAnnouncementData({
                title: '',
                message: '',
                link: '',
                type: 'GLOBAL',
                targetHostelId: '',
                targetSchoolId: ''
            });
        } catch (e: any) {
            toast({ title: "Error", description: e.message || "Failed to send announcement", variant: "destructive" });
        }
    };

    const handleSendHostelUpdate = async () => {
        if (!selectedHostel || !hostelUpdateData.title || !hostelUpdateData.message) {
            toast({ title: "Missing Fields", description: "Please fill in title and message", variant: "destructive" });
            return;
        }

        try {
            await createHostelUpdate(selectedHostel.id, hostelUpdateData);
            toast({ title: "Update Sent", description: "Hostel update has been published.", variant: "success" });
            setShowHostelUpdateModal(false);
            setHostelUpdateData({
                title: '',
                message: '',
                priority: 'MEDIUM'
            });
        } catch (e: any) {
            toast({ title: "Error", description: e.message || "Failed to send update", variant: "destructive" });
        }
    };

    // --- Filter Logic ---
    const filteredHostels = hostels.filter(h =>
        h.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        h.school_id?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        h.address?.community?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const filteredUsers = users.filter(u =>
        u.fullName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        u.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        u.phoneNumber?.includes(searchTerm)
    );

    // --- UI RENDER ---
    return (
        <div className="min-h-screen bg-gradient-to-b from-slate-950 to-[#0A1929] text-white pt-24 pb-12 px-4 md:px-8">
            <div className="max-w-7xl mx-auto space-y-8">

                {/* HEADER */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                    <div>
                        <Badge className="bg-gold-500 text-slate-900 font-bold mb-2 uppercase tracking-wider px-3">Admin Dashboard</Badge>
                        <h1 className="text-3xl md:text-4xl font-bold text-white">Command Center</h1>
                        <p className="text-gray-400 mt-2">Manage hostels, users, and send announcements</p>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-4">
                        <div className="bg-slate-800/50 border border-slate-700 px-6 py-3 rounded-xl text-center">
                            <p className="text-xs text-gray-400 uppercase font-bold">Total Users</p>
                            <p className="text-2xl font-bold text-white">{users.length}</p>
                        </div>
                        <div className="bg-slate-800/50 border border-slate-700 px-6 py-3 rounded-xl text-center">
                            <p className="text-xs text-gray-400 uppercase font-bold">Active Hostels</p>
                            <p className="text-2xl font-bold text-gold-500">{hostels.filter(h => h.status === 'LIVE').length}</p>
                        </div>
                        <Button
                            onClick={() => setShowAnnouncementModal(true)}
                            className="bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-slate-900 font-bold h-12 px-6"
                        >
                            <Bell className="w-4 h-4 mr-2" /> Send Announcement
                        </Button>
                    </div>
                </div>

                <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                    <div className='flex flex-col md:flex-row justify-between gap-4 mb-6'>
                        <TabsList className="bg-slate-800/50 border border-slate-700 h-12 p-1 w-full md:w-auto rounded-lg">
                            <TabsTrigger value="hostels" className="h-10 px-6 data-[state=active]:bg-gold-500 data-[state=active]:text-slate-900 font-medium text-sm rounded-md">
                                <Building2 className="w-4 h-4 mr-2" /> Hostels
                            </TabsTrigger>
                            <TabsTrigger value="users" className="h-10 px-6 data-[state=active]:bg-gold-500 data-[state=active]:text-slate-900 font-medium text-sm rounded-md">
                                <Users className="w-4 h-4 mr-2" /> Users
                            </TabsTrigger>
                            <TabsTrigger value="landlords" className="h-10 px-6 data-[state=active]:bg-gold-500 data-[state=active]:text-slate-900 font-medium text-sm rounded-md">
                                <Shield className="w-4 h-4 mr-2" /> Landlords
                            </TabsTrigger>
                            <TabsTrigger value="investors" className="h-10 px-6 data-[state=active]:bg-gold-500 data-[state=active]:text-slate-900 font-medium text-sm rounded-md">
                                <DollarSign className="w-4 h-4 mr-2" /> Investors
                            </TabsTrigger>
                        </TabsList>
                        <div className='flex items-center w-full md:w-80 relative'>
                            <Input
                                placeholder={`Search ${activeTab}...`}
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="bg-slate-800/50 border-slate-700 text-white h-12 pl-10 focus:ring-gold-500"
                            />
                            <Search className="absolute left-3 h-4 w-4 text-gray-500" />
                        </div>
                    </div>

                    {/* HOSTELS TAB */}
                    <TabsContent value="hostels" className="mt-4 space-y-6">
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                            {/* Hostels List */}
                            <div className="lg:col-span-2 space-y-4">
                                {filteredHostels.map(hostel => {
                                    const progress = hostel.target_signups > 0
                                        ? (hostel.current_signups_count / hostel.target_signups) * 100
                                        : 0;
                                    return (
                                        <Card key={hostel.id} className="bg-slate-800/30 border border-slate-700 hover:border-gold-500/30 transition-all">
                                            <CardContent className="p-6">
                                                <div className="flex justify-between items-start mb-4">
                                                    <div>
                                                        <div className="flex items-center gap-3 mb-2">
                                                            <h3 className="font-bold text-xl text-white">{hostel.name}</h3>
                                                            <Badge className={hostel.status === 'LIVE' ? 'bg-green-600/20 text-green-400 border-green-600/30' : 'bg-blue-600/20 text-blue-400 border-blue-600/30'}>
                                                                {hostel.status}
                                                            </Badge>
                                                        </div>
                                                        <div className="flex items-center gap-4 text-sm text-gray-400">
                                                            <span className="flex items-center gap-1"><Building2 className="w-4 h-4 text-gold-500" /> {hostel.school_id}</span>
                                                            <span className="flex items-center gap-1"><MapPin className="w-4 h-4 text-gold-500" /> {hostel.address?.community}</span>
                                                        </div>
                                                    </div>
                                                    <div className="flex gap-2">
                                                        <Button
                                                            onClick={() => handleOpenEdit(hostel)}
                                                            variant="outline"
                                                            size="sm"
                                                            className="border-slate-600 text-gray-400 hover:bg-slate-700"
                                                        >
                                                            <Edit className="w-4 h-4" />
                                                        </Button>
                                                        <Button
                                                            onClick={() => toggleHostelStatus(hostel.id, hostel.status)}
                                                            variant="outline"
                                                            size="sm"
                                                            className="border-gold-500 text-gold-500 hover:bg-gold-500 hover:text-slate-900"
                                                        >
                                                            {hostel.status === 'LIVE' ? 'Deactivate' : 'Activate'}
                                                        </Button>
                                                    </div>
                                                </div>

                                                <div className="space-y-3">
                                                    <div>
                                                        <div className="flex justify-between text-xs font-bold mb-1">
                                                            <span className="text-gold-500">{hostel.current_signups_count || 0} members</span>
                                                            <span className="text-gray-500">Target: {hostel.target_signups || 0}</span>
                                                        </div>
                                                        <Progress value={progress} className="h-2 bg-slate-700" indicatorClassName="bg-gold-500" />
                                                    </div>

                                                    <div className="grid grid-cols-3 gap-4 text-sm">
                                                        <div>
                                                            <p className="text-gray-500 text-xs font-bold">Capacity</p>
                                                            <p className="font-bold">{hostel.max_capacity || 0}</p>
                                                        </div>
                                                        <div>
                                                            <p className="text-gray-500 text-xs font-bold">Readiness</p>
                                                            <p className="font-bold">{hostel.readiness_score || 0}%</p>
                                                        </div>
                                                        <div>
                                                            <p className="text-gray-500 text-xs font-bold">Plan</p>
                                                            <p className="font-bold">{hostel.planType || 'N/A'}</p>
                                                        </div>
                                                    </div>

                                                    <div className="flex justify-between pt-4 border-t border-slate-700">
                                                        <Button
                                                            onClick={() => {
                                                                setSelectedHostel(hostel);
                                                                setActiveTab('users');
                                                            }}
                                                            variant="outline"
                                                            size="sm"
                                                            className="border-blue-500 text-blue-400 hover:bg-blue-500/20"
                                                        >
                                                            View Members
                                                        </Button>
                                                        <Button
                                                            onClick={() => handleDeleteHostel(hostel.id)}
                                                            variant="destructive"
                                                            size="sm"
                                                            className="bg-red-600/20 hover:bg-red-600/30 text-red-400 border-red-600/30"
                                                        >
                                                            <Trash2 className="w-4 h-4 mr-2" /> Delete
                                                        </Button>
                                                    </div>
                                                </div>
                                            </CardContent>
                                        </Card>
                                    );
                                })}
                            </div>

                            {/* Selected Hostel Details */}
                            <div className="space-y-6">
                                {selectedHostel ? (
                                    <>
                                        <Card className="bg-slate-800/30 border border-slate-700">
                                            <CardHeader>
                                                <CardTitle className="text-white flex items-center gap-2">
                                                    <Building2 className="w-5 h-5 text-gold-500" />
                                                    {selectedHostel.name}
                                                </CardTitle>
                                                <CardDescription>{selectedHostel.school_id} • {selectedHostel.address?.community}</CardDescription>
                                            </CardHeader>
                                            <CardContent className="space-y-4">
                                                {hostelStats ? (
                                                    <>
                                                        <div className="grid grid-cols-2 gap-4">
                                                            <div className="bg-slate-900/50 p-3 rounded-lg">
                                                                <p className="text-xs text-gray-400 font-bold">Total Members</p>
                                                                <p className="text-2xl font-bold text-white">{hostelStats.currentMembers}</p>
                                                            </div>
                                                            <div className="bg-slate-900/50 p-3 rounded-lg">
                                                                <p className="text-xs text-gray-400 font-bold">Pending</p>
                                                                <p className="text-2xl font-bold text-amber-400">{hostelStats.pendingMembers}</p>
                                                            </div>
                                                        </div>

                                                        <div className="space-y-2">
                                                            <div className="flex justify-between">
                                                                <span className="text-sm text-gray-400">Progress</span>
                                                                <span className="text-sm font-bold text-gold-500">{Math.round(hostelStats.progress)}%</span>
                                                            </div>
                                                            <Progress value={hostelStats.progress} className="h-2 bg-slate-700" indicatorClassName="bg-gold-500" />
                                                        </div>
                                                    </>
                                                ) : (
                                                    <div className="text-center py-4">
                                                        <Loader2 className="w-6 h-6 animate-spin text-gold-500 mx-auto" />
                                                        <p className="text-sm text-gray-500 mt-2">Loading hostel stats...</p>
                                                    </div>
                                                )}

                                                <Button
                                                    onClick={() => setShowHostelUpdateModal(true)}
                                                    className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-400 hover:to-blue-500 text-white"
                                                >
                                                    <MessageSquare className="w-4 h-4 mr-2" /> Send Update to Members
                                                </Button>
                                            </CardContent>
                                        </Card>

                                        <Card className="bg-slate-800/30 border border-slate-700">
                                            <CardHeader>
                                                <CardTitle className="text-white text-lg">Recent Members</CardTitle>
                                            </CardHeader>
                                            <CardContent>
                                                {hostelMembers.length > 0 ? (
                                                    <div className="space-y-3 max-h-80 overflow-y-auto">
                                                        {hostelMembers.slice(0, 5).map(member => (
                                                            <div key={member.id} className="flex items-center justify-between p-3 bg-slate-900/30 rounded-lg">
                                                                <div>
                                                                    <p className="font-medium text-white">{member.fullName || 'No Name'}</p>
                                                                    <p className="text-xs text-gray-500">{member.email || 'No Email'}</p>
                                                                </div>
                                                                <Badge className={member.questionnaire_completed ? "bg-green-600/20 text-green-400" : "bg-amber-600/20 text-amber-400"}>
                                                                    {member.questionnaire_completed ? "Verified" : "Pending"}
                                                                </Badge>
                                                            </div>
                                                        ))}
                                                    </div>
                                                ) : (
                                                    <div className="text-center py-4">
                                                        <Users className="w-8 h-8 text-gray-600 mx-auto mb-2" />
                                                        <p className="text-gray-500 text-sm">No members found for this hostel</p>
                                                    </div>
                                                )}
                                            </CardContent>
                                        </Card>
                                    </>
                                ) : (
                                    <Card className="bg-slate-800/30 border border-slate-700">
                                        <CardContent className="p-8 text-center">
                                            <Building2 className="w-12 h-12 text-gray-600 mx-auto mb-4" />
                                            <p className="text-gray-500">Select a hostel to view details and members</p>
                                        </CardContent>
                                    </Card>
                                )}
                            </div>
                        </div>
                    </TabsContent>

                    {/* USERS TAB */}
                    <TabsContent value="users" className="mt-4">
                        <Card className="bg-slate-800/30 border border-slate-700">
                            <CardHeader>
                                <CardTitle className="text-white">All Users</CardTitle>
                                <CardDescription>Manage user roles and permissions</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="overflow-x-auto">
                                    <table className="w-full text-sm">
                                        <thead className="bg-slate-900/50 text-gray-400 uppercase text-xs font-bold">
                                            <tr>
                                                <th className="p-4 text-left">User</th>
                                                <th className="p-4 text-left">Role</th>
                                                <th className="p-4 text-left">Hostel</th>
                                                <th className="p-4 text-left">Status</th>
                                                <th className="p-4 text-left">Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-slate-700/50">
                                            {filteredUsers.map(user => (
                                                <tr key={user.uid} className="hover:bg-slate-800/30 transition-colors">
                                                    <td className="p-4">
                                                        <div>
                                                            <p className="font-medium text-white">{user.fullName || "Anonymous"}</p>
                                                            <p className="text-xs text-gray-500">{user.email}</p>
                                                        </div>
                                                    </td>
                                                    <td className="p-4">
                                                        <Select
                                                            value={user.role || 'user'}
                                                            onValueChange={(value) => handleUpdateUserRole(user.uid, value)}
                                                        >
                                                            <SelectTrigger className="w-32 bg-slate-800 border-slate-700 text-white">
                                                                <SelectValue />
                                                            </SelectTrigger>
                                                            <SelectContent className="bg-slate-800 border-slate-700">
                                                                <SelectItem value="user">User</SelectItem>
                                                                <SelectItem value="landlord">Landlord</SelectItem>
                                                                <SelectItem value="admin">Admin</SelectItem>
                                                            </SelectContent>
                                                        </Select>
                                                    </td>
                                                    <td className="p-4">
                                                        <p className="text-sm">{user.hostel_id || "None"}</p>
                                                    </td>
                                                    <td className="p-4">
                                                        {user.questionnaire_completed ? (
                                                            <Badge className="bg-green-600/20 text-green-400 border-green-600/30">Verified</Badge>
                                                        ) : (
                                                            <Badge className="bg-amber-600/20 text-amber-400 border-amber-600/30">Pending</Badge>
                                                        )}
                                                    </td>
                                                    <td className="p-4">
                                                        <div className="flex gap-2">
                                                            <Button
                                                                onClick={() => handleResetQuestionnaire(user.uid)}
                                                                variant="outline"
                                                                size="sm"
                                                                className="border-red-600 text-red-400 hover:bg-red-600/20"
                                                            >
                                                                <UserX className="w-4 h-4" />
                                                            </Button>
                                                            <Button
                                                                onClick={() => navigate(`/admin/users/${user.uid}`)}
                                                                variant="outline"
                                                                size="sm"
                                                                className="border-blue-600 text-blue-400 hover:bg-blue-600/20"
                                                            >
                                                                <Edit className="w-4 h-4" />
                                                            </Button>
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    {/* LANDLORDS TAB */}
                    <TabsContent value="landlords" className="mt-4 space-y-4">
                        {landlords.map(landlord => (
                            <Card key={landlord.id} className="bg-slate-800/30 border border-slate-700">
                                <CardContent className="p-6">
                                    <div className="flex justify-between items-start mb-4">
                                        <div className="flex items-start gap-4">
                                            <div className="p-3 bg-gold-500/10 rounded-lg text-gold-500">
                                                <Shield className="w-6 h-6" />
                                            </div>
                                            <div>
                                                <h3 className="font-bold text-xl text-white">{landlord.propertyName}</h3>
                                                <p className="text-gray-400">{landlord.fullName} • {landlord.phoneNumber}</p>
                                                <div className="flex items-center gap-2 mt-2">
                                                    <Badge className="bg-blue-600/20 text-blue-400 border-blue-600/30">{landlord.propertyRole}</Badge>
                                                    {landlord.status === 'VERIFIED' && (
                                                        <Badge className="bg-green-600/20 text-green-400 border-green-600/30">Verified</Badge>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                        {landlord.status !== 'VERIFIED' && (
                                            <Button
                                                onClick={() => verifyLandlordApplication(landlord.id, landlord.user_uid)}
                                                className="bg-gold-500 hover:bg-gold-600 text-slate-900 font-bold"
                                            >
                                                Verify & Approve
                                            </Button>
                                        )}
                                    </div>
                                    <div className="bg-slate-900/50 p-4 rounded-lg">
                                        <p className="text-sm text-gray-300">{landlord.propertyAddress}</p>
                                        {landlord.propertyDescription && (
                                            <p className="text-sm text-gray-400 mt-2">{landlord.propertyDescription}</p>
                                        )}
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </TabsContent>

                    {/* INVESTORS TAB */}
                    <TabsContent value="investors" className="mt-4 space-y-4">
                        {investors.map(investor => (
                            <Card key={investor.id} className="bg-slate-800/30 border border-slate-700">
                                <CardContent className="p-6">
                                    <div className="flex justify-between items-start mb-4">
                                        <div className="flex items-center gap-4">
                                            <div className="p-3 bg-gold-500/10 rounded-lg text-gold-500">
                                                <Briefcase className="w-6 h-6" />
                                            </div>
                                            <div>
                                                <h3 className="font-bold text-xl text-white">{investor.firmName}</h3>
                                                <p className="text-gray-400">{investor.fullName}</p>
                                            </div>
                                        </div>
                                        <Badge className="bg-gold-500/20 text-gold-400 border-gold-500/30">{investor.budgetRange}</Badge>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4 mb-4">
                                        <div className="bg-slate-900/50 p-3 rounded-lg">
                                            <p className="text-xs text-gray-400 font-bold">Investment Model</p>
                                            <p className="font-bold text-white">{investor.investmentModel}</p>
                                        </div>
                                        <div className="bg-slate-900/50 p-3 rounded-lg">
                                            <p className="text-xs text-gray-400 font-bold">Timeline</p>
                                            <p className="font-bold text-white">{investor.timeline}</p>
                                        </div>
                                    </div>

                                    <div className="bg-slate-900/50 p-4 rounded-lg">
                                        <p className="text-sm text-gray-400 font-bold mb-2">Contact</p>
                                        <p className="text-gold-500 font-mono">{investor.email}</p>
                                        {investor.message && (
                                            <p className="text-sm text-gray-300 mt-3 italic">"{investor.message}"</p>
                                        )}
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </TabsContent>
                </Tabs>
            </div>

            {/* EDIT HOSTEL MODAL */}
            {isEditing && selectedHostel && (
                <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50 backdrop-blur-sm">
                    <Card className="w-full max-w-md bg-slate-900 border border-slate-700 shadow-2xl">
                        <CardHeader>
                            <CardTitle className="text-white">Edit Hostel Details</CardTitle>
                            <CardDescription>Update hostel name and capacity</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="space-y-3">
                                <label className="text-sm font-medium text-gray-300">Hostel Name</label>
                                <Input
                                    value={editName}
                                    onChange={(e) => setEditName(e.target.value)}
                                    className="bg-slate-800 border-slate-700 text-white"
                                    placeholder="Enter hostel name"
                                />
                            </div>
                            <div className="space-y-3">
                                <label className="text-sm font-medium text-gray-300">Maximum Capacity</label>
                                <Input
                                    value={editCapacity}
                                    onChange={(e) => setEditCapacity(parseInt(e.target.value) || 0)}
                                    type="number"
                                    min="20"
                                    max="200"
                                    className="bg-slate-800 border-slate-700 text-white"
                                />
                                <p className="text-xs text-gray-500">Target signups will be set to 75% of this value</p>
                            </div>
                            <div className='flex justify-between gap-4 pt-4'>
                                <Button
                                    onClick={() => setIsEditing(false)}
                                    variant="outline"
                                    className="border-slate-700 text-gray-400 hover:bg-slate-800"
                                >
                                    Cancel
                                </Button>
                                <Button
                                    onClick={handleEditSave}
                                    className="bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-slate-900 font-bold"
                                >
                                    <Save className="w-4 h-4 mr-2" /> Save Changes
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            )}

            {/* ANNOUNCEMENT MODAL */}
            {showAnnouncementModal && (
                <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50 backdrop-blur-sm">
                    <Card className="w-full max-w-lg bg-slate-900 border border-slate-700 shadow-2xl">
                        <CardHeader>
                            <CardTitle className="text-white flex items-center gap-2">
                                <Bell className="w-5 h-5 text-gold-500" /> Send Announcement
                            </CardTitle>
                            <CardDescription>Broadcast a message to users</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="space-y-3">
                                <label className="text-sm font-medium text-gray-300">Announcement Type</label>
                                <Select
                                    value={announcementData.type}
                                    onValueChange={(value: any) => setAnnouncementData({ ...announcementData, type: value })}
                                >
                                    <SelectTrigger className="bg-slate-800 border-slate-700 text-white">
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent className="bg-slate-800 border-slate-700">
                                        <SelectItem value="GLOBAL">Global Announcement</SelectItem>
                                        <SelectItem value="HOSTEL">Hostel Specific</SelectItem>
                                        <SelectItem value="SCHOOL">School Specific</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            {announcementData.type === 'HOSTEL' && (
                                <div className="space-y-3">
                                    <label className="text-sm font-medium text-gray-300">Select Hostel</label>
                                    <Select
                                        value={announcementData.targetHostelId}
                                        onValueChange={(value) => setAnnouncementData({ ...announcementData, targetHostelId: value })}
                                    >
                                        <SelectTrigger className="bg-slate-800 border-slate-700 text-white">
                                            <SelectValue placeholder="Select a hostel" />
                                        </SelectTrigger>
                                        <SelectContent className="bg-slate-800 border-slate-700">
                                            {hostels.map(hostel => (
                                                <SelectItem key={hostel.id} value={hostel.id}>{hostel.name}</SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>
                            )}

                            <div className="space-y-3">
                                <label className="text-sm font-medium text-gray-300">Title</label>
                                <Input
                                    value={announcementData.title}
                                    onChange={(e) => setAnnouncementData({ ...announcementData, title: e.target.value })}
                                    className="bg-slate-800 border-slate-700 text-white"
                                    placeholder="Enter announcement title"
                                />
                            </div>

                            <div className="space-y-3">
                                <label className="text-sm font-medium text-gray-300">Message</label>
                                <Textarea
                                    value={announcementData.message}
                                    onChange={(e) => setAnnouncementData({ ...announcementData, message: e.target.value })}
                                    className="bg-slate-800 border-slate-700 text-white min-h-[120px]"
                                    placeholder="Enter your message"
                                />
                            </div>

                            <div className="space-y-3">
                                <label className="text-sm font-medium text-gray-300">Link (Optional)</label>
                                <Input
                                    value={announcementData.link}
                                    onChange={(e) => setAnnouncementData({ ...announcementData, link: e.target.value })}
                                    className="bg-slate-800 border-slate-700 text-white"
                                    placeholder="https://example.com"
                                />
                            </div>

                            <div className='flex justify-between gap-4 pt-4'>
                                <Button
                                    onClick={() => setShowAnnouncementModal(false)}
                                    variant="outline"
                                    className="border-slate-700 text-gray-400 hover:bg-slate-800"
                                >
                                    Cancel
                                </Button>
                                <Button
                                    onClick={handleSendAnnouncement}
                                    className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-400 hover:to-blue-500 text-white font-bold"
                                >
                                    <Send className="w-4 h-4 mr-2" /> Send Announcement
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            )}

            {/* HOSTEL UPDATE MODAL */}
            {showHostelUpdateModal && selectedHostel && (
                <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50 backdrop-blur-sm">
                    <Card className="w-full max-w-lg bg-slate-900 border border-slate-700 shadow-2xl">
                        <CardHeader>
                            <CardTitle className="text-white flex items-center gap-2">
                                <MessageSquare className="w-5 h-5 text-gold-500" /> Send Update to {selectedHostel.name}
                            </CardTitle>
                            <CardDescription>This update will be visible to all hostel members</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="space-y-3">
                                <label className="text-sm font-medium text-gray-300">Priority</label>
                                <Select
                                    value={hostelUpdateData.priority}
                                    onValueChange={(value: any) => setHostelUpdateData({ ...hostelUpdateData, priority: value })}
                                >
                                    <SelectTrigger className="bg-slate-800 border-slate-700 text-white">
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent className="bg-slate-800 border-slate-700">
                                        <SelectItem value="LOW">Low Priority</SelectItem>
                                        <SelectItem value="MEDIUM">Medium Priority</SelectItem>
                                        <SelectItem value="HIGH">High Priority</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="space-y-3">
                                <label className="text-sm font-medium text-gray-300">Title</label>
                                <Input
                                    value={hostelUpdateData.title}
                                    onChange={(e) => setHostelUpdateData({ ...hostelUpdateData, title: e.target.value })}
                                    className="bg-slate-800 border-slate-700 text-white"
                                    placeholder="Enter update title"
                                />
                            </div>

                            <div className="space-y-3">
                                <label className="text-sm font-medium text-gray-300">Message</label>
                                <Textarea
                                    value={hostelUpdateData.message}
                                    onChange={(e) => setHostelUpdateData({ ...hostelUpdateData, message: e.target.value })}
                                    className="bg-slate-800 border-slate-700 text-white min-h-[120px]"
                                    placeholder="Enter your update message"
                                />
                            </div>

                            <div className='flex justify-between gap-4 pt-4'>
                                <Button
                                    onClick={() => setShowHostelUpdateModal(false)}
                                    variant="outline"
                                    className="border-slate-700 text-gray-400 hover:bg-slate-800"
                                >
                                    Cancel
                                </Button>
                                <Button
                                    onClick={handleSendHostelUpdate}
                                    className="bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-slate-900 font-bold"
                                >
                                    <Send className="w-4 h-4 mr-2" /> Send Update
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            )}
        </div>
    );
}