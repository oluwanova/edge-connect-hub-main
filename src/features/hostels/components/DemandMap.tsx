import React, { useEffect, useState, useRef } from 'react';
import { hostelService } from '../services/hostelService';
import { Hostel } from '../types/hostel.types';
import { MapPin, Loader2, Zap, Users, Building2, Wifi } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

// Leaflet imports (dynamic to avoid SSR issues)
import type { Map as LeafletMap, Marker } from 'leaflet';

interface DemandMapProps {
    height?: string;
    showControls?: boolean;
    center?: [number, number];
    zoom?: number;
}

export const DemandMap: React.FC<DemandMapProps> = ({
    height = '500px',
    showControls = true,
    center = [6.5244, 3.3792], // Yaba, Lagos
    zoom = 13
}) => {
    const mapRef = useRef<HTMLDivElement>(null);
    const leafletMapRef = useRef<LeafletMap | null>(null);
    const markersRef = useRef<Marker[]>([]);

    const [hostels, setHostels] = useState<Hostel[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedHostel, setSelectedHostel] = useState<Hostel | null>(null);
    const [Leaflet, setLeaflet] = useState<any>(null);

    // ============================================================
    // LOAD HOSTELS DATA
    // ============================================================
    useEffect(() => {
        loadHostels();
    }, []);

    const loadHostels = async () => {
        try {
            const allHostels = await hostelService.searchHostels('');
            setHostels(allHostels);
        } catch (error) {
            console.error('Error loading hostels for map:', error);
        } finally {
            setLoading(false);
        }
    };

    // ============================================================
    // DYNAMIC IMPORT OF LEAFLET
    // ============================================================
    useEffect(() => {
        import('leaflet').then((L) => {
            import('leaflet/dist/leaflet.css');

            // Fix marker icons
            delete (L.Icon.Default.prototype as any)._getIconUrl;
            L.Icon.Default.mergeOptions({
                iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
                iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
                shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
            });

            setLeaflet(L);
        });
    }, []);

    // ============================================================
    // INITIALIZE MAP
    // ============================================================
    useEffect(() => {
        if (!Leaflet || !mapRef.current || leafletMapRef.current) return;

        const map = Leaflet.map(mapRef.current).setView(center, zoom);

        Leaflet.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
            subdomains: 'abcd',
            maxZoom: 19
        }).addTo(map);

        leafletMapRef.current = map;

        return () => {
            if (leafletMapRef.current) {
                leafletMapRef.current.remove();
                leafletMapRef.current = null;
            }
        };
    }, [Leaflet, center, zoom]);

    // ============================================================
    // ADD MARKERS WHEN HOSTELS OR MAP CHANGES
    // ============================================================
    useEffect(() => {
        if (!Leaflet || !leafletMapRef.current || hostels.length === 0) return;

        // Clear existing markers
        markersRef.current.forEach(marker => marker.remove());
        markersRef.current = [];

        // Add markers for each hostel
        hostels.forEach(hostel => {
            // Use approximate location or default to Yaba
            const lat = hostel.approx_location?.lat || 6.5244 + (Math.random() * 0.02 - 0.01);
            const lng = hostel.approx_location?.lng || 3.3792 + (Math.random() * 0.02 - 0.01);

            // Create custom icon based on status
            const icon = Leaflet.divIcon({
                className: 'custom-marker',
                html: `
          <div class="relative group">
            <div class="absolute -inset-2 bg-gradient-to-r from-gold-500 to-gold-600 rounded-full blur opacity-50 group-hover:opacity-75 transition"></div>
            <div class="relative flex items-center justify-center w-10 h-10 bg-slate-900 border-2 border-gold-500 rounded-full shadow-xl">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="text-gold-500">
                <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                <circle cx="12" cy="10" r="3" />
              </svg>
            </div>
          </div>
        `,
                iconSize: [40, 40],
                iconAnchor: [20, 40],
                popupAnchor: [0, -40]
            });

            const marker = Leaflet.marker([lat, lng], { icon }).addTo(leafletMapRef.current!);

            // Create popup content
            const progress = hostel.target_signups > 0
                ? Math.round((hostel.current_signups_count || 0) / hostel.target_signups * 100)
                : 0;

            const popupContent = Leaflet.divIcon({
                className: 'custom-popup',
                html: `
          <div class="bg-slate-900 border border-slate-800 rounded-lg shadow-xl p-4 min-w-[250px]">
            <div class="flex items-center justify-between mb-2">
              <h3 class="font-bold text-white">${hostel.name || 'Unnamed Hostel'}</h3>
              <span class="px-2 py-1 text-xs rounded-full ${hostel.status === 'LIVE' ? 'bg-emerald-500/20 text-emerald-400' :
                        hostel.status === 'ACTIVE' ? 'bg-blue-500/20 text-blue-400' :
                            'bg-purple-500/20 text-purple-400'
                    }">${hostel.status || 'CAMPAIGNING'}</span>
            </div>
            <p class="text-xs text-gray-400 mb-3">${hostel.address?.community || 'Lagos'}</p>
            <div class="space-y-2">
              <div class="flex justify-between text-xs">
                <span class="text-gray-500">Progress</span>
                <span class="text-gold-500 font-bold">${progress}%</span>
              </div>
              <div class="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                <div class="h-full bg-gradient-to-r from-gold-500 to-gold-600 rounded-full" style="width: ${progress}%"></div>
              </div>
              <div class="flex justify-between text-xs mt-2">
                <span class="flex items-center gap-1 text-gray-500">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                  ${hostel.current_signups_count || 0}/${hostel.target_signups || 25}
                </span>
                <span class="flex items-center gap-1 text-gray-500">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
                    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                  </svg>
                  ${hostel.total_rooms || 0} rooms
                </span>
              </div>
            </div>
            <button 
              onclick="window.location.href='/hostel/${hostel.id}'" 
              class="w-full mt-4 px-3 py-2 bg-gradient-to-r from-gold-500 to-gold-600 text-slate-900 text-xs font-bold rounded-lg hover:from-gold-400 hover:to-gold-500 transition-all"
            >
              View Details
            </button>
          </div>
        `,
                iconSize: [250, 200],
                iconAnchor: [125, 200],
                popupAnchor: [0, -200]
            });

            marker.bindPopup(popupContent, {
                className: 'custom-popup-container',
                maxWidth: 300
            });

            markersRef.current.push(marker);
        });

        // Create clusters if there are many markers
        if (hostels.length > 5 && Leaflet.markerClusterGroup) {
            import('leaflet.markercluster').then((module) => {
                const clusterGroup = Leaflet.markerClusterGroup();
                markersRef.current.forEach(marker => clusterGroup.addLayer(marker));
                leafletMapRef.current?.addLayer(clusterGroup);
            });
        }
    }, [Leaflet, hostels]);

    // ============================================================
    // RENDER
    // ============================================================
    return (
        <div className="relative rounded-xl overflow-hidden border border-slate-800 bg-slate-900/50">
            {/* Loading State */}
            {loading && (
                <div
                    className="absolute inset-0 flex items-center justify-center bg-slate-950/80 z-10 backdrop-blur-sm"
                    style={{ height }}
                >
                    <div className="text-center">
                        <Loader2 className="h-10 w-10 text-gold-500 animate-spin mx-auto mb-4" />
                        <p className="text-gray-400">Loading demand map...</p>
                    </div>
                </div>
            )}

            {/* Map Container */}
            <div
                ref={mapRef}
                style={{ height, width: '100%' }}
                className="z-0"
            />

            {/* Map Controls Overlay */}
            {showControls && (
                <div className="absolute top-4 left-4 z-10 space-y-2">
                    <Card className="bg-slate-900/90 border-slate-800 backdrop-blur-sm p-3">
                        <div className="flex items-center gap-3">
                            <div className="flex items-center gap-2">
                                <div className="w-3 h-3 rounded-full bg-gold-500"></div>
                                <span className="text-xs text-white">Active Campaigns</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
                                <span className="text-xs text-white">Live</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                                <span className="text-xs text-white">Installed</span>
                            </div>
                        </div>
                    </Card>

                    <Card className="bg-slate-900/90 border-slate-800 backdrop-blur-sm p-3">
                        <div className="flex items-center gap-2">
                            <MapPin className="h-4 w-4 text-gold-500" />
                            <span className="text-xs text-white">{hostels.length} hostels in view</span>
                            <Badge className="bg-gold-500/20 text-gold-400 text-[10px] ml-2">
                                {hostels.filter(h => h.current_signups_count >= (h.target_signups || 25) * 0.75).length} ready
                            </Badge>
                        </div>
                    </Card>
                </div>
            )}

            {/* Stats Overlay */}
            <div className="absolute bottom-4 right-4 z-10">
                <Card className="bg-slate-900/90 border-slate-800 backdrop-blur-sm p-4">
                    <div className="space-y-3">
                        <div className="flex items-center gap-3">
                            <div className="p-2 rounded-lg bg-gradient-to-br from-gold-500/20 to-gold-600/20">
                                <Zap className="h-4 w-4 text-gold-500" />
                            </div>
                            <div>
                                <p className="text-xs text-gray-500">Total Demand</p>
                                <p className="text-lg font-bold text-white">
                                    {hostels.reduce((sum, h) => sum + (h.current_signups_count || 0), 0)}
                                </p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="p-2 rounded-lg bg-gradient-to-br from-blue-500/20 to-blue-600/20">
                                <Building2 className="h-4 w-4 text-blue-500" />
                            </div>
                            <div>
                                <p className="text-xs text-gray-500">Active Hostels</p>
                                <p className="text-lg font-bold text-white">
                                    {hostels.filter(h => ['AWARENESS', 'ACTIVE', 'LIVE'].includes(h.status)).length}
                                </p>
                            </div>
                        </div>
                    </div>
                </Card>
            </div>

            {/* Selected Hostel Info */}
            {selectedHostel && (
                <div className="absolute bottom-4 left-4 z-10 w-80">
                    <Card className="bg-slate-900/95 border-gold-500/30 backdrop-blur-sm">
                        <div className="p-4">
                            <div className="flex justify-between items-start mb-3">
                                <div>
                                    <h4 className="font-bold text-white">{selectedHostel.name}</h4>
                                    <p className="text-xs text-gray-400">{selectedHostel.address?.community}</p>
                                </div>
                                <Badge className={
                                    selectedHostel.status === 'LIVE' ? 'bg-emerald-500/20 text-emerald-400' :
                                        'bg-blue-500/20 text-blue-400'
                                }>
                                    {selectedHostel.status}
                                </Badge>
                            </div>
                            <div className="flex justify-between text-sm mb-2">
                                <span className="text-gray-500">Progress</span>
                                <span className="text-gold-500 font-bold">
                                    {selectedHostel.current_signups_count || 0}/{selectedHostel.target_signups || 25}
                                </span>
                            </div>
                            <Progress
                                value={((selectedHostel.current_signups_count || 0) / (selectedHostel.target_signups || 25)) * 100}
                                className="h-1.5 bg-slate-800"
                            />
                            <Button
                                size="sm"
                                className="w-full mt-4 bg-gradient-to-r from-gold-500 to-gold-600 text-slate-900 font-bold text-xs"
                                onClick={() => window.location.href = `/hostel/${selectedHostel.id}`}
                            >
                                View Hostel
                            </Button>
                        </div>
                    </Card>
                </div>
            )}
        </div>
    );
};