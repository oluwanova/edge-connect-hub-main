// src/features/tenants/components/ConnectionStatus.tsx
import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Wifi,
  WifiOff,
  Activity,
  Users,
  RefreshCw,
  Satellite,
  ArrowRight,
  Clock,
  Zap,
  CheckCircle
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

// Import the speed test package
import { runSpeedTest } from '@onlyrex/pulse';

interface ConnectionStatusProps {
  hostelId?: string;
}

export const ConnectionStatus: React.FC<ConnectionStatusProps> = ({ hostelId }) => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(!!hostelId);
  const [speedTesting, setSpeedTesting] = useState(false);

  const [connectionStatus, setConnectionStatus] = useState({
    isConnected: true,
    download: 0,
    upload: 0,
    ping: 0,
    lastTested: null as Date | null
  });

  // Starlink data
  const starlinkData = {
    download: '100-200',
    upload: '10-20',
    ping: '20-40',
    price: '₦57k'
  };

  // EdgeLinks advantages
  const advantages = [
    { icon: <Users className="h-5 w-5 text-blue-400" />, text: 'Shared cost' },
    { icon: <Users className="h-5 w-5 text-green-400" />, text: 'Community price' },
    { icon: <Clock className="h-5 w-5 text-amber-500" />, text: '24/7 uptime' },
    { icon: <Wifi className="h-5 w-5 text-emerald-500" />, text: 'Unlimited' },
    { icon: <CheckCircle className="h-5 w-5 text-gold-500" />, text: 'No upfront' }
  ];

  // ============================================================
  // ACCURATE SPEED TEST USING @ONLYREX/PULSE
  // ============================================================
  const runAccurateSpeedTest = useCallback(async (showToastMessage = true) => {
    setSpeedTesting(true);
    try {
      const result = await runSpeedTest();

      setConnectionStatus({
        isConnected: true,
        download: parseFloat(result.download),
        upload: parseFloat(result.upload),
        ping: parseFloat(result.ping),
        lastTested: new Date()
      });

      if (showToastMessage) {
        toast({
          title: '✓ Speed Test Complete',
          description: `${result.download} Mbps ↓ | ${result.upload} Mbps ↑ | ${result.ping} ms`,
          variant: 'success'
        });
      }
    } catch (error) {
      console.error('Speed test failed:', error);
      toast({
        title: 'Speed Test Failed',
        description: 'Please check your connection and try again',
        variant: 'destructive'
      });
    } finally {
      setSpeedTesting(false);
    }
  }, [toast]);

  // Run initial speed test on mount
  useEffect(() => {
    runAccurateSpeedTest(false);

    if (hostelId) {
      setTimeout(() => {
        setStats({ progress: 75, totalTenants: 20, targetSignups: 25 });
        setLoading(false);
      }, 500);
    }
  }, [hostelId]);

  if (loading) {
    return (
      <Card className="bg-slate-900/50 border-slate-800">
        <CardContent className="p-4">
          <div className="animate-pulse h-20 bg-slate-800 rounded"></div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-slate-900/50 border-slate-800">
      <CardContent className="p-4">
        {/* TOP ROW - 9 CARDS - REDUCED HEIGHT */}
        <div className="grid grid-cols-3 lg:grid-cols-9 gap-2 mb-4">
          
          {/* COL 1: Status - REDUCED HEIGHT */}
          <div className="bg-slate-800/30 p-3 rounded-lg flex flex-col items-center justify-center min-h-[100px]">
            {connectionStatus.isConnected ? (
              <div className="relative">
                <Wifi className="h-8 w-8 text-emerald-500" />
                <div className="absolute -top-1 -right-1 w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
              </div>
            ) : (
              <WifiOff className="h-8 w-8 text-gray-500" />
            )}
            <span className="text-[10px] font-bold text-gray-400 mt-1">STATUS</span>
            <span className="text-xs font-bold text-white">ACTIVE</span>
          </div>

          {/* COL 2: Download - REDUCED HEIGHT */}
          <div className="bg-slate-800/30 p-3 rounded-lg flex flex-col items-center justify-center min-h-[100px]">
            <span className="text-[10px] font-bold text-gray-400 mb-1 flex items-center gap-1">
              <span className="text-emerald-500 text-xs">↓</span> DOWN
            </span>
            <span className="text-2xl font-black text-emerald-500">
              {connectionStatus.download > 0 ? connectionStatus.download : '--'}
            </span>
            <span className="text-[10px] font-bold text-gray-400 mt-1">Mbps</span>
          </div>

          {/* COL 3: Upload - REDUCED HEIGHT */}
          <div className="bg-slate-800/30 p-3 rounded-lg flex flex-col items-center justify-center min-h-[100px]">
            <span className="text-[10px] font-bold text-gray-400 mb-1 flex items-center gap-1">
              <span className="text-blue-500 text-xs">↑</span> UP
            </span>
            <span className="text-2xl font-black text-blue-500">
              {connectionStatus.upload > 0 ? connectionStatus.upload : '--'}
            </span>
            <span className="text-[10px] font-bold text-gray-400 mt-1">Mbps</span>
          </div>

          {/* COL 4: Ping - REDUCED HEIGHT */}
          <div className="bg-slate-800/30 p-3 rounded-lg flex flex-col items-center justify-center min-h-[100px]">
            <span className="text-[10px] font-bold text-gray-400 mb-1 flex items-center gap-1">
              <Activity className="h-3 w-3 text-purple-500" /> PING
            </span>
            <span className="text-2xl font-black text-purple-500">
              {connectionStatus.ping > 0 ? connectionStatus.ping : '--'}
            </span>
            <span className="text-[10px] font-bold text-gray-400 mt-1">ms</span>
          </div>

          {/* COL 5: Buttons - REDUCED HEIGHT */}
          <div className="bg-slate-800/30 p-3 rounded-lg flex flex-col items-center justify-center gap-2 min-h-[100px]">
            <Button
              onClick={() => runAccurateSpeedTest(true)}
              disabled={speedTesting}
              variant="outline"
              className="w-full h-7 text-[8px] border-gold-500/30 text-gold-500 font-bold"
            >
              <RefreshCw className={`h-2 w-2 mr-1 ${speedTesting ? 'animate-spin' : ''}`} />
              TEST
            </Button>
            <Button
              variant="outline"
              className="w-full h-7 text-[8px] border-gold-500/30 text-gold-500 font-bold"
              onClick={() => {}}
            >
              <Satellite className="h-2 w-2 mr-1" />
              LINK
            </Button>
          </div>

          {/* COL 6: Starlink Download - REDUCED HEIGHT */}
          <div className="bg-amber-500/5 p-3 rounded-lg border border-amber-500/20 flex flex-col items-center justify-center min-h-[100px]">
            <span className="text-[10px] font-bold text-amber-500/70 mb-1">S↓</span>
            <span className="text-2xl font-black text-emerald-500/80">{starlinkData.download}</span>
            <span className="text-[10px] font-bold text-amber-500/50 mt-1">Mbps</span>
          </div>

          {/* COL 7: Starlink Upload - REDUCED HEIGHT */}
          <div className="bg-amber-500/5 p-3 rounded-lg border border-amber-500/20 flex flex-col items-center justify-center min-h-[100px]">
            <span className="text-[10px] font-bold text-amber-500/70 mb-1">S↑</span>
            <span className="text-2xl font-black text-blue-500/80">{starlinkData.upload}</span>
            <span className="text-[10px] font-bold text-amber-500/50 mt-1">Mbps</span>
          </div>

          {/* COL 8: Starlink Ping - REDUCED HEIGHT */}
          <div className="bg-amber-500/5 p-3 rounded-lg border border-amber-500/20 flex flex-col items-center justify-center min-h-[100px]">
            <span className="text-[10px] font-bold text-amber-500/70 mb-1">Sms</span>
            <span className="text-2xl font-black text-purple-500/80">{starlinkData.ping}</span>
            <span className="text-[10px] font-bold text-amber-500/50 mt-1">ms</span>
          </div>

          {/* COL 9: Starlink Price - REDUCED HEIGHT */}
          <div className="bg-amber-500/5 p-3 rounded-lg border border-amber-500/20 flex flex-col items-center justify-center min-h-[100px]">
            <span className="text-[10px] font-bold text-amber-500/70 mb-1">PRICE</span>
            <Badge className="bg-amber-500/20 text-amber-400 text-sm px-2 py-1">
              {starlinkData.price}
            </Badge>
          </div>
        </div>

        {/* BOTTOM ROW - 5 ADVANTAGES CARD - FULL WIDTH */}
        <div className="w-full">
          <div className="bg-gradient-to-r from-gold-500/10 via-amber-500/10 to-gold-500/10 p-3 rounded-lg border border-gold-500/20">
            <div className="grid grid-cols-2 lg:grid-cols-5 gap-2">
              {advantages.map((adv, index) => (
                <div key={index} className="flex items-center gap-2 justify-center lg:justify-start">
                  {adv.icon}
                  <span className="text-xs font-bold text-gray-200">{adv.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Progress Bar - Only if hostelId */}
        {hostelId && stats && (
          <div className="mt-4">
            <div className="flex justify-between items-center mb-1">
              <span className="text-xs text-gray-400 font-bold">COMMUNITY PROGRESS</span>
              <span className="text-xs font-bold text-gold-500">
                {stats.totalTenants}/{stats.targetSignups}
              </span>
            </div>
            <Progress
              value={stats.progress}
              className="h-2 bg-slate-800"
              indicatorClassName="bg-gold-500"
            />
          </div>
        )}

        {/* Last tested timestamp */}
        {connectionStatus.lastTested && (
          <div className="mt-3 text-right">
            <span className="text-xs text-gray-600">
              Last tested: {connectionStatus.lastTested.toLocaleTimeString()}
            </span>
          </div>
        )}
      </CardContent>
    </Card>
  );
};