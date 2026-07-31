// src/dashboards/admin/AdminDashboard.tsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/features/auth/AuthContext';
import { hostelService } from '@/features/hostels/services/hostelService';
import { userService } from '@/features/users/services/userService';
import { locationService } from '@/features/locations/services/locationService';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

// IMPORT COMPONENTS
import { LocationAnalytics } from './components/LocationAnalytics';
import { UserManager } from './components/UserManager';
import { HostelVerification } from './components/HostelVerification';
import { DuplicateHostelCleanup } from './components/DuplicateHostelCleanup';
import { InvestmentManager } from './components/InvestmentManager';
import { HostelMergeTool } from './components/HostelMergeTool';
import { DataEnrichmentTool } from './components/DataEnrichmentTool';
import { VoucherManager } from './components/VoucherManager';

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
  FileText,
  Settings,
  Crown,
  Home,
  Wifi,
  Zap,
  Clock,
  Calendar,
  Download,
  Upload,
  Filter,
  MoreVertical,
  Eye,
  Plus,
  Copy,
  Share2,
  ChevronRight,
  ChevronDown,
  Globe,
  Flag,
  Map,
  School,
  Users2,
  HomeIcon,
  Key,
  ClipboardCheck,
  UserCog,
  Landmark,
  Layers,
  Wallet,
  TrendingUp as InvestmentIcon,
  Merge,
  Activity,
  PieChart,
  ListChecks,
  AlertCircle,
  RefreshCw,
  Ticket
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';

// ============================================================
// TYPES
// ============================================================
type AdminTab = 'overview' | 'locations' | 'users' | 'hostels' | 'investments' | 'merge' | 'cleanup' | 'enrich' | 'referrals' | 'vouchers' | 'settings';

interface HostelWithLocation {
  id: string;
  name: string;
  address: any;
  location_ids: any;
  current_signups_count: number;
  target_signups: number;
  status: string;
  champion_uid?: string;
  landlord_id?: string;
  caretaker_name?: string;
  created_at: any;
}

// ============================================================
// HOSTEL DETAILS MODAL
// ============================================================
const HostelDetailsModal = ({
  hostel,
  isOpen,
  onClose,
  onUpdate
}: {
  hostel: HostelWithLocation | null;
  isOpen: boolean;
  onClose: () => void;
  onUpdate: () => void;
}) => {
  const [members, setMembers] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'tenants' | 'champions' | 'landlords' | 'caretakers'>('tenants');

  useEffect(() => {
    if (hostel && isOpen) {
      loadMembers();
    }
  }, [hostel, isOpen]);

  const loadMembers = async () => {
    if (!hostel) return;
    setLoading(true);
    try {
      const hostelMembers = await hostelService.getMembers(hostel.id);
      setMembers(hostelMembers);
    } catch (error) {
      console.error('Error loading members:', error);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen || !hostel) return null;

  const tenants = members.filter(m => !m.is_champion && m.role !== 'landlord' && !m.is_manager);
  const champions = members.filter(m => m.is_champion);
  const landlords = members.filter(m => m.role === 'landlord' || hostel.landlord_id === m.uid);
  const caretakers = members.filter(m => m.is_manager || m.role === 'caretaker');

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50 backdrop-blur-sm">
      <Card className="w-full max-w-4xl bg-slate-900 border border-slate-800 max-h-[80vh] overflow-y-auto">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-white text-2xl">{hostel.name}</CardTitle>
              <CardDescription className="text-gray-500">
                {hostel.address?.community}, {hostel.address?.state}
              </CardDescription>
            </div>
            <Button variant="ghost" onClick={onClose} className="text-gray-400 hover:text-white">
              ✕
            </Button>
          </div>
        </CardHeader>

        <CardContent className="space-y-6">
          {/* Stats Overview */}
          <div className="grid grid-cols-4 gap-4">
            <div className="bg-slate-800/30 rounded-lg p-4 text-center">
              <Users className="h-5 w-5 text-blue-500 mx-auto mb-2" />
              <p className="text-2xl font-bold text-white">{tenants.length}</p>
              <p className="text-xs text-gray-500">Tenants</p>
            </div>
            <div className="bg-slate-800/30 rounded-lg p-4 text-center">
              <Crown className="h-5 w-5 text-gold-500 mx-auto mb-2" />
              <p className="text-2xl font-bold text-white">{champions.length}</p>
              <p className="text-xs text-gray-500">Champions</p>
            </div>
            <div className="bg-slate-800/30 rounded-lg p-4 text-center">
              <Key className="h-5 w-5 text-purple-500 mx-auto mb-2" />
              <p className="text-2xl font-bold text-white">{landlords.length}</p>
              <p className="text-xs text-gray-500">Landlords</p>
            </div>
            <div className="bg-slate-800/30 rounded-lg p-4 text-center">
              <ClipboardCheck className="h-5 w-5 text-emerald-500 mx-auto mb-2" />
              <p className="text-2xl font-bold text-white">{caretakers.length}</p>
              <p className="text-xs text-gray-500">Caretakers</p>
            </div>
          </div>

          {/* Tabs */}
          <Tabs value={activeTab} onValueChange={(v: any) => setActiveTab(v)}>
            <TabsList className="bg-slate-800/50 border-slate-700">
              <TabsTrigger value="tenants">Tenants ({tenants.length})</TabsTrigger>
              <TabsTrigger value="champions">Champions ({champions.length})</TabsTrigger>
              <TabsTrigger value="landlords">Landlords ({landlords.length})</TabsTrigger>
              <TabsTrigger value="caretakers">Caretakers ({caretakers.length})</TabsTrigger>
            </TabsList>

            <TabsContent value="tenants" className="mt-4">
              <div className="space-y-2">
                {tenants.map(tenant => (
                  <div key={tenant.uid} className="flex items-center justify-between p-3 bg-slate-800/30 rounded-lg">
                    <div>
                      <p className="font-medium text-white">{tenant.fullName}</p>
                      <p className="text-xs text-gray-500">{tenant.email} • Room {tenant.room || 'N/A'}</p>
                    </div>
                    <Badge className={tenant.questionnaire_completed ? 'bg-emerald-500/20 text-emerald-400' : 'bg-amber-500/20 text-amber-400'}>
                      {tenant.questionnaire_completed ? 'Verified' : 'Pending'}
                    </Badge>
                  </div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="champions" className="mt-4">
              <div className="space-y-2">
                {champions.map(champion => (
                  <div key={champion.uid} className="flex items-center justify-between p-3 bg-slate-800/30 rounded-lg">
                    <div>
                      <p className="font-medium text-white">{champion.fullName}</p>
                      <p className="text-xs text-gray-500">{champion.email}</p>
                    </div>
                    <Crown className="h-4 w-4 text-gold-500" />
                  </div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="landlords" className="mt-4">
              <div className="space-y-2">
                {landlords.map(landlord => (
                  <div key={landlord.uid} className="flex items-center justify-between p-3 bg-slate-800/30 rounded-lg">
                    <div>
                      <p className="font-medium text-white">{landlord.fullName}</p>
                      <p className="text-xs text-gray-500">{landlord.email}</p>
                    </div>
                    <Key className="h-4 w-4 text-purple-500" />
                  </div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="caretakers" className="mt-4">
              <div className="space-y-2">
                {caretakers.map(caretaker => (
                  <div key={caretaker.uid} className="flex items-center justify-between p-3 bg-slate-800/30 rounded-lg">
                    <div>
                      <p className="font-medium text-white">{caretaker.fullName}</p>
                      <p className="text-xs text-gray-500">{caretaker.email}</p>
                    </div>
                    <ClipboardCheck className="h-4 w-4 text-emerald-500" />
                  </div>
                ))}
              </div>
            </TabsContent>
          </Tabs>

          {/* Actions */}
          <div className="flex justify-end gap-3 pt-4 border-t border-slate-800">
            <Button
              variant="outline"
              onClick={onClose}
              className="border-slate-700 text-gray-400"
            >
              Close
            </Button>
            <Button
              onClick={() => window.open(`/hostel/${hostel.id}`, '_blank')}
              className="bg-gradient-to-r from-gold-500 to-gold-600 text-slate-900"
            >
              <Eye className="h-4 w-4 mr-2" /> View Hostel Page
            </Button>
            <Button
              onClick={() => window.open(`/hostel/${hostel.id}/manage`, '_blank')}
              className="bg-gradient-to-r from-blue-500 to-blue-600 text-white"
            >
              <Settings className="h-4 w-4 mr-2" /> Manage Hostel
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

// ============================================================
// MAIN ADMIN DASHBOARD
// ============================================================
export const AdminDashboard = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { userData, isAdmin } = useAuth();

  const [activeTab, setActiveTab] = useState<AdminTab>('locations');
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [selectedHostel, setSelectedHostel] = useState<HostelWithLocation | null>(null);
  const [showHostelModal, setShowHostelModal] = useState(false);
  const [announcementModal, setAnnouncementModal] = useState(false);
  const [announcementData, setAnnouncementData] = useState({
    title: '',
    message: '',
    type: 'GLOBAL',
    targetHostelId: ''
  });

  // ============================================================
  // PERMISSION CHECK
  // ============================================================
  useEffect(() => {
    if (!isAdmin) {
      navigate('/dashboard/user');
    }
  }, [isAdmin, navigate]);

  // ============================================================
  // DATA FETCHING
  // ============================================================
  useEffect(() => {
    if (isAdmin) {
      loadStats();
    }
  }, [isAdmin]);

  const loadStats = async () => {
    setLoading(true);
    try {
      const overallStats = await hostelService.getOverallStats();
      setStats(overallStats);
    } catch (error) {
      console.error('Error loading admin stats:', error);
      toast({
        title: 'Error',
        description: 'Failed to load dashboard statistics',
        variant: 'destructive'
      });
    } finally {
      setLoading(false);
    }
  };

  // ============================================================
  // HANDLERS
  // ============================================================
  const handleSelectHostel = (hostel: HostelWithLocation) => {
    setSelectedHostel(hostel);
    setShowHostelModal(true);
  };

  const handleSendAnnouncement = async () => {
    if (!announcementData.title || !announcementData.message) {
      toast({
        title: 'Missing Fields',
        description: 'Please enter both title and message',
        variant: 'destructive'
      });
      return;
    }

    try {
      toast({
        title: 'Announcement Sent',
        description: 'Your message has been broadcast to all users',
      });
      setAnnouncementModal(false);
      setAnnouncementData({ title: '', message: '', type: 'GLOBAL', targetHostelId: '' });
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to send announcement',
        variant: 'destructive'
      });
    }
  };

  // ============================================================
  // ACCESS DENIED
  // ============================================================
  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-950 to-[#0A1929] flex items-center justify-center">
        <div className="text-center">
          <Shield className="h-16 w-16 text-red-500 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-white mb-2">Access Denied</h1>
          <p className="text-gray-400 mb-6">Admin privileges required to view this page.</p>
          <Button
            onClick={() => navigate('/dashboard/user')}
            className="bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-slate-900 font-bold"
          >
            Return to Dashboard
          </Button>
        </div>
      </div>
    );
  }

  // ============================================================
  // LOADING STATE
  // ============================================================
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-950 to-[#0A1929] text-white">
        <Navbar />
        <div className="pt-24 pb-12 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="animate-pulse space-y-8">
              <div className="h-12 bg-slate-800 rounded w-1/4"></div>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="h-32 bg-slate-800 rounded-xl"></div>
                <div className="h-32 bg-slate-800 rounded-xl"></div>
                <div className="h-32 bg-slate-800 rounded-xl"></div>
                <div className="h-32 bg-slate-800 rounded-xl"></div>
              </div>
            </div>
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
      <div className="pt-24 pb-12 px-4">
        <div className="max-w-7xl mx-auto space-y-8">
          {/* Header */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 rounded-lg bg-gradient-to-r from-gold-500/20 to-gold-600/20">
                  <Shield className="w-6 h-6 text-gold-500" />
                </div>
                <div>
                  <Badge className="bg-gold-500/20 text-gold-400 border-gold-500/30 mb-1 uppercase text-xs">
                    ADMIN COMMAND CENTER
                  </Badge>
                  <h1 className="text-3xl md:text-4xl font-bold text-white">
                    Nigeria Infrastructure Map
                  </h1>
                </div>
              </div>
              <p className="text-slate-300/90">
                Manage locations, hostels, users, platform settings, and vouchers
              </p>
            </div>

            <div className="flex gap-3">
              <Button
                onClick={() => setAnnouncementModal(true)}
                className="bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-slate-900 font-bold"
              >
                <Bell className="h-4 w-4 mr-2" /> Send Announcement
              </Button>
              <Button
                variant="outline"
                onClick={loadStats}
                className="border-slate-700 text-gray-400 hover:text-white"
              >
                <BarChart3 className="h-4 w-4 mr-2" /> Refresh Stats
              </Button>
            </div>
          </div>

          {/* Stats Overview */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="bg-gradient-to-br from-slate-900/50 to-slate-950/50 border border-slate-800">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <Building2 className="w-8 h-8 text-blue-400" />
                  <Badge className="bg-blue-500/20 text-blue-400">Hostels</Badge>
                </div>
                <h3 className="text-3xl font-bold text-white mb-2">{stats?.totalHostels || 0}</h3>
                <p className="text-sm text-gray-300">Total Hostels</p>
                <div className="flex items-center gap-2 mt-2">
                  <span className="text-xs text-emerald-500">+{stats?.activeHostels || 0} active</span>
                  <span className="text-xs text-gray-500">•</span>
                  <span className="text-xs text-gray-500">{stats?.totalHostels - (stats?.activeHostels || 0)} inactive</span>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-slate-900/50 to-slate-950/50 border border-slate-800">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <Users className="w-8 h-8 text-purple-400" />
                  <Badge className="bg-purple-500/20 text-purple-400">Users</Badge>
                </div>
                <h3 className="text-3xl font-bold text-white mb-2">{stats?.totalUsers || 0}</h3>
                <p className="text-sm text-gray-300">Total Users</p>
                <div className="flex items-center gap-2 mt-2">
                  <span className="text-xs text-emerald-500">{stats?.uniqueUsers || 0} registered</span>
                  <span className="text-xs text-gray-500">•</span>
                  <span className="text-xs text-amber-500">{stats?.totalUsers - (stats?.uniqueUsers || 0)} anonymous</span>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-slate-900/50 to-slate-950/50 border border-slate-800">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <FileText className="w-8 h-8 text-emerald-400" />
                  <Badge className="bg-emerald-500/20 text-emerald-400">Responses</Badge>
                </div>
                <h3 className="text-3xl font-bold text-white mb-2">{stats?.totalResponses || 0}</h3>
                <p className="text-sm text-gray-300">Questionnaire Responses</p>
                <div className="flex items-center gap-2 mt-2">
                  <span className="text-xs text-emerald-500">{stats?.conversionRate?.toFixed(1)}% conversion</span>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-slate-900/50 to-slate-950/50 border border-slate-800">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <DollarSign className="w-8 h-8 text-gold-400" />
                  <Badge className="bg-gold-500/20 text-gold-400">Revenue</Badge>
                </div>
                <h3 className="text-3xl font-bold text-white mb-2">
                  ₦{stats?.totalPotentialRevenue?.toLocaleString() || '0'}
                </h3>
                <p className="text-sm text-gray-300">Potential Monthly Revenue</p>
                <p className="text-xs text-gray-500 mt-2">Based on committed signups</p>
              </CardContent>
            </Card>
          </div>

          {/* Main Tabs - WITH VOUCHER TAB */}
          <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as AdminTab)} className="w-full">
            <TabsList className="bg-slate-900/50 border border-slate-800 p-1 rounded-xl backdrop-blur-sm flex flex-wrap h-auto gap-1">
              <TabsTrigger value="locations" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-gold-500 data-[state=active]:to-gold-600 data-[state=active]:text-slate-900 rounded-lg px-4 py-2">
                <MapPin className="w-4 h-4 mr-2" /> Locations
              </TabsTrigger>
              <TabsTrigger value="overview" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-gold-500 data-[state=active]:to-gold-600 data-[state=active]:text-slate-900 rounded-lg px-4 py-2">
                <BarChart3 className="w-4 h-4 mr-2" /> Overview
              </TabsTrigger>
              <TabsTrigger value="users" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-gold-500 data-[state=active]:to-gold-600 data-[state=active]:text-slate-900 rounded-lg px-4 py-2">
                <Users className="w-4 h-4 mr-2" /> Users
              </TabsTrigger>
              <TabsTrigger value="hostels" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-gold-500 data-[state=active]:to-gold-600 data-[state=active]:text-slate-900 rounded-lg px-4 py-2">
                <Building2 className="w-4 h-4 mr-2" /> Hostels
              </TabsTrigger>
              <TabsTrigger value="investments" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-gold-500 data-[state=active]:to-gold-600 data-[state=active]:text-slate-900 rounded-lg px-4 py-2">
                <InvestmentIcon className="w-4 h-4 mr-2" /> Investments
              </TabsTrigger>
              <TabsTrigger value="merge" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-gold-500 data-[state=active]:to-gold-600 data-[state=active]:text-slate-900 rounded-lg px-4 py-2">
                <Merge className="w-4 h-4 mr-2" /> Merge Hostels
              </TabsTrigger>
              <TabsTrigger value="enrich" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-gold-500 data-[state=active]:to-gold-600 data-[state=active]:text-slate-900 rounded-lg px-4 py-2">
                <AlertCircle className="w-4 h-4 mr-2" /> Data Enrichment
              </TabsTrigger>
              <TabsTrigger value="cleanup" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-gold-500 data-[state=active]:to-gold-600 data-[state=active]:text-slate-900 rounded-lg px-4 py-2">
                <Trash2 className="w-4 h-4 mr-2" /> Cleanup
              </TabsTrigger>
              <TabsTrigger value="referrals" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-gold-500 data-[state=active]:to-gold-600 data-[state=active]:text-slate-900 rounded-lg px-4 py-2">
                <Share2 className="w-4 h-4 mr-2" /> Referrals
              </TabsTrigger>
              {/* VOUCHER TAB */}
              <TabsTrigger value="vouchers" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-gold-500 data-[state=active]:to-gold-600 data-[state=active]:text-slate-900 rounded-lg px-4 py-2">
                <Ticket className="w-4 h-4 mr-2" /> Vouchers
              </TabsTrigger>
              <TabsTrigger value="settings" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-gold-500 data-[state=active]:to-gold-600 data-[state=active]:text-slate-900 rounded-lg px-4 py-2">
                <Settings className="w-4 h-4 mr-2" /> Settings
              </TabsTrigger>
            </TabsList>

            {/* LOCATIONS TAB */}
            <TabsContent value="locations" className="mt-6">
              <LocationAnalytics />
            </TabsContent>

            {/* OVERVIEW TAB */}
            <TabsContent value="overview" className="mt-6 space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="bg-gradient-to-br from-slate-900/50 to-slate-950/50 border border-slate-800">
                  <CardHeader>
                    <CardTitle className="text-white">Platform Health</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm text-gray-400">Hostel Occupancy Rate</span>
                        <span className="text-sm font-bold text-white">
                          {stats?.totalCapacity ? Math.round((stats?.totalMembers / stats?.totalCapacity) * 100) : 0}%
                        </span>
                      </div>
                      <Progress
                        value={stats?.totalCapacity ? (stats?.totalMembers / stats?.totalCapacity) * 100 : 0}
                        className="h-2 bg-slate-700"
                      />
                    </div>
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm text-gray-400">Questionnaire Completion</span>
                        <span className="text-sm font-bold text-white">{stats?.conversionRate?.toFixed(1) || 0}%</span>
                      </div>
                      <Progress
                        value={stats?.conversionRate || 0}
                        className="h-2 bg-slate-700"
                      />
                    </div>
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm text-gray-400">Active Campaigns</span>
                        <span className="text-sm font-bold text-white">
                          {stats?.activeHostels || 0} / {stats?.totalHostels || 0}
                        </span>
                      </div>
                      <Progress
                        value={stats?.totalHostels ? (stats?.activeHostels / stats?.totalHostels) * 100 : 0}
                        className="h-2 bg-slate-700"
                      />
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-slate-900/50 to-slate-950/50 border border-slate-800">
                  <CardHeader>
                    <CardTitle className="text-white">Quick Actions</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Button
                      onClick={() => setActiveTab('locations')}
                      className="w-full justify-start bg-slate-800 hover:bg-slate-700 text-white"
                    >
                      <MapPin className="w-4 h-4 mr-2" /> Manage Locations
                    </Button>
                    <Button
                      onClick={() => setActiveTab('users')}
                      className="w-full justify-start bg-slate-800 hover:bg-slate-700 text-white"
                    >
                      <Users className="w-4 h-4 mr-2" /> Manage Users & Roles
                    </Button>
                    <Button
                      onClick={() => setActiveTab('hostels')}
                      className="w-full justify-start bg-slate-800 hover:bg-slate-700 text-white"
                    >
                      <Building2 className="w-4 h-4 mr-2" /> Verify Pending Hostels
                    </Button>
                    <Button
                      onClick={() => setActiveTab('investments')}
                      className="w-full justify-start bg-slate-800 hover:bg-slate-700 text-white"
                    >
                      <InvestmentIcon className="w-4 h-4 mr-2" /> Manage Investments
                    </Button>
                    <Button
                      onClick={() => setActiveTab('merge')}
                      className="w-full justify-start bg-slate-800 hover:bg-slate-700 text-white"
                    >
                      <Merge className="w-4 h-4 mr-2" /> Merge Duplicate Hostels
                    </Button>
                    <Button
                      onClick={() => setActiveTab('enrich')}
                      className="w-full justify-start bg-slate-800 hover:bg-slate-700 text-white"
                    >
                      <AlertCircle className="w-4 h-4 mr-2" /> Fix Missing Data
                    </Button>
                    <Button
                      onClick={() => setAnnouncementModal(true)}
                      className="w-full bg-gradient-to-r from-gold-500 to-gold-600 text-slate-900 font-bold"
                    >
                      <Bell className="w-4 h-4 mr-2" /> Send Global Announcement
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* USERS TAB */}
            <TabsContent value="users" className="mt-6">
              <UserManager />
            </TabsContent>

            {/* HOSTELS TAB */}
            <TabsContent value="hostels" className="mt-6">
              <HostelVerification />
            </TabsContent>

            {/* INVESTMENTS TAB */}
            <TabsContent value="investments" className="mt-6">
              <InvestmentManager />
            </TabsContent>

            {/* MERGE TAB */}
            <TabsContent value="merge" className="mt-6">
              <HostelMergeTool />
            </TabsContent>

            {/* DATA ENRICHMENT TAB */}
            <TabsContent value="enrich" className="mt-6">
              <DataEnrichmentTool />
            </TabsContent>

            {/* CLEANUP TAB */}
            <TabsContent value="cleanup" className="mt-6">
              <DuplicateHostelCleanup />
            </TabsContent>

            {/* REFERRALS TAB */}
            <TabsContent value="referrals" className="mt-6">
              <Card className="bg-gradient-to-br from-slate-900/50 to-slate-950/50 border border-slate-800">
                <CardHeader>
                  <CardTitle className="text-white">Referral System</CardTitle>
                  <CardDescription className="text-gray-500">
                    Manage referral rewards and view top referrers
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="bg-slate-800/30 rounded-lg p-4">
                        <p className="text-sm text-gray-400 mb-1">Total Referrals</p>
                        <p className="text-2xl font-bold text-white">247</p>
                      </div>
                      <div className="bg-slate-800/30 rounded-lg p-4">
                        <p className="text-sm text-gray-400 mb-1">Conversion Rate</p>
                        <p className="text-2xl font-bold text-emerald-500">68%</p>
                      </div>
                      <div className="bg-slate-800/30 rounded-lg p-4">
                        <p className="text-sm text-gray-400 mb-1">Rewards Paid</p>
                        <p className="text-2xl font-bold text-gold-500">₦168,000</p>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-slate-800">
                      <h4 className="text-white font-bold mb-4">Referral Leaderboard</h4>
                      <div className="space-y-3">
                        {[1, 2, 3, 4, 5].map((i) => (
                          <div key={i} className="flex items-center justify-between p-3 bg-slate-900/30 rounded-lg">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 bg-gradient-to-br from-gold-500/20 to-gold-600/20 rounded-full flex items-center justify-center">
                                <Crown className="w-4 h-4 text-gold-500" />
                              </div>
                              <div>
                                <p className="font-medium text-white">User {i}</p>
                                <p className="text-xs text-gray-500">{15 + i * 3} referrals</p>
                              </div>
                            </div>
                            <Badge className="bg-gold-500/20 text-gold-400">
                              {32 - i * 4} conversions
                            </Badge>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* VOUCHER MANAGER TAB */}
            <TabsContent value="vouchers" className="mt-6">
              <VoucherManager />
            </TabsContent>

            {/* SETTINGS TAB */}
            <TabsContent value="settings" className="mt-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="bg-gradient-to-br from-slate-900/50 to-slate-950/50 border border-slate-800">
                  <CardHeader>
                    <CardTitle className="text-white">System Settings</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div>
                      <label className="text-sm font-medium text-white block mb-2">
                        Referral Reward Amount (₦)
                      </label>
                      <Input
                        type="number"
                        defaultValue={1000}
                        className="bg-slate-800 border-slate-700 text-white"
                      />
                      <p className="text-xs text-gray-500 mt-1">
                        Amount awarded to referrer when referred user pays first bill
                      </p>
                    </div>

                    <div>
                      <label className="text-sm font-medium text-white block mb-2">
                        Champion Commission Rate (%)
                      </label>
                      <Input
                        type="number"
                        defaultValue={10}
                        className="bg-slate-800 border-slate-700 text-white"
                      />
                      <p className="text-xs text-gray-500 mt-1">
                        Percentage of subscription revenue paid to champions
                      </p>
                    </div>

                    <div>
                      <label className="text-sm font-medium text-white block mb-2">
                        Minimum Signups for Installation
                      </label>
                      <Input
                        type="number"
                        defaultValue={18}
                        className="bg-slate-800 border-slate-700 text-white"
                      />
                    </div>

                    <Button className="w-full bg-gradient-to-r from-gold-500 to-gold-600 text-slate-900 font-bold">
                      <Save className="w-4 h-4 mr-2" /> Save Settings
                    </Button>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-slate-900/50 to-slate-950/50 border border-slate-800">
                  <CardHeader>
                    <CardTitle className="text-white">Admin Actions</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <Button
                      variant="outline"
                      className="w-full justify-start border-slate-700 text-gray-400 hover:text-white"
                    >
                      <Download className="w-4 h-4 mr-2" /> Export All User Data
                    </Button>
                    <Button
                      variant="outline"
                      className="w-full justify-start border-slate-700 text-gray-400 hover:text-white"
                    >
                      <Upload className="w-4 h-4 mr-2" /> Import Location Data
                    </Button>
                    <Button
                      variant="outline"
                      className="w-full justify-start border-red-700/50 text-red-400 hover:text-red-300 hover:bg-red-500/10"
                    >
                      <Trash2 className="w-4 h-4 mr-2" /> Clear System Cache
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>

          {/* Announcement Modal */}
          {announcementModal && (
            <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50 backdrop-blur-sm">
              <Card className="w-full max-w-lg bg-slate-900 border border-slate-800">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Bell className="w-5 h-5 text-gold-500" /> Send Announcement
                  </CardTitle>
                  <CardDescription className="text-gray-500">
                    Broadcast a message to all users
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-white">Announcement Type</label>
                    <select
                      value={announcementData.type}
                      onChange={(e) => setAnnouncementData({ ...announcementData, type: e.target.value })}
                      className="w-full bg-slate-800 border border-slate-700 text-white rounded-lg px-3 py-2"
                    >
                      <option value="GLOBAL">Global Announcement</option>
                      <option value="HOSTEL">Hostel Specific</option>
                    </select>
                  </div>

                  {announcementData.type === 'HOSTEL' && (
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-white">Select Hostel</label>
                      <select
                        value={announcementData.targetHostelId}
                        onChange={(e) => setAnnouncementData({ ...announcementData, targetHostelId: e.target.value })}
                        className="w-full bg-slate-800 border border-slate-700 text-white rounded-lg px-3 py-2"
                      >
                        <option value="">Select a hostel</option>
                      </select>
                    </div>
                  )}

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-white">Title</label>
                    <Input
                      value={announcementData.title}
                      onChange={(e) => setAnnouncementData({ ...announcementData, title: e.target.value })}
                      className="bg-slate-800 border-slate-700 text-white"
                      placeholder="Enter announcement title"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-white">Message</label>
                    <textarea
                      value={announcementData.message}
                      onChange={(e) => setAnnouncementData({ ...announcementData, message: e.target.value })}
                      rows={4}
                      className="w-full bg-slate-800 border border-slate-700 text-white rounded-lg px-3 py-2"
                      placeholder="Enter your announcement message"
                    />
                  </div>

                  <div className="flex justify-end gap-4">
                    <Button
                      variant="outline"
                      onClick={() => setAnnouncementModal(false)}
                      className="border-slate-700 text-gray-400 hover:text-white"
                    >
                      Cancel
                    </Button>
                    <Button
                      onClick={handleSendAnnouncement}
                      className="bg-gradient-to-r from-gold-500 to-gold-600 text-slate-900 font-bold"
                    >
                      <Send className="w-4 h-4 mr-2" /> Send Announcement
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </div>

      {/* Hostel Details Modal */}
      <HostelDetailsModal
        hostel={selectedHostel}
        isOpen={showHostelModal}
        onClose={() => setShowHostelModal(false)}
        onUpdate={() => {
          loadStats();
        }}
      />
    </div>
  );
};
