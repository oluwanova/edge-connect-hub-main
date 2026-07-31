// src/pages/edgefunds/Portfolio.tsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Wallet, TrendingUp, DollarSign, Clock, 
  Shield, ArrowRight, CheckCircle, AlertCircle,
  Calendar, Download, BarChart3, PieChart
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { useAuth } from '@/features/auth/AuthContext';
import { ProtectedRoute } from '@/features/auth/ProtectedRoute';

const PortfolioContent = () => {
  const navigate = useNavigate();
  const { userData } = useAuth();

  // Mock investment data
  const investments = [
    {
      id: 1,
      name: 'Bandwidth Infrastructure',
      amount: 100000,
      returns: 5000,
      date: '2025-01-15',
      status: 'active',
      nextPayout: '2025-03-15',
      progress: 75
    },
    {
      id: 2,
      name: 'Solar Infrastructure',
      amount: 25000,
      returns: 1250,
      date: '2025-02-01',
      status: 'active',
      nextPayout: '2025-04-01',
      progress: 40
    },
    {
      id: 3,
      name: 'Premium Portfolio',
      amount: 250000,
      returns: 17500,
      date: '2025-01-20',
      status: 'active',
      nextPayout: '2025-03-20',
      progress: 60
    }
  ];

  const totalInvested = investments.reduce((sum, inv) => sum + inv.amount, 0);
  const totalReturns = investments.reduce((sum, inv) => sum + inv.returns, 0);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-[#0A1929] to-slate-950 text-white">
      <Navbar />
      
      <div className="pt-32 pb-12 px-4">
        <div className="container mx-auto max-w-6xl">
          {/* Header */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
            <div>
              <Badge className="mb-2 px-4 py-1 bg-gradient-to-r from-gold-500/20 to-amber-600/20 border-gold-500/30 text-gold-300">
                <Wallet className="h-3 w-3 mr-2" />
                My Portfolio
              </Badge>
              <h1 className="font-oswald-black text-3xl md:text-4xl font-black text-white uppercase tracking-tight">
                Investment{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-amber-500">
                  Portfolio
                </span>
              </h1>
              <p className="text-slate-300/90 mt-2">
                Track your investments and earnings.
              </p>
            </div>
            <div className="flex gap-3">
              <Button
                onClick={() => navigate('/edgefunds/plans')}
                className="bg-gradient-to-r from-gold-500 to-amber-600 hover:from-gold-400 hover:to-amber-500 text-slate-950 font-oswald-black uppercase"
              >
                Invest More
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
              <Button
                onClick={() => navigate('/edgefunds/withdraw')}
                variant="outline"
                className="border-slate-700 text-white hover:border-gold-500 hover:bg-gold-500/10"
              >
                Withdraw
              </Button>
            </div>
          </div>

          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <Card className="bg-slate-900/30 border-slate-800">
              <CardContent className="p-4">
                <p className="text-xs text-gray-400 uppercase tracking-wider">Total Invested</p>
                <p className="text-2xl font-oswald-black text-gold-500">₦{totalInvested.toLocaleString()}</p>
              </CardContent>
            </Card>
            <Card className="bg-slate-900/30 border-slate-800">
              <CardContent className="p-4">
                <p className="text-xs text-gray-400 uppercase tracking-wider">Total Returns</p>
                <p className="text-2xl font-oswald-black text-emerald-500">₦{totalReturns.toLocaleString()}</p>
              </CardContent>
            </Card>
            <Card className="bg-slate-900/30 border-slate-800">
              <CardContent className="p-4">
                <p className="text-xs text-gray-400 uppercase tracking-wider">Active Investments</p>
                <p className="text-2xl font-oswald-black text-white">{investments.length}</p>
              </CardContent>
            </Card>
            <Card className="bg-slate-900/30 border-slate-800">
              <CardContent className="p-4">
                <p className="text-xs text-gray-400 uppercase tracking-wider">Next Payout</p>
                <p className="text-2xl font-oswald-black text-amber-500">₦{investments[0]?.returns.toLocaleString() || 0}</p>
              </CardContent>
            </Card>
          </div>

          {/* Investment List */}
          <h3 className="font-oswald-black text-xl text-white uppercase mb-4">Active Investments</h3>
          <div className="space-y-4">
            {investments.map((investment) => (
              <Card key={investment.id} className="bg-slate-900/30 border-slate-800 hover:border-gold-500/30 transition">
                <CardContent className="p-4">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                      <h4 className="font-oswald-black text-white uppercase">{investment.name}</h4>
                      <div className="flex flex-wrap items-center gap-3 mt-1 text-xs">
                        <span className="text-gray-400">Invested: ₦{investment.amount.toLocaleString()}</span>
                        <span className="text-emerald-400">Returns: ₦{investment.returns.toLocaleString()}</span>
                        <span className="text-gray-400">Next Payout: {investment.nextPayout}</span>
                        <Badge className="bg-emerald-500/20 text-emerald-400 text-[8px] uppercase">
                          {investment.status}
                        </Badge>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="text-sm text-gray-400">Progress</p>
                        <p className="text-sm font-bold text-white">{investment.progress}%</p>
                      </div>
                      <div className="w-20 bg-slate-800 rounded-full h-2">
                        <div 
                          className="bg-gradient-to-r from-gold-500 to-amber-600 h-2 rounded-full transition-all" 
                          style={{ width: `${investment.progress}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {investments.length === 0 && (
            <div className="text-center py-12">
              <Wallet className="h-12 w-12 text-gray-600 mx-auto mb-4" />
              <p className="text-gray-400">No active investments yet.</p>
              <Button
                onClick={() => navigate('/edgefunds/plans')}
                className="mt-4 bg-gradient-to-r from-gold-500 to-amber-600 text-slate-950 font-oswald-black"
              >
                Start Investing
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </div>
          )}

          {/* Disclaimer */}
          <div className="mt-8 p-4 bg-amber-500/10 border border-amber-500/30 rounded-lg">
            <div className="flex items-start gap-3">
              <AlertCircle className="h-5 w-5 text-amber-500 mt-0.5 flex-shrink-0" />
              <p className="text-xs text-amber-400">
                <span className="font-bold">Note:</span> All returns shown are projections based on current performance.
                Actual returns may vary. Always review your investment terms.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Portfolio = () => {
  return (
    <ProtectedRoute requiredRole="investor">
      <PortfolioContent />
    </ProtectedRoute>
  );
};

export default Portfolio;