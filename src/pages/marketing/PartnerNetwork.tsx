// src/pages/marketing/PartnerNetwork.tsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/features/auth/AuthContext';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { Slider } from '@/components/ui/slider';
import { useToast } from '@/hooks/use-toast';
import {
    Wallet,
    TrendingUp,
    Zap,
    Clock,
    CheckCircle,
    ArrowRight,
    Calculator,
    DollarSign,
    Percent,
    Users,
    Shield,
    Info,
    MessageSquare,
    Rocket,
    Layers,
    UsersRound,
    Sun,
    Wifi,
    Landmark,
    CreditCard,
    Smartphone,
    Globe,
    PiggyBank
} from 'lucide-react';

export default function PartnerNetworkPage() {
    const navigate = useNavigate();
    const { toast } = useToast();
    const { userData, isAuthenticated } = useAuth();

    // State for investment calculator
    const [investmentAmount, setInvestmentAmount] = useState(50000);
    const [selectedMonths, setSelectedMonths] = useState(3);
    const [selectedPool, setSelectedPool] = useState<'bandwidth' | 'solar' | 'crowd'>('crowd');
    const [showCalculator, setShowCalculator] = useState(false);

    // Crowd pool state
    const [crowdPoolAmount, setCrowdPoolAmount] = useState(25000);
    const [poolParticipants, setPoolParticipants] = useState(10);
    const [customPoolName, setCustomPoolName] = useState('');

    // Investment programs
    const programs = [
        {
            id: 'bandwidth',
            title: 'Bandwidth Infrastructure',
            shortTitle: 'Bandwidth Pool',
            description: 'Help us increase network throughput in high-density clusters',
            icon: <Wifi className="h-6 w-6 text-gold-500" />,
            longDescription: 'Your investment helps us deploy more access points, upgrade backhaul connections, and increase overall network capacity in student hostels and communities.',
            minAmount: 25000,
            maxAmount: 500000,
            returns: '5% monthly',
            lockup: '3 months minimum',
            target: '₦2,500,000',
            raised: '₦1,200,000',
            progress: 48,
            spots: 25,
            filled: 12,
            color: 'gold',
            features: [
                '5% fixed monthly returns',
                '3-month minimum lock-up',
                'Revenue share only (no equity)',
                'Funds used for bandwidth expansion',
                'Monthly payout to wallet'
            ]
        },
        {
            id: 'solar',
            title: 'Solar Infrastructure',
            shortTitle: 'Solar Pool',
            description: 'Power our network equipment with renewable energy',
            icon: <Sun className="h-6 w-6 text-emerald-500" />,
            longDescription: 'Invest in solar panels and battery backup systems that keep our network running 24/7, even during grid failures. Green energy, reliable connectivity.',
            minAmount: 50000,
            maxAmount: 1000000,
            returns: '5% monthly',
            lockup: '3 months minimum',
            target: '₦5,000,000',
            raised: '₦850,000',
            progress: 17,
            spots: 50,
            filled: 8,
            color: 'emerald',
            features: [
                '5% fixed monthly returns',
                '3-month minimum lock-up',
                'Revenue share only (no equity)',
                'Funds used for solar deployment',
                'Monthly payout to wallet'
            ]
        },
        {
            id: 'crowd',
            title: 'Crowd Funded Pool',
            shortTitle: 'Community Pool',
            description: 'Pool resources with others to fund larger infrastructure',
            icon: <UsersRound className="h-6 w-6 text-purple-500" />,
            longDescription: 'Join with other community members to create custom investment pools. Perfect for groups, hostels, or communities wanting to invest together.',
            minAmount: 25000,
            maxAmount: 10000000,
            returns: '5% monthly',
            lockup: '3-12 months (customizable)',
            target: '₦10,000,000',
            raised: '₦2,300,000',
            progress: 23,
            spots: 100,
            filled: 34,
            color: 'purple',
            features: [
                '5% fixed monthly returns',
                'Customizable lock-up periods',
                'Pool resources with minimum 10 people',
                'Create named pools for your community',
                'Collective voting on infrastructure projects',
                'Transparent pool management'
            ]
        }
    ];

    // Duration options
    const durationOptions = [3, 6, 9, 12];

    // Calculate returns
    const calculateReturns = (amount: number, months: number) => {
        const monthlyReturn = amount * 0.05;
        const totalReturn = monthlyReturn * months;
        const totalPayout = amount + totalReturn;
        return {
            monthly: monthlyReturn,
            total: totalReturn,
            totalPayout: totalPayout,
            apr: 60 // 5% * 12 months
        };
    };

    const returns = calculateReturns(investmentAmount, selectedMonths);
    const selectedProgramData = programs.find(p => p.id === selectedPool);

    // Calculate pool metrics
    const calculatePoolMetrics = (perPersonAmount: number, participants: number) => {
        const totalPool = perPersonAmount * participants;
        const monthlyReturn = totalPool * 0.05;
        const perPersonMonthlyReturn = perPersonAmount * 0.05;
        return {
            totalPool,
            monthlyReturn,
            perPersonMonthlyReturn
        };
    };

    const poolMetrics = calculatePoolMetrics(crowdPoolAmount, poolParticipants);

    const handleInvest = () => {
        if (!isAuthenticated) {
            toast({
                title: 'Authentication Required',
                description: 'Please log in to invest in our partner network',
                variant: 'default'
            });
            navigate('/login', { state: { from: '/partner-network' } });
            return;
        }

        toast({
            title: selectedPool === 'crowd' ? 'Pool Interest Recorded' : 'Investment Interest Recorded',
            description: 'Our team will contact you within 24 hours to complete your investment',
            variant: 'success'
        });
    };

    const handleCreatePool = () => {
        if (!isAuthenticated) {
            toast({
                title: 'Authentication Required',
                description: 'Please log in to create an investment pool',
                variant: 'default'
            });
            navigate('/login', { state: { from: '/partner-network' } });
            return;
        }

        if (poolParticipants < 10) {
            toast({
                title: 'Minimum Participants',
                description: 'A crowd pool requires at least 10 participants',
                variant: 'destructive'
            });
            return;
        }

        if (crowdPoolAmount < 25000) {
            toast({
                title: 'Minimum Amount',
                description: 'Each participant must invest at least ₦25,000',
                variant: 'destructive'
            });
            return;
        }

        toast({
            title: 'Pool Created!',
            description: `Your ${customPoolName || 'Community Pool'} has been created. Share the link with others to join.`,
            variant: 'success'
        });
    };

    return (
        <div className="min-h-screen bg-gradient-to-b from-slate-950 to-[#0A1929] text-white">
            <Navbar />

            {/* Hero Section */}
            <section className="pt-32 pb-20 px-4">
                <div className="max-w-5xl mx-auto text-center">
                    <Badge className="bg-gold-500/20 text-gold-400 border-gold-500/30 mb-6 px-4 py-2 animate-fade-in">
                        <Rocket className="h-3 w-3 mr-2" /> PARTNER WITH EDGELINKS
                    </Badge>
                    <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-6 animate-fade-in">
                        Earn <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-amber-500">5% Monthly</span>
                    </h1>
                    <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-8 animate-fade-in">
                        Pool resources with your community. Fund internet infrastructure. Earn together.
                    </p>

                    {/* Stats Row */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto mb-12 animate-fade-in">
                        <div className="bg-slate-800/30 p-4 rounded-lg">
                            <p className="text-2xl font-bold text-gold-500">5%</p>
                            <p className="text-xs text-gray-500">Monthly Return</p>
                        </div>
                        <div className="bg-slate-800/30 p-4 rounded-lg">
                            <p className="text-2xl font-bold text-gold-500">₦25k</p>
                            <p className="text-xs text-gray-500">Min Investment</p>
                        </div>
                        <div className="bg-slate-800/30 p-4 rounded-lg">
                            <p className="text-2xl font-bold text-gold-500">10</p>
                            <p className="text-xs text-gray-500">Min Pool Size</p>
                        </div>
                        <div className="bg-slate-800/30 p-4 rounded-lg">
                            <p className="text-2xl font-bold text-gold-500">60%</p>
                            <p className="text-xs text-gray-500">APR</p>
                        </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in">
                        <Button
                            onClick={() => document.getElementById('pools')?.scrollIntoView({ behavior: 'smooth' })}
                            size="lg"
                            className="bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-slate-900 font-bold h-14 px-8 text-lg"
                        >
                            Explore Investment Pools <ArrowRight className="ml-2 h-5 w-5" />
                        </Button>
                        <Button
                            onClick={() => {
                                setShowCalculator(!showCalculator);
                                setTimeout(() => {
                                    if (!showCalculator) {
                                        document.getElementById('calculator-section')?.scrollIntoView({
                                            behavior: 'smooth'
                                        });
                                    }
                                }, 100);
                            }}
                            size="lg"
                            variant="outline"
                            className="border-gold-500/30 text-gold-500 hover:bg-gold-500/10 h-14 px-8 text-lg"
                        >
                            <Calculator className="mr-2 h-5 w-5" /> Calculate Returns
                        </Button>
                    </div>
                </div>
            </section>

            {/* Pools Section */}
            <section id="pools" className="py-20 px-4 bg-slate-900/20">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-black uppercase mb-4">
                            Investment <span className="text-gold-500">Pools</span>
                        </h2>
                        <p className="text-gray-400 max-w-2xl mx-auto">
                            Choose your pool. Invest together. Earn together.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {programs.map((program) => (
                            <Card
                                key={program.id}
                                className={`bg-slate-900/50 border-2 transition-all cursor-pointer hover:scale-105 hover:shadow-xl ${selectedPool === program.id
                                    ? `border-${program.color}-500 shadow-${program.color}-500/20`
                                    : 'border-slate-800 hover:border-gold-500/50'
                                    }`}
                                onClick={() => setSelectedPool(program.id as any)}
                            >
                                <CardContent className="p-6">
                                    <div className="flex items-start justify-between mb-4">
                                        <div className={`p-3 rounded-xl bg-${program.color}-500/10`}>
                                            {program.icon}
                                        </div>
                                        {selectedPool === program.id && (
                                            <Badge className={`bg-${program.color}-500 text-slate-900`}>SELECTED</Badge>
                                        )}
                                    </div>

                                    <h3 className="text-xl font-bold text-white mb-2">{program.title}</h3>
                                    <p className="text-sm text-gray-500 mb-4">{program.shortTitle}</p>

                                    <div className="space-y-3 mb-4">
                                        <div className="flex justify-between text-sm">
                                            <span className="text-gray-400">Min Investment</span>
                                            <span className="text-white font-bold">₦{program.minAmount.toLocaleString()}</span>
                                        </div>
                                        <div className="flex justify-between text-sm">
                                            <span className="text-gray-400">Monthly Return</span>
                                            <span className="text-emerald-500 font-bold">{program.returns}</span>
                                        </div>
                                        <div className="flex justify-between text-sm">
                                            <span className="text-gray-400">Lock-up</span>
                                            <span className="text-amber-500 font-bold">{program.lockup}</span>
                                        </div>
                                    </div>

                                    {/* Progress */}
                                    <div className="space-y-2 mb-4">
                                        <div className="flex justify-between items-center">
                                            <span className="text-xs text-gray-500">Pool Progress</span>
                                            <span className="text-xs font-bold text-gold-500">{program.raised} / {program.target}</span>
                                        </div>
                                        <Progress value={program.progress} className="h-1.5 bg-slate-800" />
                                    </div>

                                    {/* Spots */}
                                    <div className="flex justify-between items-center text-xs text-gray-500 mb-4">
                                        <span>{program.filled} of {program.spots} spots filled</span>
                                        <span className="text-gold-500">{program.spots - program.filled} left</span>
                                    </div>

                                    <Button
                                        onClick={handleInvest}
                                        className={`w-full bg-gradient-to-r from-${program.color}-500 to-${program.color}-600 hover:from-${program.color}-400 hover:to-${program.color}-500 text-slate-900 font-bold`}
                                    >
                                        Join Pool <ArrowRight className="ml-2 h-4 w-4" />
                                    </Button>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* Crowd Pool Creator */}
            <section className="py-20 px-4">
                <div className="max-w-4xl mx-auto">
                    <Card className="bg-gradient-to-br from-purple-900/20 to-indigo-900/20 border-purple-500/30">
                        <CardContent className="p-8">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="p-3 rounded-full bg-purple-500/20">
                                    <UsersRound className="h-8 w-8 text-purple-500" />
                                </div>
                                <div>
                                    <h2 className="text-2xl font-bold text-white">Create Your Own Pool</h2>
                                    <p className="text-gray-400">Gather your community. Invest together.</p>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                                <div>
                                    <label className="text-sm font-medium text-white block mb-2">Pool Name</label>
                                    <Input
                                        value={customPoolName}
                                        onChange={(e) => setCustomPoolName(e.target.value)}
                                        placeholder="e.g., UNILAG Hostel Pool"
                                        className="bg-slate-800 border-slate-700 text-white"
                                    />
                                </div>
                                <div>
                                    <label className="text-sm font-medium text-white block mb-2">Number of Participants</label>
                                    <Input
                                        type="number"
                                        value={poolParticipants}
                                        onChange={(e) => setPoolParticipants(Number(e.target.value))}
                                        min={10}
                                        className="bg-slate-800 border-slate-700 text-white"
                                    />
                                    <p className="text-xs text-gray-500 mt-1">Minimum 10 people</p>
                                </div>
                                <div>
                                    <label className="text-sm font-medium text-white block mb-2">Amount per Person (₦)</label>
                                    <Input
                                        type="number"
                                        value={crowdPoolAmount}
                                        onChange={(e) => setCrowdPoolAmount(Number(e.target.value))}
                                        min={25000}
                                        step={5000}
                                        className="bg-slate-800 border-slate-700 text-white"
                                    />
                                    <p className="text-xs text-gray-500 mt-1">Minimum ₦25,000 per person</p>
                                </div>
                                <div>
                                    <label className="text-sm font-medium text-white block mb-2">Lock-up Period</label>
                                    <select
                                        value={selectedMonths}
                                        onChange={(e) => setSelectedMonths(Number(e.target.value))}
                                        className="w-full bg-slate-800 border border-slate-700 text-white rounded-lg px-3 py-2"
                                    >
                                        <option value={3}>3 Months</option>
                                        <option value={6}>6 Months</option>
                                        <option value={9}>9 Months</option>
                                        <option value={12}>12 Months</option>
                                    </select>
                                </div>
                            </div>

                            {/* Pool Metrics */}
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                                <Card className="bg-slate-800/30 border-slate-700">
                                    <CardContent className="p-4 text-center">
                                        <p className="text-xs text-gray-400 mb-1">Total Pool Size</p>
                                        <p className="text-2xl font-bold text-purple-500">
                                            ₦{poolMetrics.totalPool.toLocaleString()}
                                        </p>
                                    </CardContent>
                                </Card>
                                <Card className="bg-slate-800/30 border-slate-700">
                                    <CardContent className="p-4 text-center">
                                        <p className="text-xs text-gray-400 mb-1">Pool Monthly Return</p>
                                        <p className="text-2xl font-bold text-emerald-500">
                                            ₦{poolMetrics.monthlyReturn.toLocaleString()}
                                        </p>
                                    </CardContent>
                                </Card>
                                <Card className="bg-slate-800/30 border-slate-700">
                                    <CardContent className="p-4 text-center">
                                        <p className="text-xs text-gray-400 mb-1">Your Monthly Return</p>
                                        <p className="text-2xl font-bold text-gold-500">
                                            ₦{poolMetrics.perPersonMonthlyReturn.toLocaleString()}
                                        </p>
                                    </CardContent>
                                </Card>
                            </div>

                            <Button
                                onClick={handleCreatePool}
                                className="w-full bg-gradient-to-r from-purple-500 to-indigo-500 hover:from-purple-400 hover:to-indigo-400 text-white font-bold h-12"
                            >
                                <Rocket className="mr-2 h-5 w-5" /> Launch Your Pool
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            </section>

            {/* ROI Calculator - with ID for scrolling */}
            {showCalculator && (
                <section id="calculator-section" className="py-12 px-4 bg-slate-900/20">
                    <div className="max-w-4xl mx-auto">
                        <Card className="bg-slate-900/50 border-slate-800">
                            <CardHeader>
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <Calculator className="h-5 w-5 text-gold-500" />
                                        <CardTitle className="text-white">ROI Calculator</CardTitle>
                                    </div>
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        onClick={() => setShowCalculator(false)}
                                        className="text-gray-400 hover:text-white"
                                    >
                                        ✕
                                    </Button>
                                </div>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="text-sm font-medium text-white block mb-2">
                                            Investment Amount (₦)
                                        </label>
                                        <Input
                                            type="number"
                                            value={investmentAmount}
                                            onChange={(e) => setInvestmentAmount(Number(e.target.value))}
                                            className="bg-slate-800 border-slate-700 text-white text-lg"
                                            min={25000}
                                            step={5000}
                                        />
                                        <Slider
                                            value={[investmentAmount]}
                                            onValueChange={(value) => setInvestmentAmount(value[0])}
                                            min={25000}
                                            max={1000000}
                                            step={5000}
                                            className="mt-4"
                                        />
                                        <div className="flex justify-between mt-2">
                                            <span className="text-xs text-gray-500">Min: ₦25,000</span>
                                            <span className="text-xs text-gray-500">Max: ₦1,000,000</span>
                                        </div>
                                    </div>

                                    <div>
                                        <label className="text-sm font-medium text-white block mb-2">
                                            Lock-up Period (Months)
                                        </label>
                                        <div className="grid grid-cols-4 gap-2">
                                            {durationOptions.map((months) => (
                                                <Button
                                                    key={months}
                                                    variant={selectedMonths === months ? "default" : "outline"}
                                                    onClick={() => setSelectedMonths(months)}
                                                    className={selectedMonths === months
                                                        ? "bg-gold-500 text-slate-900"
                                                        : "border-slate-700 text-gray-400"
                                                    }
                                                >
                                                    {months}m
                                                </Button>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 pt-4">
                                    <Card className="bg-slate-800/30 border-slate-700">
                                        <CardContent className="p-4 text-center">
                                            <p className="text-xs text-gray-400 mb-1">Monthly Return</p>
                                            <p className="text-xl font-bold text-emerald-500">
                                                ₦{returns.monthly.toLocaleString()}
                                            </p>
                                            <p className="text-[10px] text-gray-600">5% per month</p>
                                        </CardContent>
                                    </Card>
                                    <Card className="bg-slate-800/30 border-slate-700">
                                        <CardContent className="p-4 text-center">
                                            <p className="text-xs text-gray-400 mb-1">Total Return</p>
                                            <p className="text-xl font-bold text-gold-500">
                                                ₦{returns.total.toLocaleString()}
                                            </p>
                                            <p className="text-[10px] text-gray-600">Over {selectedMonths} months</p>
                                        </CardContent>
                                    </Card>
                                    <Card className="bg-slate-800/30 border-slate-700">
                                        <CardContent className="p-4 text-center">
                                            <p className="text-xs text-gray-400 mb-1">Total Payout</p>
                                            <p className="text-xl font-bold text-purple-500">
                                                ₦{returns.totalPayout.toLocaleString()}
                                            </p>
                                            <p className="text-[10px] text-gray-600">Principal + Returns</p>
                                        </CardContent>
                                    </Card>
                                    <Card className="bg-slate-800/30 border-slate-700">
                                        <CardContent className="p-4 text-center">
                                            <p className="text-xs text-gray-400 mb-1">Effective APR</p>
                                            <p className="text-xl font-bold text-blue-500">{returns.apr}%</p>
                                            <p className="text-[10px] text-gray-600">Annual Percentage Rate</p>
                                        </CardContent>
                                    </Card>
                                </div>

                                <div className="p-4 bg-slate-800/20 rounded-lg border border-slate-700">
                                    <h4 className="font-bold text-white mb-3 flex items-center gap-2">
                                        <Info className="h-4 w-4 text-gold-500" />
                                        Investment Summary
                                    </h4>
                                    <div className="space-y-2 text-sm">
                                        <div className="flex justify-between">
                                            <span className="text-gray-400">Principal Amount:</span>
                                            <span className="text-white font-bold">₦{investmentAmount.toLocaleString()}</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-gray-400">Monthly Return (5%):</span>
                                            <span className="text-emerald-500 font-bold">₦{returns.monthly.toLocaleString()}</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-gray-400">Lock-up Period:</span>
                                            <span className="text-amber-500 font-bold">{selectedMonths} months</span>
                                        </div>
                                        <div className="flex justify-between pt-2 border-t border-slate-700">
                                            <span className="text-gray-400">Total at Maturity:</span>
                                            <span className="text-gold-500 font-bold text-lg">₦{returns.totalPayout.toLocaleString()}</span>
                                        </div>
                                    </div>
                                </div>

                                <Button
                                    onClick={handleInvest}
                                    className="w-full bg-gradient-to-r from-gold-500 to-gold-600 text-slate-900 font-bold h-12 text-lg"
                                >
                                    Start Investing <ArrowRight className="ml-2 h-5 w-5" />
                                </Button>
                            </CardContent>
                        </Card>
                    </div>
                </section>
            )}

            {/* How It Works */}
            <section className="py-20 px-4">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="text-3xl md:text-4xl font-black uppercase mb-12">
                        How <span className="text-gold-500">Pools</span> Work
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                        <div className="text-center">
                            <div className="w-16 h-16 bg-gold-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                                <UsersRound className="h-8 w-8 text-gold-500" />
                            </div>
                            <h3 className="text-lg font-bold text-white mb-2">1. Create Pool</h3>
                            <p className="text-sm text-gray-500">Gather minimum 10 people, each contributing ₦25k+</p>
                        </div>
                        <div className="text-center">
                            <div className="w-16 h-16 bg-gold-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Layers className="h-8 w-8 text-gold-500" />
                            </div>
                            <h3 className="text-lg font-bold text-white mb-2">2. Pool Resources</h3>
                            <p className="text-sm text-gray-500">Funds are combined into a single investment pool</p>
                        </div>
                        <div className="text-center">
                            <div className="w-16 h-16 bg-gold-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Zap className="h-8 w-8 text-gold-500" />
                            </div>
                            <h3 className="text-lg font-bold text-white mb-2">3. Fund Infrastructure</h3>
                            <p className="text-sm text-gray-500">Pool funds are deployed to network infrastructure</p>
                        </div>
                        <div className="text-center">
                            <div className="w-16 h-16 bg-gold-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                                <TrendingUp className="h-8 w-8 text-gold-500" />
                            </div>
                            <h3 className="text-lg font-bold text-white mb-2">4. Earn Together</h3>
                            <p className="text-sm text-gray-500">5% monthly returns distributed to all pool members</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <section className="py-20 px-4 bg-slate-900/20">
                <div className="max-w-3xl mx-auto">
                    <h2 className="text-3xl md:text-4xl font-black uppercase text-center mb-12">
                        Pool <span className="text-gold-500">FAQs</span>
                    </h2>
                    <div className="space-y-4">
                        <Card className="bg-slate-900/50 border-slate-800">
                            <CardContent className="p-4">
                                <h3 className="font-bold text-white mb-2">What's a crowd pool?</h3>
                                <p className="text-sm text-gray-400">A crowd pool is a group of investors who combine their funds to invest in larger infrastructure projects. Minimum 10 people, each contributing at least ₦25,000.</p>
                            </CardContent>
                        </Card>
                        <Card className="bg-slate-900/50 border-slate-800">
                            <CardContent className="p-4">
                                <h3 className="font-bold text-white mb-2">How are returns calculated?</h3>
                                <p className="text-sm text-gray-400">Returns are 5% monthly on your individual contribution. For example, ₦50,000 earns ₦2,500 monthly. Returns are paid to your EdgeLinks wallet.</p>
                            </CardContent>
                        </Card>
                        <Card className="bg-slate-900/50 border-slate-800">
                            <CardContent className="p-4">
                                <h3 className="font-bold text-white mb-2">Can I withdraw early?</h3>
                                <p className="text-sm text-gray-400">Pools have a minimum lock-up period of 3 months. After that, you can withdraw with 30 days notice. Early withdrawals may incur fees.</p>
                            </CardContent>
                        </Card>
                        <Card className="bg-slate-900/50 border-slate-800">
                            <CardContent className="p-4">
                                <h3 className="font-bold text-white mb-2">How do I start a pool?</h3>
                                <p className="text-sm text-gray-400">Use the pool creator above. Name your pool, set the number of participants, and share the link. Once minimum participants are reached, the pool activates.</p>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 px-4">
                <div className="max-w-3xl mx-auto text-center">
                    <h2 className="text-3xl md:text-4xl font-black uppercase mb-6">
                        Ready to <span className="text-gold-500">Pool & Earn</span>?
                    </h2>
                    <p className="text-lg text-gray-400 mb-8">
                        Join dozens of communities earning 5% monthly while helping connect underserved areas.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button
                            onClick={() => document.getElementById('pools')?.scrollIntoView({ behavior: 'smooth' })}
                            size="lg"
                            className="bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-slate-900 font-bold h-14 px-8 text-lg"
                        >
                            Join a Pool <ArrowRight className="ml-2 h-5 w-5" />
                        </Button>
                        <Button
                            onClick={() => window.location.href = 'mailto:invest@edgelinks.ng'}
                            size="lg"
                            variant="outline"
                            className="border-gold-500/30 text-gold-500 hover:bg-gold-500/10 h-14 px-8 text-lg"
                        >
                            <MessageSquare className="mr-2 h-5 w-5" /> Talk to Our Team
                        </Button>
                    </div>
                </div>
            </section>
        </div>
    );
}