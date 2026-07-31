// src/pages/edgelinks/ForResidents.tsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import {
    Wifi, CheckCircle, Zap, Shield, Target,
    Users, Home, ArrowRight, Clock, DollarSign,
    Award, Sparkles, Rocket, ChevronRight
} from 'lucide-react';

const ForResidents = () => {
    const navigate = useNavigate();

    const benefits = [
        {
            icon: Wifi,
            title: 'Unlimited Data',
            description: 'No data caps. No throttling. Use as much as you want.',
            color: 'from-gold-500 to-amber-600'
        },
        {
            icon: Shield,
            title: 'No Contracts',
            description: 'Pay month-to-month. Cancel anytime with no penalties.',
            color: 'from-blue-500 to-cyan-600'
        },
        {
            icon: Users,
            title: 'Community Pricing',
            description: 'The more people join, the lower the price for everyone.',
            color: 'from-emerald-500 to-green-600'
        },
        {
            icon: Zap,
            title: 'Fast & Reliable',
            description: 'Built for daily use. Perfect for studying, streaming, and working.',
            color: 'from-purple-500 to-pink-600'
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
                            <Home className="h-3 w-3 mr-2" />
                            For Residents
                        </Badge>
                        <h1 className="font-oswald-black text-4xl md:text-6xl font-black text-white uppercase tracking-tight">
                            Internet That{' '}
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-amber-500">
                                Works for You
                            </span>
                        </h1>
                        <p className="text-xl text-slate-300/90 max-w-2xl mx-auto mt-4">
                            Reliable, unlimited internet designed for students, families, and communities.
                        </p>
                    </div>

                    {/* Benefits Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                        {benefits.map((benefit) => {
                            const Icon = benefit.icon;
                            return (
                                <div key={benefit.title} className="bg-slate-900/30 border border-slate-800 rounded-2xl p-6 hover:border-gold-500/30 transition group">
                                    <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${benefit.color} mb-4`}>
                                        <Icon className="h-7 w-7 text-white" />
                                    </div>
                                    <h3 className="font-oswald-black text-xl text-white uppercase group-hover:text-gold-400 transition">
                                        {benefit.title}
                                    </h3>
                                    <p className="text-slate-400 mt-2">{benefit.description}</p>
                                </div>
                            );
                        })}
                    </div>

                    {/* Pricing Card */}
                    <Card className="bg-gradient-to-br from-gold-500/10 to-amber-500/10 border-gold-500/30 mb-12">
                        <CardContent className="p-8 text-center">
                            <p className="text-sm text-gold-400 font-bold uppercase tracking-wider mb-2">Starting At</p>
                            <p className="text-5xl font-oswald-black text-white mb-2">₦5,000<span className="text-xl text-gold-500">/month</span></p>
                            <p className="text-slate-400 mb-6">Volume discounts available for communities</p>
                            <Button
                                onClick={() => navigate('/edgelinks/pricing')}
                                className="bg-gradient-to-r from-gold-500 to-amber-600 hover:from-gold-400 hover:to-amber-500 text-slate-950 font-oswald-black h-14 px-10 text-lg uppercase"
                            >
                                View Plans
                                <ArrowRight className="h-5 w-5 ml-2" />
                            </Button>
                        </CardContent>
                    </Card>

                    {/* CTA */}
                    <div className="text-center">
                        <Button
                            onClick={() => navigate('/edgelinks/for-landlords')}
                            variant="outline"
                            className="border-slate-700 hover:border-gold-500 text-white hover:bg-gold-500/10"
                        >
                            For Landlords
                            <ChevronRight className="h-4 w-4 ml-2" />
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ForResidents;