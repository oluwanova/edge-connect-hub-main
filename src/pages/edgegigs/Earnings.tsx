// src/pages/edgegigs/Earnings.tsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Wallet, TrendingUp, DollarSign, Clock,  // ← ADD Wallet
  CheckCircle, ArrowRight, Calendar,
  Download, AlertCircle, Award
} from 'lucide-react';
// ... rest of the file remains the same
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { ProtectedRoute } from '@/features/auth/ProtectedRoute';
import { useAuth } from '@/features/auth/AuthContext';

const EarningsContent = () => {
  const navigate = useNavigate();
  const { userData } = useAuth();

  // Mock earnings data
  const earnings = {
    totalEarned: 38500,
    available: 18500,
    pending: 20000,
    withdrawn: 15000,
    transactions: [
      { id: 1, gig: 'Follow & Like 10 Accounts', amount: 500, date: '2025-03-15', status: 'paid' },
      { id: 2, gig: 'Write Product Review', amount: 1000, date: '2025-03-14', status: 'pending' },
      { id: 3, gig: 'Comment on 5 Posts', amount: 300, date: '2025-03-13', status: 'paid' },
      { id: 4, gig: 'Test Mobile App', amount: 2000, date: '2025-03-12', status: 'pending' },
      { id: 5, gig: 'Design Social Graphic', amount: 3000, date: '2025-03-10', status: 'paid' }
    ]
  };

  const handleWithdraw = () => {
    if (earnings.available < 5000) {
      toast({
        title: 'Minimum Withdrawal',
        description: 'Minimum withdrawal amount is ₦5,000.',
        variant: 'default'
      });
      return;
    }
    navigate('/edgefunds/withdraw');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-[#0A1929] to-slate-950 text-white">
      <Navbar />

      <div className="pt-32 pb-12 px-4">
        <div className="container mx-auto max-w-6xl">
          {/* Header */}
          <div className="text-center mb-8">
            <Badge className="mb-4 px-4 py-1 bg-gradient-to-r from-orange-500/20 to-red-600/20 border-orange-500/30 text-orange-300">
              <Wallet className="h-3 w-3 mr-2" />
              My Earnings
            </Badge>
            <h1 className="font-oswald-black text-4xl md:text-5xl font-black text-white uppercase tracking-tight">
              Your{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-500">
                Earnings
              </span>
            </h1>
            <p className="text-slate-300/90 max-w-2xl mx-auto mt-2">
              Track your earnings and withdraw your funds.
            </p>
          </div>

          {/* Summary Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <Card className="bg-slate-900/30 border-slate-800">
              <CardContent className="p-4 text-center">
                <p className="text-[10px] text-gray-400 uppercase tracking-wider">Total Earned</p>
                <p className="text-2xl font-oswald-black text-gold-500">₦{earnings.totalEarned.toLocaleString()}</p>
              </CardContent>
            </Card>
            <Card className="bg-slate-900/30 border-slate-800">
              <CardContent className="p-4 text-center">
                <p className="text-[10px] text-gray-400 uppercase tracking-wider">Available</p>
                <p className="text-2xl font-oswald-black text-emerald-500">₦{earnings.available.toLocaleString()}</p>
              </CardContent>
            </Card>
            <Card className="bg-slate-900/30 border-slate-800">
              <CardContent className="p-4 text-center">
                <p className="text-[10px] text-gray-400 uppercase tracking-wider">Pending</p>
                <p className="text-2xl font-oswald-black text-amber-500">₦{earnings.pending.toLocaleString()}</p>
              </CardContent>
            </Card>
            <Card className="bg-slate-900/30 border-slate-800">
              <CardContent className="p-4 text-center">
                <p className="text-[10px] text-gray-400 uppercase tracking-wider">Withdrawn</p>
                <p className="text-2xl font-oswald-black text-blue-500">₦{earnings.withdrawn.toLocaleString()}</p>
              </CardContent>
            </Card>
          </div>

          {/* Withdraw CTA */}
          <div className="bg-gradient-to-r from-orange-900/20 to-red-900/20 border border-orange-500/20 rounded-2xl p-6 mb-8 flex flex-col md:flex-row items-center justify-between">
            <div>
              <p className="text-sm text-gray-400">Available Balance</p>
              <p className="text-2xl font-oswald-black text-gold-500">₦{earnings.available.toLocaleString()}</p>
            </div>
            <Button
              onClick={handleWithdraw}
              className="bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-400 hover:to-red-500 text-white font-oswald-black uppercase mt-4 md:mt-0"
            >
              <Wallet className="h-4 w-4 mr-2" />
              Withdraw Funds
            </Button>
          </div>

          {/* Transaction History */}
          <h3 className="font-oswald-black text-xl text-white uppercase mb-4">Transaction History</h3>
          <div className="space-y-3">
            {earnings.transactions.map((tx) => (
              <Card key={tx.id} className="bg-slate-900/30 border-slate-800 hover:border-orange-500/30 transition">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-oswald-black text-white uppercase text-sm">{tx.gig}</p>
                      <div className="flex items-center gap-3 mt-1 text-xs text-gray-500">
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" /> {tx.date}
                        </span>
                        <Badge className={tx.status === 'paid' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-amber-500/20 text-amber-400'}>
                          {tx.status === 'paid' ? '✅ Paid' : '⏳ Pending'}
                        </Badge>
                      </div>
                    </div>
                    <p className="text-lg font-oswald-black text-gold-500">₦{tx.amount.toLocaleString()}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Disclaimer */}
          <div className="mt-8 p-4 bg-amber-500/10 border border-amber-500/30 rounded-lg">
            <div className="flex items-start gap-3">
              <AlertCircle className="h-5 w-5 text-amber-500 mt-0.5 flex-shrink-0" />
              <p className="text-xs text-amber-400">
                <span className="font-bold">Note:</span> Withdrawals are processed within 1-3 business days.
                Minimum withdrawal is ₦5,000. A processing fee of 1.5% applies.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Earnings = () => {
  return (
    <ProtectedRoute>
      <EarningsContent />
    </ProtectedRoute>
  );
};

export default Earnings;