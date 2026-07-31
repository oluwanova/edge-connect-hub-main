// src/dashboards/admin/components/LocationAnalytics.tsx
import React, { useState, useEffect } from 'react';
import { useAuth } from '@/features/auth/AuthContext';
import { hostelService } from '@/features/hostels/services/hostelService';
import { userService } from '@/features/users/services/userService';
import {
    Building2,
    Users,
    School,
    MapPin,
    ChevronRight,
    ChevronDown,
    Globe,
    Flag,
    Map,
    Home,
    Eye,
    Crown,
    Key,
    ClipboardCheck,
    Loader2,
    BarChart3,
    TrendingUp,
    Download,
    Filter,
    Search
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/hooks/use-toast';
import { Progress } from '@/components/ui/progress';

// ============================================================
// TYPES
// ============================================================
interface LocationStats {
    name: string;
    totalHostels: number;
    totalTenants: number;
    totalChampions: number;
    totalLandlords: number;
    totalCaretakers: number;
    entities: any[];
    children: { [key: string]: LocationStats };
}

interface SchoolStats {
    name: string;
    totalHostels: number;
    totalTenants: number;
    state: string;
    lga: string;
    entities: any[];
}

// ============================================================
// LOCATION ANALYTICS COMPONENT
// ============================================================
export const LocationAnalytics = () => {
    const { isAdmin } = useAuth();
    const { toast } = useToast();

    const [loading, setLoading] = useState(true);
    const [countryData, setCountryData] = useState<LocationStats>({
        name: 'Nigeria',
        totalHostels: 0,
        totalTenants: 0,
        totalChampions: 0,
        totalLandlords: 0,
        totalCaretakers: 0,
        entities: [],
        children: {}
    });

    const [schoolData, setSchoolData] = useState<SchoolStats[]>([]);
    const [expandedStates, setExpandedStates] = useState<Set<string>>(new Set());
    const [expandedLGAs, setExpandedLGAs] = useState<Set<string>>(new Set());
    const [expandedCommunities, setExpandedCommunities] = useState<Set<string>>(new Set());

    const [selectedView, setSelectedView] = useState<'tree' | 'schools'>('tree');
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedEntity, setSelectedEntity] = useState<any>(null);
    const [showEntityModal, setShowEntityModal] = useState(false);

    // ============================================================
    // LOAD DATA - FIXED (removed Map constructor)
    // ============================================================
    useEffect(() => {
        if (isAdmin) {
            loadData();
        }
    }, [isAdmin]);

    const loadData = async () => {
        setLoading(true);
        try {
            // Get all hostels
            const allHostels = await hostelService.getAllHostels();

            // Get all users
            const allUsers = await userService.getAllUsers();

            // Process location hierarchy - using plain objects instead of Map
            const stats: LocationStats = {
                name: 'Nigeria',
                totalHostels: 0,
                totalTenants: 0,
                totalChampions: 0,
                totalLandlords: 0,
                totalCaretakers: 0,
                entities: [],
                children: {}
            };

            const schoolsArray: SchoolStats[] = [];
            const schoolMap: { [key: string]: SchoolStats } = {};

            // Process each hostel
            for (const hostel of allHostels) {
                const address = hostel.address || {};
                const state = address.state || 'Unknown';
                const lga = address.lga || 'Unknown';
                const community = address.community || 'Unknown';
                const school = hostel.school_id || 'Unknown';

                // Initialize state if needed
                if (!stats.children[state]) {
                    stats.children[state] = {
                        name: state,
                        totalHostels: 0,
                        totalTenants: 0,
                        totalChampions: 0,
                        totalLandlords: 0,
                        totalCaretakers: 0,
                        entities: [],
                        children: {}
                    };
                }

                // Initialize LGA if needed
                if (!stats.children[state].children[lga]) {
                    stats.children[state].children[lga] = {
                        name: lga,
                        totalHostels: 0,
                        totalTenants: 0,
                        totalChampions: 0,
                        totalLandlords: 0,
                        totalCaretakers: 0,
                        entities: [],
                        children: {}
                    };
                }

                // Initialize community if needed
                if (!stats.children[state].children[lga].children[community]) {
                    stats.children[state].children[lga].children[community] = {
                        name: community,
                        totalHostels: 0,
                        totalTenants: 0,
                        totalChampions: 0,
                        totalLandlords: 0,
                        totalCaretakers: 0,
                        entities: [],
                        children: {}
                    };
                }

                // Update counts
                stats.totalHostels++;
                stats.children[state].totalHostels++;
                stats.children[state].children[lga].totalHostels++;
                stats.children[state].children[lga].children[community].totalHostels++;

                // Add hostel to entities
                stats.children[state].children[lga].children[community].entities.push({
                    type: 'hostel',
                    id: hostel.id,
                    name: hostel.name,
                    data: hostel
                });

                // Get tenants for this hostel
                const members = await hostelService.getMembers(hostel.id);
                const tenants = members.filter(m => !m.is_champion && m.role !== 'landlord' && !m.is_manager);
                const champions = members.filter(m => m.is_champion);
                const landlords = members.filter(m => m.role === 'landlord' || hostel.landlord_id === m.uid);
                const caretakers = members.filter(m => m.is_manager || m.role === 'caretaker');

                // Update tenant counts
                stats.totalTenants += tenants.length;
                stats.children[state].totalTenants += tenants.length;
                stats.children[state].children[lga].totalTenants += tenants.length;
                stats.children[state].children[lga].children[community].totalTenants += tenants.length;

                // Update champion counts
                stats.totalChampions += champions.length;
                stats.children[state].totalChampions += champions.length;
                stats.children[state].children[lga].totalChampions += champions.length;
                stats.children[state].children[lga].children[community].totalChampions += champions.length;

                // Update landlord counts
                stats.totalLandlords += landlords.length;
                stats.children[state].totalLandlords += landlords.length;
                stats.children[state].children[lga].totalLandlords += landlords.length;
                stats.children[state].children[lga].children[community].totalLandlords += landlords.length;

                // Update caretaker counts
                stats.totalCaretakers += caretakers.length;
                stats.children[state].totalCaretakers += caretakers.length;
                stats.children[state].children[lga].totalCaretakers += caretakers.length;
                stats.children[state].children[lga].children[community].totalCaretakers += caretakers.length;

                // Add tenants to entities
                tenants.forEach(t => {
                    stats.children[state].children[lga].children[community].entities.push({
                        type: 'tenant',
                        id: t.uid,
                        name: t.fullName,
                        data: t
                    });
                });

                // Add champions to entities
                champions.forEach(c => {
                    stats.children[state].children[lga].children[community].entities.push({
                        type: 'champion',
                        id: c.uid,
                        name: c.fullName,
                        data: c
                    });
                });

                // Add landlords to entities
                landlords.forEach(l => {
                    stats.children[state].children[lga].children[community].entities.push({
                        type: 'landlord',
                        id: l.uid,
                        name: l.fullName,
                        data: l
                    });
                });

                // Add caretakers to entities
                caretakers.forEach(c => {
                    stats.children[state].children[lga].children[community].entities.push({
                        type: 'caretaker',
                        id: c.uid,
                        name: c.fullName,
                        data: c
                    });
                });

                // School stats - using object instead of Map
                const schoolKey = `${school}|${state}|${lga}`;
                if (!schoolMap[schoolKey]) {
                    schoolMap[schoolKey] = {
                        name: school,
                        totalHostels: 0,
                        totalTenants: 0,
                        state,
                        lga,
                        entities: []
                    };
                    schoolsArray.push(schoolMap[schoolKey]);
                }

                schoolMap[schoolKey].totalHostels++;
                schoolMap[schoolKey].totalTenants += tenants.length;
                schoolMap[schoolKey].entities.push({
                    type: 'hostel',
                    id: hostel.id,
                    name: hostel.name,
                    data: hostel
                });
            }

            setCountryData(stats);
            setSchoolData(schoolsArray.sort((a, b) => b.totalTenants - a.totalTenants));

        } catch (error) {
            console.error('Error loading location data:', error);
            toast({
                title: 'Error',
                description: 'Failed to load location analytics',
                variant: 'destructive'
            });
        } finally {
            setLoading(false);
        }
    };

    // ============================================================
    // ENTITY MODAL
    // ============================================================
    // ============================================================
    // ENTITY MODAL - SHOWS ACTUAL PEOPLE/ITEMS, NOT STATS
    // ============================================================
    const EntityModal = ({ entity, onClose }: { entity: any; onClose: () => void }) => {
        if (!entity) return null;

        const renderHostelDetails = (data: any) => (
            <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                    <div className="bg-slate-800/30 p-3 rounded-lg col-span-2">
                        <p className="text-xs text-gray-500">Hostel Name</p>
                        <p className="text-lg font-bold text-white">{data.name}</p>
                    </div>
                    <div className="bg-slate-800/30 p-3 rounded-lg">
                        <p className="text-xs text-gray-500">Status</p>
                        <p className="text-sm font-bold text-emerald-400">{data.status || 'ACTIVE'}</p>
                    </div>
                    <div className="bg-slate-800/30 p-3 rounded-lg">
                        <p className="text-xs text-gray-500">School</p>
                        <p className="text-sm text-white">{data.school_id || 'Not specified'}</p>
                    </div>
                    <div className="bg-slate-800/30 p-3 rounded-lg col-span-2">
                        <p className="text-xs text-gray-500">Address</p>
                        <p className="text-sm text-white">
                            {data.address?.houseName || data.name}, {data.address?.streetName ? data.address.streetName + ', ' : ''}
                            {data.address?.community}, {data.address?.state}, {data.address?.country}
                        </p>
                    </div>
                    <div className="bg-slate-800/30 p-3 rounded-lg">
                        <p className="text-xs text-gray-500">Total Rooms</p>
                        <p className="text-sm font-bold text-white">{data.total_rooms || 0}</p>
                    </div>
                    <div className="bg-slate-800/30 p-3 rounded-lg">
                        <p className="text-xs text-gray-500">Current Residents</p>
                        <p className="text-sm font-bold text-blue-400">{data.current_signups_count || 0}</p>
                    </div>
                </div>

                {/* Show actual people associated with this hostel */}
                {entity.entities && entity.entities.filter((e: any) => e.type !== 'hostel').length > 0 && (
                    <div className="mt-4">
                        <h4 className="text-sm font-bold text-white mb-3">People in this Hostel</h4>
                        <div className="space-y-2">
                            {entity.entities
                                .filter((e: any) => e.type !== 'hostel')
                                .map((person: any, idx: number) => (
                                    <div key={idx} className="bg-slate-800/30 p-3 rounded-lg flex items-center gap-3">
                                        {person.type === 'tenant' && <Users className="h-4 w-4 text-green-400" />}
                                        {person.type === 'champion' && <Crown className="h-4 w-4 text-amber-400" />}
                                        {person.type === 'landlord' && <Key className="h-4 w-4 text-purple-400" />}
                                        {person.type === 'caretaker' && <ClipboardCheck className="h-4 w-4 text-emerald-400" />}
                                        <div className="flex-1">
                                            <p className="text-sm font-medium text-white">{person.name}</p>
                                            <p className="text-xs text-gray-500">
                                                {person.type} • {person.data?.email || 'No email'} • {person.data?.phoneNumber || person.data?.phone || 'No phone'}
                                            </p>
                                        </div>
                                        <Badge className={
                                            person.type === 'tenant' ? 'bg-green-500/20 text-green-400' :
                                                person.type === 'champion' ? 'bg-amber-500/20 text-amber-400' :
                                                    person.type === 'landlord' ? 'bg-purple-500/20 text-purple-400' :
                                                        'bg-emerald-500/20 text-emerald-400'
                                        }>
                                            {person.type}
                                        </Badge>
                                    </div>
                                ))}
                        </div>
                    </div>
                )}
            </div>
        );

        const renderTenantDetails = (data: any) => (
            <div className="space-y-4">
                <div className="bg-slate-800/30 p-4 rounded-lg">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-green-500/20 to-emerald-500/20 flex items-center justify-center">
                            <Users className="h-6 w-6 text-green-400" />
                        </div>
                        <div>
                            <p className="text-lg font-bold text-white">{data.fullName || data.full_name}</p>
                            <p className="text-sm text-gray-500">Tenant</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                        <div className="bg-slate-900/30 p-2 rounded-lg">
                            <p className="text-xs text-gray-500">Email</p>
                            <p className="text-sm text-blue-400">{data.email}</p>
                        </div>
                        <div className="bg-slate-900/30 p-2 rounded-lg">
                            <p className="text-xs text-gray-500">Phone</p>
                            <p className="text-sm text-white">{data.phoneNumber || data.phone || 'Not provided'}</p>
                        </div>
                        <div className="bg-slate-900/30 p-2 rounded-lg">
                            <p className="text-xs text-gray-500">Room</p>
                            <p className="text-sm font-bold text-gold-500">{data.room || data.current_room_number || 'Not assigned'}</p>
                        </div>
                        <div className="bg-slate-900/30 p-2 rounded-lg">
                            <p className="text-xs text-gray-500">Status</p>
                            <Badge className={data.questionnaire_completed ? 'bg-emerald-500/20 text-emerald-400' : 'bg-amber-500/20 text-amber-400'}>
                                {data.questionnaire_completed ? 'Verified' : 'Pending'}
                            </Badge>
                        </div>
                    </div>
                </div>
            </div>
        );

        const renderCaretakerDetails = (data: any) => (
            <div className="space-y-4">
                <div className="bg-slate-800/30 p-4 rounded-lg">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-emerald-500/20 to-green-500/20 flex items-center justify-center">
                            <ClipboardCheck className="h-6 w-6 text-emerald-400" />
                        </div>
                        <div>
                            <p className="text-lg font-bold text-white">{data.fullName || data.full_name}</p>
                            <p className="text-sm text-gray-500">Caretaker</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                        <div className="bg-slate-900/30 p-2 rounded-lg">
                            <p className="text-xs text-gray-500">Email</p>
                            <p className="text-sm text-blue-400">{data.email}</p>
                        </div>
                        <div className="bg-slate-900/30 p-2 rounded-lg">
                            <p className="text-xs text-gray-500">Phone</p>
                            <p className="text-sm text-white">{data.phoneNumber || data.phone || 'Not provided'}</p>
                        </div>
                    </div>
                </div>
            </div>
        );

        const renderChampionDetails = (data: any) => (
            <div className="space-y-4">
                <div className="bg-slate-800/30 p-4 rounded-lg">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-500/20 to-yellow-500/20 flex items-center justify-center">
                            <Crown className="h-6 w-6 text-amber-400" />
                        </div>
                        <div>
                            <p className="text-lg font-bold text-white">{data.fullName || data.full_name}</p>
                            <p className="text-sm text-gray-500">Champion</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                        <div className="bg-slate-900/30 p-2 rounded-lg">
                            <p className="text-xs text-gray-500">Email</p>
                            <p className="text-sm text-blue-400">{data.email}</p>
                        </div>
                        <div className="bg-slate-900/30 p-2 rounded-lg">
                            <p className="text-xs text-gray-500">Phone</p>
                            <p className="text-sm text-white">{data.phoneNumber || data.phone || 'Not provided'}</p>
                        </div>
                    </div>
                </div>
            </div>
        );

        const renderLandlordDetails = (data: any) => (
            <div className="space-y-4">
                <div className="bg-slate-800/30 p-4 rounded-lg">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500/20 to-indigo-500/20 flex items-center justify-center">
                            <Key className="h-6 w-6 text-purple-400" />
                        </div>
                        <div>
                            <p className="text-lg font-bold text-white">{data.fullName || data.full_name}</p>
                            <p className="text-sm text-gray-500">Landlord</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                        <div className="bg-slate-900/30 p-2 rounded-lg">
                            <p className="text-xs text-gray-500">Email</p>
                            <p className="text-sm text-blue-400">{data.email}</p>
                        </div>
                        <div className="bg-slate-900/30 p-2 rounded-lg">
                            <p className="text-xs text-gray-500">Phone</p>
                            <p className="text-sm text-white">{data.phoneNumber || data.phone || 'Not provided'}</p>
                        </div>
                    </div>
                </div>
            </div>
        );

        const renderLocationDetails = (entity: any) => (
            <div className="space-y-4">
                <div className="bg-slate-800/30 p-4 rounded-lg">
                    <h3 className="text-lg font-bold text-white mb-3">{entity.name}</h3>
                    <p className="text-sm text-gray-500 mb-4 capitalize">{entity.level}</p>

                    {/* Show all entities in this location */}
                    {entity.stats?.entities && entity.stats.entities.length > 0 ? (
                        <div className="space-y-3">
                            <p className="text-sm font-medium text-white">Entities in this location:</p>
                            {entity.stats.entities.map((item: any, idx: number) => (
                                <div key={idx} className="bg-slate-900/30 p-3 rounded-lg flex items-center gap-3">
                                    {item.type === 'hostel' && <Building2 className="h-4 w-4 text-blue-400" />}
                                    {item.type === 'tenant' && <Users className="h-4 w-4 text-green-400" />}
                                    {item.type === 'champion' && <Crown className="h-4 w-4 text-amber-400" />}
                                    {item.type === 'landlord' && <Key className="h-4 w-4 text-purple-400" />}
                                    {item.type === 'caretaker' && <ClipboardCheck className="h-4 w-4 text-emerald-400" />}
                                    <div className="flex-1">
                                        <p className="text-sm font-medium text-white">{item.name}</p>
                                        <p className="text-xs text-gray-500 capitalize">{item.type}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="text-sm text-gray-500">No entities found in this location</p>
                    )}
                </div>
            </div>
        );

        const renderSchoolDetails = (data: any) => (
            <div className="space-y-4">
                <div className="bg-slate-800/30 p-4 rounded-lg">
                    <h3 className="text-lg font-bold text-white mb-3">{data.name}</h3>
                    <p className="text-sm text-gray-500 mb-4">{data.state} • {data.lga}</p>

                    {/* Show all hostels in this school */}
                    {data.entities && data.entities.length > 0 ? (
                        <div className="space-y-3">
                            <p className="text-sm font-medium text-white">Hostels in this school:</p>
                            {data.entities.map((hostel: any, idx: number) => (
                                <div key={idx} className="bg-slate-900/30 p-3 rounded-lg flex items-center gap-3">
                                    <Building2 className="h-4 w-4 text-blue-400" />
                                    <div className="flex-1">
                                        <p className="text-sm font-medium text-white">{hostel.name}</p>
                                        <p className="text-xs text-gray-500">Hostel</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="text-sm text-gray-500">No hostels found in this school</p>
                    )}
                </div>
            </div>
        );

        return (
            <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50 backdrop-blur-sm">
                <Card className="w-full max-w-2xl bg-slate-900 border border-slate-800 max-h-[80vh] overflow-y-auto">
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <CardTitle className="text-white flex items-center gap-2">
                                {entity.type === 'hostel' && <Building2 className="h-5 w-5 text-blue-400" />}
                                {entity.type === 'tenant' && <Users className="h-5 w-5 text-green-400" />}
                                {entity.type === 'champion' && <Crown className="h-5 w-5 text-amber-400" />}
                                {entity.type === 'landlord' && <Key className="h-5 w-5 text-purple-400" />}
                                {entity.type === 'caretaker' && <ClipboardCheck className="h-5 w-5 text-emerald-400" />}
                                {entity.type === 'school' && <School className="h-5 w-5 text-gold-500" />}
                                {entity.type === 'location' && <MapPin className="h-5 w-5 text-gold-500" />}
                                <span className="capitalize">{entity.type} Details</span>
                            </CardTitle>
                            <Button variant="ghost" onClick={onClose} className="text-gray-400 hover:text-white">
                                ✕
                            </Button>
                        </div>
                    </CardHeader>
                    <CardContent>
                        {entity.type === 'hostel' && renderHostelDetails(entity.data)}
                        {entity.type === 'tenant' && renderTenantDetails(entity.data)}
                        {entity.type === 'caretaker' && renderCaretakerDetails(entity.data)}
                        {entity.type === 'champion' && renderChampionDetails(entity.data)}
                        {entity.type === 'landlord' && renderLandlordDetails(entity.data)}
                        {entity.type === 'location' && renderLocationDetails(entity)}
                        {entity.type === 'school' && renderSchoolDetails(entity.data)}
                    </CardContent>
                </Card>
            </div>
        );
    };

    // ============================================================
    // RENDER LOCATION TREE
    // ============================================================
    const renderLocationNode = (
        node: LocationStats,
        level: 'country' | 'state' | 'lga' | 'community' = 'country',
        stateName?: string,
        lgaName?: string
    ) => {
        const isExpanded =
            level === 'country' ? true :
                level === 'state' ? expandedStates.has(node.name) :
                    level === 'lga' ? expandedLGAs.has(`${stateName}|${node.name}`) :
                        expandedCommunities.has(`${stateName}|${lgaName}|${node.name}`);

        const toggleExpand = () => {
            if (level === 'state') {
                const newSet = new Set(expandedStates);
                if (newSet.has(node.name)) newSet.delete(node.name);
                else newSet.add(node.name);
                setExpandedStates(newSet);
            } else if (level === 'lga') {
                const key = `${stateName}|${node.name}`;
                const newSet = new Set(expandedLGAs);
                if (newSet.has(key)) newSet.delete(key);
                else newSet.add(key);
                setExpandedLGAs(newSet);
            } else if (level === 'community') {
                const key = `${stateName}|${lgaName}|${node.name}`;
                const newSet = new Set(expandedCommunities);
                if (newSet.has(key)) newSet.delete(key);
                else newSet.add(key);
                setExpandedCommunities(newSet);
            }
        };

        const hasChildren = node.children && Object.keys(node.children).length > 0;

        return (
            <div key={`${level}-${node.name}`} className="mb-2">
                <div
                    className={`flex items-center gap-3 p-3 rounded-lg transition-colors ${level === 'country' ? 'bg-gold-500/10 border border-gold-500/30' :
                        level === 'state' ? 'bg-blue-500/5 border border-blue-500/20' :
                            level === 'lga' ? 'bg-emerald-500/5 border border-emerald-500/20' :
                                'bg-slate-800/30 border border-slate-700'
                        }`}
                >
                    {hasChildren && (
                        <button onClick={toggleExpand} className="p-1 hover:bg-slate-700 rounded">
                            {isExpanded ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                        </button>
                    )}

                    {level === 'country' && <Globe className="h-5 w-5 text-gold-500" />}
                    {level === 'state' && <Flag className="h-5 w-5 text-blue-400" />}
                    {level === 'lga' && <Map className="h-5 w-5 text-emerald-400" />}
                    {level === 'community' && <Home className="h-5 w-5 text-purple-400" />}

                    <div className="flex-1">
                        <div className="flex items-center gap-2">
                            <span className="font-bold text-white">{node.name}</span>
                            {node.totalHostels > 0 && (
                                <Badge className="bg-gold-500/20 text-gold-400">
                                    {node.totalHostels} hostels
                                </Badge>
                            )}
                            {node.totalTenants > 0 && (
                                <Badge className="bg-blue-500/20 text-blue-400">
                                    {node.totalTenants} tenants
                                </Badge>
                            )}
                        </div>
                    </div>

                    {node.entities.length > 0 && (
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => {
                                setSelectedEntity({
                                    type: 'location',
                                    name: node.name,
                                    level,
                                    stats: node,
                                    data: node
                                });
                                setShowEntityModal(true);
                            }}
                            className="text-gray-400 hover:text-white"
                        >
                            <Eye className="h-4 w-4 mr-2" /> View Details
                        </Button>
                    )}
                </div>

                {isExpanded && hasChildren && (
                    <div className="ml-8 mt-2 space-y-2">
                        {Object.values(node.children).map(child =>
                            renderLocationNode(child,
                                level === 'country' ? 'state' :
                                    level === 'state' ? 'lga' : 'community',
                                level === 'country' ? node.name : stateName,
                                level === 'state' ? node.name : lgaName
                            )
                        )}

                        {/* Show entities at this level */}
                        {node.entities.length > 0 && (
                            <div className="ml-4 mt-2 space-y-1">
                                {node.entities.map((entity, idx) => (
                                    <div
                                        key={`${entity.type}-${entity.id}-${idx}`}
                                        className="flex items-center gap-2 p-2 bg-slate-800/20 rounded-lg cursor-pointer hover:bg-slate-800/40"
                                        onClick={() => {
                                            setSelectedEntity(entity);
                                            setShowEntityModal(true);
                                        }}
                                    >
                                        {entity.type === 'hostel' && <Building2 className="h-4 w-4 text-blue-400" />}
                                        {entity.type === 'tenant' && <Users className="h-4 w-4 text-green-400" />}
                                        {entity.type === 'champion' && <Crown className="h-4 w-4 text-amber-400" />}
                                        {entity.type === 'landlord' && <Key className="h-4 w-4 text-purple-400" />}
                                        {entity.type === 'caretaker' && <ClipboardCheck className="h-4 w-4 text-emerald-400" />}
                                        <span className="text-sm text-gray-300">{entity.name}</span>
                                        <Badge className="ml-auto text-[8px]">
                                            {entity.type}
                                        </Badge>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}
            </div>
        );
    };

    // ============================================================
    // RENDER SCHOOL LIST
    // ============================================================
    const renderSchools = () => {
        const filtered = schoolData.filter(s =>
            s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            s.state.toLowerCase().includes(searchTerm.toLowerCase()) ||
            s.lga.toLowerCase().includes(searchTerm.toLowerCase())
        );

        if (filtered.length === 0) {
            return (
                <div className="text-center py-12">
                    <School className="h-12 w-12 text-gray-600 mx-auto mb-4" />
                    <p className="text-gray-500">No schools found</p>
                </div>
            );
        }

        return (
            <div className="space-y-3">
                {filtered.map((school, idx) => (
                    <Card key={idx} className="bg-slate-900/50 border-slate-800">
                        <CardContent className="p-4">
                            <div className="flex items-start justify-between">
                                <div>
                                    <div className="flex items-center gap-2 mb-2">
                                        <School className="h-5 w-5 text-gold-500" />
                                        <h3 className="font-bold text-white">{school.name}</h3>
                                    </div>
                                    <p className="text-sm text-gray-500 mb-3">
                                        {school.state} • {school.lga}
                                    </p>
                                    <div className="flex items-center gap-3">
                                        <Badge className="bg-gold-500/20 text-gold-400">
                                            {school.totalHostels} hostels
                                        </Badge>
                                        <Badge className="bg-blue-500/20 text-blue-400">
                                            {school.totalTenants} tenants
                                        </Badge>
                                    </div>
                                </div>
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => {
                                        setSelectedEntity({
                                            type: 'school',
                                            name: school.name,
                                            data: school
                                        });
                                        setShowEntityModal(true);
                                    }}
                                >
                                    <Eye className="h-4 w-4" />
                                </Button>
                            </div>

                            {/* Show hostels in this school */}
                            {school.entities.length > 0 && (
                                <div className="mt-3 pt-3 border-t border-slate-800 space-y-1">
                                    {school.entities.map((hostel, hidx) => (
                                        <div
                                            key={hidx}
                                            className="flex items-center gap-2 p-2 bg-slate-800/20 rounded-lg cursor-pointer hover:bg-slate-800/40"
                                            onClick={() => {
                                                setSelectedEntity(hostel);
                                                setShowEntityModal(true);
                                            }}
                                        >
                                            <Building2 className="h-4 w-4 text-blue-400" />
                                            <span className="text-sm text-gray-300">{hostel.name}</span>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </CardContent>
                    </Card>
                ))}
            </div>
        );
    };

    // ============================================================
    // PERMISSION CHECK
    // ============================================================
    if (!isAdmin) {
        return (
            <Card className="bg-slate-900/50 border-slate-800">
                <CardContent className="p-12 text-center">
                    <div className="text-red-500 mb-4">⚠️</div>
                    <h3 className="text-xl font-bold text-white mb-2">Access Denied</h3>
                    <p className="text-gray-500">Admin privileges required</p>
                </CardContent>
            </Card>
        );
    }

    if (loading) {
        return (
            <Card className="bg-slate-900/50 border-slate-800">
                <CardContent className="p-12 text-center">
                    <Loader2 className="h-8 w-8 text-gold-500 animate-spin mx-auto mb-4" />
                    <p className="text-gray-400">Loading location data...</p>
                </CardContent>
            </Card>
        );
    }

    // Calculate totals for header
    const totalStates = Object.keys(countryData.children).length;
    const totalLGAs = Object.values(countryData.children).reduce(
        (acc, state) => acc + Object.keys(state.children || {}).length, 0
    );

    return (
        <div className="space-y-6">
            {/* Header Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                <Card className="bg-gradient-to-br from-slate-900/50 to-slate-950/50 border-slate-800">
                    <CardContent className="p-4">
                        <div className="flex items-center gap-3">
                            <Globe className="h-8 w-8 text-gold-500" />
                            <div>
                                <p className="text-xs text-gray-400">Country</p>
                                <p className="text-xl font-bold text-white">1</p>
                                <p className="text-xs text-gray-500">Nigeria</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-slate-900/50 to-slate-950/50 border-slate-800">
                    <CardContent className="p-4">
                        <div className="flex items-center gap-3">
                            <Flag className="h-8 w-8 text-blue-400" />
                            <div>
                                <p className="text-xs text-gray-400">States</p>
                                <p className="text-xl font-bold text-white">{totalStates}</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-slate-900/50 to-slate-950/50 border-slate-800">
                    <CardContent className="p-4">
                        <div className="flex items-center gap-3">
                            <Map className="h-8 w-8 text-emerald-400" />
                            <div>
                                <p className="text-xs text-gray-400">LGAs</p>
                                <p className="text-xl font-bold text-white">{totalLGAs}</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-slate-900/50 to-slate-950/50 border-slate-800">
                    <CardContent className="p-4">
                        <div className="flex items-center gap-3">
                            <Building2 className="h-8 w-8 text-purple-400" />
                            <div>
                                <p className="text-xs text-gray-400">Total Hostels</p>
                                <p className="text-xl font-bold text-white">{countryData.totalHostels}</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-slate-900/50 to-slate-950/50 border-slate-800">
                    <CardContent className="p-4">
                        <div className="flex items-center gap-3">
                            <Users className="h-8 w-8 text-pink-400" />
                            <div>
                                <p className="text-xs text-gray-400">Total Tenants</p>
                                <p className="text-xl font-bold text-white">{countryData.totalTenants}</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Main Content */}
            <Card className="bg-slate-900/50 border-slate-800">
                <CardHeader>
                    <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                        <div className="flex items-center gap-2">
                            <BarChart3 className="h-5 w-5 text-gold-500" />
                            <CardTitle className="text-white">Location Analytics</CardTitle>
                        </div>

                        <div className="flex items-center gap-4">
                            <Tabs value={selectedView} onValueChange={(v: any) => setSelectedView(v)}>
                                <TabsList className="bg-slate-800/50 border-slate-700">
                                    <TabsTrigger value="tree">Location Tree</TabsTrigger>
                                    <TabsTrigger value="schools">Schools</TabsTrigger>
                                </TabsList>
                            </Tabs>

                            {selectedView === 'schools' && (
                                <div className="relative">
                                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-500" />
                                    <Input
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                        placeholder="Search schools..."
                                        className="pl-10 bg-slate-800 border-slate-700 text-white w-64"
                                    />
                                </div>
                            )}

                            <Button
                                variant="outline"
                                size="sm"
                                onClick={loadData}
                                className="border-slate-700"
                            >
                                <Loader2 className="h-4 w-4 mr-2" />
                                Refresh
                            </Button>
                        </div>
                    </div>
                </CardHeader>

                <CardContent>
                    {selectedView === 'tree' ? (
                        <div className="space-y-2">
                            {renderLocationNode(countryData)}
                        </div>
                    ) : (
                        renderSchools()
                    )}
                </CardContent>
            </Card>

            {/* Entity Modal */}
            {showEntityModal && selectedEntity && (
                <EntityModal
                    entity={selectedEntity}
                    onClose={() => setShowEntityModal(false)}
                />
            )}
        </div>
    );
};