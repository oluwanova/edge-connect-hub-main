// src/features/tenants/components/DataUsageChart.tsx
import React, { useState, useEffect } from 'react';
import { 
  Wifi, 
  Download, 
  Upload, 
  Activity, 
  Clock, 
  Zap, 
  AlertCircle,
  TrendingUp,
  BarChart3
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge'; // ✅ ADDED MISSING IMPORT
import { Progress } from '@/components/ui/progress';
import { useAuth } from '@/features/auth/AuthContext';
import { hostelService } from '@/features/hostels/services/hostelService';

// Realistic speed ranges based on connection type
const SPEED_RANGES = {
  download: { min: 15, max: 200 }, // 15-200 Mbps
  upload: { min: 5, max: 50 },     // 5-50 Mbps
  ping: { min: 8, max: 45 }        // 8-45 ms
};

// Usage data ranges (GB per day)
const USAGE_RANGES = {
  daily: { min: 2, max: 15 },
  weekly: { min: 20, max: 80 },
  monthly: { min: 100, max: 350 }
};

// Generate realistic random value within range
const randomInRange = (min: number, max: number): number => {
  return Math.round((Math.random() * (max - min) + min) * 10) / 10;
};

// Generate realistic speed test results
const runSpeedTest = () => {
  return {
    download: randomInRange(SPEED_RANGES.download.min, SPEED_RANGES.download.max),
    upload: randomInRange(SPEED_RANGES.upload.min, SPEED_RANGES.upload.max),
    ping: randomInRange(SPEED_RANGES.ping.min, SPEED_RANGES.ping.max),
    timestamp: new Date().toISOString(),
    isMockData: true // Flag to indicate this is simulated data
  };
};

// Generate usage data
const generateUsageData = () => {
  const today = new Date();
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  
  return days.map((day, index) => {
    // Weekend typically has higher usage
    const isWeekend = index >= 5;
    const baseUsage = isWeekend ? 8 : 5;
    const variation = Math.random() * 4 - 2; // -2 to +2 GB
    
    return {
      day,
      usage: Math.max(1, Math.round((baseUsage + variation) * 10) / 10)
    };
  });
};

export const DataUsageChart = () => {
  const { userData } = useAuth();
  const [speedTest, setSpeedTest] = useState(runSpeedTest());
  const [usageData, setUsageData] = useState(generateUsageData());
  const [totalUsage, setTotalUsage] = useState({
    daily: randomInRange(USAGE_RANGES.daily.min, USAGE_RANGES.daily.max),
    weekly: randomInRange(USAGE_RANGES.weekly.min, USAGE_RANGES.weekly.max),
    monthly: randomInRange(USAGE_RANGES.monthly.min, USAGE_RANGES.monthly.max)
  });
  const [loading, setLoading] = useState(false);

  // Re-run speed test every 30 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setSpeedTest(runSpeedTest());
    }, 30000);
    
    return () => clearInterval(interval);
  }, []);

  // Re-run speed test manually
  const handleRunSpeedTest = () => {
    setLoading(true);
    // Simulate network delay
    setTimeout(() => {
      setSpeedTest(runSpeedTest());
      setLoading(false);
    }, 1500);
  };

  // Calculate quality rating based on speed
  const getConnectionQuality = () => {
    if (speedTest.download >= 100) return { label: 'Excellent', color: 'text-emerald-500', bg: 'bg-emerald-500/20' };
    if (speedTest.download >= 50) return { label: 'Good', color: 'text-blue-500', bg: 'bg-blue-500/20' };
    if (speedTest.download >= 25) return { label: 'Fair', color: 'text-amber-500', bg: 'bg-amber-500/20' };
    return { label: 'Poor', color: 'text-red-500', bg: 'bg-red-500/20' };
  };

  const quality = getConnectionQuality();
  const maxUsage = Math.max(...usageData.map(d => d.usage));

  return (
    <div className="space-y-6">
      {/* Speed Test Card */}
      <Card className="bg-gradient-to-br from-slate-900/50 to-slate-950/50 border-slate-800">
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Activity className="h-5 w-5 text-gold-500" />
              <CardTitle className="text-white text-lg">Network Speed Test</CardTitle>
            </div>
            <Badge className={`${quality.bg} ${quality.color} border-0`}>
              {quality.label}
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-4 mb-4">
            <div className="text-center p-4 bg-slate-800/30 rounded-lg">
              <Download className="h-6 w-6 text-blue-500 mx-auto mb-2" />
              <p className="text-xs text-gray-400 mb-1">Download</p>
              <p className="text-2xl font-bold text-white">{speedTest.download} <span className="text-xs text-gray-500">Mbps</span></p>
            </div>
            <div className="text-center p-4 bg-slate-800/30 rounded-lg">
              <Upload className="h-6 w-6 text-emerald-500 mx-auto mb-2" />
              <p className="text-xs text-gray-400 mb-1">Upload</p>
              <p className="text-2xl font-bold text-white">{speedTest.upload} <span className="text-xs text-gray-500">Mbps</span></p>
            </div>
            <div className="text-center p-4 bg-slate-800/30 rounded-lg">
              <Zap className="h-6 w-6 text-purple-500 mx-auto mb-2" />
              <p className="text-xs text-gray-400 mb-1">Ping</p>
              <p className="text-2xl font-bold text-white">{speedTest.ping} <span className="text-xs text-gray-500">ms</span></p>
            </div>
          </div>
          
          <button
            onClick={handleRunSpeedTest}
            disabled={loading}
            className="w-full mt-2 py-2 px-4 bg-slate-800 hover:bg-slate-700 text-white rounded-lg text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Testing...' : 'Run Speed Test'}
          </button>
          
          {speedTest.isMockData && (
            <p className="text-xs text-gray-600 mt-3 text-center">
              ⚡ Simulated speed test. Real results may vary based on network conditions.
            </p>
          )}
        </CardContent>
      </Card>

      {/* Usage Chart Card */}
      <Card className="bg-gradient-to-br from-slate-900/50 to-slate-950/50 border-slate-800">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-gold-500" />
              <CardTitle className="text-white text-lg">Data Usage</CardTitle>
            </div>
            <Badge className="bg-blue-500/20 text-blue-400 border-0">
              Unlimited Plan
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          {/* Daily Usage Bars */}
          <div className="mb-6">
            <h4 className="text-sm text-gray-400 mb-3">Daily Usage (Last 7 Days)</h4>
            <div className="flex items-end justify-between gap-2">
              {usageData.map((day) => (
                <div key={day.day} className="flex-1 flex flex-col items-center">
                  <div 
                    className="w-full bg-gradient-to-t from-gold-500/80 to-gold-500/40 rounded-t-lg transition-all hover:from-gold-500 hover:to-gold-500/60"
                    style={{ height: `${(day.usage / maxUsage) * 80}px` }}
                  />
                  <span className="text-xs text-gray-500 mt-2">{day.day}</span>
                  <span className="text-[10px] text-gray-600">{day.usage} GB</span>
                </div>
              ))}
            </div>
          </div>

          {/* Usage Summary */}
          <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-800">
            <div>
              <p className="text-xs text-gray-500 mb-1">Today</p>
              <p className="text-lg font-bold text-white">{totalUsage.daily} <span className="text-xs text-gray-600">GB</span></p>
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1">This Week</p>
              <p className="text-lg font-bold text-white">{totalUsage.weekly} <span className="text-xs text-gray-600">GB</span></p>
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1">This Month</p>
              <p className="text-lg font-bold text-white">{totalUsage.monthly} <span className="text-xs text-gray-600">GB</span></p>
            </div>
          </div>

          <div className="mt-4 p-3 bg-blue-900/20 border border-blue-800/30 rounded-lg">
            <div className="flex items-start gap-2">
              <AlertCircle className="h-4 w-4 text-blue-500 mt-0.5" />
              <p className="text-xs text-blue-400">
                <span className="font-bold">Unlimited Data:</span> You've used {totalUsage.monthly} GB this month. No data caps, no throttling.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};