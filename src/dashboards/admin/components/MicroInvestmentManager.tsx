// src/dashboards/admin/components/MicroInvestmentManager.tsx
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Wallet, 
  TrendingUp, 
  Users, 
  Calendar, 
  Percent,
  Clock,
  CheckCircle,
  AlertCircle,
  ArrowRight,
  Calculator,
  Zap,
  Building2,
  DollarSign
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export const MicroInvestmentManager = () => {
  const { toast } = useToast();
  const [investmentAmount, setInvestmentAmount] = useState(50000);
  const [showCalculator, setShowCalculator] = useState(false);
  const [selectedProgram, setSelectedProgram] = useState<'solar' | 'throughput'>('throughput');

  // Investment programs
  const programs = [
    {
      id: 'throughput',
      title: 'Bandwidth Infrastructure',
      description: 'Help us increase network throughput in high-density clusters',
      icon: <Zap className="h-5 w-5 text-gold-500" />,
      minAmount: 25000,
      maxAmount: 500000,
      returns: '5% monthly',
      lockup: '3 months minimum',
      target: '₦2,500,000',
      raised: '₦1,200,000',
      progress: 48,
      spots: 25,
      filled: 12
    },
    {
      id: 'solar',
      title: 'Solar Infrastructure',
      description: 'Power our network equipment with renewable energy',
      icon: <Zap className="h-5 w-5 text-emerald-500" />,
      minAmount: 50000,
      maxAmount: 1000000,
      returns: '5% monthly',
      lockup: '3 months minimum',
      target: '₦5,000,000',
      raised: '₦850,000',
      progress: 17,
      spots: 50,
      filled: 8
    }
  ];

  // Active investments (mock data)
  const activeInvestments = [
    {
      id: 1,
      user: 'John Doe',
      amount: 100000,
      program: 'Bandwidth Infrastructure',
      date: '2025-01-15',
      returns: 5000,
      status: 'active',
      nextPayout: '2025-03-15'
    },
    {
      id: 2,
      user: 'Jane Smith',
      amount: 25000,
      program: 'Solar Infrastructure',
      date: '2025-02-01',
      returns: 1250,
      status: 'active',
      nextPayout: '2025-04-01'
    },
    {
      id: 3,
      user: 'Samuel Ade',
      amount: 50000,
      program: 'Bandwidth Infrastructure',
      date: '2025-01-20',
      returns: 2500,
      status: 'completed',
      nextPayout: '2025-02-20'
    }
  ];

  // Calculate returns
  const calculateReturns = (amount: number) => {
    const monthlyReturn = amount * 0.05; // 5% monthly
    const threeMonthReturn = monthlyReturn * 3;
    return {
      monthly: monthlyReturn,
      threeMonth: threeMonthReturn
    };
  };

  const returns = calculateReturns(investmentAmount);

  // Join program handler
  const handleJoinProgram = (programId: string) => {
    toast({
      title: 'Program Selected',
      description: 'An investment representative will contact you shortly',
      variant: 'success'
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="bg-gradient-to-br from-gold-900/20 to-amber-800/20 border-gold-700/30">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="p-4 rounded-full bg-gold-500/20">
              <Wallet className="h-8 w-8 text-gold-500" />
            </div>
            <div className="flex-1 text-center md:text-left">
              <h2 className="text-xl font-bold text-white mb-2">
                Partner With EdgeLinks
              </h2>
              <p className="text-gray-400">
                Want to earn on the side? Provide internet and solar infrastructure for residents and businesses. 
                Join our Partner Network to help us serve clusters better by increasing our throughput and coverage.
              </p>
              <div className="flex items-center gap-4 mt-4 flex-wrap justify-center md:justify-start">
                <Badge className="bg-gold-500/20 text-gold-400 px-3 py-1">
                  5% Monthly Returns
                </Badge>
                <Badge className="bg-gold-500/20 text-gold-400 px-3 py-1">
                  3 Month Minimum Lock-up
                </Badge>
                <Badge className="bg-gold-500/20 text-gold-400 px-3 py-1">
                  Revenue Share Only (No Equity)
                </Badge>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Program Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {programs.map((program) => (
          <Card key={program.id} className="bg-slate-900/50 border-slate-800 hover:border-gold-500/30 transition-all">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-gold-500/10">
                    {program.icon}
                  </div>
                  <div>
                    <h3 className="font-bold text-white">{program.title}</h3>
                    <p className="text-xs text-gray-500">{program.description}</p>
                  </div>
                </div>
                <Badge className="bg-gold-500/20 text-gold-400">Active</Badge>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="bg-slate-800/30 p-2 rounded-lg">
                  <p className="text-[10px] text-gray-500">Min Investment</p>
                  <p className="text-sm font-bold text-white">₦{program.minAmount.toLocaleString()}</p>
                </div>
                <div className="bg-slate-800/30 p-2 rounded-lg">
                  <p className="text-[10px] text-gray-500">Max Investment</p>
                  <p className="text-sm font-bold text-white">₦{program.maxAmount.toLocaleString()}</p>
                </div>
                <div className="bg-slate-800/30 p-2 rounded-lg">
                  <p className="text-[10px] text-gray-500">Returns</p>
                  <p className="text-sm font-bold text-emerald-500">{program.returns}</p>
                </div>
                <div className="bg-slate-800/30 p-2 rounded-lg">
                  <p className="text-[10px] text-gray-500">Lock-up</p>
                  <p className="text-sm font-bold text-amber-500">{program.lockup}</p>
                </div>
              </div>

              {/* Progress */}
              <div className="space-y-2 mb-4">
                <div className="flex justify-between items-center">
                  <span className="text-xs text-gray-400">Funding Progress</span>
                  <span className="text-xs font-bold text-gold-500">{program.raised} / {program.target}</span>
                </div>
                <Progress value={program.progress} className="h-1.5 bg-slate-800" />
              </div>

              {/* Spots */}
              <div className="flex justify-between items-center text-xs text-gray-500 mb-4">
                <span>{program.filled} of {program.spots} spots filled</span>
                <span>{program.spots - program.filled} spots left</span>
              </div>

              <Button
                onClick={() => handleJoinProgram(program.id)}
                className="w-full bg-gradient-to-r from-gold-500 to-gold-600 text-slate-900 font-bold"
              >
                Join Partner Network <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Investment Calculator */}
      <Card className="bg-slate-900/50 border-slate-800">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Calculator className="h-5 w-5 text-gold-500" />
              <CardTitle className="text-white">Investment Calculator</CardTitle>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowCalculator(!showCalculator)}
              className="border-slate-700"
            >
              {showCalculator ? 'Hide' : 'Calculate Returns'}
            </Button>
          </div>
        </CardHeader>
        {showCalculator && (
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm font-medium text-white block mb-2">
                Investment Amount (₦)
              </label>
              <Input
                type="number"
                value={investmentAmount}
                onChange={(e) => setInvestmentAmount(Number(e.target.value))}
                className="bg-slate-800 border-slate-700 text-white"
                min={25000}
                step={5000}
              />
              <p className="text-xs text-gray-500 mt-1">Minimum ₦25,000</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              <Card className="bg-slate-800/30 border-slate-700">
                <CardContent className="p-4">
                  <p className="text-xs text-gray-400 mb-1">Monthly Return (5%)</p>
                  <p className="text-xl font-bold text-emerald-500">
                    ₦{returns.monthly.toLocaleString()}
                  </p>
                  <p className="text-[10px] text-gray-600 mt-1">Paid monthly</p>
                </CardContent>
              </Card>
              <Card className="bg-slate-800/30 border-slate-700">
                <CardContent className="p-4">
                  <p className="text-xs text-gray-400 mb-1">3-Month Return (15%)</p>
                  <p className="text-xl font-bold text-gold-500">
                    ₦{returns.threeMonth.toLocaleString()}
                  </p>
                  <p className="text-[10px] text-gray-600 mt-1">After lock-up period</p>
                </CardContent>
              </Card>
            </div>

            <div className="p-3 bg-slate-800/20 rounded-lg border border-slate-700">
              <p className="text-xs text-gray-400 mb-2">Investment Details:</p>
              <ul className="space-y-1 text-xs">
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-3 w-3 text-emerald-500 shrink-0 mt-0.5" />
                  <span className="text-gray-300">5% fixed monthly return on investment</span>
                </li>
                <li className="flex items-start gap-2">
                  <Clock className="h-3 w-3 text-amber-500 shrink-0 mt-0.5" />
                  <span className="text-gray-300">3-month minimum lock-up period</span>
                </li>
                <li className="flex items-start gap-2">
                  <TrendingUp className="h-3 w-3 text-blue-500 shrink-0 mt-0.5" />
                  <span className="text-gray-300">Revenue share only - no equity dilution</span>
                </li>
                <li className="flex items-start gap-2">
                  <Building2 className="h-3 w-3 text-purple-500 shrink-0 mt-0.5" />
                  <span className="text-gray-300">Funds used for infrastructure expansion</span>
                </li>
              </ul>
            </div>
          </CardContent>
        )}
      </Card>

      {/* Active Investments */}
      <Card className="bg-slate-900/50 border-slate-800">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-gold-500" />
            Active Partner Investments
          </CardTitle>
          <CardDescription className="text-gray-500">
            Current investments in the partner network
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {activeInvestments.map((investment) => (
              <div key={investment.id} className="flex items-center justify-between p-3 bg-slate-800/30 rounded-lg">
                <div>
                  <p className="font-medium text-white">{investment.user}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs text-gray-500">{investment.program}</span>
                    <Badge className={investment.status === 'active' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-blue-500/20 text-blue-400'}>
                      {investment.status}
                    </Badge>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-white">₦{investment.amount.toLocaleString()}</p>
                  <p className="text-xs text-emerald-500">+₦{investment.returns.toLocaleString()} earned</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};