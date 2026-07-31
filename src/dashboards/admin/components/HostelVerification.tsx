// src/dashboards/admin/components/HostelVerification.tsx
import React, { useState, useEffect } from 'react';
import { useAuth } from '@/features/auth/AuthContext';
import { hostelService } from '@/features/hostels/services/hostelService';
import { Hostel } from '@/features/hostels/types/hostel.types';
import {
  Building2,
  CheckCircle,
  XCircle,
  Clock,
  MapPin,
  Users,
  Target,
  TrendingUp,
  Shield,
  AlertCircle,
  Loader2,
  Search,
  Filter,
  Eye,
  Check,
  X,
  MessageSquare,
  Mail,
  Phone,
  Calendar,
  ChevronRight,
  Home,
  Crown,
  User,
  FileText,
  RefreshCw,
  Save
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';

export const HostelVerification = () => {
  const { isAdmin, userData } = useAuth();
  const { toast } = useToast();
  
  const [hostels, setHostels] = useState<Hostel[]>([]);
  const [pendingHostels, setPendingHostels] = useState<Hostel[]>([]);
  const [filteredHostels, setFilteredHostels] = useState<Hostel[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('PENDING');
  const [selectedHostel, setSelectedHostel] = useState<Hostel | null>(null);
  const [showDetails, setShowDetails] = useState(false);
  const [verificationNote, setVerificationNote] = useState('');
  const [planType, setPlanType] = useState('BASIC');

  // ============================================================
  // PERMISSION CHECK
  // ============================================================
  useEffect(() => {
    if (!isAdmin) {
      toast({
        title: 'Access Denied',
        description: 'Admin privileges required',
        variant: 'destructive'
      });
    }
  }, [isAdmin, toast]);

  // ============================================================
  // DATA LOADING
  // ============================================================
  useEffect(() => {
    if (isAdmin) {
      loadHostels();
    }
  }, [isAdmin]);

  useEffect(() => {
    filterHostels();
  }, [hostels, searchTerm, statusFilter]);

  const loadHostels = async () => {
    setLoading(true);
    try {
      const allHostels = await hostelService.searchHostels('');
      setHostels(allHostels);
      
      const pending = allHostels.filter(h => 
        h.status === 'AWARENESS' && !h.landlord_verified
      );
      setPendingHostels(pending);
      setFilteredHostels(pending);
    } catch (error) {
      console.error('Error loading hostels:', error);
      toast({
        title: 'Error',
        description: 'Failed to load hostels',
        variant: 'destructive'
      });
    } finally {
      setLoading(false);
    }
  };

  const filterHostels = () => {
    let filtered = [...hostels];
    
    // Apply status filter
    if (statusFilter === 'PENDING') {
      filtered = filtered.filter(h => h.status === 'AWARENESS' && !h.landlord_verified);
    } else if (statusFilter !== 'ALL') {
      filtered = filtered.filter(h => h.status === statusFilter);
    }
    
    // Apply search filter
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(h => 
        h.name?.toLowerCase().includes(term) ||
        h.address?.community?.toLowerCase().includes(term) ||
        h.school_id?.toLowerCase().includes(term)
      );
    }
    
    setFilteredHostels(filtered);
  };

  // ============================================================
  // HANDLERS
  // ============================================================
  const handleViewDetails = (hostel: Hostel) => {
    setSelectedHostel(hostel);
    setShowDetails(true);
    setVerificationNote('');
    setPlanType(hostel.planType || 'BASIC');
  };

  const handleVerifyHostel = async () => {
    if (!selectedHostel) return;
    
    try {
      await hostelService.updateHostel(selectedHostel.id, {
        status: 'ACTIVE',
        plan_type: planType,
        landlord_verified: true,
        verified_by: userData?.uid,
        verified_at: new Date(),
        verification_note: verificationNote
      });
      
      toast({
        title: 'Hostel Verified',
        description: `${selectedHostel.name} has been approved`,
        variant: 'success'
      });
      
      setShowDetails(false);
      setSelectedHostel(null);
      loadHostels();
    } catch (error) {
      console.error('Error verifying hostel:', error);
      toast({
        title: 'Error',
        description: 'Failed to verify hostel',
        variant: 'destructive'
      });
    }
  };

  const handleRejectHostel = async () => {
    if (!selectedHostel) return;
    
    try {
      await hostelService.updateHostel(selectedHostel.id, {
        status: 'INACTIVE',
        landlord_verified: false,
        verified_by: userData?.uid,
        verified_at: new Date(),
        verification_note: verificationNote || 'Rejected by admin'
      });
      
      toast({
        title: 'Hostel Rejected',
        description: `${selectedHostel.name} has been rejected`,
        variant: 'destructive'
      });
      
      setShowDetails(false);
      setSelectedHostel(null);
      loadHostels();
    } catch (error) {
      console.error('Error rejecting hostel:', error);
      toast({
        title: 'Error',
        description: 'Failed to reject hostel',
        variant: 'destructive'
      });
    }
  };

  // ============================================================
  // RENDER
  // ============================================================
  if (!isAdmin) {
    return (
      <Card className="bg-gradient-to-br from-slate-900/50 to-slate-950/50 border border-slate-800">
        <CardContent className="p-12 text-center">
          <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-white mb-2">Access Denied</h3>
          <p className="text-gray-500">Admin privileges required</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            <Building2 className="h-6 w-6 text-gold-500" />
            Hostel Verification
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Review and approve new hostel registrations
          </p>
        </div>
        
        <div className="flex gap-3">
          <Badge className="bg-amber-500/20 text-amber-400 border-amber-500/30">
            <Clock className="h-3 w-3 mr-1" />
            {pendingHostels.length} Pending
          </Badge>
          <Button
            onClick={loadHostels}
            variant="outline"
            disabled={loading}
            className="border-slate-700 text-gray-400 hover:text-white"
          >
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh
          </Button>
        </div>
      </div>

      {/* Filters */}
      <Card className="bg-gradient-to-br from-slate-900/50 to-slate-950/50 border border-slate-800">
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <Label className="text-white text-sm mb-2 block">Search Hostels</Label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-500" />
                <Input
                  placeholder="Search by name, location, or school..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 bg-slate-800 border-slate-700 text-white"
                />
              </div>
            </div>
            
            <div className="w-full md:w-64">
              <Label className="text-white text-sm mb-2 block">Filter by Status</Label>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="bg-slate-800 border-slate-700 text-white">
                  <SelectValue placeholder="Pending Verification" />
                </SelectTrigger>
                <SelectContent className="bg-slate-800 border-slate-700 text-white">
                  <SelectItem value="PENDING">Pending Verification</SelectItem>
                  <SelectItem value="ACTIVE">Active</SelectItem>
                  <SelectItem value="LIVE">Live</SelectItem>
                  <SelectItem value="INSTALLED">Installed</SelectItem>
                  <SelectItem value="INACTIVE">Inactive</SelectItem>
                  <SelectItem value="ALL">All Hostels</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Hostels List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Column - Hostels List */}
        <div className="space-y-4">
          {loading ? (
            <Card className="bg-gradient-to-br from-slate-900/50 to-slate-950/50 border border-slate-800">
              <CardContent className="p-12 text-center">
                <Loader2 className="h-8 w-8 text-gold-500 animate-spin mx-auto" />
              </CardContent>
            </Card>
          ) : filteredHostels.length > 0 ? (
            filteredHostels.map(hostel => (
              <Card
                key={hostel.id}
                className={`bg-gradient-to-br from-slate-900/50 to-slate-950/50 border cursor-pointer transition-all ${
                  selectedHostel?.id === hostel.id
                    ? 'border-gold-500 ring-1 ring-gold-500/20'
                    : 'border-slate-800 hover:border-slate-700'
                }`}
                onClick={() => handleViewDetails(hostel)}
              >
                <CardContent className="p-4">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-bold text-white">{hostel.name}</h3>
                        <Badge className="bg-amber-500/20 text-amber-400 border-amber-500/30">
                          Pending
                        </Badge>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-400">
                        <MapPin className="h-3 w-3" />
                        <span>{hostel.address?.community || 'No location'}</span>
                      </div>
                    </div>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleViewDetails(hostel);
                      }}
                      className="text-gold-500"
                    >
                      <Eye className="h-4 w-4 mr-1" /> Review
                    </Button>
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-xs mt-3">
                    <div className="bg-slate-800/30 rounded p-2">
                      <p className="text-gray-500">Rooms</p>
                      <p className="text-white font-bold">{hostel.total_rooms || 0}</p>
                    </div>
                    <div className="bg-slate-800/30 rounded p-2">
                      <p className="text-gray-500">Signups</p>
                      <p className="text-white font-bold">{hostel.current_signups_count || 0}</p>
                    </div>
                    <div className="bg-slate-800/30 rounded p-2">
                      <p className="text-gray-500">Target</p>
                      <p className="text-white font-bold">{hostel.target_signups || 25}</p>
                    </div>
                  </div>

                  {hostel.champion_uid && (
                    <div className="flex items-center gap-2 mt-3 text-xs text-gray-500 border-t border-slate-800 pt-3">
                      <Crown className="h-3 w-3 text-gold-500" />
                      <span>Champion: {hostel.champion_uid.slice(0, 8)}...</span>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))
          ) : (
            <Card className="bg-gradient-to-br from-slate-900/50 to-slate-950/50 border border-slate-800">
              <CardContent className="p-12 text-center">
                <CheckCircle className="h-12 w-12 text-emerald-500 mx-auto mb-4" />
                <p className="text-gray-500">No pending hostels</p>
                <p className="text-xs text-gray-600 mt-2">All hostels have been verified</p>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Right Column - Verification Panel */}
        {showDetails && selectedHostel ? (
          <Card className="bg-gradient-to-br from-slate-900/50 to-slate-950/50 border border-gold-500/30">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Shield className="h-5 w-5 text-gold-500" />
                Verify Hostel
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Hostel Details */}
              <div className="space-y-4">
                <div>
                  <h4 className="text-sm font-bold text-gold-500 mb-3">Hostel Information</h4>
                  <div className="bg-slate-900/30 rounded-lg p-4 space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-400 text-sm">Name</span>
                      <span className="text-white font-medium">{selectedHostel.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400 text-sm">Location</span>
                      <span className="text-white">{selectedHostel.address?.community || 'N/A'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400 text-sm">School</span>
                      <span className="text-white">{selectedHostel.school_id || 'N/A'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400 text-sm">Total Rooms</span>
                      <span className="text-white">{selectedHostel.total_rooms || 0}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400 text-sm">Target Signups</span>
                      <span className="text-white">{selectedHostel.target_signups || 25}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400 text-sm">Current Signups</span>
                      <span className="text-white">{selectedHostel.current_signups_count || 0}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400 text-sm">Champion</span>
                      <span className="text-white font-mono text-xs">
                        {selectedHostel.champion_uid || 'None assigned'}
                      </span>
                    </div>
                    {selectedHostel.landlord_id && (
                      <div className="flex justify-between">
                        <span className="text-gray-400 text-sm">Landlord</span>
                        <span className="text-white font-mono text-xs">
                          {selectedHostel.landlord_id}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Verification Actions */}
                <div>
                  <h4 className="text-sm font-bold text-gold-500 mb-3">Verification Decision</h4>
                  
                  <div className="space-y-4">
                    <div>
                      <Label className="text-white text-sm mb-2 block">Plan Type</Label>
                      <Select value={planType} onValueChange={setPlanType}>
                        <SelectTrigger className="bg-slate-800 border-slate-700 text-white">
                          <SelectValue placeholder="Select plan" />
                        </SelectTrigger>
                        <SelectContent className="bg-slate-800 border-slate-700 text-white">
                          <SelectItem value="BASIC">Basic - ₦10,000/month</SelectItem>
                          <SelectItem value="PRO">Pro - ₦15,000/month</SelectItem>
                          <SelectItem value="MAX">Max - ₦20,000/month</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label className="text-white text-sm mb-2 block">Verification Note (Optional)</Label>
                      <Input
                        value={verificationNote}
                        onChange={(e) => setVerificationNote(e.target.value)}
                        className="bg-slate-800 border-slate-700 text-white"
                        placeholder="Add notes about this verification"
                      />
                    </div>

                    <div className="flex gap-3 pt-4">
                      <Button
                        onClick={handleVerifyHostel}
                        className="flex-1 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-white"
                      >
                        <Check className="h-4 w-4 mr-2" />
                        Verify & Approve
                      </Button>
                      <Button
                        onClick={handleRejectHostel}
                        variant="destructive"
                        className="flex-1 bg-red-600/20 hover:bg-red-600/30 text-red-400 border border-red-600/30"
                      >
                        <X className="h-4 w-4 mr-2" />
                        Reject
                      </Button>
                    </div>

                    <Button
                      variant="outline"
                      onClick={() => setShowDetails(false)}
                      className="w-full border-slate-700 text-gray-400 hover:text-white"
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ) : (
          <Card className="bg-gradient-to-br from-slate-900/50 to-slate-950/50 border border-slate-800">
            <CardContent className="p-12 text-center">
              <Building2 className="h-12 w-12 text-gray-600 mx-auto mb-4" />
              <p className="text-gray-500">Select a hostel to verify</p>
              <p className="text-xs text-gray-600 mt-2">
                {pendingHostels.length} hostels pending verification
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};