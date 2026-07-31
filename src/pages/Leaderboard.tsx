import React, { useState, useEffect } from "react";
import { collection, query, orderBy, limit, onSnapshot } from "firebase/firestore";
import { db } from "@/core/config/firebase"; // ✅ FIXED: correct path
import { useAuth } from "@/features/auth/AuthContext";
import { Navbar } from "@/components/Navbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { useNavigate } from "react-router-dom";
import { useStats } from "@/hooks/use-stats";
import {
  Trophy, TrendingUp, Users, Zap, ArrowRight,
  Medal, Crown, Award, Loader2, Building2
} from "lucide-react";

const getRankIcon = (rank: number) => {
  switch (rank) {
    case 1: return <Crown className="h-6 w-6 text-gold-500 drop-shadow-[0_0_8px_rgba(255,215,0,0.5)]" />;
    case 2: return <Medal className="h-6 w-6 text-gray-300" />;
    case 3: return <Award className="h-6 w-6 text-orange-400" />;
    default: return <span className="font-black text-gray-600 text-sm">#{rank}</span>;
  }
};

export default function Leaderboard() {
  const { isAuthenticated } = useAuth();
  const stats = useStats();
  const navigate = useNavigate();
  const [hostels, setHostels] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(
      collection(db, "hostels"),
      orderBy("current_signups_count", "desc"),
      limit(10)
    );
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setHostels(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleJoinRace = (hostelId: string) => {
    if (!isAuthenticated) {
      navigate('/signup');
    } else {
      navigate(`/hostel/${hostelId}`);
    }
  };

  return (
    <div className="min-h-screen bg-[#070e18] text-white">
      <Navbar />
      <main className="pt-32 pb-20">
        <div className="container mx-auto px-4 max-w-5xl space-y-16">

          {/* HEADER */}
          <div className="text-center">
            <Badge className="bg-gold-500 text-black mb-4 font-black uppercase tracking-widest px-6 py-1">
              <Trophy className="h-3 w-3 mr-2" /> Infrastructure Race
            </Badge>
            <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-4">
              Cluster <span className="text-gold-500">Leaderboard</span>
            </h1>
            <p className="text-slate-400 max-w-xl mx-auto text-sm font-bold uppercase tracking-wide">
              Priority deployment is triggered by density. Every signup moves your cluster closer to the grid.
            </p>
          </div>

          {/* TOP STATS */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { label: 'Network Volume', val: stats.hostels, unit: 'Nodes', icon: Building2, color: 'gold' },
              { label: 'Verified Interest', val: stats.students, unit: 'Members', icon: Users, color: 'blue' },
              { label: 'Node Velocity', val: `+${Math.floor(stats.students / 100)}`, unit: 'Growth', icon: Zap, color: 'green' }
            ].map((s, i) => (
              <Card key={i} className="bg-slate-900/40 border-slate-800">
                <CardContent className="p-6 flex items-center gap-4">
                  <div className={`p-3 rounded-xl bg-${s.color}-500/10`}>
                    <s.icon className={`h-6 w-6 text-${s.color}-500`} />
                  </div>
                  <div>
                    <p className="text-3xl font-black">{s.val}</p>
                    <p className="text-[10px] text-gray-500 uppercase font-black tracking-widest">{s.label}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* LEADERBOARD TABLE */}
          <Card className="bg-slate-900/20 border-slate-800 overflow-hidden shadow-2xl">
            <CardHeader className="bg-slate-900/50 border-b border-slate-800 p-6 flex flex-row items-center justify-between">
              <CardTitle className="text-sm font-black uppercase tracking-widest flex items-center gap-2">
                <Trophy className="w-4 h-4 text-gold-500" /> Current Standings
              </CardTitle>
              {loading && <Loader2 className="w-4 h-4 animate-spin text-slate-700" />}
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y divide-slate-800/50">
                {hostels.map((h, index) => {
                  const rank = index + 1;
                  const progress = (h.current_signups_count / (h.target_signups || 25)) * 100;
                  return (
                    <div key={h.id} className={`flex flex-col md:flex-row items-center gap-6 p-6 hover:bg-white/5 transition-all ${rank === 1 ? 'bg-gold-500/5 border-l-4 border-l-gold-500' : ''}`}>
                      <div className="w-10 flex justify-center">{getRankIcon(rank)}</div>
                      <div className="flex-1 space-y-3">
                        <div className="flex items-center gap-3">
                          <h3 className="font-black uppercase text-sm tracking-tight">{h.name}</h3>
                          <Badge className="bg-blue-600/10 text-blue-400 border-none text-[8px] font-black">{h.school_id}</Badge>
                        </div>
                        <div className="flex items-center gap-4">
                          <Progress value={progress} className="h-1.5 bg-slate-950 flex-1" indicatorClassName={rank === 1 ? "bg-gold-500" : "bg-blue-600"} />
                          <span className="text-[10px] font-black text-slate-500 w-12 text-right">{h.current_signups_count}/{h.target_signups || 25}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-6">
                        <div className="hidden lg:block text-right">
                          <p className="text-[8px] text-gray-600 uppercase font-black tracking-widest">Momentum</p>
                          <span className="text-xs font-bold text-emerald-500 flex items-center justify-end">
                            <TrendingUp className="w-3 h-3 mr-1" /> CLIMBING
                          </span>
                        </div>
                        <Button 
                          onClick={() => handleJoinRace(h.id)} 
                          className="bg-gold-500 hover:bg-gold-600 text-black font-black uppercase text-[10px] h-9 px-8"
                        >
                          Join Cluster
                        </Button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* FINAL CTA */}
          <div className="text-center p-16 rounded-[40px] border border-dashed border-slate-800 bg-slate-900/10">
            <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-6">
              Don't see your building on the board?
            </p>
            <Button 
              onClick={() => navigate('/for-residents')} 
              className="bg-white text-black font-black px-12 py-8 text-lg uppercase tracking-tighter hover:bg-gold-500 transition-colors shadow-2xl"
            >
              Start Your Own Campaign <ArrowRight className="ml-2" />
            </Button>
          </div>

        </div>
      </main>
    </div>
  );
}