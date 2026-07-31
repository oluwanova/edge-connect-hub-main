// src/features/investors/components/InvestorCalculator.tsx
import React, { useState, useEffect } from 'react';
import {
  Calculator, TrendingUp, DollarSign, Timer, Zap,
  Info, Users as UsersIcon, Shield, Building,
  Target, Percent, Settings, Eye, AlertTriangle,
  Calendar, Clock, ChevronRight, X, PieChart,
  BarChart3, Wallet, PiggyBank, Briefcase, Lock,
  Gift, Award, ArrowRight, CheckCircle
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';

// ============================================================
// TYPES
// ============================================================
type InvestorType = 'SAVINGS' | 'LUMP_SUM' | 'LOCKED';

interface SavingsInvestor {
  type: 'SAVINGS';
  monthlyContribution: number;
  currentBalance: number;
  monthlyPayoutRate: number; // 10%
  monthlyGrowthRate: number; // 5%
}

interface LumpSumInvestor {
  type: 'LUMP_SUM';
  initialInvestment: number;
  currentBalance: number;
  monthlyPayoutRate: number; // 10%
  monthlyGrowthRate: number; // 5%
}

interface LockedInvestor {
  type: 'LOCKED';
  initialInvestment: number;
  currentBalance: number;
  upfrontRate: number; // 10% at start
  deferredRate: number; // 5% at end
  lockPeriodMonths: number;
}

type Investor = SavingsInvestor | LumpSumInvestor | LockedInvestor;

interface CalculationResult {
  totalDeposits: number;
  totalPayouts: number;
  currentBalance: number;
  totalReturns: number;
  roi: number;
  monthlyBreakdown: {
    month: number;
    balance: number;
    payout: number;
    growth: number;
    deposit?: number;
  }[];
}

// ============================================================
// MAIN COMPONENT
// ============================================================
interface InvestorCalculatorProps {
  onClose?: () => void;
}

export const InvestorCalculator = ({ onClose }: InvestorCalculatorProps) => {
  const { toast } = useToast();

  // ============================================================
  // STATE
  // ============================================================
  const [investorType, setInvestorType] = useState<InvestorType>('SAVINGS');

  // Savings Investor State
  const [monthlyContribution, setMonthlyContribution] = useState(50000);
  const [savingsMonths, setSavingsMonths] = useState(12);

  // Lump Sum Investor State
  const [lumpSumAmount, setLumpSumAmount] = useState(1000000);
  const [lumpSumMonths, setLumpSumMonths] = useState(12);

  // Locked Investor State
  const [lockedAmount, setLockedAmount] = useState(1000000);
  const [lockPeriod, setLockPeriod] = useState(6);

  // Shared Rates
  const [monthlyPayoutRate, setMonthlyPayoutRate] = useState(10); // 10%
  const [monthlyGrowthRate, setMonthlyGrowthRate] = useState(5); // 5%
  const [upfrontRate, setUpfrontRate] = useState(10); // 10%
  const [deferredRate, setDeferredRate] = useState(5); // 5%

  // Results
  const [results, setResults] = useState<CalculationResult | null>(null);
  const [showBreakdown, setShowBreakdown] = useState(false);

  // ============================================================
  // CALCULATION ENGINE
  // ============================================================
  const calculateSavingsInvestor = (
    monthlyContribution: number,
    months: number,
    payoutRate: number,
    growthRate: number
  ): CalculationResult => {
    let balance = 0;
    let totalDeposits = 0;
    let totalPayouts = 0;
    const breakdown: CalculationResult['monthlyBreakdown'] = [];

    for (let month = 1; month <= months; month++) {
      // Add monthly contribution
      balance += monthlyContribution;
      totalDeposits += monthlyContribution;

      // Calculate monthly payout (10% of current balance)
      const monthlyPayout = balance * (payoutRate / 100);
      totalPayouts += monthlyPayout;

      // Calculate growth (5% added to balance)
      const growth = balance * (growthRate / 100);
      balance += growth;

      breakdown.push({
        month,
        balance: Math.round(balance),
        payout: Math.round(monthlyPayout),
        growth: Math.round(growth),
        deposit: monthlyContribution
      });
    }

    const totalReturns = totalPayouts;
    const roi = totalDeposits > 0 ? (totalReturns / totalDeposits) * 100 : 0;

    return {
      totalDeposits: Math.round(totalDeposits),
      totalPayouts: Math.round(totalPayouts),
      currentBalance: Math.round(balance),
      totalReturns: Math.round(totalReturns),
      roi: Math.round(roi * 100) / 100,
      monthlyBreakdown: breakdown
    };
  };

  const calculateLumpSumInvestor = (
    initialInvestment: number,
    months: number,
    payoutRate: number,
    growthRate: number
  ): CalculationResult => {
    let balance = initialInvestment;
    const totalDeposits = initialInvestment;
    let totalPayouts = 0;
    const breakdown: CalculationResult['monthlyBreakdown'] = [];

    for (let month = 1; month <= months; month++) {
      // Calculate monthly payout (10% of current balance)
      const monthlyPayout = balance * (payoutRate / 100);
      totalPayouts += monthlyPayout;

      // Calculate growth (5% added to balance)
      const growth = balance * (growthRate / 100);
      balance += growth;

      breakdown.push({
        month,
        balance: Math.round(balance),
        payout: Math.round(monthlyPayout),
        growth: Math.round(growth)
      });
    }

    const totalReturns = totalPayouts;
    const roi = (totalReturns / totalDeposits) * 100;

    return {
      totalDeposits: Math.round(totalDeposits),
      totalPayouts: Math.round(totalPayouts),
      currentBalance: Math.round(balance),
      totalReturns: Math.round(totalReturns),
      roi: Math.round(roi * 100) / 100,
      monthlyBreakdown: breakdown
    };
  };

  const calculateLockedInvestor = (
    initialInvestment: number,
    months: number,
    upfrontRate: number,
    deferredRate: number
  ): CalculationResult => {
    let balance = initialInvestment;
    const totalDeposits = initialInvestment;
    let totalPayouts = 0;
    const breakdown: CalculationResult['monthlyBreakdown'] = [];

    // Calculate upfront payout (10% at start)
    const upfrontPayout = initialInvestment * (upfrontRate / 100);
    totalPayouts += upfrontPayout;
    balance -= upfrontPayout;

    breakdown.push({
      month: 0,
      balance: Math.round(balance),
      payout: Math.round(upfrontPayout),
      growth: 0,
      deposit: 0
    });

    // Monthly growth without payouts
    for (let month = 1; month <= months; month++) {
      // Growth on remaining balance
      const growth = balance * (deferredRate / 100);
      balance += growth;

      breakdown.push({
        month,
        balance: Math.round(balance),
        payout: 0,
        growth: Math.round(growth)
      });
    }

    // Final payout at end (5% of final balance)
    const finalPayout = balance * (deferredRate / 100);
    totalPayouts += finalPayout;
    balance -= finalPayout;

    // Update last entry with final payout
    const lastIndex = breakdown.length - 1;
    breakdown[lastIndex] = {
      ...breakdown[lastIndex],
      payout: Math.round(finalPayout),
      balance: Math.round(balance)
    };

    const totalReturns = totalPayouts;
    const roi = (totalReturns / totalDeposits) * 100;

    return {
      totalDeposits: Math.round(totalDeposits),
      totalPayouts: Math.round(totalPayouts),
      currentBalance: Math.round(balance),
      totalReturns: Math.round(totalReturns),
      roi: Math.round(roi * 100) / 100,
      monthlyBreakdown: breakdown
    };
  };

  // ============================================================
  // EFFECTS - Auto-calculate when inputs change
  // ============================================================
  useEffect(() => {
    let result: CalculationResult | null = null;

    switch (investorType) {
      case 'SAVINGS':
        result = calculateSavingsInvestor(
          monthlyContribution,
          savingsMonths,
          monthlyPayoutRate,
          monthlyGrowthRate
        );
        break;
      case 'LUMP_SUM':
        result = calculateLumpSumInvestor(
          lumpSumAmount,
          lumpSumMonths,
          monthlyPayoutRate,
          monthlyGrowthRate
        );
        break;
      case 'LOCKED':
        result = calculateLockedInvestor(
          lockedAmount,
          lockPeriod,
          upfrontRate,
          deferredRate
        );
        break;
    }

    setResults(result);
  }, [
    investorType,
    monthlyContribution,
    savingsMonths,
    lumpSumAmount,
    lumpSumMonths,
    lockedAmount,
    lockPeriod,
    monthlyPayoutRate,
    monthlyGrowthRate,
    upfrontRate,
    deferredRate
  ]);

  // ============================================================
  // FORMATTING
  // ============================================================
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(value);
  };

  const formatNumber = (value: number) => {
    return new Intl.NumberFormat('en-NG').format(value);
  };

  // ============================================================
  // HANDLERS
  // ============================================================
  const handleExportData = () => {
    if (!results) return;

    const data = {
      investorType,
      inputs: {
        ...(investorType === 'SAVINGS' && {
          monthlyContribution,
          months: savingsMonths,
          payoutRate: monthlyPayoutRate,
          growthRate: monthlyGrowthRate
        }),
        ...(investorType === 'LUMP_SUM' && {
          initialInvestment: lumpSumAmount,
          months: lumpSumMonths,
          payoutRate: monthlyPayoutRate,
          growthRate: monthlyGrowthRate
        }),
        ...(investorType === 'LOCKED' && {
          initialInvestment: lockedAmount,
          lockPeriod,
          upfrontRate,
          deferredRate
        })
      },
      results
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `investment-scenario-${investorType.toLowerCase()}.json`;
    a.click();
    URL.revokeObjectURL(url);

    toast({
      title: 'Export Complete',
      description: 'Scenario data downloaded as JSON',
      variant: 'success'
    });
  };

  // ============================================================
  // INVESTOR TYPE CONFIGURATIONS
  // ============================================================
  const investorTypes = [
    {
      id: 'SAVINGS' as InvestorType,
      label: 'Monthly Savings',
      icon: PiggyBank,
      description: 'Regular monthly contributions with compound growth',
      color: 'from-blue-500 to-cyan-600',
      features: ['Monthly Contributions', '10% Monthly Payout', '5% Monthly Growth']
    },
    {
      id: 'LUMP_SUM' as InvestorType,
      label: 'Lump Sum Investor',
      icon: Briefcase,
      description: 'One-time investment with monthly returns + growth',
      color: 'from-gold-500 to-amber-600',
      features: ['Single Investment', '10% Monthly Payout', '5% Monthly Growth']
    },
    {
      id: 'LOCKED' as InvestorType,
      label: 'Locked Investor',
      icon: Lock,
      description: 'Locked investment with tiered returns at start and end',
      color: 'from-purple-500 to-pink-600',
      features: ['10% Upfront Payout', '5% Lock Period Growth', '5% Final Payout']
    }
  ];

  // ============================================================
  // RENDER - FIXED WITH PROPER PADDING FOR NAVBAR
  // ============================================================
  return (
    // ✅ FIX: Added pt-20 (80px) to account for fixed navbar
    <div className="w-full max-w-7xl mx-auto pt-20 pb-8 px-4">
      <div className="bg-gradient-to-b from-slate-900/95 to-slate-950/95 border border-slate-800 shadow-2xl rounded-2xl overflow-hidden">
        <CardHeader className="bg-gradient-to-r from-gold-900/10 to-amber-900/10 p-4 md:p-6 border-b border-slate-800">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div className="space-y-1">
              <CardTitle className="text-white font-bold text-xl md:text-2xl flex items-center gap-2 tracking-tight">
                <Calculator className="w-5 h-5 text-gold-500" />
                Investment Calculator
              </CardTitle>
              <p className="text-sm text-gray-400">
                Model different investment strategies
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Badge className="bg-gradient-to-r from-gold-500/20 to-gold-600/20 text-gold-400 border border-gold-500/30 font-medium px-3 py-1.5 text-xs">
                v4.0
              </Badge>
              <Button
                size="sm"
                variant="ghost"
                className="text-xs text-gray-400 hover:text-white"
                onClick={handleExportData}
              >
                Export Data
              </Button>
              {onClose && (
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={onClose}
                  className="text-gray-400 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </Button>
              )}
            </div>
          </div>
        </CardHeader>

        <CardContent className="p-4 md:p-6">
          {/* DISCLAIMER */}
          <div className="mb-6 p-3 md:p-4 bg-amber-500/10 border border-amber-500/30 rounded-lg">
            <div className="flex items-start gap-3">
              <AlertTriangle className="h-5 w-5 text-amber-500 mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-sm text-amber-400 font-medium">Important Disclaimer</p>
                <p className="text-xs text-amber-500/80 mt-1">
                  All projections shown are estimates for illustrative purposes only.
                  Actual returns may vary significantly based on market conditions,
                  performance, and other factors.
                </p>
              </div>
            </div>
          </div>

          {/* INVESTOR TYPE SELECTION */}
          <div className="mb-8">
            <Label className="text-sm font-medium text-gray-300 flex items-center gap-2 mb-3">
              <UsersIcon className="w-4 h-4 text-gold-500" />
              Select Investor Type
            </Label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {investorTypes.map((type) => {
                const Icon = type.icon;
                const isActive = investorType === type.id;
                return (
                  <Card
                    key={type.id}
                    className={`
                      cursor-pointer transition-all
                      ${isActive
                        ? `bg-gradient-to-br ${type.color} border-transparent ring-2 ring-gold-500`
                        : 'bg-slate-800/30 border-slate-700 hover:border-slate-600'
                      }
                    `}
                    onClick={() => setInvestorType(type.id)}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start gap-3">
                        <div className={`p-2 rounded-lg ${isActive ? 'bg-white/20' : 'bg-slate-700/50'}`}>
                          <Icon className={`h-5 w-5 ${isActive ? 'text-white' : 'text-gray-400'}`} />
                        </div>
                        <div>
                          <div className={`font-bold text-sm ${isActive ? 'text-white' : 'text-gray-300'}`}>
                            {type.label}
                          </div>
                          <div className={`text-xs ${isActive ? 'text-white/80' : 'text-gray-500'}`}>
                            {type.description}
                          </div>
                          <div className="flex flex-wrap gap-1 mt-2">
                            {type.features.map((feature) => (
                              <Badge key={feature} className={`text-[7px] uppercase ${isActive ? 'bg-white/20 text-white' : 'bg-slate-700 text-gray-400'}`}>
                                {feature}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* INPUTS */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* Left Column - Investor-specific inputs */}
            <div className="space-y-4">
              {investorType === 'SAVINGS' && (
                <>
                  <div className="bg-slate-800/30 border border-slate-700 rounded-lg p-4">
                    <Label className="text-xs text-gray-400 flex items-center justify-between">
                      <span>Monthly Contribution</span>
                      <span className="text-gold-500 font-bold">{formatCurrency(monthlyContribution)}</span>
                    </Label>
                    <Slider
                      value={[monthlyContribution]}
                      min={10000}
                      max={500000}
                      step={5000}
                      onValueChange={(v) => setMonthlyContribution(v[0])}
                      className="mt-2"
                    />
                    <div className="flex justify-between text-[10px] text-gray-500 mt-1">
                      <span>₦10,000</span>
                      <span>₦500,000</span>
                    </div>
                  </div>

                  <div className="bg-slate-800/30 border border-slate-700 rounded-lg p-4">
                    <Label className="text-xs text-gray-400 flex items-center justify-between">
                      <span>Investment Period</span>
                      <span className="text-gold-500 font-bold">{savingsMonths} months</span>
                    </Label>
                    <Slider
                      value={[savingsMonths]}
                      min={3}
                      max={60}
                      step={1}
                      onValueChange={(v) => setSavingsMonths(v[0])}
                      className="mt-2"
                    />
                    <div className="flex justify-between text-[10px] text-gray-500 mt-1">
                      <span>3 months</span>
                      <span>60 months</span>
                    </div>
                  </div>
                </>
              )}

              {investorType === 'LUMP_SUM' && (
                <>
                  <div className="bg-slate-800/30 border border-slate-700 rounded-lg p-4">
                    <Label className="text-xs text-gray-400 flex items-center justify-between">
                      <span>Initial Investment</span>
                      <span className="text-gold-500 font-bold">{formatCurrency(lumpSumAmount)}</span>
                    </Label>
                    <Slider
                      value={[lumpSumAmount]}
                      min={100000}
                      max={50000000}
                      step={100000}
                      onValueChange={(v) => setLumpSumAmount(v[0])}
                      className="mt-2"
                    />
                    <div className="flex justify-between text-[10px] text-gray-500 mt-1">
                      <span>₦100K</span>
                      <span>₦50M</span>
                    </div>
                  </div>

                  <div className="bg-slate-800/30 border border-slate-700 rounded-lg p-4">
                    <Label className="text-xs text-gray-400 flex items-center justify-between">
                      <span>Investment Period</span>
                      <span className="text-gold-500 font-bold">{lumpSumMonths} months</span>
                    </Label>
                    <Slider
                      value={[lumpSumMonths]}
                      min={3}
                      max={60}
                      step={1}
                      onValueChange={(v) => setLumpSumMonths(v[0])}
                      className="mt-2"
                    />
                    <div className="flex justify-between text-[10px] text-gray-500 mt-1">
                      <span>3 months</span>
                      <span>60 months</span>
                    </div>
                  </div>
                </>
              )}

              {investorType === 'LOCKED' && (
                <>
                  <div className="bg-slate-800/30 border border-slate-700 rounded-lg p-4">
                    <Label className="text-xs text-gray-400 flex items-center justify-between">
                      <span>Initial Investment</span>
                      <span className="text-gold-500 font-bold">{formatCurrency(lockedAmount)}</span>
                    </Label>
                    <Slider
                      value={[lockedAmount]}
                      min={100000}
                      max={50000000}
                      step={100000}
                      onValueChange={(v) => setLockedAmount(v[0])}
                      className="mt-2"
                    />
                    <div className="flex justify-between text-[10px] text-gray-500 mt-1">
                      <span>₦100K</span>
                      <span>₦50M</span>
                    </div>
                  </div>

                  <div className="bg-slate-800/30 border border-slate-700 rounded-lg p-4">
                    <Label className="text-xs text-gray-400 flex items-center justify-between">
                      <span>Lock Period</span>
                      <span className="text-gold-500 font-bold">{lockPeriod} months</span>
                    </Label>
                    <Slider
                      value={[lockPeriod]}
                      min={3}
                      max={36}
                      step={1}
                      onValueChange={(v) => setLockPeriod(v[0])}
                      className="mt-2"
                    />
                    <div className="flex justify-between text-[10px] text-gray-500 mt-1">
                      <span>3 months</span>
                      <span>36 months</span>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Right Column - Rate Controls */}
            <div className="space-y-4">
              {investorType !== 'LOCKED' ? (
                <>
                  <div className="bg-slate-800/30 border border-slate-700 rounded-lg p-4">
                    <div className="flex items-center justify-between">
                      <Label className="text-xs text-gray-400">Monthly Payout Rate</Label>
                      <span className="text-emerald-400 font-bold">{monthlyPayoutRate}%</span>
                    </div>
                    <Slider
                      value={[monthlyPayoutRate]}
                      min={5}
                      max={20}
                      step={0.5}
                      onValueChange={(v) => setMonthlyPayoutRate(v[0])}
                      className="mt-2"
                    />
                    <p className="text-[10px] text-gray-500 mt-1">Paid out monthly from your balance</p>
                  </div>

                  <div className="bg-slate-800/30 border border-slate-700 rounded-lg p-4">
                    <div className="flex items-center justify-between">
                      <Label className="text-xs text-gray-400">Monthly Growth Rate</Label>
                      <span className="text-gold-500 font-bold">{monthlyGrowthRate}%</span>
                    </div>
                    <Slider
                      value={[monthlyGrowthRate]}
                      min={2}
                      max={15}
                      step={0.5}
                      onValueChange={(v) => setMonthlyGrowthRate(v[0])}
                      className="mt-2"
                    />
                    <p className="text-[10px] text-gray-500 mt-1">Added to your account balance monthly</p>
                  </div>
                </>
              ) : (
                <>
                  <div className="bg-slate-800/30 border border-slate-700 rounded-lg p-4">
                    <div className="flex items-center justify-between">
                      <Label className="text-xs text-gray-400">Upfront Payout Rate</Label>
                      <span className="text-gold-500 font-bold">{upfrontRate}%</span>
                    </div>
                    <Slider
                      value={[upfrontRate]}
                      min={5}
                      max={20}
                      step={0.5}
                      onValueChange={(v) => setUpfrontRate(v[0])}
                      className="mt-2"
                    />
                    <p className="text-[10px] text-gray-500 mt-1">Paid immediately at investment start</p>
                  </div>

                  <div className="bg-slate-800/30 border border-slate-700 rounded-lg p-4">
                    <div className="flex items-center justify-between">
                      <Label className="text-xs text-gray-400">Lock Period Growth Rate</Label>
                      <span className="text-emerald-400 font-bold">{deferredRate}%</span>
                    </div>
                    <Slider
                      value={[deferredRate]}
                      min={2}
                      max={15}
                      step={0.5}
                      onValueChange={(v) => setDeferredRate(v[0])}
                      className="mt-2"
                    />
                    <p className="text-[10px] text-gray-500 mt-1">Applied monthly during lock period + final payout</p>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* RESULTS */}
          {results && (
            <div className="space-y-6">
              {/* Summary Cards */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                <Card className="bg-gradient-to-br from-blue-900/20 to-transparent border-blue-800/30">
                  <CardContent className="p-3 text-center">
                    <p className="text-[10px] text-gray-400 uppercase tracking-wider">Total Deposits</p>
                    <p className="text-lg font-oswald-black text-white">{formatCurrency(results.totalDeposits)}</p>
                  </CardContent>
                </Card>
                <Card className="bg-gradient-to-br from-emerald-900/20 to-transparent border-emerald-800/30">
                  <CardContent className="p-3 text-center">
                    <p className="text-[10px] text-gray-400 uppercase tracking-wider">Total Payouts</p>
                    <p className="text-lg font-oswald-black text-emerald-400">{formatCurrency(results.totalPayouts)}</p>
                  </CardContent>
                </Card>
                <Card className="bg-gradient-to-br from-gold-900/20 to-transparent border-gold-800/30">
                  <CardContent className="p-3 text-center">
                    <p className="text-[10px] text-gray-400 uppercase tracking-wider">Final Balance</p>
                    <p className="text-lg font-oswald-black text-gold-500">{formatCurrency(results.currentBalance)}</p>
                  </CardContent>
                </Card>
                <Card className="bg-gradient-to-br from-purple-900/20 to-transparent border-purple-800/30">
                  <CardContent className="p-3 text-center">
                    <p className="text-[10px] text-gray-400 uppercase tracking-wider">ROI</p>
                    <p className="text-lg font-oswald-black text-purple-400">{results.roi}%</p>
                  </CardContent>
                </Card>
              </div>

              {/* Monthly Breakdown Toggle */}
              <Button
                variant="outline"
                onClick={() => setShowBreakdown(!showBreakdown)}
                className="w-full border-slate-700 text-white hover:border-gold-500 hover:bg-gold-500/10"
              >
                {showBreakdown ? 'Hide' : 'Show'} Monthly Breakdown
                <ChevronRight className={`h-4 w-4 ml-2 transition-transform ${showBreakdown ? 'rotate-90' : ''}`} />
              </Button>

              {/* Monthly Breakdown Table */}
              {showBreakdown && (
                <div className="bg-slate-800/30 border border-slate-700 rounded-lg overflow-x-auto max-h-80 overflow-y-auto">
                  <table className="w-full text-xs">
                    <thead className="bg-slate-800/50 sticky top-0">
                      <tr>
                        <th className="p-2 text-left text-gray-400 font-bold uppercase tracking-wider">Month</th>
                        <th className="p-2 text-right text-gray-400 font-bold uppercase tracking-wider">Balance</th>
                        <th className="p-2 text-right text-gray-400 font-bold uppercase tracking-wider">Payout</th>
                        <th className="p-2 text-right text-gray-400 font-bold uppercase tracking-wider">Growth</th>
                        {investorType === 'SAVINGS' && (
                          <th className="p-2 text-right text-gray-400 font-bold uppercase tracking-wider">Deposit</th>
                        )}
                      </tr>
                    </thead>
                    <tbody>
                      {results.monthlyBreakdown.map((row, index) => (
                        <tr key={index} className="border-t border-slate-800/50 hover:bg-slate-800/30">
                          <td className="p-2 text-gray-300 font-bold">{row.month === 0 ? 'Start' : row.month}</td>
                          <td className="p-2 text-right text-white font-bold">{formatCurrency(row.balance)}</td>
                          <td className="p-2 text-right text-emerald-400">{row.payout > 0 ? formatCurrency(row.payout) : '-'}</td>
                          <td className="p-2 text-right text-gold-500">{row.growth > 0 ? formatCurrency(row.growth) : '-'}</td>
                          {investorType === 'SAVINGS' && (
                            <td className="p-2 text-right text-blue-400">{row.deposit ? formatCurrency(row.deposit) : '-'}</td>
                          )}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {/* Visual Summary */}
              <div className="bg-gradient-to-r from-slate-800/30 to-transparent border border-slate-700 rounded-lg p-4">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-emerald-400" />
                      <span className="text-xs text-gray-400">Total Payout: {formatCurrency(results.totalPayouts)}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-gold-500" />
                      <span className="text-xs text-gray-400">Final Balance: {formatCurrency(results.currentBalance)}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-gray-400">Total ROI:</span>
                    <span className="text-sm font-bold text-purple-400">{results.roi}%</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <Button
                  className="flex-1 bg-gradient-to-r from-gold-500 to-amber-600 hover:from-gold-400 hover:to-amber-500 text-slate-950 font-oswald-black h-12"
                  onClick={() => {
                    toast({
                      title: 'Investment Plan Selected',
                      description: 'An investment representative will contact you shortly.',
                      variant: 'success'
                    });
                  }}
                >
                  <Wallet className="h-4 w-4 mr-2" />
                  Start Investing
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
                <Button
                  variant="outline"
                  className="flex-1 border-slate-700 text-gray-300 hover:text-white h-12"
                  onClick={() => {
                    toast({
                      title: 'Consultation Requested',
                      description: 'An advisor will reach out within 24 hours.',
                      variant: 'default'
                    });
                  }}
                >
                  <Calendar className="h-4 w-4 mr-2" />
                  Schedule Consultation
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </div>
    </div>
  );
};

export default InvestorCalculator;