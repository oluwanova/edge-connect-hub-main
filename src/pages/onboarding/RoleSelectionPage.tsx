// src/pages/onboarding/RoleSelectionPage.tsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import {
    Users, Building2, Crown, Wallet, User,
    ArrowRight, ShieldCheck, Zap, Home, ClipboardCheck
} from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { HostelFinder } from '@/components/questionnaire/HostelFinder';

export default function RoleSelectionPage() {
    const navigate = useNavigate();
    const [selectedRole, setSelectedRole] = useState<string | null>(null);
    const [showHostelFinder, setShowHostelFinder] = useState(false);

    const roles = [
        {
            id: 'user',
            title: 'I am just browsing',
            desc: 'Explore EdgeLinks. No commitment. No verification.',
            icon: <User className="w-8 h-8 text-gray-400" />,
            path: '/dashboard',
            badge: 'NO COMMITMENT',
            color: 'gray',
            requiresHostel: false,
            requiresQuestionnaire: false
        },
        {
            id: 'tenant',
            title: 'I am a Resident',
            desc: 'Join a hostel and get unlimited internet.',
            icon: <Home className="w-8 h-8 text-gold-500" />,
            path: '/onboarding/tenant',
            badge: 'FASTEST JOIN',
            color: 'gold',
            requiresHostel: true,
            requiresQuestionnaire: true
        },
        {
            id: 'champion',
            title: 'I am a Campaigner',
            desc: 'Lead a campaign and earn monthly commissions.',
            icon: <Crown className="w-8 h-8 text-amber-500" />,
            path: '/onboarding/champion',
            badge: 'COMMUNITY LEADER',
            color: 'amber',
            requiresHostel: true,
            requiresQuestionnaire: true
        },
        {
            id: 'landlord',
            title: 'I am a Property Owner',
            desc: 'Register your building and earn passive income.',
            icon: <Building2 className="w-8 h-8 text-blue-500" />,
            path: '/onboarding/landlord',
            badge: 'REVENUE PARTNER',
            color: 'blue',
            requiresHostel: true,
            requiresQuestionnaire: true
        },
        {
            id: 'caretaker',
            title: 'I am a Caretaker',
            desc: 'Manage a building and earn monthly commissions.',
            icon: <ClipboardCheck className="w-8 h-8 text-purple-500" />,
            path: '/onboarding/caretaker',
            badge: 'ON-SITE MANAGER',
            color: 'purple',
            requiresHostel: true,
            requiresQuestionnaire: true
        },
        {
            id: 'investor',
            title: 'I am an Investor',
            desc: 'Deploy capital into campus infrastructure.',
            icon: <Wallet className="w-8 h-8 text-emerald-500" />,
            path: '/onboarding/investor',
            badge: 'CAPITAL PARTNER',
            color: 'emerald',
            requiresHostel: false,
            requiresQuestionnaire: true
        }
    ];

    // In RoleSelectionPage.tsx, update the handleRoleClick function:

    const handleRoleClick = (role: typeof roles[0]) => {
        if (role.id === 'user') {
            // ✅ FIXED: For 'user' role, go directly to dashboard with a flag
            navigate('/dashboard', {
                state: { skipOnboardingCheck: true } // Add this flag
            });
        } else if (role.requiresHostel) {
            setSelectedRole(role.id);
            setShowHostelFinder(true);
        } else {
            navigate(`/onboarding/${role.id}`);
        }
    };

    const handleHostelSelect = (hostelId: string | null, isCreatingNew?: boolean, totalRooms?: number) => {
        if (hostelId) {
            // Join existing hostel
            navigate(`/onboarding/${selectedRole}`, {
                state: {
                    hostelId,
                    isCreatingNew: false,
                    totalRooms: totalRooms || 0
                }
            });
        } else if (isCreatingNew) {
            // Create new hostel
            navigate(`/onboarding/${selectedRole}`, {
                state: {
                    isCreatingNew: true,
                    role: selectedRole,
                    totalRooms: totalRooms || 0
                }
            });
        }
    };

    const handleBackToRoles = () => {
        setShowHostelFinder(false);
        setSelectedRole(null);
    };

    // ✅ SHOW HOSTEL FINDER WHEN ROLE REQUIRES IT
    if (showHostelFinder && selectedRole) {
        return (
            <div className="min-h-screen bg-gradient-to-b from-slate-950 to-[#0A1929] text-white">
                <Navbar />
                <main className="max-w-4xl mx-auto pt-32 pb-20 px-4">
                    <HostelFinder
                        role={selectedRole as 'tenant' | 'champion' | 'landlord' | 'caretaker'}
                        onHostelSelect={handleHostelSelect}
                        onBack={handleBackToRoles}
                    />
                </main>
            </div>
        );
    }

    // ✅ SHOW ROLE SELECTION
    return (
        <div className="min-h-screen bg-[#070e18] text-white">
            <Navbar />
            <main className="max-w-6xl mx-auto pt-32 pb-20 px-6">
                <div className="text-center mb-16 space-y-4">
                    <h1 className="text-5xl font-black uppercase tracking-tighter italic">
                        Choose Your{' '}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-gold-600">
                            Path
                        </span>
                    </h1>
                    <p className="text-slate-500 uppercase text-[10px] font-black tracking-[0.2em]">
                        Select how you want to participate in EdgeLinks
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {roles.map((role) => (
                        <Card
                            key={role.id}
                            onClick={() => handleRoleClick(role)}
                            className="bg-slate-900/40 border-slate-800 hover:border-gold-500/50 transition-all cursor-pointer group relative overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-100 transition-opacity">
                                <Zap className="w-12 h-12 text-gold-500" />
                            </div>
                            <CardContent className="p-6">
                                <div className="flex items-center justify-between mb-4">
                                    <div className={`p-3 rounded-xl bg-${role.color}-500/10`}>
                                        {role.icon}
                                    </div>
                                    <span className="text-[7px] font-black uppercase bg-slate-800 px-2 py-1 rounded text-slate-500">
                                        {role.badge}
                                    </span>
                                </div>
                                <h3 className="font-black uppercase text-lg tracking-tight group-hover:text-gold-500 transition-colors mb-2">
                                    {role.title}
                                </h3>
                                <p className="text-xs text-slate-500 leading-relaxed">
                                    {role.desc}
                                </p>
                                <div className="mt-4 flex items-center text-gold-500 text-[10px] font-black uppercase">
                                    Select Role <ArrowRight className="w-3 h-3 ml-1" />
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                <div className="mt-16 text-center">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900 border border-slate-800 text-[9px] font-black uppercase text-slate-500">
                        <ShieldCheck className="w-3 h-3 text-gold-500" />
                        All property roles require physical site verification
                    </div>
                </div>
            </main>
        </div>
    );
}
