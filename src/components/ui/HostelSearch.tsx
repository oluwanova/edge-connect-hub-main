import React, { useState, useEffect, useMemo } from 'react';
import { Search, MapPin, Zap, CheckCircle, Send, Loader2, Users, Map, School } from 'lucide-react';
import { useGeolocate } from '@/hooks/use-geolocate';
import { findOrCreateHostel, joinExistingHostel, searchHostels } from '@/lib/hostel-service'; // Corrected imports
import { useToast } from '@/hooks/use-toast';
import { useAuthContext } from '@/hooks/use-auth';
import { HostelData, UserProfile } from '@/lib/firebase';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'; // Added Select components
import { useNavigate } from 'react-router-dom';

// --- Mock/Placeholder Data ---
const MOCK_SCHOOLS = [
    { id: 'UNILAG', name: 'University of Lagos (UNILAG)' },
    { id: 'BABCOCK', name: 'Babcock University' },
    { id: 'UI', name: 'University of Ibadan (UI)' },
    { id: 'OAU', name: 'Obafemi Awolowo University (OAU)' },
    { id: 'ABU', name: 'Ahmadu Bello University (ABU)' },
    { id: 'LAUTECH', name: 'LAUTECH' },
    { id: 'UNN', name: 'University of Nigeria, Nsukka (UNN)' },
    { id: 'OTHER', name: 'Other / Private Residence' },
];

// --- Helper Components ---
const HostelCard: React.FC<{ hostel: HostelData, userProfile: UserProfile, onJoin: (id: string) => Promise<void>, isLoading: boolean }> = ({ hostel, userProfile, onJoin, isLoading }) => {
    const progress = (hostel.current_signups_count / hostel.target_signups) * 100;

    let statusColor = 'bg-red-600';
    let statusLabel = 'AWARENESS';
    if (progress >= 100) { statusColor = 'bg-green-500'; statusLabel = 'READY FOR INSTALL'; }
    else if (progress >= 50) { statusColor = 'bg-yellow-500'; statusLabel = 'MOMENTUM'; }

    const isCaptain = userProfile.is_champion && userProfile.hostel_id === hostel.id;
    const isMember = userProfile.hostel_id === hostel.id;

    return (
        <Card className="bg-blue-900 border-gray-700 hover:border-gold-500 transition-all">
            <CardHeader className="p-4 pb-0">
                <CardTitle className="text-xl text-gold-500 truncate">{hostel.name}</CardTitle>
                <p className="text-xs text-gray-400">{hostel.school_id}</p>
            </CardHeader>
            <CardContent className="p-4 pt-2 space-y-3">
                <div className="flex items-center justify-between">
                    <Badge style={{ backgroundColor: statusColor }} className="text-xs text-white">{statusLabel}</Badge>
                    <span className="text-sm font-bold text-white">{hostel.current_signups_count}/{hostel.target_signups}</span>
                </div>
                <Progress value={progress} className="h-2 bg-gray-700" indicatorClassName={progress >= 100 ? 'bg-green-500' : 'bg-gold-500'} />

                {isCaptain && <p className="text-xs text-green-400 font-semibold">You are the Campaign Champion!</p>}
                {isMember && !isCaptain && <p className="text-xs text-gold-400 font-semibold">You are already a member!</p>}

                {!isMember && !isCaptain && (
                    <Button
                        onClick={() => onJoin(hostel.id)}
                        disabled={isLoading || progress >= 100}
                        className="w-full bg-gold-500 hover:bg-gold-600 text-black font-bold"
                    >
                        {isLoading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Users className="w-4 h-4 mr-2" />}
                        {progress >= 100 ? 'Installed' : 'Join Campaign'}
                    </Button>
                )}
                {isMember && progress < 100 && (
                    <Button variant="outline" className="w-full border-gray-500 text-gray-500 bg-blue-950" disabled>
                        Wait for Target
                    </Button>
                )}
            </CardContent>
        </Card>
    );
};


// --- MAIN COMPONENT ---
const HostelSearch: React.FC = () => {
    const { profile, user } = useAuthContext();
    const { toast } = useToast();
    const navigate = useNavigate();

    const [searchTerm, setSearchTerm] = useState('');
    const [schoolFilter, setSchoolFilter] = useState(profile?.role === 'tenant' ? 'UNILAG' : '');
    const [results, setResults] = useState<HostelData[]>([]);
    const [isSearching, setIsSearching] = useState(false);
    const { location, error, isLoading: isLocating, getCurrentLocation } = useGeolocate();

    // --- Location Effect/Handler ---
    useEffect(() => {
        if (location) {
            console.log("User Location Found:", location);
        }
    }, [location]);

    // --- Core Logic: Search, Join, Create ---
    const handleSearch = async () => {
        if (!schoolFilter && !searchTerm) {
            toast({ title: "Error", description: "Please select a school or enter a search term.", variant: "destructive" });
            return;
        }
        setIsSearching(true);
        try {
            // In a real app, we'd query by location first, but here we rely on school filter
            const foundHostels = await searchHostels(schoolFilter);
            setResults(foundHostels.filter(h => h.name.toUpperCase().includes(searchTerm.toUpperCase()) || h.normalizedName.includes(searchTerm.toUpperCase())));
        } catch (e) {
            toast({ title: "Search Error", description: (e as Error).message, variant: "destructive" });
        } finally {
            setIsSearching(false);
        }
    };

    const handleJoin = async (hostelId: string) => {
        if (!profile || !user) return;

        setIsSearching(true); // Disable buttons while joining
        try {
            await joinExistingHostel(hostelId, profile);
            toast({ title: "Joined Successfully", description: "You are now part of this campaign! Redirecting to your dashboard...", variant: "default" });
            window.location.reload(); // Simple reload to pick up new profile state from AuthContext
        } catch (e) {
            toast({ title: "Join Failed", description: (e as Error).message, variant: "destructive" });
        } finally {
            setIsSearching(false);
        }
    };

    const handleCreateCampaign = async () => {
        if (!profile || !user) return;

        const inputName = searchTerm.trim();
        if (!inputName || !schoolFilter) {
            toast({ title: "Error", description: "Hostel Name and School must be selected to create a new campaign.", variant: "destructive" });
            return;
        }

        setIsSearching(true);
        try {
            const { hostelId, isNew } = await findOrCreateHostel(
                user.uid,
                profile,
                inputName,
                { lat: location?.latitude || 6.5244, lng: location?.longitude || 3.3792 },
                schoolFilter
            );

            toast({
                title: isNew ? "Campaign Created!" : "Joined Existing Campaign",
                description: `Redirecting to the dashboard for ${inputName}...`,
                variant: "success"
            });

            // Redirect to the newly created/joined hostel dashboard
            navigate(`/hostel/${hostelId}/dashboard`);

        } catch (e) {
            toast({ title: "Creation Failed", description: (e as Error).message, variant: "destructive" });
        } finally {
            setIsSearching(false);
        }
    };

    // --- UI RENDER LOGIC ---
    const showCreateButton = searchTerm && schoolFilter && !results.some(r => r.normalizedName === normalizeName(searchTerm));

    return (
        <div className="p-4 lg:p-8">
            <Card className="bg-blue-900 border-gold-500 shadow-2xl">
                <CardHeader>
                    <CardTitle className="text-3xl text-gold-500">
                        Locate Your Hostel Campaign
                    </CardTitle>
                    <p className="text-sm text-gray-400">Find your building below or start a new campaign to become the Champion.</p>
                </CardHeader>
                <CardContent className="space-y-6">

                    {/* 1. Location & Search Controls */}
                    <div className='flex flex-col gap-4'>
                        <div className="flex gap-2">
                            <Select onValueChange={setSchoolFilter} value={schoolFilter || undefined}>
                                <SelectTrigger className="w-1/3 bg-blue-800 border-gray-700 text-white">
                                    <School className="w-4 h-4 mr-2 text-gold-500" />
                                    <SelectValue placeholder="Select School" />
                                </SelectTrigger>
                                <SelectContent className="bg-blue-900 border-gray-700 text-white">
                                    {MOCK_SCHOOLS.map(s => <SelectItem key={s.id} value={s.id}>{s.name}</SelectItem>)}
                                </SelectContent>
                            </Select>

                            <div className="relative flex-grow">
                                <Input
                                    placeholder="Search Hostel Name (e.g., Fagunwa Hall)"
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="bg-blue-800 border-gray-700 text-white focus:border-gold-500 pl-10"
                                />
                                <Search className='absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gold-500' />
                            </div>
                            <Button onClick={handleSearch} disabled={isSearching || !schoolFilter}>
                                {isSearching ? <Loader2 className='w-4 h-4 animate-spin' /> : 'Search'}
                            </Button>
                        </div>

                        <Button
                            onClick={getCurrentLocation}
                            disabled={isLocating}
                            variant="outline"
                            className="w-full border-gold-500 text-gold-500 hover:bg-gold-900/30"
                        >
                            <MapPin className='w-4 h-4 mr-2' />
                            {isLocating ? "Locating..." : location ? "Location Detected" : "Use My Current GPS Location"}
                        </Button>
                    </div>

                    {/* 2. Results / Action */}
                    {results.length > 0 && (
                        <div className="space-y-4">
                            <h3 className="text-xl font-semibold border-b border-gray-700 pb-2">
                                Found Hostels in {schoolFilter}
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {results.map(hostel => (
                                    <HostelCard
                                        key={hostel.id}
                                        hostel={hostel}
                                        userProfile={profile!}
                                        onJoin={handleJoin}
                                        isLoading={isSearching}
                                    />
                                ))}
                            </div>
                        </div>
                    )}

                    {/* 3. Create New Hostel Button */}
                    {showCreateButton && (
                        <div className='border-t border-dashed border-red-500 pt-4'>
                            <Button
                                onClick={handleCreateCampaign}
                                className="w-full bg-red-600 hover:bg-red-700 text-white text-lg"
                                disabled={isSearching}
                            >
                                <Zap className="w-5 h-5 mr-2" />
                                START NEW CAMPAIGN for "{searchTerm.toUpperCase()}"
                            </Button>
                        </div>
                    )}

                    {results.length === 0 && !isSearching && searchTerm && (
                        <div className='text-center p-6 border border-dashed border-gray-600 rounded-lg'>
                            <p className='text-lg mb-3'>No Campaign found for "{searchTerm.toUpperCase()}".</p>
                            <Button
                                onClick={handleCreateCampaign}
                                className="bg-red-600 hover:bg-red-700 text-white font-bold"
                                disabled={isSearching || !schoolFilter}
                            >
                                <Zap className="w-4 h-4 mr-2" /> Start The First Campaign Here!
                            </Button>
                        </div>
                    )}

                </CardContent>
            </Card>
        </div>
    );
};

export default HostelSearch;