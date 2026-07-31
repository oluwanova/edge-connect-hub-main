// src/pages/HostelFinderPage.tsx
import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Navbar } from '@/components/Navbar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/label';
import { 
    Search, Building2, MapPin, Loader2, 
    ArrowRight, Check, Plus, X 
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { hostelService } from '@/features/hostels/services/hostelService';
import { COLLECTIONS } from '@/core/config/constants';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { db } from '@/core/config/firebase';

// Popular hostel names for quick search
const POPULAR_HOSTELS = [
    'Ayinke', 'Ayinke 1', 'Ayinke 2', 'Nuccy Land', 'Beautiful Palace',
    'Madam Fola', 'Golden Gate', 'Silver House', 'Peace Villa', 'Royal Court'
];

export default function HostelFinderPage() {
    const navigate = useNavigate();
    const location = useLocation();
    const { toast } = useToast();
    
    const { role, returnPath } = location.state || {};
    
    const [searchTerm, setSearchTerm] = useState('');
    const [searching, setSearching] = useState(false);
    const [hostels, setHostels] = useState<any[]>([]);
    const [selectedHostel, setSelectedHostel] = useState<string | null>(null);
    const [creatingNew, setCreatingNew] = useState(false);
    const [newHostelName, setNewHostelName] = useState('');

    useEffect(() => {
        if (!role) {
            toast({
                title: 'Invalid Access',
                description: 'Please select a role first',
                variant: 'destructive'
            });
            navigate('/onboarding');
        }
    }, [role, navigate]);

    const searchHostels = async () => {
        if (!searchTerm.trim()) return;
        
        setSearching(true);
        try {
            // Search by name (case insensitive)
            const q = query(
                collection(db, COLLECTIONS.HOSTELS),
                where('name', '>=', searchTerm.toUpperCase()),
                where('name', '<=', searchTerm.toUpperCase() + '\uf8ff')
            );
            
            const snapshot = await getDocs(q);
            const results = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            }));
            
            setHostels(results);
        } catch (error) {
            console.error('Error searching hostels:', error);
            toast({
                title: 'Search Failed',
                description: 'Could not search for hostels',
                variant: 'destructive'
            });
        } finally {
            setSearching(false);
        }
    };

    const handleSelectHostel = (hostelId: string, hostelName: string) => {
        setSelectedHostel(hostelId);
        
        // Navigate to the role form with hostel context
        navigate(returnPath, {
            state: {
                hostelId,
                hostelName,
                role
            }
        });
    };

    const handleCreateNew = () => {
        if (!newHostelName.trim()) {
            toast({
                title: 'Hostel Name Required',
                description: 'Please enter a name for your hostel',
                variant: 'destructive'
            });
            return;
        }

        // Navigate to role form with "new hostel" flag
        navigate(returnPath, {
            state: {
                isCreatingNew: true,
                newHostelName: newHostelName.toUpperCase(),
                role
            }
        });
    };

    const handleQuickSelect = (name: string) => {
        setSearchTerm(name);
        setTimeout(() => searchHostels(), 100);
    };

    return (
        <div className="min-h-screen bg-gradient-to-b from-slate-950 to-[#0A1929] text-white">
            <Navbar />
            
            <main className="max-w-4xl mx-auto pt-32 pb-20 px-4">
                <div className="text-center mb-12">
                    <Badge className="bg-gold-500/20 text-gold-400 border-gold-500/30 mb-4 px-4 py-2">
                        <Building2 className="h-3 w-3 mr-2" />
                        {role?.toUpperCase() || 'RESIDENT'} REGISTRATION
                    </Badge>
                    <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-4">
                        Find Your{' '}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-gold-600">
                            Hostel
                        </span>
                    </h1>
                    <p className="text-gray-400 max-w-2xl mx-auto">
                        Search by name or select from popular hostels below.
                        Don't see yours? Create a new one.
                    </p>
                </div>

                {/* Search Section */}
                <Card className="bg-slate-900/50 border-slate-800 mb-8">
                    <CardContent className="p-6">
                        <div className="flex gap-3">
                            <div className="flex-1 relative">
                                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-500" />
                                <Input
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    onKeyDown={(e) => e.key === 'Enter' && searchHostels()}
                                    placeholder="Search by hostel name..."
                                    className="pl-10 bg-slate-800 border-slate-700 text-white"
                                />
                            </div>
                            <Button
                                onClick={searchHostels}
                                disabled={searching || !searchTerm.trim()}
                                className="bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-slate-900 font-bold"
                            >
                                {searching ? (
                                    <Loader2 className="h-4 w-4 animate-spin" />
                                ) : (
                                    'Search'
                                )}
                            </Button>
                        </div>
                    </CardContent>
                </Card>

                {/* Popular Hostels */}
                <div className="mb-8">
                    <h2 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-gold-500" />
                        POPULAR HOSTELS
                    </h2>
                    <div className="flex flex-wrap gap-2">
                        {POPULAR_HOSTELS.map((name) => (
                            <button
                                key={name}
                                onClick={() => handleQuickSelect(name)}
                                className="px-4 py-2 bg-slate-800/50 hover:bg-slate-800 border border-slate-700 rounded-lg text-xs font-medium text-gray-300 hover:text-white transition-colors"
                            >
                                {name}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Search Results */}
                {hostels.length > 0 && (
                    <div className="space-y-4 mb-8">
                        <h2 className="text-sm font-bold text-white flex items-center gap-2">
                            <Building2 className="h-4 w-4 text-gold-500" />
                            SEARCH RESULTS
                        </h2>
                        <div className="grid grid-cols-1 gap-3">
                            {hostels.map((hostel) => (
                                <Card
                                    key={hostel.id}
                                    className={`bg-slate-800/30 border-2 cursor-pointer transition-all hover:border-gold-500/50 ${
                                        selectedHostel === hostel.id ? 'border-gold-500' : 'border-slate-700'
                                    }`}
                                    onClick={() => handleSelectHostel(hostel.id, hostel.name)}
                                >
                                    <CardContent className="p-4">
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <h3 className="font-bold text-white">{hostel.name}</h3>
                                                <p className="text-sm text-gray-500">
                                                    {hostel.address?.community || 'Unknown location'}
                                                </p>
                                                <div className="flex items-center gap-3 mt-2">
                                                    <Badge variant="outline" className="text-[10px]">
                                                        {hostel.current_signups_count || 0} members
                                                    </Badge>
                                                    {hostel.champion_uid && (
                                                        <Badge className="bg-gold-500/20 text-gold-400 text-[10px]">
                                                            Active Campaign
                                                        </Badge>
                                                    )}
                                                </div>
                                            </div>
                                            {selectedHostel === hostel.id && (
                                                <div className="w-6 h-6 rounded-full bg-gold-500 flex items-center justify-center">
                                                    <Check className="h-4 w-4 text-slate-900" />
                                                </div>
                                            )}
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </div>
                )}

                {/* Create New Hostel */}
                {!selectedHostel && (
                    <Card className="bg-slate-900/50 border border-dashed border-slate-700 hover:border-gold-500/30 transition-colors">
                        <CardContent className="p-6">
                            <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
                                <div className="p-3 rounded-full bg-gold-500/20">
                                    <Plus className="h-6 w-6 text-gold-500" />
                                </div>
                                <div className="flex-1">
                                    <h3 className="font-bold text-white mb-1">Don't see your hostel?</h3>
                                    <p className="text-sm text-gray-500 mb-3">
                                        Create a new one and be the first to start a campaign.
                                    </p>
                                    <div className="flex gap-3">
                                        <Input
                                            value={newHostelName}
                                            onChange={(e) => setNewHostelName(e.target.value)}
                                            placeholder="Enter hostel name"
                                            className="bg-slate-800 border-slate-700 text-white max-w-xs"
                                        />
                                        <Button
                                            onClick={handleCreateNew}
                                            disabled={!newHostelName.trim()}
                                            className="bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-slate-900 font-bold"
                                        >
                                            Create New
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                )}

                {/* Back Button */}
                <div className="mt-8 text-center">
                    <Button
                        variant="ghost"
                        onClick={() => navigate('/onboarding')}
                        className="text-gray-400 hover:text-white"
                    >
                        ← Back to Role Selection
                    </Button>
                </div>
            </main>
        </div>
    );
}