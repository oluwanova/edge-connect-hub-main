///edge-connect-hub-main\src\components\DemandMap.tsx
import React, { useMemo } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { MapPin, Users, Zap, Info } from 'lucide-react';

interface Point { x: number; y: number; weight: number; name: string; }

export const DemandMap = ({ communityName }: { communityName: string }) => {
  // MIGRATED: High-fidelity demand point simulation from old codebase
  // In production, these points come from 'approx_location' in Firestore
  const demandPoints: Point[] = useMemo(() => [
    { x: 20, y: 30, weight: 80, name: "Block A" },
    { x: 45, y: 15, weight: 45, name: "Block B" },
    { x: 70, y: 50, weight: 95, name: "Villa Cluster" },
    { x: 30, y: 80, weight: 30, name: "Annex" },
    { x: 85, y: 25, weight: 60, name: "Street Entry" }
  ], []);

  return (
    <Card className="bg-slate-900/80 border-slate-800 overflow-hidden">
      <CardContent className="p-0 relative">
        {/* MAP OVERLAY INFO */}
        <div className="absolute top-4 left-4 z-10 space-y-2">
          <div className="bg-slate-950/80 backdrop-blur-md border border-slate-800 p-2 rounded-lg">
            <p className="text-[10px] text-gold-500 font-black uppercase tracking-widest">Live Demand Heatmap</p>
            <h4 className="text-white text-xs font-bold uppercase">{communityName || 'Yaba District'}</h4>
          </div>
        </div>

        {/* THE MAP CANVAS (Simulation of your High-Fidelity UI) */}
        <div className="h-64 md:h-80 bg-[#070e18] relative overflow-hidden flex items-center justify-center">
          {/* Grid Pattern */}
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#1e293b 1px, transparent 1px)', backgroundSize: '20px 20px' }} />

          {/* Pulsing Demand Points */}
          {demandPoints.map((point, i) => (
            <div
              key={i}
              className="absolute group cursor-pointer"
              style={{ left: `${point.x}%`, top: `${point.y}%` }}
            >
              {/* Heat Pulse */}
              <div
                className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full animate-ping"
                style={{
                  width: `${point.weight / 2}px`,
                  height: `${point.weight / 2}px`,
                  backgroundColor: point.weight > 70 ? 'rgba(234, 179, 8, 0.2)' : 'rgba(59, 130, 246, 0.2)'
                }}
              />
              {/* Core Point */}
              <div
                className={`w-3 h-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-slate-950 shadow-xl transition-transform group-hover:scale-150 ${point.weight > 70 ? 'bg-gold-500' : 'bg-blue-500'}`}
              />

              {/* Tooltip on Hover */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-slate-950 border border-slate-800 p-2 rounded text-[8px] whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                <p className="font-bold text-white uppercase">{point.name}</p>
                <p className="text-gold-500">{point.weight}% Activation</p>
              </div>
            </div>
          ))}

          <div className="text-slate-800 font-black text-6xl uppercase select-none pointer-events-none opacity-20 tracking-[20px]">
            Edgelinks
          </div>
        </div>

        {/* MAP LEGEND */}
        <div className="p-4 bg-slate-950/50 flex justify-between items-center border-t border-slate-800">
          <div className="flex gap-4">
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full bg-gold-500" />
              <span className="text-[9px] text-gray-500 font-bold uppercase">High Density</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full bg-blue-500" />
              <span className="text-[9px] text-gray-500 font-bold uppercase">Emerging</span>
            </div>
          </div>
          <div className="flex items-center gap-1 text-gray-500">
            <Info className="w-3 h-3" />
            <span className="text-[8px] uppercase font-bold tracking-widest">Real-time Node Targeting</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};