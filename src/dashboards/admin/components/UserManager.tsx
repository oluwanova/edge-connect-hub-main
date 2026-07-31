// src/dashboards/admin/components/UserManager.tsx
import React, { useState, useEffect } from 'react';
import { useAuth } from '@/features/auth/AuthContext';
import { userService } from '@/features/users/services/userService';
import { User } from '@/features/users/types/user.types';
import {
  Users,
  Search,
  Filter,
  Edit,
  Trash2,
  Save,
  XCircle,
  Loader2,
  UserCheck,
  UserX,
  Crown,
  Shield,
  Home,
  Briefcase,
  Award,
  Mail,
  Phone,
  Calendar,
  ChevronRight,
  AlertCircle,
  CheckCircle,
  Clock,
  MoreVertical,
  RefreshCw
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';

export const UserManager = () => {
  const { isAdmin } = useAuth();
  const { toast } = useToast();
  
  const [users, setUsers] = useState<User[]>([]);
  const [filteredUsers, setFilteredUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState<string>('ALL');
  const [editingUser, setEditingUser] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<Partial<User>>({});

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
      loadUsers();
    }
  }, [isAdmin]);

  useEffect(() => {
    filterUsers();
  }, [users, searchTerm, roleFilter]);

  const loadUsers = async () => {
    setLoading(true);
    try {
      const allUsers = await userService.getAllUsers();
      setUsers(allUsers);
      setFilteredUsers(allUsers);
    } catch (error) {
      console.error('Error loading users:', error);
      toast({
        title: 'Error',
        description: 'Failed to load users',
        variant: 'destructive'
      });
    } finally {
      setLoading(false);
    }
  };

  const filterUsers = () => {
    let filtered = [...users];
    
    // Apply search filter
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(user => 
        user.full_name?.toLowerCase().includes(term) ||
        user.email?.toLowerCase().includes(term) ||
        user.phone?.includes(term) ||
        user.referral_code?.toLowerCase().includes(term)
      );
    }
    
    // Apply role filter
    if (roleFilter !== 'ALL') {
      filtered = filtered.filter(user => {
        switch (roleFilter) {
          case 'ADMIN': return user.roles.is_admin;
          case 'TENANT': return user.roles.is_tenant;
          case 'CHAMPION': return user.roles.is_champion;
          case 'LANDLORD': return user.roles.is_landlord;
          case 'CARETAKER': return user.roles.is_caretaker;
          case 'INVESTOR': return user.roles.is_investor;
          case 'VERIFIED': return user.questionnaire_completed;
          case 'PENDING': return !user.questionnaire_completed;
          default: return true;
        }
      });
    }
    
    setFilteredUsers(filtered);
  };

  // ============================================================
  // HANDLERS
  // ============================================================
  const handleEdit = (user: User) => {
    setEditingUser(user.uid);
    setEditForm({
      full_name: user.full_name,
      email: user.email,
      phone: user.phone,
      roles: { ...user.roles },
      primary_role: user.primary_role
    });
  };

  const handleCancelEdit = () => {
    setEditingUser(null);
    setEditForm({});
  };

  const handleSaveUser = async (uid: string) => {
    try {
      await userService.updateUser(uid, editForm);
      
      toast({
        title: 'Success',
        description: 'User updated successfully',
        variant: 'success'
      });
      
      setEditingUser(null);
      setEditForm({});
      loadUsers();
    } catch (error) {
      console.error('Error updating user:', error);
      toast({
        title: 'Error',
        description: 'Failed to update user',
        variant: 'destructive'
      });
    }
  };

  const handleToggleRole = (role: string) => {
    setEditForm(prev => ({
      ...prev,
      roles: {
        ...prev.roles,
        [`is_${role}`]: !prev.roles?.[`is_${role as keyof typeof prev.roles}`]
      }
    }));
  };

  const handleResetQuestionnaire = async (uid: string) => {
    if (!confirm('Reset this user\'s questionnaire? They will need to complete it again.')) return;
    
    try {
      await userService.updateUser(uid, { questionnaire_completed: false });
      
      toast({
        title: 'Success',
        description: 'Questionnaire status reset',
        variant: 'success'
      });
      
      loadUsers();
    } catch (error) {
      console.error('Error resetting questionnaire:', error);
      toast({
        title: 'Error',
        description: 'Failed to reset questionnaire',
        variant: 'destructive'
      });
    }
  };

  // ============================================================
  // ROLE BADGE RENDERER
  // ============================================================
  const renderRoleBadges = (user: User) => {
    const roles = [];
    if (user.roles.is_admin) roles.push({ name: 'Admin', color: 'red' });
    if (user.roles.is_landlord) roles.push({ name: 'Landlord', color: 'blue' });
    if (user.roles.is_champion) roles.push({ name: 'Champion', color: 'amber' });
    if (user.roles.is_caretaker) roles.push({ name: 'Caretaker', color: 'purple' });
    if (user.roles.is_tenant) roles.push({ name: 'Tenant', color: 'green' });
    if (user.roles.is_investor) roles.push({ name: 'Investor', color: 'emerald' });
    
    return roles.map(role => (
      <Badge key={role.name} className={`bg-${role.color}-500/20 text-${role.color}-400 text-xs mr-1`}>
        {role.name}
      </Badge>
    ));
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
            <Users className="h-6 w-6 text-gold-500" />
            User Management
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Manage user roles, permissions, and account status
          </p>
        </div>
        
        <Button
          onClick={loadUsers}
          variant="outline"
          disabled={loading}
          className="border-slate-700 text-gray-400 hover:text-white"
        >
          <RefreshCw className="h-4 w-4 mr-2" />
          Refresh
        </Button>
      </div>

      {/* Filters */}
      <Card className="bg-gradient-to-br from-slate-900/50 to-slate-950/50 border border-slate-800">
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <Label className="text-white text-sm mb-2 block">Search Users</Label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-500" />
                <Input
                  placeholder="Search by name, email, phone, or referral code..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 bg-slate-800 border-slate-700 text-white"
                />
              </div>
            </div>
            
            <div className="w-full md:w-64">
              <Label className="text-white text-sm mb-2 block">Filter by Role</Label>
              <Select value={roleFilter} onValueChange={setRoleFilter}>
                <SelectTrigger className="bg-slate-800 border-slate-700 text-white">
                  <SelectValue placeholder="All Users" />
                </SelectTrigger>
                <SelectContent className="bg-slate-800 border-slate-700 text-white">
                  <SelectItem value="ALL">All Users</SelectItem>
                  <SelectItem value="ADMIN">Admins</SelectItem>
                  <SelectItem value="LANDLORD">Landlords</SelectItem>
                  <SelectItem value="CHAMPION">Champions</SelectItem>
                  <SelectItem value="CARETAKER">Caretakers</SelectItem>
                  <SelectItem value="TENANT">Tenants</SelectItem>
                  <SelectItem value="INVESTOR">Investors</SelectItem>
                  <SelectItem value="VERIFIED">Verified</SelectItem>
                  <SelectItem value="PENDING">Pending</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Users Table */}
      <Card className="bg-gradient-to-br from-slate-900/50 to-slate-950/50 border border-slate-800">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Users className="h-5 w-5 text-gold-500" />
            Users
            <Badge className="ml-2 bg-gold-500/20 text-gold-400">
              {filteredUsers.length} / {users.length}
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="h-8 w-8 text-gold-500 animate-spin" />
            </div>
          ) : filteredUsers.length > 0 ? (
            <div className="overflow-x-auto">
              <div className="space-y-4">
                {filteredUsers.map(user => (
                  <div
                    key={user.uid}
                    className="p-4 bg-slate-900/30 rounded-lg hover:bg-slate-900/50 transition-colors"
                  >
                    {editingUser === user.uid ? (
                      // Edit Mode
                      <div className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <div>
                            <Label className="text-white text-xs mb-1 block">Full Name</Label>
                            <Input
                              value={editForm.full_name || ''}
                              onChange={(e) => setEditForm({ ...editForm, full_name: e.target.value.toUpperCase() })}
                              className="bg-slate-800 border-slate-700 text-white"
                            />
                          </div>
                          <div>
                            <Label className="text-white text-xs mb-1 block">Email</Label>
                            <Input
                              value={editForm.email || ''}
                              onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                              className="bg-slate-800 border-slate-700 text-white"
                              type="email"
                            />
                          </div>
                          <div>
                            <Label className="text-white text-xs mb-1 block">Phone</Label>
                            <Input
                              value={editForm.phone || ''}
                              onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })}
                              className="bg-slate-800 border-slate-700 text-white"
                            />
                          </div>
                        </div>

                        <div>
                          <Label className="text-white text-xs mb-2 block">Roles</Label>
                          <div className="flex flex-wrap gap-2">
                            {['admin', 'landlord', 'champion', 'caretaker', 'tenant', 'investor'].map(role => (
                              <Button
                                key={role}
                                type="button"
                                size="sm"
                                variant={editForm.roles?.[`is_${role}` as keyof typeof editForm.roles] ? 'default' : 'outline'}
                                onClick={() => handleToggleRole(role)}
                                className={
                                  editForm.roles?.[`is_${role}` as keyof typeof editForm.roles]
                                    ? `bg-${role === 'admin' ? 'red' : role === 'landlord' ? 'blue' : role === 'champion' ? 'amber' : role === 'caretaker' ? 'purple' : role === 'tenant' ? 'green' : 'emerald'}-500/20 text-${role === 'admin' ? 'red' : role === 'landlord' ? 'blue' : role === 'champion' ? 'amber' : role === 'caretaker' ? 'purple' : role === 'tenant' ? 'green' : 'emerald'}-400 border-0`
                                    : 'border-slate-700 text-gray-400'
                                }
                              >
                                {role.charAt(0).toUpperCase() + role.slice(1)}
                              </Button>
                            ))}
                          </div>
                        </div>

                        <div className="flex justify-end gap-2 pt-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={handleCancelEdit}
                            className="border-slate-700 text-gray-400 hover:text-white"
                          >
                            <XCircle className="h-4 w-4 mr-2" />
                            Cancel
                          </Button>
                          <Button
                            size="sm"
                            onClick={() => handleSaveUser(user.uid)}
                            className="bg-gradient-to-r from-gold-500 to-gold-600 text-slate-900 font-bold"
                          >
                            <Save className="h-4 w-4 mr-2" />
                            Save Changes
                          </Button>
                        </div>
                      </div>
                    ) : (
                      // View Mode
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div className="flex items-start gap-3">
                          <div className="p-2 rounded-lg bg-slate-800">
                            <Users className="h-5 w-5 text-gold-500" />
                          </div>
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <span className="font-bold text-white">{user.full_name || 'Unnamed'}</span>
                              {renderRoleBadges(user)}
                            </div>
                            <div className="flex flex-wrap items-center gap-3 text-xs text-gray-500">
                              <span className="flex items-center gap-1">
                                <Mail className="h-3 w-3" /> {user.email}
                              </span>
                              <span className="flex items-center gap-1">
                                <Phone className="h-3 w-3" /> {user.phone || 'N/A'}
                              </span>
                              <span className="flex items-center gap-1">
                                <Award className="h-3 w-3" /> {user.referral_code}
                              </span>
                              <span className="flex items-center gap-1">
                                <Calendar className="h-3 w-3" /> 
                                Joined {user.created_at?.toDate?.().toLocaleDateString()}
                              </span>
                            </div>
                            {user.current_hostel_name && (
                              <div className="flex items-center gap-1 mt-2 text-xs">
                                <Home className="h-3 w-3 text-blue-400" />
                                <span className="text-gray-400">Hostel:</span>
                                <span className="text-white">{user.current_hostel_name}</span>
                              </div>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <Badge className={
                            user.questionnaire_completed
                              ? 'bg-emerald-500/20 text-emerald-400'
                              : 'bg-amber-500/20 text-amber-400'
                          }>
                            {user.questionnaire_completed ? 'Verified' : 'Pending'}
                          </Badge>
                          
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => handleEdit(user)}
                            className="text-gray-400 hover:text-white"
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => handleResetQuestionnaire(user.uid)}
                            className="text-amber-400 hover:text-amber-300 hover:bg-amber-500/10"
                            title="Reset Questionnaire"
                          >
                            <Clock className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="text-center py-12">
              <Users className="h-12 w-12 text-gray-600 mx-auto mb-4" />
              <p className="text-gray-500">No users found</p>
              <p className="text-xs text-gray-600 mt-2">Try adjusting your search or filters</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};