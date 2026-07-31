// src/pages/SettingsPage.tsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/features/auth/AuthContext';
import { userService } from '@/features/users/services/userService';
import { hostelService } from '@/features/hostels/services/hostelService';
import { 
  Settings, User, Bell, Shield, CreditCard, Globe, Moon, LogOut, 
  Save, Edit, Lock, Mail, Phone, Home, AlertCircle, CheckCircle,
  Key, MapPin, Building2
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { getAuth, updateEmail, updatePassword, reauthenticateWithCredential, EmailAuthProvider } from 'firebase/auth';

export default function SettingsPage() {
    const navigate = useNavigate();
    const { userData, logout, hasRole } = useAuth();
    const { toast } = useToast();
    const auth = getAuth();

    const [hostelName, setHostelName] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [isChangingEmail, setIsChangingEmail] = useState(false);
    const [isChangingPassword, setIsChangingPassword] = useState(false);

    // ✅ Fetch hostel name if user has current_hostel_id
    useEffect(() => {
        const fetchHostelName = async () => {
            if (userData?.current_hostel_id) {
                try {
                    const hostel = await hostelService.getHostel(userData.current_hostel_id);
                    if (hostel) {
                        setHostelName(hostel.name);
                    }
                } catch (error) {
                    console.error('Error fetching hostel:', error);
                }
            }
        };

        fetchHostelName();
    }, [userData?.current_hostel_id]);

    // Editable profile state
    const [profileData, setProfileData] = useState({
        fullName: userData?.full_name || '',
        email: userData?.email || '',
        phoneNumber: userData?.phone || '',
        current_room_number: userData?.current_room_number || ''
    });

    // Email change state
    const [emailData, setEmailData] = useState({
        newEmail: '',
        password: ''
    });

    // Password change state
    const [passwordData, setPasswordData] = useState({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
    });

    // Notification settings
    const [notifications, setNotifications] = useState({
        email: true,
        push: true,
        updates: true,
        marketing: false
    });

    // Update form when userData changes
    useEffect(() => {
        if (userData) {
            setProfileData({
                fullName: userData.full_name || '',
                email: userData.email || '',
                phoneNumber: userData.phone || '',
                current_room_number: userData.current_room_number || ''
            });
        }
    }, [userData]);

    // ============================================================
    // PROFILE UPDATE
    // ============================================================
    const handleProfileUpdate = async () => {
        if (!userData?.uid) return;
        
        setLoading(true);
        try {
            await userService.updateUser(userData.uid, {
                full_name: profileData.fullName,
                phone: profileData.phoneNumber,
                current_room_number: profileData.current_room_number
            });

            toast({
                title: "Profile Updated",
                description: "Your changes have been saved successfully.",
                variant: "success"
            });
            setIsEditing(false);
        } catch (error: any) {
            toast({
                title: "Update Failed",
                description: error.message || "Could not update profile.",
                variant: "destructive"
            });
        } finally {
            setLoading(false);
        }
    };

    // ============================================================
    // EMAIL UPDATE
    // ============================================================
    const handleEmailUpdate = async () => {
        if (!emailData.newEmail || !emailData.password) {
            toast({
                title: "Missing Information",
                description: "Please fill in all fields",
                variant: "destructive"
            });
            return;
        }

        setLoading(true);
        try {
            const user = auth.currentUser;
            if (!user) throw new Error("No authenticated user");

            const credential = EmailAuthProvider.credential(
                user.email!,
                emailData.password
            );
            await reauthenticateWithCredential(user, credential);
            await updateEmail(user, emailData.newEmail);

            if (userData?.uid) {
                await userService.updateUser(userData.uid, {
                    email: emailData.newEmail
                });
            }

            toast({
                title: "Email Updated",
                description: "Your email address has been changed successfully.",
                variant: "success"
            });

            setEmailData({ newEmail: '', password: '' });
            setIsChangingEmail(false);
            setProfileData({ ...profileData, email: emailData.newEmail });

        } catch (error: any) {
            toast({
                title: "Email Update Failed",
                description: error.message || "Could not update email.",
                variant: "destructive"
            });
        } finally {
            setLoading(false);
        }
    };

    // ============================================================
    // PASSWORD UPDATE
    // ============================================================
    const handlePasswordUpdate = async () => {
        if (!passwordData.currentPassword || !passwordData.newPassword) {
            toast({
                title: "Missing Information",
                description: "Please fill in all fields",
                variant: "destructive"
            });
            return;
        }

        if (passwordData.newPassword !== passwordData.confirmPassword) {
            toast({
                title: "Passwords Don't Match",
                description: "New password and confirmation do not match",
                variant: "destructive"
            });
            return;
        }

        if (passwordData.newPassword.length < 6) {
            toast({
                title: "Password Too Short",
                description: "Password must be at least 6 characters",
                variant: "destructive"
            });
            return;
        }

        setLoading(true);
        try {
            const user = auth.currentUser;
            if (!user) throw new Error("No authenticated user");

            const credential = EmailAuthProvider.credential(
                user.email!,
                passwordData.currentPassword
            );
            await reauthenticateWithCredential(user, credential);
            await updatePassword(user, passwordData.newPassword);

            toast({
                title: "Password Updated",
                description: "Your password has been changed successfully.",
                variant: "success"
            });

            setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
            setIsChangingPassword(false);

        } catch (error: any) {
            toast({
                title: "Password Update Failed",
                description: error.message || "Could not update password.",
                variant: "destructive"
            });
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = async () => {
        await logout();
        navigate('/');
    };

    // ============================================================
    // RENDER
    // ============================================================
    return (
        <div className="min-h-screen bg-gradient-to-b from-slate-950 to-[#0A1929] text-white pt-24 pb-12 px-4">
            <div className="max-w-4xl mx-auto">
                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                            <div className="p-2 rounded-lg bg-gradient-to-r from-gold-500/20 to-gold-600/20">
                                <Settings className="h-6 w-6 text-gold-500" />
                            </div>
                            <div>
                                <h1 className="text-3xl md:text-4xl font-bold text-white">Settings</h1>
                                <p className="text-slate-300/90 mt-1">Manage your account preferences</p>
                            </div>
                        </div>
                    </div>

                    <div className="flex gap-3">
                        <Button
                            onClick={() => navigate('/dashboard/user')}
                            variant="outline"
                            className="border-slate-700 text-gray-400 hover:text-white hover:bg-slate-800/50"
                        >
                            Back to Dashboard
                        </Button>
                        <Button
                            onClick={() => setIsEditing(!isEditing)}
                            variant="outline"
                            className="border-gold-500/30 text-gold-500 hover:bg-gold-500/10"
                        >
                            <Edit className="h-4 w-4 mr-2" />
                            {isEditing ? 'Cancel' : 'Edit Profile'}
                        </Button>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Left Column - Profile Settings */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Profile Information */}
                        <Card className="bg-gradient-to-br from-slate-900/50 to-slate-950/50 border border-slate-800">
                            <CardHeader>
                                <CardTitle className="text-white flex items-center gap-2">
                                    <User className="h-5 w-5 text-gold-500" />
                                    Profile Information
                                </CardTitle>
                                <CardDescription className="text-gray-500">
                                    {isEditing ? "Edit your personal details" : "View your personal details"}
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-400 mb-2">
                                            Full Name
                                        </label>
                                        <Input
                                            type="text"
                                            value={profileData.fullName}
                                            onChange={(e) => setProfileData({ ...profileData, fullName: e.target.value.toUpperCase() })}
                                            className="w-full bg-slate-800 border border-slate-700 text-white uppercase"
                                            disabled={!isEditing}
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-400 mb-2">
                                            Phone Number
                                        </label>
                                        <Input
                                            type="tel"
                                            value={profileData.phoneNumber}
                                            onChange={(e) => setProfileData({ ...profileData, phoneNumber: e.target.value })}
                                            className="w-full bg-slate-800 border border-slate-700 text-white"
                                            disabled={!isEditing}
                                            placeholder="+234 801 234 5678"
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-400 mb-2">
                                            Email Address
                                        </label>
                                        <div className="flex items-center gap-2">
                                            <Input
                                                type="email"
                                                value={profileData.email}
                                                className="w-full bg-slate-800 border border-slate-700 text-white"
                                                disabled
                                            />
                                            <Button
                                                variant="ghost"
                                                size="sm"
                                                onClick={() => setIsChangingEmail(true)}
                                                className="text-blue-400 hover:text-blue-300"
                                            >
                                                Change
                                            </Button>
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-400 mb-2">
                                            Room Number
                                        </label>
                                        <Input
                                            type="text"
                                            value={profileData.current_room_number}
                                            onChange={(e) => setProfileData({ ...profileData, current_room_number: e.target.value.toUpperCase() })}
                                            placeholder="e.g., ROOM 101"
                                            className="w-full bg-slate-800 border border-slate-700 text-white uppercase"
                                            disabled={!isEditing}
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-400 mb-2">
                                        Connected Hostel
                                    </label>
                                    <Input
                                        type="text"
                                        value={hostelName || userData?.current_hostel_name || 'None'}
                                        className="w-full bg-slate-800 border border-slate-700 text-white"
                                        disabled
                                    />
                                    <p className="text-xs text-gray-600 mt-1">
                                        {userData?.current_hostel_id ? `ID: ${userData.current_hostel_id.slice(0, 8)}...` : 'Not currently in a hostel'}
                                    </p>
                                </div>

                                {isEditing && (
                                    <Button
                                        onClick={handleProfileUpdate}
                                        disabled={loading}
                                        className="w-full bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-slate-900 font-bold"
                                    >
                                        {loading ? 'Saving...' : (
                                            <>
                                                <Save className="h-4 w-4 mr-2" />
                                                Save Changes
                                            </>
                                        )}
                                    </Button>
                                )}
                            </CardContent>
                        </Card>

                        {/* Your Roles */}
                        <Card className="bg-gradient-to-br from-slate-900/50 to-slate-950/50 border border-slate-800">
                            <CardHeader>
                                <CardTitle className="text-white flex items-center gap-2">
                                    <Shield className="h-5 w-5 text-gold-500" />
                                    Your Roles
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="flex flex-wrap gap-2">
                                    {hasRole('tenant') && <Badge className="bg-blue-500/20 text-blue-400">Tenant</Badge>}
                                    {hasRole('champion') && <Badge className="bg-gold-500/20 text-gold-400">Champion</Badge>}
                                    {hasRole('landlord') && <Badge className="bg-purple-500/20 text-purple-400">Landlord</Badge>}
                                    {hasRole('caretaker') && <Badge className="bg-emerald-500/20 text-emerald-400">Caretaker</Badge>}
                                    {hasRole('investor') && <Badge className="bg-amber-500/20 text-amber-400">Investor</Badge>}
                                    {hasRole('admin') && <Badge className="bg-red-500/20 text-red-400">Admin</Badge>}
                                    {!hasRole('tenant') && !hasRole('champion') && !hasRole('landlord') && 
                                     !hasRole('caretaker') && !hasRole('investor') && !hasRole('admin') && (
                                        <Badge className="bg-gray-500/20 text-gray-400">User</Badge>
                                    )}
                                </div>
                            </CardContent>
                        </Card>

                        {/* Change Email Modal */}
                        {isChangingEmail && (
                            <Card className="bg-gradient-to-br from-slate-900/50 to-slate-950/50 border border-slate-800">
                                <CardHeader>
                                    <CardTitle className="text-white flex items-center gap-2">
                                        <Mail className="h-5 w-5 text-blue-500" />
                                        Change Email Address
                                    </CardTitle>
                                    <CardDescription className="text-gray-500">
                                        Enter your new email and password to confirm
                                    </CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-400 mb-2">
                                            New Email Address
                                        </label>
                                        <Input
                                            type="email"
                                            value={emailData.newEmail}
                                            onChange={(e) => setEmailData({ ...emailData, newEmail: e.target.value })}
                                            className="w-full bg-slate-800 border border-slate-700 text-white"
                                            placeholder="newemail@example.com"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-400 mb-2">
                                            Current Password
                                        </label>
                                        <Input
                                            type="password"
                                            value={emailData.password}
                                            onChange={(e) => setEmailData({ ...emailData, password: e.target.value })}
                                            className="w-full bg-slate-800 border border-slate-700 text-white"
                                            placeholder="Enter your current password"
                                        />
                                    </div>
                                    <div className="flex gap-3 pt-2">
                                        <Button
                                            onClick={() => setIsChangingEmail(false)}
                                            variant="outline"
                                            className="border-slate-700 text-gray-400 hover:bg-slate-800"
                                        >
                                            Cancel
                                        </Button>
                                        <Button
                                            onClick={handleEmailUpdate}
                                            disabled={loading}
                                            className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-400 hover:to-blue-500 text-white"
                                        >
                                            {loading ? 'Updating...' : 'Update Email'}
                                        </Button>
                                    </div>
                                </CardContent>
                            </Card>
                        )}

                        {/* Change Password Modal */}
                        {isChangingPassword && (
                            <Card className="bg-gradient-to-br from-slate-900/50 to-slate-950/50 border border-slate-800">
                                <CardHeader>
                                    <CardTitle className="text-white flex items-center gap-2">
                                        <Lock className="h-5 w-5 text-blue-500" />
                                        Change Password
                                    </CardTitle>
                                    <CardDescription className="text-gray-500">
                                        Enter your current and new password
                                    </CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-400 mb-2">
                                            Current Password
                                        </label>
                                        <Input
                                            type="password"
                                            value={passwordData.currentPassword}
                                            onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })}
                                            className="w-full bg-slate-800 border border-slate-700 text-white"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-400 mb-2">
                                            New Password
                                        </label>
                                        <Input
                                            type="password"
                                            value={passwordData.newPassword}
                                            onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
                                            className="w-full bg-slate-800 border border-slate-700 text-white"
                                            placeholder="Min. 6 characters"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-400 mb-2">
                                            Confirm New Password
                                        </label>
                                        <Input
                                            type="password"
                                            value={passwordData.confirmPassword}
                                            onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })}
                                            className="w-full bg-slate-800 border border-slate-700 text-white"
                                        />
                                    </div>
                                    <div className="flex gap-3 pt-2">
                                        <Button
                                            onClick={() => setIsChangingPassword(false)}
                                            variant="outline"
                                            className="border-slate-700 text-gray-400 hover:bg-slate-800"
                                        >
                                            Cancel
                                        </Button>
                                        <Button
                                            onClick={handlePasswordUpdate}
                                            disabled={loading}
                                            className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-400 hover:to-blue-500 text-white"
                                        >
                                            {loading ? 'Updating...' : 'Update Password'}
                                        </Button>
                                    </div>
                                </CardContent>
                            </Card>
                        )}
                    </div>

                    {/* Right Column - Quick Actions */}
                    <div className="space-y-6">
                        {/* Security */}
                        <Card className="bg-gradient-to-br from-slate-900/50 to-slate-950/50 border border-slate-800">
                            <CardHeader>
                                <CardTitle className="text-white flex items-center gap-2">
                                    <Shield className="h-5 w-5 text-gold-500" />
                                    Security
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-3">
                                <Button
                                    variant="outline"
                                    className="w-full justify-start border-slate-700 text-gray-400 hover:text-white hover:bg-slate-800/50"
                                    onClick={() => setIsChangingPassword(true)}
                                >
                                    <Lock className="h-4 w-4 mr-2" />
                                    Change Password
                                </Button>
                                <Button
                                    variant="outline"
                                    className="w-full justify-start border-slate-700 text-gray-400 hover:text-white hover:bg-slate-800/50"
                                    onClick={() => setIsChangingEmail(true)}
                                >
                                    <Mail className="h-4 w-4 mr-2" />
                                    Change Email
                                </Button>
                            </CardContent>
                        </Card>

                        {/* Notifications */}
                        <Card className="bg-gradient-to-br from-slate-900/50 to-slate-950/50 border border-slate-800">
                            <CardHeader>
                                <CardTitle className="text-white flex items-center gap-2">
                                    <Bell className="h-5 w-5 text-gold-500" />
                                    Notifications
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-white font-medium">Email Notifications</p>
                                        <p className="text-sm text-gray-500">Receive updates via email</p>
                                    </div>
                                    <Switch
                                        checked={notifications.email}
                                        onCheckedChange={(checked) => setNotifications({ ...notifications, email: checked })}
                                    />
                                </div>
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-white font-medium">Push Notifications</p>
                                        <p className="text-sm text-gray-500">Browser notifications</p>
                                    </div>
                                    <Switch
                                        checked={notifications.push}
                                        onCheckedChange={(checked) => setNotifications({ ...notifications, push: checked })}
                                    />
                                </div>
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-white font-medium">Hostel Updates</p>
                                        <p className="text-sm text-gray-500">Announcements from champion</p>
                                    </div>
                                    <Switch
                                        checked={notifications.updates}
                                        onCheckedChange={(checked) => setNotifications({ ...notifications, updates: checked })}
                                    />
                                </div>
                            </CardContent>
                        </Card>

                        {/* Account Actions */}
                        <Card className="bg-gradient-to-br from-slate-900/50 to-slate-950/50 border border-slate-800">
                            <CardHeader>
                                <CardTitle className="text-white">Account</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-3">
                                <Button
                                    variant="outline"
                                    className="w-full justify-start border-red-500/30 text-red-400 hover:bg-red-500/10"
                                    onClick={handleLogout}
                                >
                                    <LogOut className="h-4 w-4 mr-2" />
                                    Sign Out
                                </Button>
                                <Button
                                    variant="outline"
                                    className="w-full justify-start border-slate-700 text-gray-400 hover:text-white hover:bg-slate-800/50"
                                    onClick={() => navigate('/help')}
                                >
                                    <AlertCircle className="h-4 w-4 mr-2" />
                                    Help & Support
                                </Button>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    );
}