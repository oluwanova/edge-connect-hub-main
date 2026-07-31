import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '@/features/auth/AuthContext';
import { hostelService } from '../services/hostelService';
import { Hostel, HostelMember, HostelUpdate } from '../types/hostel.types';
import {
    Settings,
    Users,
    Building2,
    Bell,
    Target,
    Crown,
    Shield,
    AlertCircle,
    CheckCircle,
    Edit,
    Save,
    Trash2,
    UserPlus,
    Mail,
    Phone,
    MessageSquare,
    Clock,
    Activity,
    Zap,
    Lock,
    Unlock,
    ChevronLeft,
    Loader2,
    Copy,
    Share2,
    Award,
    TrendingUp,
    Home,
    MapPin,
    Calendar,
    FileText,
    XCircle
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { useToast } from '@/hooks/use-toast';

export const HostelManagement = () => {
    const { hostelId } = useParams<{ hostelId: string }>();
    const navigate = useNavigate();
    const { toast } = useToast();
    const { userData, isAdmin, isChampion, isLandlord } = useAuth();

    const [hostel, setHostel] = useState<Hostel | null>(null);
    const [members, setMembers] = useState<HostelMember[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    // Edit state
    const [isEditing, setIsEditing] = useState(false);
    const [editedHostel, setEditedHostel] = useState<Partial<Hostel>>({});

    // Update modal
    const [showUpdateModal, setShowUpdateModal] = useState(false);
    const [updateData, setUpdateData] = useState({
        title: '',
        message: '',
        priority: 'MEDIUM' as 'LOW' | 'MEDIUM' | 'HIGH'
    });

    // ============================================================
    // PERMISSION CHECK
    // ============================================================
    const canManage = isAdmin || isChampion || isLandlord;
    const isOwner = hostel?.landlord_id === userData?.uid || isAdmin;
    const isCurrentChampion = hostel?.champion_uid === userData?.uid || isChampion;

    useEffect(() => {
        if (!canManage) {
            navigate(`/hostel/${hostelId}`);
            return;
        }
        if (hostelId) {
            loadHostelData();
        }
    }, [hostelId, canManage]);

    // ============================================================
    // DATA LOADING
    // ============================================================
    const loadHostelData = async () => {
        setLoading(true);
        try {
            const [hostelData, membersData] = await Promise.all([
                hostelService.getHostel(hostelId!),
                hostelService.getMembers(hostelId!)
            ]);

            setHostel(hostelData);
            setMembers(membersData);
            setEditedHostel(hostelData || {});
        } catch (err) {
            console.error('Error loading hostel data:', err);
            setError('Failed to load hostel data');
        } finally {
            setLoading(false);
        }
    };

    // ============================================================
    // HOSTEL MANAGEMENT
    // ============================================================
    const handleSaveChanges = async () => {
        if (!hostelId) return;

        try {
            await hostelService.updateHostel(hostelId, editedHostel);

            toast({
                title: 'Changes Saved',
                description: 'Hostel information updated successfully',
                variant: 'success'
            });

            setIsEditing(false);
            await loadHostelData();
        } catch (error) {
            toast({
                title: 'Error',
                description: 'Failed to save changes',
                variant: 'destructive'
            });
        }
    };

    const handleCreateUpdate = async () => {
        if (!hostelId || !updateData.title || !updateData.message || !userData?.full_name) return;

        try {
            await hostelService.createUpdate(
                hostelId,
                updateData,
                userData.uid,
                userData.full_name
            );

            toast({
                title: 'Update Posted',
                description: 'Your announcement has been published',
                variant: 'success'
            });

            setShowUpdateModal(false);
            setUpdateData({ title: '', message: '', priority: 'MEDIUM' });
        } catch (error) {
            toast({
                title: 'Error',
                description: 'Failed to post update',
                variant: 'destructive'
            });
        }
    };

    const handlePromoteToChampion = async (memberUid: string) => {
        if (!hostelId) return;

        try {
            await hostelService.setChampion(hostelId, memberUid);

            toast({
                title: 'Champion Appointed',
                description: 'Member has been promoted to champion',
                variant: 'success'
            });

            await loadHostelData();
        } catch (error) {
            toast({
                title: 'Error',
                description: 'Failed to promote member',
                variant: 'destructive'
            });
        }
    };

    const handleRemoveMember = async (memberUid: string) => {
        if (!hostelId) return;

        if (!confirm('Are you sure you want to remove this member from the hostel?')) return;

        try {
            await hostelService.removeMember(hostelId, memberUid);

            toast({
                title: 'Member Removed',
                description: 'Member has been removed from the hostel',
                variant: 'success'
            });

            await loadHostelData();
        } catch (error) {
            toast({
                title: 'Error',
                description: 'Failed to remove member',
                variant: 'destructive'
            });
        }
    };

    const handleCopyInviteLink = () => {
        const inviteLink = `${window.location.origin}/join/${hostelId}`;
        navigator.clipboard.writeText(inviteLink);
        toast({
            title: 'Link Copied!',
            description: 'Invite link copied to clipboard',
            variant: 'success'
        });
    };

    // ============================================================
    // LOADING & ERROR STATES
    // ============================================================
    if (loading) {
        return (
            <div className="min-h-screen bg-gradient-to-b from-slate-950 to-[#0A1929] pt-20 pb-12 px-4">
                <div className="max-w-6xl mx-auto">
                    <div className="animate-pulse space-y-8">
                        <div className="h-12 bg-slate-800 rounded w-1/2"></div>
                        <div className="h-64 bg-slate-800 rounded-xl"></div>
                    </div>
                </div>
            </div>
        );
    }

    if (error || !hostel) {
        return (
            <div className="min-h-screen bg-gradient-to-b from-slate-950 to-[#0A1929] flex items-center justify-center">
                <div className="text-center">
                    <Lock className="w-16 h-16 text-amber-500 mx-auto mb-4" />
                    <h2 className="text-2xl font-bold text-white mb-2">Access Denied</h2>
                    <p className="text-gray-400 mb-6">{error || 'Hostel not found'}</p>
                    <Button
                        onClick={() => navigate(`/hostel/${hostelId}`)}
                        className="bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-slate-900 font-bold"
                    >
                        Return to Hostel
                    </Button>
                </div>
            </div>
        );
    }

    // ============================================================
    // RENDER
    // ============================================================
    return (
        <div className="min-h-screen bg-gradient-to-b from-slate-950 to-[#0A1929] text-white pt-20 pb-12 px-4">
            <Navbar />
            <div className="max-w-6xl mx-auto space-y-8">
                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                    <div className="flex items-center gap-4">
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => navigate(`/hostel/${hostelId}`)}
                            className="text-gray-400 hover:text-white"
                        >
                            <ChevronLeft className="h-5 w-5" />
                        </Button>
                        <div>
                            <div className="flex items-center gap-3 mb-2">
                                <div className="p-2 rounded-lg bg-gradient-to-r from-gold-500/20 to-gold-600/20">
                                    <Settings className="w-6 h-6 text-gold-500" />
                                </div>
                                <div>
                                    <Badge className="bg-gold-500/20 text-gold-400 border-gold-500/30 mb-1 uppercase text-xs">
                                        HOSTEL MANAGEMENT
                                    </Badge>
                                    <h1 className="text-3xl md:text-4xl font-bold text-white">
                                        {hostel.name}
                                    </h1>
                                </div>
                            </div>
                            <p className="text-slate-300/90">
                                Manage hostel settings, members, and campaign progress
                            </p>
                        </div>
                    </div>

                    <div className="flex gap-3">
                        <Button
                            onClick={handleCopyInviteLink}
                            variant="outline"
                            className="border-slate-700 text-gray-400 hover:text-white"
                        >
                            <Copy className="w-4 h-4 mr-2" /> Copy Link
                        </Button>
                        <Button
                            onClick={() => setIsEditing(!isEditing)}
                            className={isEditing ? "bg-amber-500 hover:bg-amber-600" : "bg-blue-500 hover:bg-blue-600"}
                        >
                            {isEditing ? (
                                <XCircle className="w-4 h-4 mr-2" />
                            ) : (
                                <Edit className="w-4 h-4 mr-2" />
                            )}
                            {isEditing ? 'Cancel Edit' : 'Edit Hostel'}
                        </Button>
                    </div>
                </div>

                {/* Management Tabs */}
                <Tabs defaultValue="settings" className="w-full">
                    <TabsList className="bg-slate-900/50 border border-slate-800 p-1 rounded-xl backdrop-blur-sm">
                        <TabsTrigger value="settings" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-gold-500 data-[state=active]:to-gold-600 data-[state=active]:text-slate-900 rounded-lg px-6">
                            <Settings className="w-4 h-4 mr-2" /> Settings
                        </TabsTrigger>
                        <TabsTrigger value="members" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-gold-500 data-[state=active]:to-gold-600 data-[state=active]:text-slate-900 rounded-lg px-6">
                            <Users className="w-4 h-4 mr-2" /> Members
                        </TabsTrigger>
                        <TabsTrigger value="campaign" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-gold-500 data-[state=active]:to-gold-600 data-[state=active]:text-slate-900 rounded-lg px-6">
                            <Target className="w-4 h-4 mr-2" /> Campaign
                        </TabsTrigger>
                        <TabsTrigger value="updates" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-gold-500 data-[state=active]:to-gold-600 data-[state=active]:text-slate-900 rounded-lg px-6">
                            <Bell className="w-4 h-4 mr-2" /> Updates
                        </TabsTrigger>
                    </TabsList>

                    {/* SETTINGS TAB */}
                    <TabsContent value="settings" className="mt-6">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            <Card className="bg-gradient-to-br from-slate-900/50 to-slate-950/50 border border-slate-800">
                                <CardHeader>
                                    <CardTitle className="text-white">Hostel Information</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div>
                                        <Label className="text-white font-medium">Hostel Name</Label>
                                        {isEditing ? (
                                            <Input
                                                value={editedHostel.name || hostel.name}
                                                onChange={(e) => setEditedHostel({ ...editedHostel, name: e.target.value.toUpperCase() })}
                                                className="mt-1 bg-slate-800 border-slate-700 text-white"
                                            />
                                        ) : (
                                            <p className="text-white font-medium mt-1">{hostel.name}</p>
                                        )}
                                    </div>

                                    <div>
                                        <Label className="text-white font-medium">Description</Label>
                                        {isEditing ? (
                                            <Textarea
                                                value={editedHostel.description || ''}
                                                onChange={(e) => setEditedHostel({ ...editedHostel, description: e.target.value })}
                                                className="mt-1 bg-slate-800 border-slate-700 text-white"
                                                rows={3}
                                            />
                                        ) : (
                                            <p className="text-gray-300 mt-1">{hostel.description || 'No description provided'}</p>
                                        )}
                                    </div>

                                    <div>
                                        <Label className="text-white font-medium">Target Signups</Label>
                                        {isEditing ? (
                                            <Input
                                                type="number"
                                                value={editedHostel.target_signups || hostel.target_signups}
                                                onChange={(e) => setEditedHostel({ ...editedHostel, target_signups: parseInt(e.target.value) })}
                                                className="mt-1 bg-slate-800 border-slate-700 text-white"
                                            />
                                        ) : (
                                            <p className="text-white font-medium mt-1">{hostel.target_signups || 25} members</p>
                                        )}
                                    </div>

                                    <div>
                                        <Label className="text-white font-medium">Telegram Group</Label>
                                        {isEditing ? (
                                            <Input
                                                value={editedHostel.telegram_link || hostel.telegram_link || ''}
                                                onChange={(e) => setEditedHostel({ ...editedHostel, telegram_link: e.target.value })}
                                                className="mt-1 bg-slate-800 border-slate-700 text-white"
                                                placeholder="https://t.me/yourgroup"
                                            />
                                        ) : hostel.telegram_link ? (
                                            <a
                                                href={hostel.telegram_link}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-blue-400 hover:text-blue-300 mt-1 block"
                                            >
                                                Join Telegram Group
                                            </a>
                                        ) : (
                                            <p className="text-gray-400 mt-1">No Telegram group set</p>
                                        )}
                                    </div>

                                    {isEditing && (
                                        <Button
                                            onClick={handleSaveChanges}
                                            className="w-full bg-gradient-to-r from-gold-500 to-gold-600 text-slate-900 font-bold"
                                        >
                                            <Save className="w-4 h-4 mr-2" /> Save Changes
                                        </Button>
                                    )}
                                </CardContent>
                            </Card>

                            <Card className="bg-gradient-to-br from-slate-900/50 to-slate-950/50 border border-slate-800">
                                <CardHeader>
                                    <CardTitle className="text-white">Access Controls</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div>
                                        <Label className="text-white font-medium">Current Champion</Label>
                                        <div className="mt-2 p-3 bg-slate-800/30 rounded-lg">
                                            {hostel.champion_uid ? (
                                                <div className="flex items-center gap-2">
                                                    <Crown className="w-5 h-5 text-gold-500" />
                                                    <span className="text-white">
                                                        {members.find(m => m.uid === hostel.champion_uid)?.fullName || 'Champion'}
                                                    </span>
                                                    <Badge className="bg-gold-500/20 text-gold-400 ml-auto">Active</Badge>
                                                </div>
                                            ) : (
                                                <p className="text-gray-400 text-center">No champion assigned</p>
                                            )}
                                        </div>
                                    </div>

                                    <div>
                                        <Label className="text-white font-medium">Hostel Status</Label>
                                        <div className="flex items-center gap-3 mt-2">
                                            <Badge className={
                                                hostel.status === 'LIVE' ? 'bg-emerald-500/20 text-emerald-400' :
                                                    hostel.status === 'INSTALLED' ? 'bg-gold-500/20 text-gold-400' :
                                                        hostel.status === 'ACTIVE' ? 'bg-blue-500/20 text-blue-400' :
                                                            'bg-purple-500/20 text-purple-400'
                                            }>
                                                {hostel.status}
                                            </Badge>
                                            {isEditing && (
                                                <select
                                                    value={editedHostel.status || hostel.status}
                                                    onChange={(e) => setEditedHostel({ ...editedHostel, status: e.target.value as any })}
                                                    className="bg-slate-800 border border-slate-700 text-white rounded px-3 py-1 text-sm"
                                                >
                                                    <option value="AWARENESS">Awareness</option>
                                                    <option value="ACTIVE">Active</option>
                                                    <option value="LIVE">Live</option>
                                                    <option value="INSTALLED">Installed</option>
                                                    <option value="INACTIVE">Inactive</option>
                                                </select>
                                            )}
                                        </div>
                                    </div>

                                    {isOwner && (
                                        <div className="pt-4 mt-4 border-t border-slate-800">
                                            <Button
                                                variant="destructive"
                                                onClick={() => {
                                                    if (confirm('Are you sure you want to delete this hostel? This action cannot be undone.')) {
                                                        hostelService.deleteHostel(hostelId!);
                                                        navigate('/dashboard/landlord');
                                                    }
                                                }}
                                                className="w-full bg-red-600/20 hover:bg-red-600/30 text-red-400 border border-red-600/30"
                                            >
                                                <Trash2 className="w-4 h-4 mr-2" /> Delete Hostel
                                            </Button>
                                        </div>
                                    )}
                                </CardContent>
                            </Card>
                        </div>
                    </TabsContent>

                    {/* MEMBERS TAB */}
                    <TabsContent value="members" className="mt-6">
                        <Card className="bg-gradient-to-br from-slate-900/50 to-slate-950/50 border border-slate-800">
                            <CardHeader>
                                <div className="flex justify-between items-center">
                                    <CardTitle className="text-white">Member Management</CardTitle>
                                    <Badge className="bg-gradient-to-r from-gold-500/20 to-gold-600/20 text-gold-400">
                                        {members.length} Total Members
                                    </Badge>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-3">
                                    {members.map(member => (
                                        <div key={member.uid} className="flex items-center justify-between p-4 bg-slate-800/30 rounded-xl">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 bg-gradient-to-br from-slate-800 to-slate-900 rounded-full flex items-center justify-center">
                                                    <span className="font-bold text-gold-500">
                                                        {member.fullName?.charAt(0) || 'A'}
                                                    </span>
                                                </div>
                                                <div>
                                                    <div className="flex items-center gap-2">
                                                        <p className="font-medium text-white">{member.fullName}</p>
                                                        {member.is_champion && (
                                                            <Badge className="bg-gold-500/20 text-gold-400 text-xs">
                                                                <Crown className="w-3 h-3 mr-1" /> Champion
                                                            </Badge>
                                                        )}
                                                    </div>
                                                    <div className="flex items-center gap-3 text-xs text-gray-500">
                                                        <span>{member.email}</span>
                                                        {member.phoneNumber && <span>• {member.phoneNumber}</span>}
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="flex items-center gap-3">
                                                <Badge className={
                                                    member.questionnaire_completed
                                                        ? 'bg-emerald-500/20 text-emerald-400'
                                                        : 'bg-amber-500/20 text-amber-400'
                                                }>
                                                    {member.questionnaire_completed ? 'Verified' : 'Pending'}
                                                </Badge>

                                                {isCurrentChampion && !member.is_champion && (
                                                    <Button
                                                        size="sm"
                                                        variant="outline"
                                                        className="border-blue-500 text-blue-400 hover:bg-blue-500/10"
                                                        onClick={() => handlePromoteToChampion(member.uid)}
                                                    >
                                                        <Crown className="w-3 h-3 mr-1" /> Make Champion
                                                    </Button>
                                                )}

                                                {(isOwner || isCurrentChampion) && member.uid !== userData?.uid && (
                                                    <Button
                                                        size="sm"
                                                        variant="destructive"
                                                        onClick={() => handleRemoveMember(member.uid)}
                                                    >
                                                        <Trash2 className="w-3 h-3" />
                                                    </Button>
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    {/* CAMPAIGN TAB */}
                    <TabsContent value="campaign" className="mt-6">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            <Card className="bg-gradient-to-br from-slate-900/50 to-slate-950/50 border border-slate-800">
                                <CardHeader>
                                    <CardTitle className="text-white">Campaign Progress</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-6">
                                    <div>
                                        <div className="flex justify-between mb-2">
                                            <span className="text-gray-400">Current Progress</span>
                                            <span className="text-gold-500 font-bold">
                                                {members.filter(m => m.questionnaire_completed).length} / {hostel.target_signups || 25}
                                            </span>
                                        </div>
                                        <Progress
                                            value={(members.filter(m => m.questionnaire_completed).length / (hostel.target_signups || 25)) * 100}
                                            className="h-3 bg-slate-700"
                                            indicatorClassName="bg-gradient-to-r from-gold-500 to-gold-600"
                                        />
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="text-center p-4 bg-slate-800/30 rounded-xl">
                                            <div className="text-2xl font-bold text-white">{members.length}</div>
                                            <div className="text-sm text-gray-400">Total Joined</div>
                                        </div>
                                        <div className="text-center p-4 bg-slate-800/30 rounded-xl">
                                            <div className="text-2xl font-bold text-emerald-500">
                                                {members.filter(m => m.questionnaire_completed).length}
                                            </div>
                                            <div className="text-sm text-gray-400">Verified</div>
                                        </div>
                                    </div>

                                    <div>
                                        <Label className="text-white font-medium">Campaign Settings</Label>
                                        <div className="mt-3 space-y-3">
                                            <div className="flex items-center justify-between">
                                                <span className="text-gray-400">Auto-calculate readiness score</span>
                                                <Switch defaultChecked />
                                            </div>
                                            <div className="flex items-center justify-between">
                                                <span className="text-gray-400">Allow public join links</span>
                                                <Switch defaultChecked />
                                            </div>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>

                            <Card className="bg-gradient-to-br from-slate-900/50 to-slate-950/50 border border-slate-800">
                                <CardHeader>
                                    <CardTitle className="text-white">Installation Readiness</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-6">
                                    <div>
                                        <div className="flex justify-between mb-2">
                                            <span className="text-gray-400">Readiness Score</span>
                                            <span className="text-gold-500 font-bold">{hostel.readiness_score || 0}%</span>
                                        </div>
                                        <Progress
                                            value={hostel.readiness_score || 0}
                                            className="h-3 bg-slate-700"
                                            indicatorClassName="bg-gradient-to-r from-green-500 to-emerald-600"
                                        />
                                    </div>

                                    <div className="space-y-3">
                                        <div className="flex items-center justify-between">
                                            <span className="text-gray-400">Minimum Signups (18+)</span>
                                            <Badge className={
                                                members.length >= 18 ? 'bg-emerald-500/20 text-emerald-400' : 'bg-amber-500/20 text-amber-400'
                                            }>
                                                {members.length >= 18 ? '✓ Complete' : `${18 - members.length} needed`}
                                            </Badge>
                                        </div>

                                        <div className="flex items-center justify-between">
                                            <span className="text-gray-400">Verified Members (70%+)</span>
                                            <Badge className={
                                                members.filter(m => m.questionnaire_completed).length >= 18 ? 'bg-emerald-500/20 text-emerald-400' : 'bg-amber-500/20 text-amber-400'
                                            }>
                                                {members.filter(m => m.questionnaire_completed).length >= 18 ? '✓ Complete' : 'Incomplete'}
                                            </Badge>
                                        </div>

                                        <div className="flex items-center justify-between">
                                            <span className="text-gray-400">Landlord Agreement</span>
                                            <Badge className={hostel.landlord_id ? 'bg-emerald-500/20 text-emerald-400' : 'bg-amber-500/20 text-amber-400'}>
                                                {hostel.landlord_id ? '✓ Signed' : 'Pending'}
                                            </Badge>
                                        </div>
                                    </div>

                                    {hostel.readiness_score >= 80 && (
                                        <Button className="w-full bg-gradient-to-r from-emerald-500 to-emerald-600 text-white">
                                            <Zap className="w-4 h-4 mr-2" /> Request Installation
                                        </Button>
                                    )}
                                </CardContent>
                            </Card>
                        </div>
                    </TabsContent>

                    {/* UPDATES TAB */}
                    <TabsContent value="updates" className="mt-6">
                        <Card className="bg-gradient-to-br from-slate-900/50 to-slate-950/50 border border-slate-800">
                            <CardHeader>
                                <div className="flex justify-between items-center">
                                    <CardTitle className="text-white">Post Update</CardTitle>
                                    <Button
                                        onClick={() => setShowUpdateModal(true)}
                                        className="bg-gradient-to-r from-gold-500 to-gold-600 text-slate-900 font-bold"
                                    >
                                        <Bell className="w-4 h-4 mr-2" /> New Update
                                    </Button>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <p className="text-gray-400 text-center py-8">
                                    Post announcements and progress updates to keep your community informed.
                                </p>
                            </CardContent>
                        </Card>
                    </TabsContent>
                </Tabs>

                {/* Update Modal */}
                {showUpdateModal && (
                    <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50 backdrop-blur-sm">
                        <Card className="w-full max-w-lg bg-slate-900 border border-slate-700 shadow-2xl">
                            <CardHeader>
                                <CardTitle className="text-white flex items-center gap-2">
                                    <Bell className="w-5 h-5 text-gold-500" /> Post Update to {hostel.name}
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div className="space-y-2">
                                    <Label className="text-white font-medium">Priority</Label>
                                    <select
                                        value={updateData.priority}
                                        onChange={(e) => setUpdateData({ ...updateData, priority: e.target.value as any })}
                                        className="w-full bg-slate-800 border border-slate-700 text-white rounded-lg px-3 py-2"
                                    >
                                        <option value="LOW">Low Priority</option>
                                        <option value="MEDIUM">Medium Priority</option>
                                        <option value="HIGH">High Priority</option>
                                    </select>
                                </div>

                                <div className="space-y-2">
                                    <Label className="text-white font-medium">Title</Label>
                                    <Input
                                        value={updateData.title}
                                        onChange={(e) => setUpdateData({ ...updateData, title: e.target.value })}
                                        className="bg-slate-800 border-slate-700 text-white"
                                        placeholder="Enter update title"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label className="text-white font-medium">Message</Label>
                                    <Textarea
                                        value={updateData.message}
                                        onChange={(e) => setUpdateData({ ...updateData, message: e.target.value })}
                                        className="bg-slate-800 border-slate-700 text-white min-h-[120px]"
                                        placeholder="Enter your update message"
                                    />
                                </div>

                                <div className="flex justify-end gap-4">
                                    <Button
                                        onClick={() => setShowUpdateModal(false)}
                                        variant="outline"
                                        className="border-slate-700 text-gray-400"
                                    >
                                        Cancel
                                    </Button>
                                    <Button
                                        onClick={handleCreateUpdate}
                                        className="bg-gradient-to-r from-gold-500 to-gold-600 text-slate-900 font-bold"
                                        disabled={!updateData.title || !updateData.message}
                                    >
                                        <Bell className="w-4 h-4 mr-2" /> Post Update
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                )}
            </div>
        </div >
    );
};