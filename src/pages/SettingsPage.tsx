import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Settings, User, Bell, Shield, CreditCard, Globe, Moon, LogOut } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { useAuthContext } from '@/hooks/use-auth';

export default function SettingsPage() {
    const navigate = useNavigate();
    const { profile, logout } = useAuthContext();

    const handleLogout = async () => {
        await logout();
        navigate('/');
    };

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
                                <p className="text-slate-300/90 mt-1">Manage your account preferences and privacy</p>
                            </div>
                        </div>
                    </div>

                    <Button
                        onClick={() => navigate('/dashboard')}
                        variant="outline"
                        className="border-slate-700 text-gray-400 hover:text-white hover:bg-slate-800/50"
                    >
                        Back to Dashboard
                    </Button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Left Column - Account Info */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Profile Settings */}
                        <Card className="bg-gradient-to-br from-slate-900/50 to-slate-950/50 border border-slate-800">
                            <CardHeader>
                                <CardTitle className="text-white flex items-center gap-2">
                                    <User className="h-5 w-5 text-gold-500" />
                                    Profile Information
                                </CardTitle>
                                <CardDescription className="text-gray-500">Update your personal details</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-400 mb-2">Full Name</label>
                                        <input
                                            type="text"
                                            value={profile?.fullName || ''}
                                            className="w-full bg-slate-800 border border-slate-700 text-white rounded-lg px-3 py-2"
                                            readOnly
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-400 mb-2">Email</label>
                                        <input
                                            type="email"
                                            value={profile?.email || ''}
                                            className="w-full bg-slate-800 border border-slate-700 text-white rounded-lg px-3 py-2"
                                            readOnly
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-400 mb-2">Phone Number</label>
                                    <input
                                        type="tel"
                                        value={profile?.phoneNumber || ''}
                                        className="w-full bg-slate-800 border border-slate-700 text-white rounded-lg px-3 py-2"
                                        readOnly
                                    />
                                </div>
                                <Button className="bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-slate-900 font-bold">
                                    Update Profile
                                </Button>
                            </CardContent>
                        </Card>

                        {/* Notification Settings */}
                        <Card className="bg-gradient-to-br from-slate-900/50 to-slate-950/50 border border-slate-800">
                            <CardHeader>
                                <CardTitle className="text-white flex items-center gap-2">
                                    <Bell className="h-5 w-5 text-gold-500" />
                                    Notifications
                                </CardTitle>
                                <CardDescription className="text-gray-500">Manage how you receive notifications</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-white font-medium">Email Notifications</p>
                                        <p className="text-sm text-gray-500">Receive updates via email</p>
                                    </div>
                                    <div className="w-12 h-6 bg-slate-700 rounded-full relative">
                                        <div className="absolute left-1 top-1 w-4 h-4 bg-gold-500 rounded-full"></div>
                                    </div>
                                </div>
                                <Separator className="bg-slate-700" />
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-white font-medium">Push Notifications</p>
                                        <p className="text-sm text-gray-500">Browser and app notifications</p>
                                    </div>
                                    <div className="w-12 h-6 bg-slate-700 rounded-full relative">
                                        <div className="absolute left-1 top-1 w-4 h-4 bg-gold-500 rounded-full"></div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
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
                                >
                                    Change Password
                                </Button>
                                <Button
                                    variant="outline"
                                    className="w-full justify-start border-slate-700 text-gray-400 hover:text-white hover:bg-slate-800/50"
                                >
                                    Two-Factor Authentication
                                </Button>
                                <Button
                                    variant="outline"
                                    className="w-full justify-start border-slate-700 text-gray-400 hover:text-white hover:bg-slate-800/50"
                                >
                                    Login History
                                </Button>
                            </CardContent>
                        </Card>

                        {/* Preferences */}
                        <Card className="bg-gradient-to-br from-slate-900/50 to-slate-950/50 border border-slate-800">
                            <CardHeader>
                                <CardTitle className="text-white flex items-center gap-2">
                                    <Globe className="h-5 w-5 text-gold-500" />
                                    Preferences
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-3">
                                <Button
                                    variant="outline"
                                    className="w-full justify-start border-slate-700 text-gray-400 hover:text-white hover:bg-slate-800/50"
                                >
                                    <Moon className="h-4 w-4 mr-2" />
                                    Dark Mode
                                </Button>
                                <Button
                                    variant="outline"
                                    className="w-full justify-start border-slate-700 text-gray-400 hover:text-white hover:bg-slate-800/50"
                                >
                                    Language & Region
                                </Button>
                                <Button
                                    variant="outline"
                                    className="w-full justify-start border-slate-700 text-gray-400 hover:text-white hover:bg-slate-800/50"
                                >
                                    Privacy Settings
                                </Button>
                            </CardContent>
                        </Card>

                        {/* Account Actions */}
                        <Card className="bg-gradient-to-br from-slate-900/50 to-slate-950/50 border border-slate-800">
                            <CardHeader>
                                <CardTitle className="text-white">Account Actions</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-3">
                                <Button
                                    variant="outline"
                                    className="w-full justify-start border-red-500/30 text-red-400 hover:bg-red-500/10"
                                    onClick={handleLogout}
                                >
                                    <LogOut className="h-4 w-4 mr-2" />
                                    Logout
                                </Button>
                                <Button
                                    variant="outline"
                                    className="w-full justify-start border-red-500/30 text-red-400 hover:bg-red-500/10"
                                >
                                    Delete Account
                                </Button>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    );
}