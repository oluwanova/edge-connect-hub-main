import React, { useState, useEffect, useRef, useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
    Loader2,
    Home,
    MapPin,
    Search,
    Navigation,
    Clipboard,
    Zap,
    Info,
    CheckCircle,
    School,
    Building,
    Users
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

// Map Imports
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// --- Internal Imports ---
import { findOrCreateHostel } from '@/lib/hostel-service';
import { useToast } from '@/hooks/use-toast';
import { useAuthContext } from '@/hooks/use-auth';
import { useGeolocate } from '@/hooks/use-geolocate';
import { NIGERIAN_INSTITUTIONS, Institution } from '@/lib/school-data';

// --- Shadcn UI Components ---
import {
    Form,
    FormField,
    FormItem,
    FormLabel,
    FormControl,
    FormMessage,
    FormDescription
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem } from "@/components/ui/command";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue
} from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { cn } from "@/lib/utils";

// Leaflet Fix for Marker Icons
const DefaultIcon = L.icon({
    iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
    shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});
L.Marker.prototype.options.icon = DefaultIcon;

// Helper component to fly the map to a specific location
function MapViewUpdater({ center }: { center: [number, number] }) {
    const map = useMap();
    useEffect(() => {
        map.setView(center, 18);
    }, [center, map]);
    return null;
}

// Business Logic: Capacity Tiers
const CAPACITY_TIERS = [
    { label: "Tier 20 (Target: 15)", max: "20" },
    { label: "Tier 50 (Target: 38)", max: "50" },
    { label: "Tier 75 (Target: 56)", max: "75" },
    { label: "Tier 100 (Target: 75)", max: "100" },
    { label: "Tier 200 (Target: 150)", max: "200" },
];

const registrationSchema = z.object({
    schoolId: z.string().min(1, "School selection is required"),
    houseNumber: z.string().min(1, "Required"),
    houseName: z.string().min(2, "Hostel name is too short"),
    streetName: z.string().min(3, "Street name is required"),
    community: z.string().min(2, "Community/Area is required"),
    lat: z.string().min(1, "Latitude required"),
    lng: z.string().min(1, "Longitude required"),
    maxCapacity: z.string().min(1, "Please select a capacity tier"),
    planType: z.enum(['CLUSTER', 'CUSTOM_DEDICATED']),
});

type RegistrationFormValues = z.infer<typeof registrationSchema>;

export const HostelRegistrationForm: React.FC = () => {
    const [isLoading, setIsLoading] = useState(false);
    const { profile, user } = useAuthContext();
    const { toast } = useToast();
    const navigate = useNavigate();
    const [openSchoolSearch, setOpenSchoolSearch] = useState(false);

    const [coordState, setCoordState] = useState({ lat: 9.0765, lng: 7.3986 });
    const markerRef = useRef<any>(null);

    const { location, getCurrentLocation, isLoading: isLocating } = useGeolocate();

    const form = useForm<RegistrationFormValues>({
        resolver: zodResolver(registrationSchema),
        defaultValues: {
            schoolId: '',
            houseNumber: '',
            houseName: '',
            streetName: '',
            community: '',
            lat: '9.0765',
            lng: '7.3986',
            maxCapacity: '',
            planType: 'CLUSTER'
        },
    });

    useEffect(() => {
        if (location) {
            const newPos = { lat: location.latitude, lng: location.longitude };
            setCoordState(newPos);
            form.setValue('lat', newPos.lat.toFixed(6));
            form.setValue('lng', newPos.lng.toFixed(6));
            toast({ title: "GPS Verified", description: "Map pin updated." });
        }
    }, [location, form, toast]);

    const handleManualCoordChange = (type: 'lat' | 'lng', val: string) => {
        form.setValue(type, val);
        const numVal = parseFloat(val);
        if (!isNaN(numVal)) {
            setCoordState(prev => ({ ...prev, [type]: numVal }));
        }
    };

    const eventHandlers = useMemo(() => ({
        dragend() {
            const marker = markerRef.current;
            if (marker != null) {
                const newPos = marker.getLatLng();
                setCoordState({ lat: newPos.lat, lng: newPos.lng });
                form.setValue('lat', newPos.lat.toFixed(6));
                form.setValue('lng', newPos.lng.toFixed(6));
            }
        },
    }), [form]);

    const onSchoolSelect = (inst: Institution) => {
        form.setValue("schoolId", inst.name);
        const schoolPos = { lat: inst.lat, lng: inst.lng };
        setCoordState(schoolPos);
        form.setValue('lat', inst.lat.toString());
        form.setValue('lng', inst.lng.toString());
        setOpenSchoolSearch(false);
        toast({ title: "School Identified", description: `Centering map on ${inst.name}.` });
    };

    const onSubmit = async (data: RegistrationFormValues) => {
        if (!profile || !user) return;
        setIsLoading(true);
        try {
            const result = await findOrCreateHostel(
                user.uid,
                profile,
                data.houseName.toUpperCase(),
                { lat: parseFloat(data.lat), lng: parseFloat(data.lng) },
                data.schoolId.toUpperCase(),
                {
                    houseNumber: data.houseNumber.toUpperCase(),
                    streetName: data.streetName.toUpperCase(),
                    community: data.community.toUpperCase(),
                },
                parseInt(data.maxCapacity),
                data.planType
            );

            toast({ title: "Identity Registered", description: "Success!" });
            navigate(`/hostel/${result.hostelId}/dashboard`);
        } catch (error) {
            toast({ title: "Registration Error", description: (error as Error).message, variant: "destructive" });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <Card className="w-full bg-green-950 border-gold-500 shadow-2xl text-white overflow-hidden">
            <CardHeader className="border-b border-green-900 bg-green-950/50">
                <CardTitle className="text-2xl text-gold-500 flex items-center gap-2">
                    <Building className="w-6 h-6" /> Infrastructure Setup
                </CardTitle>
                {/* FIX: Used standard <p> instead of <FormDescription> to prevent context crash */}
                <p className="text-sm text-gray-400 mt-1">
                    Provide exact building data to activate clusters.
                </p>
            </CardHeader>

            <CardContent className="pt-6">
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">

                        {/* SERVICE MODEL */}
                        <FormField control={form.control} name="planType" render={({ field }) => (
                            <FormItem className="space-y-3 p-4 bg-green-900/40 rounded-lg border border-green-800">
                                <FormLabel className="text-gold-500 font-bold flex items-center gap-2">
                                    <Zap className="w-4 h-4" /> Service Model
                                </FormLabel>
                                <FormControl>
                                    <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div className={cn(
                                            "relative p-3 rounded-md border-2 cursor-pointer transition-all",
                                            field.value === 'CLUSTER' ? "border-gold-500 bg-gold-500/10" : "border-gray-800 bg-black/20"
                                        )}>
                                            <RadioGroupItem value="CLUSTER" id="cluster" className="sr-only" />
                                            <label htmlFor="cluster" className="cursor-pointer">
                                                <div className="font-bold text-sm text-gold-500">Community Cluster</div>
                                                <div className="text-[10px] text-gray-400 mt-1">Lower cost. Shared bandwidth.</div>
                                            </label>
                                        </div>
                                        <div className={cn(
                                            "relative p-3 rounded-md border-2 cursor-pointer transition-all",
                                            field.value === 'CUSTOM_DEDICATED' ? "border-gold-500 bg-gold-500/10" : "border-gray-800 bg-black/20"
                                        )}>
                                            <RadioGroupItem value="CUSTOM_DEDICATED" id="custom" className="sr-only" />
                                            <label htmlFor="custom" className="cursor-pointer">
                                                <div className="font-bold text-sm text-gold-500">Custom Dedicated</div>
                                                <div className="text-[10px] text-gray-400 mt-1">Fixed group. Priority bandwidth.</div>
                                            </label>
                                        </div>
                                    </RadioGroup>
                                </FormControl>
                            </FormItem>
                        )} />

                        {/* MAP SECTION */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start bg-black/20 p-4 rounded-lg border border-green-900">
                            <div className="space-y-4">
                                <div className="flex items-center gap-2 text-gold-500 font-bold text-xs uppercase tracking-widest">
                                    <MapPin className="w-4 h-4" /> Precision
                                </div>
                                <div className="grid grid-cols-2 gap-2">
                                    <FormField control={form.control} name="lat" render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className="text-[10px] text-gray-500 uppercase">Lat</FormLabel>
                                            <FormControl>
                                                <Input {...field} onChange={(e) => handleManualCoordChange('lat', e.target.value)} className="bg-green-950 border-gray-800 font-mono text-xs text-gold-500" />
                                            </FormControl>
                                        </FormItem>
                                    )} />
                                    <FormField control={form.control} name="lng" render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className="text-[10px] text-gray-500 uppercase">Lng</FormLabel>
                                            <FormControl>
                                                <Input {...field} onChange={(e) => handleManualCoordChange('lng', e.target.value)} className="bg-green-950 border-gray-800 font-mono text-xs text-gold-500" />
                                            </FormControl>
                                        </FormItem>
                                    )} />
                                </div>
                                <Button type="button" variant="outline" onClick={getCurrentLocation} disabled={isLocating} className="w-full border-green-700 text-green-400 text-[10px] h-8 hover:bg-green-900">
                                    <Navigation className="w-3 h-3 mr-2" /> Sync GPS
                                </Button>
                            </div>

                            <div className="h-[200px] w-full rounded-lg overflow-hidden border border-gold-500/20 z-10 shadow-2xl">
                                <MapContainer center={[coordState.lat, coordState.lng]} zoom={18} style={{ height: '100%', width: '100%' }}>
                                    <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                                    <MapViewUpdater center={[coordState.lat, coordState.lng]} />
                                    <Marker position={[coordState.lat, coordState.lng]} draggable={true} eventHandlers={eventHandlers} ref={markerRef}>
                                        <Popup className="text-xs">Drag pin to building roof.</Popup>
                                    </Marker>
                                </MapContainer>
                            </div>
                        </div>

                        {/* ADDRESS DATA */}
                        <div className="space-y-4 pt-4 border-t border-green-900">
                            <div className="flex items-center gap-2 text-gold-500 font-bold text-xs uppercase tracking-widest">
                                <Clipboard className="w-4 h-4" /> Physical Verification
                            </div>

                            <FormField control={form.control} name="schoolId" render={({ field }) => (
                                <FormItem className="flex flex-col">
                                    <FormLabel>Institution</FormLabel>
                                    <Popover open={openSchoolSearch} onOpenChange={setOpenSchoolSearch}>
                                        <PopoverTrigger asChild>
                                            <Button variant="outline" className="w-full justify-between bg-green-900 border-gray-700 uppercase h-10 text-xs">
                                                {field.value || "Select School"} <School className="ml-2 h-4 h-4 opacity-50 text-gold-500" />
                                            </Button>
                                        </PopoverTrigger>
                                        <PopoverContent className="w-[--radix-popover-trigger-width] p-0 bg-green-950 border-gold-500/50">
                                            <Command className="bg-green-950 text-white">
                                                <CommandInput placeholder="Search schools..." className="h-9" />
                                                <CommandEmpty>Not found.</CommandEmpty>
                                                <CommandGroup className="max-h-[200px] overflow-y-auto">
                                                    {NIGERIAN_INSTITUTIONS.map((inst) => (
                                                        <CommandItem key={inst.name} onSelect={() => onSchoolSelect(inst)} className="cursor-pointer uppercase text-xs py-2">
                                                            <CheckCircle className={cn("mr-2 h-4 w-4 text-gold-500", field.value === inst.name ? "opacity-100" : "opacity-0")} />
                                                            {inst.name}
                                                        </CommandItem>
                                                    ))}
                                                </CommandGroup>
                                            </Command>
                                        </PopoverContent>
                                    </Popover>
                                    <FormMessage />
                                </FormItem>
                            )} />

                            <div className="grid grid-cols-4 gap-4">
                                <FormField control={form.control} name="houseNumber" render={({ field }) => (
                                    <FormItem className="col-span-1"><FormLabel>No.</FormLabel><FormControl>
                                        <Input placeholder="E.G. 7" {...field} className="bg-green-900 border-gray-700 uppercase text-xs" />
                                    </FormControl></FormItem>
                                )} />
                                <FormField control={form.control} name="houseName" render={({ field }) => (
                                    <FormItem className="col-span-3"><FormLabel>Building Name</FormLabel><FormControl>
                                        <Input placeholder="E.G. SILVER VILLA" {...field} className="bg-green-900 border-gray-700 uppercase text-xs" />
                                    </FormControl></FormItem>
                                )} />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <FormField control={form.control} name="streetName" render={({ field }) => (
                                    <FormItem><FormLabel>Street</FormLabel><FormControl>
                                        <Input placeholder="E.G. UNIVERSITY RD" {...field} className="bg-green-900 border-gray-700 uppercase text-xs" />
                                    </FormControl></FormItem>
                                )} />
                                <FormField control={form.control} name="community" render={({ field }) => (
                                    <FormItem><FormLabel>Community</FormLabel><FormControl>
                                        <Input placeholder="E.G. AKOKA" {...field} className="bg-green-900 border-gray-700 uppercase text-xs" />
                                    </FormControl></FormItem>
                                )} />
                            </div>
                        </div>

                        {/* CAPACITY TIER */}
                        <FormField control={form.control} name="maxCapacity" render={({ field }) => (
                            <FormItem className="pt-2">
                                <FormLabel className="flex items-center gap-2">
                                    <Users className="w-4 h-4 text-gold-500" /> Capacity Tier
                                </FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl>
                                        <SelectTrigger className="bg-green-900 border-gray-700 text-xs">
                                            <SelectValue placeholder="Approximate Rooms" />
                                        </SelectTrigger>
                                    </FormControl>
                                    <SelectContent className="bg-green-950 text-white border-green-800">
                                        {CAPACITY_TIERS.map(tier => (
                                            <SelectItem key={tier.max} value={tier.max} className="text-xs">
                                                {tier.label}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                <FormDescription className="text-[9px] text-gray-500 italic">
                                    Target triggers at 75% capacity.
                                </FormDescription>
                                <FormMessage />
                            </FormItem>
                        )} />

                        <Button type="submit" className="w-full bg-gold-500 hover:bg-gold-600 text-white font-bold h-14 text-sm" disabled={isLoading}>
                            {isLoading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> PROCESSING...</> : "REGISTER HOSTEL"}
                        </Button>
                    </form>
                </Form>
            </CardContent>
        </Card>
    );
};