import React, { useState, useEffect } from "react";
import { collection, query, orderBy, limit, onSnapshot } from "firebase/firestore";
import { db, HostelData } from "@/lib/firebase";
import { Navbar } from "@/components/Navbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { useNavigate } from "react-router-dom";
import {
  Trophy,
  TrendingUp,
  Users,
  Zap,
  ArrowRight,
  Medal,
  Crown,
  Award,
  Loader2,
  ChevronRight,
  Building2 // FIXED: Added missing import
} from "lucide-react";
import { useStats } from "@/hooks/use-stats";

// --- "Humble Start" Seed Data for Leaderboard Padding ---
const SEED_RANKINGS: any[] = [
  { id: "seed-1", name: "UNILAG - MOREMI HALL", school_id: "UNILAG", current_signups_count: 38, target_signups: 40, status: "LIVE", champion_name: "DAVID O." },
  { id: "seed-2", name: "BABCOCK - NEW HALL", school_id: "BABCOCK", current_signups_count: 35, target_signups: 40, status: "SURVEY", champion_name: "SARAH M." },
  { id: "seed-3", name: "UNILAG - ETF HALL", school_id: "UNILAG", current_signups_count: 33, target_signups: 40, status: "SURVEY", champion_name: "MICHAEL A." },
  { id: "seed-4", name: "COVENANT - DANIEL HALL", school_id: "COVENANT", current_signups_count: 30, target_signups: 40, status: "ACTIVE", champion_name: "GRACE E." },
  { id: "seed-5", name: "UI - TEDDER HALL", school_id: "UI", current_signups_count: 27, target_signups: 40, status: "ACTIVE", champion_name: "JAMES K." },
];

const getRankIcon = (rank: number) => {
  switch (rank) {
    case 1: return <Crown className="h-6 w-6 text-gold-500 drop-shadow-[0_0_8px_rgba(255,215,0,0.5)]" />;
    case 2: return <Medal className="h-6 w-6 text-gray-300" />;
    case 3: return <Award className="h-6 w-6 text-orange-400" />;
    default: return <span className="font-black text-gray-600 text-sm">#{rank}</span>;
  }
};

export default function Leaderboard() {
  const stats = useStats();
  const navigate = useNavigate();
  const [realHostels, setRealHostels] = useState<HostelData[]>([]);
  const [loading, setLoading] = useState(true);

  // 1. Listen to real-time ranking updates
  useEffect(() => {
    const q = query(
      collection(db, "hostels"),
      orderBy("current_signups_count", "desc"),
      limit(10)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const hostels = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      } as HostelData));
      setRealHostels(hostels);
      setLoading(false);
    }, (err) => {
      console.error("Leaderboard access error:", err);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  // 2. Hybrid Merge: Real Hostels first, then fill with unique Seeds up to 10
  const combinedData = [...realHostels];
  SEED_RANKINGS.forEach(seed => {
    if (combinedData.length < 10 && !combinedData.find(h => h.name.toUpperCase() === seed.name.toUpperCase())) {
      combinedData.push(seed);
    }
  });

  return (
    <div className="min-h-screen bg-blue-950 text-white">
      <Navbar />

      <main className="pt-24 pb-20">
        <div className="container mx-auto px-4 max-w-5xl">
          {/* Header */}
          <div className="text-center mb-16">
            <Badge className="bg-gold-500 text-black mb-4 font-bold px-4 py-1 uppercase tracking-widest">
              <Trophy className="h-3 w-3 mr-2" />
              Infrastructure Race
            </Badge>
            <h1 className="font-display text-4xl md:text-6xl font-black mb-4 uppercase tracking-tighter">
              Cluster <span className="text-gold-500">Leaderboard</span>
            </h1>
            <p className="text-gray-400 max-w-2xl mx-auto text-sm md:text-base font-medium">
              The most active building clusters competing for priority deployment.
              Higher density triggers faster physical survey.
            </p>
          </div>

          {/* Top Level Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            <Card className="bg-blue-900/20 border-blue-800 backdrop-blur-sm group hover:border-gold-500/50 transition-all">
              <CardHeader className="pb-2">
                <CardTitle className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">Network Volume</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-gold-500/10 rounded-lg"><Building2 className="h-5 w-5 text-gold-500" /></div>
                  <span className="font-display text-3xl font-black text-white tracking-tighter">{stats.hostels} <span className="text-xs font-normal text-gray-600 uppercase">Nodes</span></span>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-blue-900/20 border-blue-800 backdrop-blur-sm group hover:border-blue-500/50 transition-all">
              <CardHeader className="pb-2">
                <CardTitle className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">Verified Interest</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-500/10 rounded-lg"><Users className="h-5 w-5 text-blue-500" /></div>
                  <span className="font-display text-3xl font-black text-white tracking-tighter">{stats.students} <span className="text-xs font-normal text-gray-600 uppercase">Members</span></span>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-blue-900/20 border-blue-800 backdrop-blur-sm group hover:border-green-500/50 transition-all">
              <CardHeader className="pb-2">
                <CardTitle className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">Node Velocity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-green-500/10 rounded-lg"><Zap className="h-5 w-5 text-green-500" /></div>
                  <span className="font-display text-3xl font-black text-white tracking-tighter">+{Math.floor(stats.students / 100)} <span className="text-xs font-normal text-gray-600 uppercase">Growth</span></span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Leaderboard Table */}
          <Card className="bg-blue-900/10 border-blue-900 shadow-2xl overflow-hidden">
            <CardHeader className="bg-blue-950/50 border-b border-blue-900 p-6">
              <CardTitle className="flex items-center gap-3 text-white uppercase font-black tracking-tight text-xl">
                <Trophy className="h-6 w-6 text-gold-500" />
                Top 10 Active Clusters
                {loading && <Loader2 className="h-4 w-4 animate-spin text-gray-600" />}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y divide-blue-900">
                {combinedData.map((hostel, index) => {
                  const rank = index + 1;
                  const progress = Math.min(100, (hostel.current_signups_count / hostel.target_signups) * 100);

                  return (
                    <div
                      key={hostel.id}
                      className={`flex flex-col md:flex-row items-center gap-4 p-6 transition-all hover:bg-white/5 group ${rank === 1 ? "bg-gold-500/5" : ""
                        }`}
                    >
                      <div className="w-12 flex justify-center shrink-0">
                        {getRankIcon(rank)}
                      </div>

                      <div className="flex-1 min-w-0 w-full">
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="font-black text-white uppercase truncate text-base tracking-tight">{hostel.name}</h3>
                          <Badge className="bg-blue-900/50 text-blue-400 border-blue-800 text-[9px] font-black tracking-widest py-0 uppercase">
                            {hostel.school_id}
                          </Badge>
                          {hostel.status === 'LIVE' && (
                            <Badge className="bg-green-600 text-white text-[8px] uppercase font-black px-1.5 h-4">Active</Badge>
                          )}
                        </div>

                        <div className="flex items-center gap-4">
                          <div className="flex-1 h-2 bg-blue-950 rounded-full overflow-hidden border border-blue-900">
                            <div
                              className={`h-full transition-all duration-1000 ${rank === 1 ? 'bg-gold-500 shadow-[0_0_10px_#FFD700]' : 'bg-blue-600'}`}
                              style={{ width: `${progress}%` }}
                            />
                          </div>
                          <span className="text-[11px] font-black text-white w-12 text-right">
                            {hostel.current_signups_count}/{hostel.target_signups}
                          </span>
                        </div>
                      </div>

                      <div className="hidden lg:flex flex-col items-end px-8 border-x border-blue-900/50 min-w-[140px]">
                        <p className="text-[9px] text-gray-500 uppercase font-black tracking-widest">Momentum</p>
                        <div className="flex items-center gap-1 text-green-500">
                          <TrendingUp className="h-3 w-3" />
                          <span className="text-xs font-bold uppercase">Climbing</span>
                        </div>
                      </div>

                      <div className="w-full md:w-auto pt-4 md:pt-0">
                        <Button
                          onClick={() => navigate(`/hostel/${hostel.id}/dashboard`)}
                          variant={rank === 1 ? "gold" : "goldOutline"}
                          size="sm"
                          className="w-full md:w-24 font-black uppercase text-[10px] h-9"
                        >
                          Join <ChevronRight className="h-3 w-3 ml-1" />
                        </Button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Bottom CTA */}
          <div className="text-center mt-16 p-10 rounded-3xl border border-dashed border-blue-800 bg-blue-900/5">
            <p className="text-gray-400 font-medium mb-6 uppercase text-xs tracking-widest">
              Is your hostel leading the grid?
            </p>
            <Button
              onClick={() => navigate('/campaign/register')}
              className="bg-gold-500 hover:bg-gold-600 text-black font-black px-12 h-14 uppercase tracking-tight shadow-2xl"
            >
              Start Your Campaign
              <ArrowRight className="h-5 w-5 ml-2" />
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}