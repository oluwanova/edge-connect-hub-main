///edge-connect-hub-main\src\components\LiveActivityFeed.tsx
import React, { useState, useEffect } from 'react';
import { collection, query, orderBy, limit, onSnapshot } from 'firebase/firestore';
import { db } from '@/core/config/firebase';  // ✅ NEW PATH
import { Card } from '@/components/ui/card';
import { Zap, Building2, TrendingUp, ShieldCheck } from 'lucide-react';

interface Activity {
  id: string;
  title: string;
  subtitle: string;
  action: string;
  time: string;
  isReal: boolean;
}

export const LiveActivityFeed: React.FC = () => {
  const [activities, setActivities] = useState<Activity[]>([]);

  useEffect(() => {
    // We query 'hostels' instead of 'users' because hostels are public
    const q = query(
      collection(db, "hostels"),
      orderBy("created_at", "desc"),
      limit(5)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const realActivities = snapshot.docs.map(doc => {
        const data = doc.data() as HostelData;
        return {
          id: doc.id,
          title: data.name,
          subtitle: data.school_id,
          action: "New campaign initiated for",
          time: "Just now",
          isReal: true
        };
      });

      // Humble Padding: Keeps the feed moving even if zero real hostels exist
      const systemPadding: Activity[] = [
        { id: 'sys1', title: "Network Node", subtitle: "Edge Hub 01", action: "Optimizing bandwidth for", time: "Active", isReal: false },
        { id: 'sys2', title: "Security Core", subtitle: "Verified", action: "System integrity check", time: "Stable", isReal: false }
      ];

      // Mix real data at the top, padding at bottom
      setActivities([...realActivities, ...systemPadding].slice(0, 5));
    }, (error) => {
      console.error("Feed error:", error);
    });

    return () => unsubscribe();
  }, []);

  return (
    <div className="space-y-3">
      {activities.map((act) => (
        <Card
          key={act.id}
          className={`p-4 border-blue-900 flex items-center gap-4 transition-all duration-700 animate-in fade-in slide-in-from-right-4 ${act.isReal ? 'bg-blue-900/20 border-gold-500/30 shadow-lg' : 'bg-black/20 opacity-50'
            }`}
        >
          <div className={`p-2 rounded-full ${act.isReal ? 'bg-gold-500/20 text-gold-500' : 'bg-blue-500/10 text-blue-400'}`}>
            {act.isReal ? <Zap className="w-4 h-4" /> : <ShieldCheck className="w-4 h-4" />}
          </div>
          <div className="flex-grow">
            <p className="text-[11px] text-white leading-tight">
              {act.isReal ? (
                <>
                  {act.action} <span className="font-black text-gold-500 uppercase">{act.title}</span>
                </>
              ) : (
                <>
                  <span className="text-blue-400 font-bold uppercase">{act.title}</span>: {act.action}
                </>
              )}
            </p>
            <p className="text-[9px] text-gray-500 uppercase font-black mt-1 tracking-widest">
              {act.subtitle} • {act.time}
            </p>
          </div>
          {act.isReal && (
            <div className="flex items-center gap-1">
              <div className="w-1 h-1 bg-green-500 rounded-full animate-ping" />
            </div>
          )}
        </Card>
      ))}
    </div>
  );
};