// src/features/hostels/components/HostelProfile.tsx
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '@/features/auth/AuthContext';
import { hostelService } from '../services/hostelService';
import { userService } from '@/features/users/services/userService';
import { Hostel, HostelStats, HostelUpdate, HostelMember } from '../types/hostel.types';
import { ConnectionStatus } from '@/features/tenants/components/ConnectionStatus';
import { Navbar } from '@/components/Navbar'; // ✅ ADDED MISSING IMPORT
import { Footer } from '@/components/Footer'; // ✅ ADDED FOOTER IMPORT
import {
  Building2,
  MapPin,
  Users,
  Target,
  TrendingUp,
  Bell,
  Crown,
  Shield,
  Clock,
  CheckCircle,
  AlertCircle,
  Share2,
  Copy,
  MessageSquare,
  Settings,
  ChevronRight,
  Wifi,
  Zap,
  Calendar,
  Phone,
  Mail,
  Home,
  Award,
  Loader2,
  ExternalLink,
  User,
  Briefcase,
  Home as HomeIcon,
  ClipboardCheck,
  DollarSign
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

export const HostelProfile = () => {
  const { hostelId } = useParams<{ hostelId: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  const { userData, isAdmin, hasRole } = useAuth();

  const [hostel, setHostel] = useState<Hostel | null>(null);
  const [members, setMembers] = useState<HostelMember[]>([]);
  const [stats, setStats] = useState<HostelStats | null>(null);
  const [updates, setUpdates] = useState<HostelUpdate[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  // ✅ DEBUG - Log params
  useEffect(() => {
    console.log('🏨 HostelProfile - hostelId from useParams:', hostelId);
    console.log('📍 Current URL:', window.location.pathname);
  }, [hostelId]);

  // ============================================================
  // LOAD HOSTEL DATA
  // ============================================================
  useEffect(() => {
    const loadHostelData = async () => {
      let id = hostelId;

      if (!id) {
        const pathParts = window.location.pathname.split('/');
        const lastPart = pathParts[pathParts.length - 1];
        if (lastPart && lastPart !== 'hostel') {
          id = lastPart;
          console.log('🏨 Extracted hostelId from URL path:', id);
        }
      }

      if (!id) {
        console.error('❌ No hostel ID found');
        setError('No hostel ID provided');
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError(null);

        console.log('🏨 Loading hostel profile for ID:', id);

        const [hostelData, membersData, statsData, updatesData] = await Promise.all([
          hostelService.getHostel(id),
          hostelService.getMembers(id),
          hostelService.getStats(id),
          hostelService.getUpdates(id, 10).catch(err => {
            console.warn('⚠️ Could not load updates:', err.message);
            return [];
          })
        ]);

        if (!hostelData) {
          console.error('❌ Hostel not found:', id);
          setError('Hostel not found');
          setLoading(false);
          return;
        }

        console.log('✅ Hostel data loaded:', hostelData.name);
        setHostel(hostelData);
        setMembers(membersData);
        setStats(statsData);
        setUpdates(updatesData);
      } catch (err) {
        console.error('❌ Error loading hostel data:', err);
        setError('Failed to load hostel data');
      } finally {
        setLoading(false);
      }
    };

    loadHostelData();
  }, [hostelId]);

  // ============================================================
  // PERMISSIONS
  // ============================================================
  const isChampion = hostel?.champion_uid === userData?.uid;
  const isLandlord = hostel?.landlord_id === userData?.uid;
  const isCaretaker = userData?.current_hostel_id === hostelId && hasRole('caretaker');
  const isMember = userData?.current_hostel_id === hostelId;
  const canManage = isAdmin || isChampion || isLandlord || isCaretaker;
  const hasChampion = !!(hostel?.champion_uid || members.some(m => m.is_champion));
  const verifiedMembers = members.filter(m => m.questionnaire_completed);
  const pendingMembers = members.filter(m => !m.questionnaire_completed);
  const champions = members.filter(m => m.is_champion);
  const landlords = members.filter(m => m.role === 'landlord' || m.uid === hostel?.landlord_id);
  const caretakers = members.filter(m => m.role === 'caretaker' || m.is_manager);
  const tenants = members.filter(m => !m.is_champion && !m.is_manager && m.role !== 'landlord' && m.role !== 'caretaker');
  const progress = stats?.progress || 0;

  // ============================================================
  // HANDLERS
  // ============================================================
  const handleCopyInviteLink = () => {
    const inviteLink = `${window.location.origin}/join/${hostelId}`;
    navigator.clipboard.writeText(inviteLink);
    setCopied(true);
    toast({
      title: 'Link Copied!',
      description: 'Invite link copied to clipboard',
      variant: 'success'
    });
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShareHostel = async () => {
    const shareData = {
      title: `Join ${hostel?.name || 'our hostel'} on Edgelinks`,
      text: `Help us reach our goal of ${hostel?.target_signups || 25} members for high-speed unlimited internet!`,
      url: `${window.location.origin}/join/${hostelId}`
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        handleCopyInviteLink();
      }
    } catch (err) {
      console.log('Error sharing:', err);
    }
  };

  const handleBecomeChampion = async () => {
    if (!userData?.uid || !hostelId) return;

    try {
      await hostelService.setChampion(hostelId, userData.uid);
      await userService.addRole(userData.uid, 'champion');

      toast({
        title: 'You are now the Champion!',
        description: `You're leading the campaign for ${hostel?.name}`,
        variant: 'success'
      });

      window.location.reload();
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to become champion',
        variant: 'destructive'
      });
    }
  };

  const handleJoinHostel = () => {
    navigate('/onboarding/tenant', {
      state: {
        hostelId,
        hostelName: hostel?.name
      }
    });
  };

  const handleManageHostel = () => {
    navigate(`/hostel/${hostelId}/manage`);
  };

  // ============================================================
  // GET ROLE BADGE
  // ============================================================
  const getRoleBadge = (member: HostelMember) => {
    if (member.uid === hostel?.landlord_id || member.role === 'landlord') {
      return <Badge className="bg-blue-500/20 text-blue-400 border-0 text-[10px]">Landlord</Badge>;
    }
    if (member.is_champion || member.uid === hostel?.champion_uid) {
      return <Badge className="bg-gold-500/20 text-gold-400 border-0 text-[10px]">Champion</Badge>;
    }
    if (member.is_manager || member.role === 'caretaker') {
      return <Badge className="bg-purple-500/20 text-purple-400 border-0 text-[10px]">Caretaker</Badge>;
    }
    return <Badge className="bg-slate-500/20 text-slate-400 border-0 text-[10px]">Tenant</Badge>;
  };

  // ============================================================
  // LOADING STATE
  // ============================================================
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-950 to-[#0A1929] text-white">
        <Navbar />
        <div className="flex items-center justify-center h-[calc(100vh-80px)]">
          <div className="text-center">
            <Loader2 className="h-12 w-12 text-gold-500 animate-spin mx-auto mb-4" />
            <p className="text-gray-400">Loading hostel details...</p>
          </div>
        </div>
      </div>
    );
  }

  // ============================================================
  // ERROR STATE
  // ============================================================
  if (error || !hostel) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-950 to-[#0A1929] text-white">
        <Navbar />
        <div className="flex items-center justify-center h-[calc(100vh-80px)]">
          <div className="text-center max-w-md mx-auto px-4">
            <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-white mb-2">Hostel Not Found</h2>
            <p className="text-gray-400 mb-6">{error || 'This hostel does not exist'}</p>
            <Button
              onClick={() => navigate('/dashboard')}
              className="bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-slate-900 font-bold"
            >
              Return to Dashboard
            </Button>
          </div>
        </div>
      </div>
    );
  }

  // ============================================================
  // RENDER
  // ============================================================
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 to-[#0A1929] text-white">
      <Navbar />
      <div className="pt-20 pb-12 px-4">
        <div className="max-w-6xl mx-auto space-y-8">
          {/* Header */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 rounded-lg bg-gradient-to-r from-gold-500/20 to-gold-600/20">
                  <Building2 className="w-6 h-6 text-gold-500" />
                </div>
                <div>
                  <Badge className={`
                    ${hostel.status === 'LIVE' ? 'bg-emerald-500/20 text-emerald-400' :
                      hostel.status === 'INSTALLED' ? 'bg-gold-500/20 text-gold-400' :
                        hostel.status === 'ACTIVE' ? 'bg-blue-500/20 text-blue-400' :
                          'bg-purple-500/20 text-purple-400'}
                    mb-1 uppercase text-xs border-0
                  `}>
                    {hostel.status === 'LIVE' ? 'ACTIVE COMMUNITY' :
                      hostel.status === 'INSTALLED' ? 'INSTALLED' :
                        hostel.status === 'ACTIVE' ? 'ACTIVE CAMPAIGN' :
                          'CAMPAIGNING'}
                  </Badge>
                  <h1 className="text-3xl md:text-4xl font-bold text-white">{hostel.name}</h1>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-4 text-slate-300/90 mt-2">
                <span className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" /> {hostel.address?.community || 'No address'}
                </span>
                <span className="hidden md:inline">•</span>
                <span className="flex items-center gap-1">
                  <Users className="w-4 h-4" /> {members.length} of {hostel.target_signups || 25} members
                </span>
                <span className="hidden md:inline">•</span>
                <span className="flex items-center gap-1">
                  <CheckCircle className="w-4 h-4" /> {verifiedMembers.length} verified
                </span>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              {/* ✅ SHARE/INVITE LINK - Always visible to everyone */}
              <Button
                onClick={handleCopyInviteLink}
                variant="outline"
                className="border-slate-700 text-gray-400 hover:text-white hover:bg-slate-800/50"
              >
                <Copy className="w-4 h-4 mr-2" />
                {copied ? 'Copied!' : 'Copy Link'}
              </Button>

              <Button
                onClick={handleShareHostel}
                variant="outline"
                className="border-slate-700 text-gray-400 hover:text-white hover:bg-slate-800/50"
              >
                <Share2 className="w-4 h-4 mr-2" /> Share
              </Button>

              {/* ✅ JOIN BUTTON - Only for non-members */}
              {!isMember && (
                <Button
                  onClick={handleJoinHostel}
                  className="bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-slate-900 font-bold"
                >
                  <Wifi className="w-4 h-4 mr-2" /> Join This Hostel
                </Button>
              )}

              {/* ✅ MANAGE BUTTON - For champions, landlords, caretakers, admins */}
              {canManage && (
                <Button
                  onClick={handleManageHostel}
                  className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-400 hover:to-blue-500 text-white"
                >
                  <Settings className="w-4 h-4 mr-2" /> Manage
                </Button>
              )}

              {/* ✅ ADMIN DASHBOARD BUTTON - Only for admins */}
              {isAdmin && (
                <Button
                  onClick={() => navigate('/dashboard/admin')}
                  variant="outline"
                  className="border-red-500/30 text-red-400 hover:bg-red-500/10"
                >
                  <Shield className="w-4 h-4 mr-2" /> Admin
                </Button>
              )}
            </div>
          </div>

          {/* Champion Banner - Show if no champion exists AND user is logged in */}
          {!hasChampion && userData && (
            <Card className="bg-gradient-to-r from-gold-900/20 to-amber-800/20 border-gold-700/30">
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-full bg-gold-500/20">
                      <Crown className="h-8 w-8 text-gold-500" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white mb-1">Be the First Champion</h3>
                      <p className="text-gray-400">
                        This hostel has no champion yet. Lead the campaign and earn 2-4% monthly commission!
                      </p>
                    </div>
                  </div>
                  <Button
                    onClick={handleBecomeChampion}
                    className="bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-slate-900 font-bold whitespace-nowrap"
                  >
                    <Crown className="w-4 h-4 mr-2" />
                    Become Champion
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Progress Banner */}
          <Card className="bg-gradient-to-r from-slate-900/50 to-slate-950/50 border border-slate-800 overflow-hidden">
            <CardContent className="p-0">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6 p-6">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-gray-400 font-bold">Campaign Progress</p>
                    <Badge className="bg-gradient-to-r from-gold-500/20 to-gold-600/20 text-gold-400 border-0">
                      {Math.round(progress)}%
                    </Badge>
                  </div>
                  <div className="flex items-end gap-2">
                    <span className="text-3xl font-bold text-white">{verifiedMembers.length}</span>
                    <span className="text-gray-500 text-lg">/ {hostel.target_signups || 25}</span>
                  </div>
                  <Progress
                    value={progress}
                    className="h-2 bg-slate-700"
                    indicatorClassName="bg-gradient-to-r from-gold-500 to-gold-600"
                  />
                  <p className="text-xs text-gray-500">
                    {(hostel.target_signups || 25) - verifiedMembers.length} more verified members needed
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
                  <p className="text-sm text-gray-400 font-bold">Stakeholders</p>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="text-center">
                      <div className="text-xl font-bold text-white">{champions.length}</div>
                      <div className="text-xs text-gray-500">Champions</div>
                    </div>
                    <div className="text-center">
                      <div className="text-xl font-bold text-white">{caretakers.length}</div>
                      <div className="text-xs text-gray-500">Caretakers</div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Tabs */}
          <Tabs defaultValue="members" className="w-full">
            <TabsList className="bg-slate-900/50 border border-slate-800 p-1 rounded-xl backdrop-blur-sm flex flex-wrap">
              <TabsTrigger value="members" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-gold-500 data-[state=active]:to-gold-600 data-[state=active]:text-slate-900 rounded-lg px-6">
                <Users className="w-4 h-4 mr-2" /> Members
              </TabsTrigger>
              <TabsTrigger value="updates" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-gold-500 data-[state=active]:to-gold-600 data-[state=active]:text-slate-900 rounded-lg px-6">
                <Bell className="w-4 h-4 mr-2" /> Updates
              </TabsTrigger>
              <TabsTrigger value="details" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-gold-500 data-[state=active]:to-gold-600 data-[state=active]:text-slate-900 rounded-lg px-6">
                <Home className="w-4 h-4 mr-2" /> Details
              </TabsTrigger>
              {isMember && (
                <TabsTrigger value="connection" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-gold-500 data-[state=active]:to-gold-600 data-[state=active]:text-slate-900 rounded-lg px-6">
                  <Wifi className="w-4 h-4 mr-2" /> Connection
                </TabsTrigger>
              )}
            </TabsList>

            {/* ✅ MEMBERS TAB - COMPLETE WITH ROLES */}
            <TabsContent value="members" className="mt-6">
              <Card className="bg-gradient-to-br from-slate-900/50 to-slate-950/50 border border-slate-800">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Users className="w-5 h-5 text-gold-500" /> Community Members
                  </CardTitle>
                  <CardDescription className="text-gray-500">
                    {members.length} members in this hostel
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {/* Landlords Section */}
                    {landlords.length > 0 && (
                      <div>
                        <h3 className="text-sm font-bold text-blue-400 mb-3 flex items-center gap-2">
                          <Building2 className="w-4 h-4" /> Landlords
                        </h3>
                        <div className="space-y-3">
                          {landlords.map(member => (
                            <div key={member.uid} className="flex items-center justify-between p-4 bg-slate-900/30 rounded-lg">
                              <div className="flex items-center gap-3">
                                <Avatar className="w-10 h-10 bg-gradient-to-br from-blue-500/20 to-blue-600/20">
                                  <AvatarFallback className="bg-blue-500/20 text-blue-500">
                                    {member.fullName?.charAt(0) || 'A'}
                                  </AvatarFallback>
                                </Avatar>
                                <div>
                                  <div className="flex items-center gap-2">
                                    <p className="font-medium text-white">{member.fullName}</p>
                                    {getRoleBadge(member)}
                                  </div>
                                  <p className="text-xs text-gray-500">{member.email}</p>
                                  {member.phoneNumber && (
                                    <p className="text-xs text-gray-600 mt-1">{member.phoneNumber}</p>
                                  )}
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Champions Section */}
                    {champions.length > 0 && (
                      <div className="mt-6">
                        <h3 className="text-sm font-bold text-gold-400 mb-3 flex items-center gap-2">
                          <Crown className="w-4 h-4" /> Champions
                        </h3>
                        <div className="space-y-3">
                          {champions.map(member => (
                            <div key={member.uid} className="flex items-center justify-between p-4 bg-slate-900/30 rounded-lg">
                              <div className="flex items-center gap-3">
                                <Avatar className="w-10 h-10 bg-gradient-to-br from-gold-500/20 to-gold-600/20">
                                  <AvatarFallback className="bg-gold-500/20 text-gold-500">
                                    {member.fullName?.charAt(0) || 'A'}
                                  </AvatarFallback>
                                </Avatar>
                                <div>
                                  <div className="flex items-center gap-2">
                                    <p className="font-medium text-white">{member.fullName}</p>
                                    {getRoleBadge(member)}
                                  </div>
                                  <p className="text-xs text-gray-500">{member.email}</p>
                                  {member.phoneNumber && (
                                    <p className="text-xs text-gray-600 mt-1">{member.phoneNumber}</p>
                                  )}
                                  {member.room && (
                                    <p className="text-xs text-gray-600 mt-1">Room {member.room}</p>
                                  )}
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Caretakers Section */}
                    {caretakers.length > 0 && (
                      <div className="mt-6">
                        <h3 className="text-sm font-bold text-purple-400 mb-3 flex items-center gap-2">
                          <ClipboardCheck className="w-4 h-4" /> Caretakers
                        </h3>
                        <div className="space-y-3">
                          {caretakers.map(member => (
                            <div key={member.uid} className="flex items-center justify-between p-4 bg-slate-900/30 rounded-lg">
                              <div className="flex items-center gap-3">
                                <Avatar className="w-10 h-10 bg-gradient-to-br from-purple-500/20 to-purple-600/20">
                                  <AvatarFallback className="bg-purple-500/20 text-purple-500">
                                    {member.fullName?.charAt(0) || 'A'}
                                  </AvatarFallback>
                                </Avatar>
                                <div>
                                  <div className="flex items-center gap-2">
                                    <p className="font-medium text-white">{member.fullName}</p>
                                    {getRoleBadge(member)}
                                  </div>
                                  <p className="text-xs text-gray-500">{member.email}</p>
                                  {member.phoneNumber && (
                                    <p className="text-xs text-gray-600 mt-1">{member.phoneNumber}</p>
                                  )}
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Tenants Section */}
                    {tenants.length > 0 && (
                      <div className="mt-6">
                        <h3 className="text-sm font-bold text-slate-400 mb-3 flex items-center gap-2">
                          <Users className="w-4 h-4" /> Tenants ({tenants.length})
                        </h3>
                        <div className="space-y-3">
                          {tenants.map(member => (
                            <div key={member.uid} className="flex items-center justify-between p-4 bg-slate-900/30 rounded-lg">
                              <div className="flex items-center gap-3">
                                <Avatar className="w-10 h-10 bg-gradient-to-br from-slate-800 to-slate-900">
                                  <AvatarFallback className="bg-slate-800 text-gold-500">
                                    {member.fullName?.charAt(0) || 'A'}
                                  </AvatarFallback>
                                </Avatar>
                                <div>
                                  <div className="flex items-center gap-2">
                                    <p className="font-medium text-white">{member.fullName}</p>
                                    {getRoleBadge(member)}
                                  </div>
                                  <p className="text-xs text-gray-500">{member.email}</p>
                                  {member.room && (
                                    <p className="text-xs text-gray-600 mt-1">Room {member.room}</p>
                                  )}
                                </div>
                              </div>
                              <Badge className={
                                member.questionnaire_completed
                                  ? 'bg-emerald-500/20 text-emerald-400 border-0'
                                  : 'bg-amber-500/20 text-amber-400 border-0'
                              }>
                                {member.questionnaire_completed ? 'Verified' : 'Pending'}
                              </Badge>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {members.length === 0 && (
                      <div className="text-center py-12">
                        <Users className="w-12 h-12 text-gray-600 mx-auto mb-3" />
                        <p className="text-gray-500">No members yet</p>
                        <p className="text-xs text-gray-600 mt-2">Be the first to join!</p>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* UPDATES TAB */}
            <TabsContent value="updates" className="mt-6">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-6">
                  <Card className="bg-gradient-to-br from-slate-900/50 to-slate-950/50 border border-slate-800">
                    <CardHeader>
                      <CardTitle className="text-white flex items-center gap-2">
                        <Bell className="w-5 h-5 text-gold-500" /> Latest Updates
                      </CardTitle>
                      <CardDescription className="text-gray-500">
                        {updates.length === 0 ? 'No updates yet' : `${updates.length} update${updates.length > 1 ? 's' : ''}`}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {updates.length > 0 ? (
                        updates.map(update => (
                          <div key={update.id} className="p-4 bg-slate-900/30 rounded-xl border-l-4 border-gold-500">
                            <div className="flex justify-between items-start mb-2">
                              <div>
                                <h4 className="font-bold text-white text-lg">{update.title}</h4>
                                <div className="flex items-center gap-2 mt-1">
                                  <Clock className="w-4 h-4 text-gray-500" />
                                  <span className="text-sm text-gray-500">
                                    {update.created_at?.toDate?.().toLocaleDateString()}
                                  </span>
                                  {update.created_by_name && (
                                    <>
                                      <span className="text-gray-600">•</span>
                                      <span className="text-sm text-gray-500">By {update.created_by_name}</span>
                                    </>
                                  )}
                                </div>
                              </div>
                              <Badge className={
                                update.priority === 'HIGH' ? 'bg-red-600/20 text-red-400' :
                                  update.priority === 'MEDIUM' ? 'bg-amber-600/20 text-amber-400' :
                                    'bg-blue-600/20 text-blue-400'
                              }>
                                {update.priority}
                              </Badge>
                            </div>
                            <p className="text-gray-300">{update.message}</p>
                          </div>
                        ))
                      ) : (
                        <div className="text-center py-12">
                          <Bell className="w-12 h-12 text-gray-600 mx-auto mb-3" />
                          <p className="text-gray-500">No updates yet</p>
                          {canManage && (
                            <Button
                              onClick={() => navigate(`/hostel/${hostelId}/manage`)}
                              className="mt-4 bg-gold-500/20 text-gold-400 hover:bg-gold-500/30"
                            >
                              Post an Update
                            </Button>
                          )}
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </div>

                {/* Sidebar - Champion Info */}
                <div className="space-y-6">
                  <Card className="bg-gradient-to-br from-slate-900/50 to-slate-950/50 border border-slate-800">
                    <CardHeader>
                      <CardTitle className="text-white">Hostel Champion</CardTitle>
                    </CardHeader>
                    <CardContent>
                      {hasChampion ? (
                        champions.map(champion => (
                          <div key={champion.uid} className="bg-slate-900/30 rounded-xl p-4">
                            <div className="flex items-center gap-3">
                              <div className="w-12 h-12 bg-gradient-to-r from-gold-500/20 to-gold-600/20 rounded-full flex items-center justify-center">
                                <Crown className="w-6 h-6 text-gold-500" />
                              </div>
                              <div>
                                <p className="font-bold text-white">{champion.fullName}</p>
                                <p className="text-sm text-gray-400">{champion.email}</p>
                                {champion.phoneNumber && (
                                  <p className="text-xs text-gray-500 mt-1">{champion.phoneNumber}</p>
                                )}
                              </div>
                            </div>
                          </div>
                        ))
                      ) : (
                        <div className="text-center py-4">
                          <p className="text-gray-500">No champion assigned</p>
                          {userData && (
                            <Button
                              onClick={handleBecomeChampion}
                              size="sm"
                              className="mt-3 bg-gold-500/20 text-gold-400 hover:bg-gold-500/30"
                            >
                              <Crown className="w-4 h-4 mr-2" />
                              Become Champion
                            </Button>
                          )}
                        </div>
                      )}
                    </CardContent>
                  </Card>

                  {/* Quick Actions */}
                  <Card className="bg-gradient-to-br from-slate-900/50 to-slate-950/50 border border-slate-800">
                    <CardHeader>
                      <CardTitle className="text-white">Quick Actions</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <Button
                        onClick={handleCopyInviteLink}
                        variant="outline"
                        className="w-full justify-start border-slate-700 text-gray-400 hover:text-white hover:bg-slate-800/50"
                      >
                        <Copy className="w-4 h-4 mr-2" /> Copy Invite Link
                      </Button>
                      <Button
                        onClick={() => navigate('/help')}
                        variant="outline"
                        className="w-full justify-start border-slate-700 text-gray-400 hover:text-white hover:bg-slate-800/50"
                      >
                        <MessageSquare className="w-4 h-4 mr-2" /> Get Support
                      </Button>
                      {canManage && (
                        <Button
                          onClick={handleManageHostel}
                          className="w-full bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-slate-900 font-bold"
                        >
                          <Settings className="w-4 h-4 mr-2" /> Manage Hostel
                        </Button>
                      )}
                      {isAdmin && (
                        <Button
                          onClick={() => navigate('/dashboard/admin')}
                          className="w-full bg-gradient-to-r from-red-500 to-red-600 hover:from-red-400 hover:to-red-500 text-white font-bold"
                        >
                          <Shield className="w-4 h-4 mr-2" /> Admin Dashboard
                        </Button>
                      )}
                    </CardContent>
                  </Card>
                </div>
              </div>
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
                      <p className="text-sm text-gray-400 font-bold">Hostel Name</p>
                      <p className="text-white font-medium">{hostel.name}</p>
                    </div>
                    <Separator className="bg-slate-700" />
                    <div>
                      <p className="text-sm text-gray-400 font-bold">Location</p>
                      <p className="text-white font-medium">{hostel.address?.community || 'Not specified'}</p>
                      <p className="text-gray-500 text-sm">{hostel.address?.streetName || ''} {hostel.address?.houseNumber || ''}</p>
                    </div>
                    <Separator className="bg-slate-700" />
                    <div>
                      <p className="text-sm text-gray-400 font-bold">Plan Type</p>
                      <Badge className="bg-blue-600/20 text-blue-400 border-0 mt-1">
                        {hostel.planType || 'Standard'}
                      </Badge>
                    </div>
                    <Separator className="bg-slate-700" />
                    <div>
                      <p className="text-sm text-gray-400 font-bold">Capacity</p>
                      <p className="text-white font-medium">{hostel.max_capacity || 0} maximum</p>
                      <p className="text-gray-500 text-sm">{hostel.target_signups || 25} needed to launch</p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-slate-900/50 to-slate-950/50 border border-slate-800">
                  <CardHeader>
                    <CardTitle className="text-white">Stakeholders</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {hostel.landlord_id && (
                      <div>
                        <p className="text-sm text-gray-400 font-bold mb-2">Landlord</p>
                        <div className="p-3 bg-slate-900/30 rounded-lg">
                          <p className="text-white font-medium">Verified Property Owner</p>
                          <p className="text-xs text-gray-500 mt-1">ID: {hostel.landlord_id.slice(-8)}</p>
                        </div>
                      </div>
                    )}

                    {hostel.caretaker_name && (
                      <div>
                        <p className="text-sm text-gray-400 font-bold mb-2">Caretaker</p>
                        <div className="p-3 bg-slate-900/30 rounded-lg">
                          <p className="text-white font-medium">{hostel.caretaker_name}</p>
                          {hostel.caretaker_phone && (
                            <p className="text-xs text-gray-500 mt-1">{hostel.caretaker_phone}</p>
                          )}
                        </div>
                      </div>
                    )}

                    {hostel.champion_uid && (
                      <div>
                        <p className="text-sm text-gray-400 font-bold mb-2">Champion</p>
                        <div className="p-3 bg-slate-900/30 rounded-lg">
                          <p className="text-white font-medium">Campaign Leader</p>
                          <p className="text-xs text-gray-500 mt-1">ID: {hostel.champion_uid.slice(-8)}</p>
                        </div>
                      </div>
                    )}

                    {!hostel.landlord_id && !hostel.caretaker_name && !hostel.champion_uid && (
                      <div className="text-center py-4">
                        <p className="text-gray-500">No stakeholders assigned yet</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* CONNECTION TAB - Only for members */}
            {isMember && (
              <TabsContent value="connection" className="mt-6">
                <ConnectionStatus hostelId={hostelId!} />
              </TabsContent>
            )}
          </Tabs>
        </div>
      </div>
    </div>
  );
};