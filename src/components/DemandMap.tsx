import React, { useState, useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import { collection, onSnapshot } from "firebase/firestore";
import { db, HostelData } from "@/lib/firebase";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Map as MapIcon, Layers, TrendingUp, Users, Loader2 } from "lucide-react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { cn } from "@/lib/utils";

// --- Fix for Leaflet Default Icon bug in React ---
const DefaultIcon = L.icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

const GoldIcon = L.icon({
  iconUrl: "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-gold.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png",
  iconSize: [25, 41], iconAnchor: [12, 41], popupAnchor: [1, -34], shadowSize: [41, 41]
});

const RedIcon = L.icon({
  iconUrl: "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png",
  iconSize: [25, 41], iconAnchor: [12, 41], popupAnchor: [1, -34], shadowSize: [41, 41]
});

const BlueIcon = L.icon({
  iconUrl: "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-blue.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png",
  iconSize: [25, 41], iconAnchor: [12, 41], popupAnchor: [1, -34], shadowSize: [41, 41]
});

// --- "Humble Start" Seed Data (Using plain objects to mimic GeoPoint) ---
const SEED_HOSTELS: any[] = [
  { id: "seed-1", name: "UNILAG - MOREMI", approx_location: { latitude: 6.517, longitude: 3.399 }, status: "LIVE", current_signups_count: 40, target_signups: 40, readiness_score: 95, school_id: "UNILAG" },
  { id: "seed-2", name: "BABCOCK - NEW HALL", approx_location: { latitude: 6.893, longitude: 3.717 }, status: "SURVEY_SCHEDULED", current_signups_count: 32, target_signups: 40, readiness_score: 80, school_id: "BABCOCK" },
  { id: "seed-3", name: "UI - TEDDER HALL", approx_location: { latitude: 7.444, longitude: 3.899 }, status: "AWARENESS", current_signups_count: 15, target_signups: 30, readiness_score: 45, school_id: "UI" },
  { id: "seed-4", name: "UNN - UNITY HALL", approx_location: { latitude: 6.864, longitude: 7.408 }, status: "AWARENESS", current_signups_count: 5, target_signups: 25, readiness_score: 20, school_id: "UNN" },
];

export function DemandMap() {
  const [activeFilter, setActiveFilter] = useState<"all" | "pain" | "readiness">("all");
  const [realHostels, setRealHostels] = useState<HostelData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    L.Marker.prototype.options.icon = DefaultIcon;

    const unsubscribe = onSnapshot(
      collection(db, "hostels"),
      (snapshot) => {
        const hostels = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        } as HostelData));
        setRealHostels(hostels);
        setLoading(false);
      },
      (error) => {
        console.error("Map Permission Error:", error);
        setLoading(false); // Stop spinner even if error
      }
    );
    return () => unsubscribe();
  }, []);

  const allHostels = [...realHostels, ...SEED_HOSTELS];

  const filteredHostels = allHostels.filter(h => {
    if (activeFilter === "pain") return (h.readiness_score || 0) < 50;
    if (activeFilter === "readiness") return (h.readiness_score || 0) >= 70;
    return true;
  });

  const getStatusIcon = (status: string) => {
    const s = status.toUpperCase();
    if (s === 'LIVE') return GoldIcon;
    if (s === 'SURVEY_SCHEDULED' || s === 'SURVEY') return BlueIcon;
    return RedIcon;
  };

  return (
    <Card className="overflow-hidden bg-blue-950/40 border-blue-900 shadow-2xl">
      <div className="p-4 border-b border-blue-900 flex flex-wrap items-center justify-between gap-4 bg-blue-950/60 backdrop-blur-md">
        <div className="flex items-center gap-2">
          <MapIcon className="h-5 w-5 text-gold-500" />
          <h3 className="font-display font-bold text-white uppercase tracking-tight">Expansion Pulse</h3>
          {loading && <Loader2 className="h-3 w-3 animate-spin text-gray-500" />}
        </div>

        <div className="flex items-center gap-2 bg-black/20 p-1 rounded-lg border border-white/5">
          <Button
            variant={activeFilter === "all" ? "gold" : "ghost"}
            size="sm"
            onClick={() => setActiveFilter("all")}
            className="text-[10px] h-7 uppercase font-bold"
          >
            <Layers className="h-3 w-3 mr-1" /> All
          </Button>
          <Button
            variant={activeFilter === "pain" ? "gold" : "ghost"}
            size="sm"
            onClick={() => setActiveFilter("pain")}
            className="text-[10px] h-7 uppercase font-bold"
          >
            <TrendingUp className="h-3 w-3 mr-1" /> Pain
          </Button>
          <Button
            variant={activeFilter === "readiness" ? "gold" : "ghost"}
            size="sm"
            onClick={() => setActiveFilter("readiness")}
            className="text-[10px] h-7 uppercase font-bold"
          >
            <Users className="h-3 w-3 mr-1" /> Readiness
          </Button>
        </div>
      </div>

      <div className="relative h-[400px] md:h-[500px] bg-[#0A1929] z-10">
        <MapContainer
          center={[9.0820, 8.6753]}
          zoom={6}
          style={{ height: "100%", width: "100%" }}
          scrollWheelZoom={false}
        >
          <TileLayer
            url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
            attribution='&copy; CARTO'
          />

          {filteredHostels.map((hostel) => (
            <Marker
              key={hostel.id}
              position={[hostel.approx_location.latitude, hostel.approx_location.longitude]}
              icon={getStatusIcon(hostel.status)}
            >
              <Popup>
                <div className="min-w-[150px] p-1 text-blue-950">
                  <p className="font-black uppercase text-xs mb-1">{hostel.name}</p>
                  <p className="text-[9px] font-bold uppercase text-gray-500">{hostel.school_id}</p>
                  <div className="mt-2 space-y-1">
                    <div className="flex justify-between text-[9px] font-black">
                      <span>GROWTH</span>
                      <span>{hostel.current_signups_count}/{hostel.target_signups}</span>
                    </div>
                    <div className="w-full bg-gray-200 h-1 rounded-full overflow-hidden">
                      <div
                        className="bg-gold-500 h-full"
                        style={{ width: `${Math.min(100, (hostel.current_signups_count / hostel.target_signups) * 100)}%` }}
                      />
                    </div>
                    <Badge className="w-full justify-center text-[8px] h-4 font-black uppercase mt-1">
                      {hostel.status?.replace('_', ' ')}
                    </Badge>
                  </div>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>

        <div className="absolute bottom-6 right-6 z-[1000] flex flex-col gap-2">
          <div className="flex items-center gap-2 text-[9px] font-black uppercase bg-blue-950/90 text-white p-2 rounded-lg border border-white/10 shadow-2xl">
            <div className="w-2 h-2 rounded-full bg-gold-500 shadow-[0_0_5px_#FFD700]" />
            <span>Active</span>
          </div>
          <div className="flex items-center gap-2 text-[9px] font-black uppercase bg-blue-950/90 text-white p-2 rounded-lg border border-white/10 shadow-2xl">
            <div className="w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_5px_#3b82f6]" />
            <span>Survey</span>
          </div>
          <div className="flex items-center gap-2 text-[9px] font-black uppercase bg-blue-950/90 text-white p-2 rounded-lg border border-white/10 shadow-2xl">
            <div className="w-2 h-2 rounded-full bg-red-600 shadow-[0_0_5px_#DC143C]" />
            <span>Demand</span>
          </div>
        </div>
      </div>
    </Card>
  );
}