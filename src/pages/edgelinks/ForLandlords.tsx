// src/pages/edgelinks/ForLandlords.tsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import {
    Building2, Users, TrendingUp, Shield,
    Wifi, CheckCircle, ArrowRight, DollarSign,
    Home, Zap, Award, ChevronRight
} from 'lucide-react';

const ForLandlords = () => {
    const navigate = useNavigate();

    const benefits = [
        {
            icon: TrendingUp,
            title: 'Increase Property Value',
            description: 'High-speed internet makes your property more attractive to tenants.',
            color: 'from-gold-500 to-amber-600'
        },
        {
            icon: Users,
            title: 'Attract Quality Tenants',
            description: 'Modern tenants expect reliable internet. Give them what they want.',
            color: 'from-blue-500 to-cyan-600'
        },
        {
            icon: Shield,
            title: 'No Upfront Costs',
            description: 'We handle the infrastructure. You just enjoy the benefits.',
            color: 'from-emerald-500 to-green-600'
        },
        {
            icon: Wifi,
            title: 'Passive Income',
            description: 'Earn revenue from providing internet to your tenants.',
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
                            <Building2 className="h-3 w-3 mr-2" />
                            For Property Owners
                        </Badge>
                        <h1 className="font-oswald-black text-4xl md:text-6xl font-black text-white uppercase tracking-tight">
                            Attract &{' '}
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-amber-500">
                                Retain
                            </span>{' '}
                            Tenants
                        </h1>
                        <p className="text-xl text-slate-300/90 max-w-2xl mx-auto mt-4">
                            Make your property stand out with reliable, high-speed internet.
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

                    {/* CTA */}
                    <div className="text-center">
                        <Button
                            onClick={() => navigate('/signup')}
                            className="bg-gradient-to-r from-gold-500 to-amber-600 hover:from-gold-400 hover:to-amber-500 text-slate-950 font-oswald-black h-14 px-10 text-lg uppercase shadow-xl shadow-gold-500/20 hover:shadow-gold-500/40 transition-all"
                        >
                            Get Started
                            <ArrowRight className="h-5 w-5 ml-2" />
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ForLandlords;