// src/pages/edgelinks/Pricing.tsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import {
    Wifi, CheckCircle, Users, Building2,
    Crown, ArrowRight, Zap, DollarSign,
    Clock, Award, Sparkles, TrendingDown
} from 'lucide-react';

const Pricing = () => {
    const navigate = useNavigate();

    const plans = [
        {
            name: 'Daily Pass',
            price: '₦1,000',
            data: '5GB',
            period: 'per day',
            description: 'Perfect for short-term needs',
            features: ['5GB Data', '24-hour access', 'No commitment'],
            color: 'from-blue-500 to-cyan-600',
            popular: false
        },
        {
            name: 'Weekly Plan',
            price: '₦5,000',
            data: '30GB',
            period: 'per week',
            description: 'Best for weekly usage',
            features: ['30GB Data', '7-day access', 'Unlimited speed'],
            color: 'from-gold-500 to-amber-600',
            popular: true,
            savings: 'Save ₦2,000'
        },
        {
            name: 'Monthly Plan',
            price: '₦15,000',
            data: '100GB',
            period: 'per month',
            description: 'Best value for regular users',
            features: ['100GB Data', '30-day access', 'Priority support'],
            color: 'from-purple-500 to-pink-600',
            popular: false,
            savings: 'Save ₦15,000'
        },
        {
            name: 'Monthly Unlimited',
            price: '₦25,000',
            data: 'Unlimited',
            period: 'per month',
            description: 'Unlimited data for heavy users',
            features: ['Unlimited Data', '30-day access', 'Premium support', 'No throttling'],
            color: 'from-emerald-500 to-green-600',
            popular: false,
            savings: 'Save ₦5,000 vs 100GB'
        }
    ];

    return (
        <div className="min-h-screen bg-gradient-to-b from-slate-950 via-[#0A1929] to-slate-950 text-white">
            <Navbar />

            <div className="pt-32 pb-12 px-4">
                <div className="container mx-auto max-w-6xl">
                    {/* Header */}
                    <div className="text-center mb-12">
                        <Badge className="mb-4 px-4 py-1 bg-gradient-to-r from-gold-500/20 to-amber-600/20 border-gold-500/30 text-gold-300">
                            <DollarSign className="h-3 w-3 mr-2" />
                            Pricing
                        </Badge>
                        <h1 className="font-oswald-black text-4xl md:text-6xl font-black text-white uppercase tracking-tight">
                            Simple{' '}
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-amber-500">
                                Pricing
                            </span>
                        </h1>
                        <p className="text-xl text-slate-300/90 max-w-2xl mx-auto mt-4">
                            Choose the plan that fits your needs. Bigger plans = better value.
                        </p>
                    </div>

                    {/* Plans Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                        {plans.map((plan) => (
                            <Card key={plan.name} className={`bg-slate-900/30 border ${plan.popular ? 'border-gold-500' : 'border-slate-800'} hover:border-gold-500/30 transition relative`}>
                                {plan.popular && (
                                    <Badge className="absolute -top-2 right-4 bg-gradient-to-r from-gold-500 to-amber-600 text-slate-950 font-bold text-[8px] uppercase">
                                        Most Popular
                                    </Badge>
                                )}
                                <CardContent className="p-6 text-center">
                                    <h3 className="font-oswald-black text-xl text-white uppercase">{plan.name}</h3>
                                    <div className="mt-2">
                                        <span className="text-3xl font-oswald-black text-gold-500">{plan.price}</span>
                                        <span className="text-sm text-gray-400">/{plan.period}</span>
                                    </div>
                                    <p className="text-2xl font-oswald-black text-white mt-1">{plan.data}</p>
                                    <p className="text-slate-400 text-sm mt-2">{plan.description}</p>
                                    {plan.savings && (
                                        <Badge className="mt-2 bg-emerald-500/20 text-emerald-400 text-[8px] uppercase">
                                            <TrendingDown className="h-3 w-3 inline mr-1" />
                                            {plan.savings}
                                        </Badge>
                                    )}
                                    <ul className="mt-4 space-y-2 text-left">
                                        {plan.features.map((feature) => (
                                            <li key={feature} className="flex items-center gap-2 text-sm text-slate-300">
                                                <CheckCircle className="h-4 w-4 text-gold-500" />
                                                {feature}
                                            </li>
                                        ))}
                                    </ul>
                                    <Button
                                        onClick={() => navigate('/edgelinks/voucher')}
                                        className={`w-full mt-6 ${plan.popular ? 'bg-gradient-to-r from-gold-500 to-amber-600 text-slate-950 hover:from-gold-400 hover:to-amber-500' : 'bg-slate-800 hover:bg-slate-700 text-white'} font-oswald-black uppercase`}
                                    >
                                        Get Started
                                        <ArrowRight className="h-4 w-4 ml-2" />
                                    </Button>
                                </CardContent>
                            </Card>
                        ))}
                    </div>

                    {/* Investment Info */}
                    <div className="bg-slate-900/30 border border-slate-800 rounded-2xl p-6 text-center">
                        <Wifi className="h-8 w-8 text-gold-500 mx-auto mb-3" />
                        <h3 className="font-oswald-black text-xl text-white uppercase">Infrastructure Investment</h3>
                        <p className="text-slate-400 text-sm max-w-2xl mx-auto">
                            Total investment: <span className="text-gold-500 font-bold">₦10,000,000</span>
                            {' + '}6 Starlink installations, 6 locations, 4 voucher system installations,
                            and 2 dedicated installations.
                        </p>
                        <Button
                            onClick={() => navigate('/edgefunds')}
                            variant="outline"
                            className="mt-4 border-slate-700 hover:border-gold-500 text-white hover:bg-gold-500/10"
                        >
                            Learn About Investing
                            <ArrowRight className="h-4 w-4 ml-2" />
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Pricing;