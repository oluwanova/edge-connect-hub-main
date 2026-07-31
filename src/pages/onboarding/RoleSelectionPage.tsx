import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Building2, Wallet, ArrowRight, ShieldCheck, Zap, Home } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Navbar } from '@/components/Navbar';
import { HostelFinder } from '@/components/questionnaire/HostelFinder';

type PublicRole = 'resident' | 'property_owner' | 'investor';

const roles = [
    {
        id: 'resident' as const,
        title: 'I am a Resident',
        desc: 'Join a hostel or community and access reliable internet.',
        icon: Home,
        badge: 'RESIDENT',
        color: 'text-gold-500',
        requiresProperty: true
    },
    {
        id: 'property_owner' as const,
        title: 'I am a Property Owner',
        desc: 'Register your building and manage connectivity for your property.',
        icon: Building2,
        badge: 'PROPERTY OWNER',
        color: 'text-blue-500',
        requiresProperty: true
    },
    {
        id: 'investor' as const,
        title: 'I am an Investor',
        desc: 'Deploy capital into community infrastructure and track returns.',
        icon: Wallet,
        badge: 'INVESTOR',
        color: 'text-emerald-500',
        requiresProperty: false
    }
];

export default function RoleSelectionPage() {
    const navigate = useNavigate();
    const [selectedRole, setSelectedRole] = useState<PublicRole | null>(null);

    const routeFor = (role: PublicRole) =>
        role === 'property_owner' ? '/onboarding/property-owner' : `/onboarding/${role}`;

    const handleRoleClick = (role: typeof roles[number]) => {
        if (role.requiresProperty) {
            setSelectedRole(role.id);
        } else {
            navigate(routeFor(role.id));
        }
    };

    const handlePropertySelect = (hostelId: string | null, isCreatingNew?: boolean, totalRooms?: number) => {
        if (!selectedRole) return;
        navigate(routeFor(selectedRole), {
            state: {
                hostelId: hostelId || undefined,
                isCreatingNew: !!isCreatingNew,
                totalRooms: totalRooms || 0,
                role: selectedRole
            }
        });
    };

    if (selectedRole) {
        return (
            <div className="min-h-screen bg-gradient-to-b from-slate-950 to-[#0A1929] text-white">
                <Navbar />
                <main className="max-w-4xl mx-auto pt-32 pb-20 px-4">
                    <HostelFinder
                        role={selectedRole === 'resident' ? 'tenant' : 'landlord'}
                        onHostelSelect={handlePropertySelect}
                        onBack={() => setSelectedRole(null)}
                    />
                </main>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#070e18] text-white">
            <Navbar />
            <main className="max-w-5xl mx-auto pt-32 pb-20 px-6">
                <div className="text-center mb-14 space-y-4">
                    <h1 className="text-5xl font-black uppercase tracking-tighter italic">
                        Choose Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-gold-600">Role</span>
                    </h1>
                    <p className="text-slate-500 uppercase text-[10px] font-black tracking-[0.2em]">
                        One account. One dashboard. Four platform roles.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {roles.map((role) => {
                        const Icon = role.icon;
                        return (
                            <Card key={role.id} onClick={() => handleRoleClick(role)} className="bg-slate-900/40 border-slate-800 hover:border-gold-500/60 transition-all cursor-pointer group relative overflow-hidden">
                                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-30 transition-opacity"><Zap className="w-12 h-12 text-gold-500" /></div>
                                <CardContent className="p-6">
                                    <div className="flex items-center justify-between mb-5">
                                        <div className="p-3 rounded-xl bg-slate-800/70"><Icon className={`w-8 h-8 ${role.color}`} /></div>
                                        <span className="text-[8px] font-black uppercase bg-slate-800 px-2 py-1 rounded text-slate-400">{role.badge}</span>
                                    </div>
                                    <h3 className="font-black uppercase text-lg tracking-tight group-hover:text-gold-500 transition-colors mb-2">{role.title}</h3>
                                    <p className="text-sm text-slate-500 leading-relaxed min-h-16">{role.desc}</p>
                                    <div className="mt-4 flex items-center text-gold-500 text-xs font-black uppercase">Continue <ArrowRight className="w-3 h-3 ml-1" /></div>
                                </CardContent>
                            </Card>
                        );
                    })}
                </div>

                <div className="mt-12 text-center">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900 border border-slate-800 text-[10px] font-black uppercase text-slate-500">
                        <ShieldCheck className="w-4 h-4 text-gold-500" />
                        Admin access is assigned securely and is not available during signup
                    </div>
                </div>
            </main>
        </div>
    );
}
