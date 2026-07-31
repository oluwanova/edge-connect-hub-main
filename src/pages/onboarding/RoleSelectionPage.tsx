// src/pages/onboarding/RoleSelectionPage.tsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Building2, Crown, Wallet, User,
    ArrowRight, ShieldCheck, Home, ClipboardCheck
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
            <div className="brand-page min-h-screen bg-slate-950 text-white">
                <Navbar />
                <main className="max-w-4xl mx-auto pt-28 pb-20 px-4">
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
        <div className="brand-page min-h-screen bg-slate-950 text-white">
            <Navbar />
            <main className="max-w-5xl mx-auto pt-28 pb-20 px-6">
                <div className="mb-10 max-w-2xl">
                    <p className="text-sm font-semibold text-amber-700">Set up your account</p>
                    <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
                        What would you like to do?
                    </h1>
                    <p className="mt-4 text-lg leading-7 text-slate-600">
                        Choose the option that best describes what you need today. You can access other services later from your dashboard.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {roles.map((role) => (
                        <button
                            key={role.id}
                            onClick={() => handleRoleClick(role)}
                            className="group flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 text-left transition hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md"
                        >
                            <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-slate-50">
                                {role.icon}
                            </div>
                            <div className="min-w-0 flex-1">
                                <h3 className="font-semibold text-lg text-slate-950">
                                    {role.title}
                                </h3>
                                <p className="mt-1 text-sm leading-6 text-slate-600">
                                    {role.desc}
                                </p>
                            </div>
                            <ArrowRight className="mt-4 h-4 w-4 shrink-0 text-slate-300 transition-transform group-hover:translate-x-1 group-hover:text-slate-700" />
                        </button>
                    ))}
                </div>

                <div className="mt-8 flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-600">
                    <ShieldCheck className="h-5 w-5 shrink-0 text-emerald-600" />
                    Property-related accounts require physical site verification for everyone’s safety.
                </div>
            </main>
        </div>
    );
}
