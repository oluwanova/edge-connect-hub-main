// src/pages/marketing/ForChampions.tsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
    Crown, Users, Target, TrendingUp, DollarSign,
    Share2, MessageSquare, Gift, Award, Zap,
    CheckCircle, ArrowRight, Clock, Megaphone, Shield,
    BarChart3, Sparkles, Rocket
} from 'lucide-react';

export default function ForChampionsPage() {
    const navigate = useNavigate();

    const benefits = [
        {
            title: 'Monthly Commission',
            description: 'Earn 2-4% of every tenant subscription. Paid monthly. Forever.',
            icon: DollarSign,
            color: 'text-gold-500',
            stat: '2-4%',
            statLabel: 'of monthly revenue'
        },
        {
            title: 'Zero Investment',
            description: 'No money required. Just time and influence in your building.',
            icon: Shield,
            color: 'text-emerald-500',
            stat: '₦0',
            statLabel: 'to start'
        },
        {
            title: 'Campaign Dashboard',
            description: 'Real-time tracking. See who signed up, who\'s verified, and your progress.',
            icon: BarChart3,
            color: 'text-blue-500',
            stat: 'Live',
            statLabel: 'real-time data'
        },
        {
            title: 'Referral Tools',
            description: 'Unique links, QR codes, WhatsApp templates — everything you need.',
            icon: Share2,
            color: 'text-purple-500',
            stat: 'Ready',
            statLabel: 'out of the box'
        }
    ];

    const earnings = [
        { tenants: 20, revenue: 300000, commission: 12000, percent: '4%' },
        { tenants: 50, revenue: 750000, commission: 26250, percent: '3.5%' },
        { tenants: 100, revenue: 1500000, commission: 45000, percent: '3%' },
        { tenants: 200, revenue: 3000000, commission: 60000, percent: '2%' }
    ];

    const tools = [
        {
            icon: Share2,
            title: 'Unique Referral Links',
            description: 'Every champion gets a custom link. Share on WhatsApp, Telegram, SMS.'
        },
        {
            icon: MessageSquare,
            title: 'Campaign Updates',
            description: 'Post announcements. Celebrate milestones. Keep everyone informed.'
        },
        {
            icon: Users,
            title: 'Member Directory',
            description: 'See who\'s joined, who\'s pending, and who needs a nudge.'
        },
        {
            icon: Target,
            title: 'Progress Tracking',
            description: 'Live counter shows exactly how close you are to launch.'
        }
    ];

    return (
        <div className="min-h-screen bg-gradient-to-b from-slate-950 to-[#0A1929] text-white">

            {/* Hero */}
            <section className="pt-32 pb-20 px-4">
                <div className="max-w-4xl mx-auto text-center">
                    <Badge className="bg-gold-500/20 text-gold-400 border-gold-500/30 mb-6 px-4 py-2">
                        <Crown className="h-3 w-3 mr-2" /> FOR CHAMPIONS
                    </Badge>
                    <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-6">
                        LEAD YOUR BUILDING.{' '}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-500 to-amber-500">
                            EARN MONTHLY.
                        </span>
                    </h1>
                    <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-8">
                        You rally your neighbours. You earn 2-4% of every subscription — every single month.
                        No investment. No inventory. Just recurring rewards for building community.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button
                            onClick={() => navigate('/signup')}
                            className="bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-slate-900 font-bold h-14 px-8 text-lg"
                        >
                            Become a Champion <ArrowRight className="ml-2 h-5 w-5" />
                        </Button>
                        <Button
                            onClick={() => navigate('/how-it-works')}
                            variant="outline"
                            className="border-slate-700 text-white hover:bg-slate-800 h-14 px-8 text-lg"
                        >
                            <Rocket className="mr-2 h-5 w-5" /> How Campaigns Work
                        </Button>
                    </div>
                </div>
            </section>

            {/* Benefits Grid */}
            <section className="py-20 px-4">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-black uppercase mb-4">
                            WHY <span className="text-gold-500">BECOME A CHAMPION</span>
                        </h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {benefits.map((benefit, index) => {
                            const Icon = benefit.icon;
                            return (
                                <Card key={index} className="bg-slate-900/50 border-slate-800 hover:border-gold-500/30 transition-all">
                                    <CardContent className="p-6">
                                        <div className={`p-3 rounded-xl ${benefit.color.replace('text', 'bg')}/10 w-fit mb-4`}>
                                            <Icon className={`h-6 w-6 ${benefit.color}`} />
                                        </div>
                                        <div className="flex justify-between items-start mb-2">
                                            <h3 className="text-lg font-bold text-white">{benefit.title}</h3>
                                            <p className={`text-xl font-bold ${benefit.color}`}>{benefit.stat}</p>
                                        </div>
                                        <p className="text-sm text-gray-500">{benefit.description}</p>
                                        <p className="text-xs text-gray-600 mt-2">{benefit.statLabel}</p>
                                    </CardContent>
                                </Card>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Earnings Calculator */}
            <section className="py-20 px-4 bg-slate-900/20">
                <div className="max-w-4xl mx-auto">
                    <div className="text-center mb-8">
                        <Badge className="bg-emerald-500/20 text-emerald-400 mb-4">YOUR COMMISSION</Badge>
                        <h2 className="text-3xl md:text-4xl font-black uppercase mb-4">
                            2-4% <span className="text-gold-500">MONTHLY. FOREVER.</span>
                        </h2>
                        <p className="text-gray-400">
                            The more tenants you bring, the more your building generates — and your commission scales.
                        </p>
                    </div>

                    <Card className="bg-slate-900/50 border-slate-800">
                        <CardContent className="p-6">
                            <div className="grid grid-cols-4 gap-4 mb-4 text-xs font-bold text-gray-500 uppercase">
                                <div>Building Size</div>
                                <div>Monthly Revenue</div>
                                <div>Your %</div>
                                <div>You Earn</div>
                            </div>
                            {earnings.map((item, index) => (
                                <div key={index} className="grid grid-cols-4 gap-4 py-3 border-t border-slate-800">
                                    <div className="text-white font-bold">{item.tenants} tenants</div>
                                    <div className="text-white">₦{item.revenue.toLocaleString()}</div>
                                    <div className="text-gold-500 font-bold">{item.percent}</div>
                                    <div className="text-emerald-500 font-bold">₦{item.commission.toLocaleString()}</div>
                                </div>
                            ))}
                            <p className="text-xs text-gray-600 mt-4">
                                *Paid monthly for the lifetime of the building. Your percentage adjusts based on total tenants.
                            </p>
                        </CardContent>
                    </Card>
                </div>
            </section>

            {/* Champion Toolkit */}
            <section className="py-20 px-4">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-12">
                        <Badge className="bg-gold-500/20 text-gold-400 mb-4">EVERYTHING YOU NEED</Badge>
                        <h2 className="text-3xl md:text-4xl font-black uppercase mb-4">
                            THE <span className="text-gold-500">CHAMPION</span> TOOLKIT
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {tools.map((tool, index) => {
                            const Icon = tool.icon;
                            return (
                                <Card key={index} className="bg-slate-900/50 border-slate-800 hover:border-gold-500/30 transition-all">
                                    <CardContent className="p-6">
                                        <div className="p-3 rounded-xl bg-gold-500/10 w-fit mb-4">
                                            <Icon className="h-6 w-6 text-gold-500" />
                                        </div>
                                        <h3 className="text-lg font-bold text-white mb-2">{tool.title}</h3>
                                        <p className="text-sm text-gray-500">{tool.description}</p>
                                    </CardContent>
                                </Card>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Champion Journey */}
            <section className="py-20 px-4 bg-slate-900/20">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-black uppercase mb-4">
                            FROM{' '}
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-500 to-amber-500">
                                FIRST CLICK
                            </span>{' '}
                            TO FIRST PAYOUT
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="p-6 bg-slate-900/50 rounded-xl border border-slate-800 text-center">
                            <div className="w-16 h-16 rounded-full bg-gold-500/20 flex items-center justify-center mx-auto mb-4">
                                <span className="text-2xl font-bold text-gold-500">1</span>
                            </div>
                            <h3 className="text-xl font-bold text-white mb-2">WEEK 1</h3>
                            <p className="text-sm text-gray-500">Register, get your link, start inviting</p>
                        </div>
                        <div className="p-6 bg-slate-900/50 rounded-xl border border-slate-800 text-center">
                            <div className="w-16 h-16 rounded-full bg-gold-500/20 flex items-center justify-center mx-auto mb-4">
                                <span className="text-2xl font-bold text-gold-500">2-3</span>
                            </div>
                            <h3 className="text-xl font-bold text-white mb-2">WEEKS</h3>
                            <p className="text-sm text-gray-500">Reach minimum, we verify and install</p>
                        </div>
                        <div className="p-6 bg-gradient-to-br from-gold-500/20 to-amber-500/20 rounded-xl border border-gold-500/30 text-center">
                            <div className="w-16 h-16 rounded-full bg-gold-500/30 flex items-center justify-center mx-auto mb-4">
                                <span className="text-2xl font-bold text-gold-500">₦</span>
                            </div>
                            <h3 className="text-xl font-bold text-white mb-2">MONTH 1+</h3>
                            <p className="text-sm text-gray-500">Monthly commissions, automatically</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 px-4">
                <div className="max-w-4xl mx-auto text-center">
                    <Crown className="h-16 w-16 text-gold-500 mx-auto mb-6" />
                    <h2 className="text-3xl md:text-4xl font-black uppercase mb-6">
                        BE THE REASON YOUR BUILDING{' '}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-500 to-amber-500">
                            GETS CONNECTED
                        </span>
                    </h2>
                    <p className="text-lg text-gray-400 mb-8">
                        Start a campaign, rally your neighbours, and earn every single month.
                    </p>
                    <Button
                        onClick={() => navigate('/signup')}
                        size="lg"
                        className="bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-slate-900 font-bold h-14 px-8 text-lg"
                    >
                        Start Your Campaign <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                    <p className="text-sm text-gray-500 mt-6">
                        Already have an account?{' '}
                        <button onClick={() => navigate('/login')} className="text-gold-500 hover:underline">
                            Sign in
                        </button>
                    </p>
                </div>
            </section>
        </div>
    );
}