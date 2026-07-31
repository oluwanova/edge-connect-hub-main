// src/components/questionnaire/HostelFinder.tsx
import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Search, MapPin, Building2, Plus, Check, Loader2, X } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { useToast } from '@/hooks/use-toast';
import { NIGERIAN_INSTITUTIONS, NIGERIAN_STATES } from '@/lib/school-data';
import { getLGAsByState } from '@/lib/location-data';
import { MapLocationPicker } from '@/components/ui/MapLocationPicker';
import { hostelService } from '@/features/hostels/services/hostelService';

const SCHOOLS_LIST = NIGERIAN_INSTITUTIONS.map(inst => inst.name).sort();

const hostelSearchSchema = z.object({
    schoolName: z.string().min(1, "SELECT A SCHOOL"),
    hostelName: z.string().min(2, "ENTER HOSTEL NAME"),
    community: z.string().min(2, "ENTER COMMUNITY"),
    state: z.string().min(1, "SELECT STATE"),
    localGovernment: z.string().min(2, "SELECT LGA"),
    totalRooms: z.string().optional(),
});

type HostelSearchFormData = z.infer<typeof hostelSearchSchema>;

interface HostelFinderProps {
    role: 'tenant' | 'champion' | 'landlord' | 'caretaker';
    onHostelSelect: (hostelId: string | null, isCreatingNew?: boolean, totalRooms?: number) => void;
    onBack: () => void;
}

export function HostelFinder({ role, onHostelSelect, onBack }: HostelFinderProps) {
    const navigate = useNavigate();
    const { toast } = useToast();
    const [searching, setSearching] = useState(false);
    const [existingHostels, setExistingHostels] = useState<any[]>([]);
    const [selectedHostel, setSelectedHostel] = useState<string | null>(null);
    const [availableLGAs, setAvailableLGAs] = useState<string[]>([]);
    const [mapLocation, setMapLocation] = useState<any>(null);
    const [showCreateNew, setShowCreateNew] = useState(false);
    const [totalRooms, setTotalRooms] = useState<string>('');

    const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm<HostelSearchFormData>({
        resolver: zodResolver(hostelSearchSchema),
        defaultValues: {
            state: '',
            localGovernment: ''
        }
    });

    const values = watch();

    // Update LGAs when state changes
    useEffect(() => {
        if (values.state) {
            setAvailableLGAs(getLGAsByState(values.state));
        }
    }, [values.state]);

    // Search for existing hostels when form changes
    useEffect(() => {
        const searchTimeout = setTimeout(async () => {
            if (values.hostelName && values.hostelName.length > 2) {
                setSearching(true);
                try {
                    const results = await hostelService.searchHostels(values.hostelName);
                    setExistingHostels(results);
                } catch (error) {
                    console.error("Search error:", error);
                } finally {
                    setSearching(false);
                }
            }
        }, 1000);

        return () => clearTimeout(searchTimeout);
    }, [values.hostelName]);

    const handleSchoolSelect = (schoolName: string) => {
        setValue('schoolName', schoolName);
        const inst = NIGERIAN_INSTITUTIONS.find(i => i.name === schoolName);
        if (inst) {
            setMapLocation({ lat: inst.lat, lng: inst.lng });
            if (inst.state) setValue('state', inst.state);
        }
    };

    const handleMapChange = (loc: any) => {
        if (loc.lat && loc.lng) {
            setMapLocation({ lat: loc.lat, lng: loc.lng });
        }
        if (loc.community) setValue('community', loc.community.toUpperCase());
        if (loc.state) setValue('state', loc.state);
    };

    // ============================================================
    // HANDLE SEARCH SUBMIT
    // ============================================================
    const handleSearchSubmit = async (data: HostelSearchFormData) => {
        // If we have results and user selects to create new anyway
        if (existingHostels.length > 0 && showCreateNew) {
            // Create new hostel with the entered details
            await handleCreateNewHostel(data);
        } else if (selectedHostel) {
            // Join selected hostel
            onHostelSelect(selectedHostel);
        } else {
            // No existing hostel found, create new
            await handleCreateNewHostel(data);
        }
    };

    // ============================================================
    // CREATE NEW HOSTEL - ACTUALLY CREATE IT BEFORE NAVIGATING
    // ============================================================
    const handleCreateNewHostel = async (data: HostelSearchFormData) => {
        try {
            setSearching(true);

            // Calculate target signups (75% of total rooms)
            const totalRoomsNum = parseInt(totalRooms) || 0;
            const targetSignups = Math.floor(totalRoomsNum * 0.75) || 25;

            // Create the hostel document FIRST
            const newHostelData = {
                name: data.hostelName.toUpperCase(),
                address: {
                    community: data.community?.toUpperCase() || 'NOT SPECIFIED',
                    houseName: data.hostelName.toUpperCase(),
                    streetName: '',
                    houseNumber: '',
                    state: data.state || 'LAGOS',
                    country: 'NIGERIA'
                },
                location_ids: {
                    lga_id: '', // Will be set from map or later
                },
                school_id: data.schoolName?.toUpperCase() || '',
                total_rooms: totalRoomsNum,
                max_capacity: totalRoomsNum * 2,
                target_signups: targetSignups,
                current_signups_count: 1, // First tenant
                status: 'AWARENESS',
                readiness_score: 10,
                planType: 'BASIC',
                created_by: '', // Will be set by hostelService
            };

            const newHostelId = await hostelService.createHostel(newHostelData);

            // Now pass the REAL hostelId to the parent
            onHostelSelect(newHostelId, true, totalRoomsNum);

            toast({
                title: 'Hostel Created!',
                description: 'Your new hostel has been registered. Now complete your registration.',
                variant: 'success'
            });

        } catch (error) {
            console.error('Error creating hostel:', error);
            toast({
                title: 'Error',
                description: 'Failed to create hostel. Please try again.',
                variant: 'destructive'
            });
        } finally {
            setSearching(false);
        }
    };

    const roleLabels = {
        tenant: 'RESIDENT',
        champion: 'CHAMPION',
        landlord: 'PROPERTY OWNER',
        caretaker: 'CARETAKER'
    };

    const roleDescriptions = {
        tenant: 'Join a hostel and get unlimited internet',
        champion: 'Lead the campaign and earn 2-4% commission',
        landlord: 'Register your property and earn 3-5% commission',
        caretaker: 'Manage the building and earn 2-3% commission'
    };

    return (
        <div className="space-y-6">
            {/* Role Badge */}
            <div className="flex justify-center">
                <Badge className="bg-gradient-to-r from-gold-500 to-gold-600 text-black px-4 py-2 text-sm uppercase">
                    Registering as: {roleLabels[role]}
                </Badge>
            </div>

            {/* Role Description */}
            <div className="text-center mb-4">
                <p className="text-sm text-gray-400">{roleDescriptions[role]}</p>
            </div>

            <form onSubmit={handleSubmit(handleSearchSubmit)} className="space-y-6">
                {/* School Selection */}
                <div className="space-y-2">
                    <Label className="text-white font-medium">
                        SELECT SCHOOL <span className="text-red-400">*</span>
                    </Label>
                    <Select onValueChange={handleSchoolSelect} value={values.schoolName}>
                        <SelectTrigger className="bg-slate-800 border-slate-700 text-white">
                            <SelectValue placeholder="SEARCH FOR YOUR SCHOOL" />
                        </SelectTrigger>
                        <SelectContent className="bg-slate-800 border-slate-700 text-white max-h-64">
                            {SCHOOLS_LIST.map(school => (
                                <SelectItem key={school} value={school}>
                                    {school}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                    {errors.schoolName && (
                        <p className="text-red-400 text-sm">{errors.schoolName.message}</p>
                    )}
                </div>

                {/* Hostel Name */}
                <div className="space-y-2">
                    <Label className="text-white font-medium">
                        HOSTEL NAME <span className="text-red-400">*</span>
                    </Label>
                    <Input
                        {...register('hostelName')}
                        className="bg-slate-800 border-slate-700 text-white uppercase"
                        placeholder="E.G. DIAMOND HOSTEL"
                        onChange={(e) => setValue('hostelName', e.target.value.toUpperCase())}
                    />
                    {errors.hostelName && (
                        <p className="text-red-400 text-sm">{errors.hostelName.message}</p>
                    )}
                </div>

                {/* Location Fields */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label className="text-white font-medium">STATE</Label>
                        <Select onValueChange={(v) => setValue('state', v)} value={values.state}>
                            <SelectTrigger className="bg-slate-800 border-slate-700 text-white">
                                <SelectValue placeholder="SELECT STATE" />
                            </SelectTrigger>
                            <SelectContent className="bg-slate-800 border-slate-700 text-white">
                                {NIGERIAN_STATES.map(state => (
                                    <SelectItem key={state} value={state}>{state}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="space-y-2">
                        <Label className="text-white font-medium">LGA</Label>
                        <Select
                            onValueChange={(v) => setValue('localGovernment', v)}
                            value={values.localGovernment}
                            disabled={!values.state}
                        >
                            <SelectTrigger className="bg-slate-800 border-slate-700 text-white">
                                <SelectValue placeholder={values.state ? "SELECT LGA" : "SELECT STATE FIRST"} />
                            </SelectTrigger>
                            <SelectContent className="bg-slate-800 border-slate-700 text-white">
                                {availableLGAs.map(lga => (
                                    <SelectItem key={lga} value={lga}>{lga}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                </div>

                <div className="space-y-2">
                    <Label className="text-white font-medium">COMMUNITY</Label>
                    <Input
                        {...register('community')}
                        className="bg-slate-800 border-slate-700 text-white uppercase"
                        placeholder="E.G. YABA, SURULERE"
                        onChange={(e) => setValue('community', e.target.value.toUpperCase())}
                    />
                </div>

                {/* Map Location Picker */}
                <div className="space-y-2">
                    <Label className="text-white font-medium">PINPOINT LOCATION (OPTIONAL)</Label>
                    <MapLocationPicker
                        initialLocation={mapLocation}
                        onLocationChange={handleMapChange}
                    />
                    <p className="text-gray-400 text-sm">
                        Drag the marker to set exact location. This helps with service planning.
                    </p>
                </div>

                {/* Total Rooms - Only for Landlords & Caretakers creating new hostels */}
                {(role === 'landlord' || role === 'caretaker') && (
                    <div className="space-y-2">
                        <Label className="text-white font-medium">
                            TOTAL ROOMS <span className="text-red-400">*</span>
                        </Label>
                        <Input
                            type="number"
                            value={totalRooms}
                            onChange={(e) => setTotalRooms(e.target.value)}
                            className="bg-slate-800 border-slate-700 text-white"
                            placeholder="ENTER TOTAL NUMBER OF ROOMS"
                            min="1"
                            required
                        />
                        <p className="text-xs text-gray-500">
                            Target signups will be automatically set to 75% of total rooms ({Math.floor(parseInt(totalRooms) * 0.75) || 0})
                        </p>
                    </div>
                )}

                {/* Search Results */}
                {searching ? (
                    <div className="flex items-center justify-center p-8">
                        <Loader2 className="h-6 w-6 text-gold-500 animate-spin mr-2" />
                        <span className="text-gray-400">Searching for existing hostels...</span>
                    </div>
                ) : existingHostels.length > 0 ? (
                    <div className="space-y-4">
                        <div className="flex items-center justify-between">
                            <h3 className="text-lg font-bold text-white">EXISTING HOSTELS FOUND</h3>
                            <Badge className="bg-green-500/20 text-green-400">
                                {existingHostels.length} MATCH{existingHostels.length > 1 ? 'ES' : ''}
                            </Badge>
                        </div>

                        <div className="space-y-3">
                            {existingHostels.map(hostel => (
                                <Card
                                    key={hostel.id}
                                    className={`bg-slate-800/50 border-2 ${selectedHostel === hostel.id ? 'border-gold-500' : 'border-slate-700'} cursor-pointer transition-all hover:border-gold-500/50`}
                                    onClick={() => setSelectedHostel(hostel.id)}
                                >
                                    <CardContent className="p-4">
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <div className="flex items-center gap-2 mb-1">
                                                    <Building2 className="h-4 w-4 text-gold-500" />
                                                    <h4 className="font-bold text-white">{hostel.name}</h4>
                                                </div>
                                                <p className="text-gray-400 text-sm">
                                                    {hostel.address?.community}, {hostel.address?.state}
                                                </p>
                                                <div className="flex items-center gap-4 mt-2">
                                                    <Badge variant="outline" className="text-xs">
                                                        {hostel.total_rooms || 0} ROOMS
                                                    </Badge>
                                                    <Badge variant="outline" className="text-xs">
                                                        {hostel.current_signups_count || 0} MEMBERS
                                                    </Badge>
                                                    {hostel.landlord_id && (
                                                        <Badge className="bg-blue-500/20 text-blue-400 text-xs">
                                                            HAS LANDLORD
                                                        </Badge>
                                                    )}
                                                    {hostel.caretaker_name && (
                                                        <Badge className="bg-purple-500/20 text-purple-400 text-xs">
                                                            HAS CARETAKER
                                                        </Badge>
                                                    )}
                                                </div>
                                            </div>
                                            <div>
                                                {selectedHostel === hostel.id ? (
                                                    <div className="w-6 h-6 rounded-full bg-gold-500 flex items-center justify-center">
                                                        <Check className="h-4 w-4 text-black" />
                                                    </div>
                                                ) : (
                                                    <div className="w-6 h-6 rounded-full border-2 border-slate-600"></div>
                                                )}
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>

                        {/* Action Buttons */}
                        <div className="flex flex-col sm:flex-row gap-3 pt-4">
                            <Button
                                type="button"
                                onClick={() => setShowCreateNew(true)}
                                variant="outline"
                                className="border-slate-700 text-gray-400 hover:text-white hover:bg-slate-800/50"
                            >
                                <Plus className="h-4 w-4 mr-2" />
                                CREATE NEW HOSTEL ANYWAY
                            </Button>
                            <Button
                                type="submit"
                                disabled={!selectedHostel}
                                className="bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-black font-bold"
                            >
                                <Check className="h-4 w-4 mr-2" />
                                {role === 'landlord' ? 'REGISTER AS LANDLORD' :
                                    role === 'caretaker' ? 'REGISTER AS CARETAKER' :
                                        role === 'champion' ? 'BECOME CHAMPION' : 'JOIN HOSTEL'}
                            </Button>
                        </div>
                    </div>
                ) : values.hostelName && values.hostelName.length > 2 ? (
                    <div className="p-6 border-2 border-dashed border-slate-700 rounded-lg text-center">
                        <Building2 className="h-12 w-12 text-gray-600 mx-auto mb-3" />
                        <h3 className="text-lg font-bold text-white mb-2">NO EXISTING HOSTEL FOUND</h3>
                        <p className="text-gray-400 mb-4">
                            You'll be the first to register this hostel.
                            {role === 'champion' && ' As champion, you\'ll lead the campaign.'}
                            {role === 'landlord' && ' As landlord, you\'ll earn 3-5% commission.'}
                            {role === 'caretaker' && ' As caretaker, you\'ll earn 2-3% commission.'}
                        </p>
                        <Button
                            type="button" // ✅ FIXED: Changed from "submit" to "button"
                            onClick={async () => {
                                const formData = watch();
                                await handleCreateNewHostel(formData as HostelSearchFormData);
                            }}
                            className="bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-black font-bold"
                        >
                            <Plus className="h-4 w-4 mr-2" />
                            CREATE NEW HOSTEL
                        </Button>
                    </div>
                ) : null}

                {/* Navigation Buttons */}
                <div className="flex justify-between pt-6 border-t border-slate-800">
                    <Button
                        type="button"
                        onClick={onBack}
                        variant="ghost"
                        className="text-gray-400 hover:text-white"
                    >
                        ← BACK TO ROLE SELECTION
                    </Button>

                    <Button
                        type="submit"
                        className="bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-black font-bold"
                        disabled={searching || ((role === 'landlord' || role === 'caretaker') && !totalRooms && !selectedHostel)}
                    >
                        {searching ? (
                            <>
                                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                                SEARCHING...
                            </>
                        ) : (
                            'CONTINUE TO DETAILS'
                        )}
                    </Button>
                </div>
            </form>
        </div>
    );
}