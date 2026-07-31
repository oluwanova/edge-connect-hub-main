import React, { useState, useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, useMapEvents, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Loader2, Navigation, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

import 'leaflet-defaulticon-compatibility';
import 'leaflet-defaulticon-compatibility/dist/leaflet-defaulticon-compatibility.css';

interface Location {
    lat: number;
    lng: number;
    address?: string;
    street?: string;
    community?: string;
    city?: string;
    state?: string;
}

interface MapLocationPickerProps {
    initialLocation?: Location;
    onLocationChange: (location: Location) => void;
    readOnly?: boolean;
}

function ChangeView({ center }: { center: [number, number] }) {
    const map = useMap();
    useEffect(() => {
        if (center[0] !== 0 && center[1] !== 0) {
            map.setView(center, 17, { animate: true });
        }
    }, [center, map]);
    return null;
}

const createCustomIcon = () => {
    return L.divIcon({
        html: `
            <div style="position: relative;">
                <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="#EF4444" stroke="#FFFFFF" stroke-width="2">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 0 1 0-5 2.5 2.5 0 0 1 0 5z"/>
                </svg>
            </div>
        `,
        className: 'custom-marker',
        iconSize: [40, 40],
        iconAnchor: [20, 40]
    });
};

const LocationMarker: React.FC<{
    position: Location;
    setPosition: (loc: Location) => void;
    onLocationChange: (loc: Location) => void;
}> = ({ position, setPosition, onLocationChange }) => {
    const markerRef = useRef<L.Marker>(null);
    const [dragging, setDragging] = useState(false);

    useMapEvents({
        click(e) {
            if (!dragging) {
                const newLoc = { lat: e.latlng.lat, lng: e.latlng.lng };
                setPosition(newLoc);
                reverseGeocode(e.latlng.lat, e.latlng.lng).then(onLocationChange);
            }
        },
    });

    const reverseGeocode = async (lat: number, lng: number): Promise<Location> => {
        try {
            const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=18&addressdetails=1`);
            const data = await response.json();
            const parts = data.address || {};
            return {
                lat, lng,
                address: (data.display_name || '').toUpperCase(),
                street: (parts.road || '').toUpperCase(),
                community: (parts.suburb || parts.neighbourhood || '').toUpperCase(),
                city: (parts.city || parts.town || parts.village || '').toUpperCase(),
                state: (parts.state || '').toUpperCase()
            };
        } catch { return { lat, lng }; }
    };

    const eventHandlers = {
        dragstart: () => setDragging(true),
        dragend: async () => {
            setDragging(false);
            const marker = markerRef.current;
            if (marker) {
                const latlng = marker.getLatLng();
                const updated = await reverseGeocode(latlng.lat, latlng.lng);
                setPosition(updated);
                onLocationChange(updated);
            }
        },
    };

    return position.lat !== 0 ? (
        <Marker draggable={true} eventHandlers={eventHandlers} position={[position.lat, position.lng]} ref={markerRef} icon={createCustomIcon()}>
            <Popup><span className="text-xs font-bold uppercase">HOSTEL LOCATION</span></Popup>
        </Marker>
    ) : null;
};

export function MapLocationPicker({ initialLocation, onLocationChange, readOnly = false }: MapLocationPickerProps) {
    const [position, setPosition] = useState<Location>(initialLocation || { lat: 9.0765, lng: 7.3986 });
    const [loading, setLoading] = useState(false);
    const [manualAddress, setManualAddress] = useState('');
    const [geocodingResult, setGeocodingResult] = useState<Location | null>(null);

    const getUserLocation = () => {
        setLoading(true);
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (pos) => {
                    const loc = { lat: pos.coords.latitude, lng: pos.coords.longitude };
                    setPosition(loc);
                    reverseGeocode(loc.lat, loc.lng).then(res => { if (res) { setGeocodingResult(res); onLocationChange(res); } });
                    setLoading(false);
                },
                () => setLoading(false)
            );
        } else setLoading(false);
    };

    const geocodeAddress = async () => {
        if (!manualAddress.trim()) return;
        setLoading(true);
        try {
            const response = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(manualAddress + ", Nigeria")}&limit=1&addressdetails=1`);
            const data = await response.json();
            if (data?.[0]) {
                const res = data[0];
                const loc = {
                    lat: parseFloat(res.lat), lng: parseFloat(res.lon),
                    address: res.display_name.toUpperCase(),
                    street: (res.address?.road || '').toUpperCase(),
                    community: (res.address?.suburb || res.address?.neighbourhood || '').toUpperCase(),
                    city: (res.address?.city || res.address?.town || res.address?.village || '').toUpperCase(),
                    state: (res.address?.state || '').toUpperCase()
                };
                setPosition(loc);
                setGeocodingResult(loc);
                onLocationChange(loc);
            }
        } finally { setLoading(false); }
    };

    const reverseGeocode = async (lat: number, lng: number) => {
        try {
            const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=18&addressdetails=1`);
            const data = await response.json();
            const parts = data.address || {};
            return {
                lat, lng,
                address: (data.display_name || '').toUpperCase(),
                street: (parts.road || '').toUpperCase(),
                community: (parts.suburb || parts.neighbourhood || '').toUpperCase(),
                city: (parts.city || parts.town || parts.village || '').toUpperCase(),
                state: (parts.state || '').toUpperCase()
            } as Location;
        } catch { return null; }
    };

    useEffect(() => {
        if (initialLocation && (initialLocation.lat !== position.lat || initialLocation.lng !== position.lng)) {
            setPosition(initialLocation);
            reverseGeocode(initialLocation.lat, initialLocation.lng).then(setGeocodingResult);
        }
    }, [initialLocation]);

    return (
        <div className="space-y-4">
            <div className="flex flex-col sm:flex-row gap-3 mb-4">
                <Button type="button" onClick={getUserLocation} disabled={loading} className="bg-blue-600 hover:bg-blue-700 font-bold uppercase">
                    {loading ? <Loader2 className="animate-spin w-4 h-4 mr-2" /> : <Navigation className="w-4 h-4 mr-2" />}
                    AUTO-DETECT LOCATION
                </Button>
                <div className="flex-1 flex gap-2">
                    <Input placeholder="SEARCH ADDRESS..." className="bg-slate-800 border-slate-700 uppercase text-white" value={manualAddress} onChange={(e) => setManualAddress(e.target.value.toUpperCase())} onKeyDown={(e) => e.key === 'Enter' && geocodeAddress()} />
                    <Button type="button" onClick={geocodeAddress} variant="outline" className="border-slate-700 text-white">SEARCH</Button>
                </div>
            </div>

            <div className="relative h-[380px] rounded-lg overflow-hidden border-2 border-slate-800">
                <MapContainer center={[position.lat, position.lng]} zoom={16} scrollWheelZoom={!readOnly} className="h-full w-full">
                    <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                    <ChangeView center={[position.lat, position.lng]} />
                    {!readOnly && <LocationMarker position={position} setPosition={setPosition} onLocationChange={onLocationChange} />}
                </MapContainer>
            </div>

            {geocodingResult && (
                <div className="p-4 bg-blue-900/10 border border-blue-800/30 rounded-lg text-[10px] text-gray-400 uppercase">
                    <div className="flex items-center gap-2 mb-2 text-white font-bold"><MapPin className="w-4 h-4 text-green-500" /> AUTO-DETECTED</div>
                    <div className="grid grid-cols-2 gap-x-4 gap-y-1">
                        <div>CITY/TOWN: <span className="text-white block">{geocodingResult.city || 'N/A'}</span></div>
                        <div>STATE: <span className="text-white block">{geocodingResult.state || 'N/A'}</span></div>
                        <div className="col-span-2 mt-1">FULL ADDRESS: <span className="text-white block">{geocodingResult.address}</span></div>
                    </div>
                </div>
            )}
        </div>
    );
}