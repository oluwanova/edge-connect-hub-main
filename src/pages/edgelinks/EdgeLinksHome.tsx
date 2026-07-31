// src/pages/edgelinks/EdgeLinksHome.tsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { 
  Wifi, Zap, Building2, Users, ArrowRight, 
  Shield, Target, CheckCircle, Clock, 
  Globe, TrendingUp, ChevronRight, Home,
  Award, Sparkles, Rocket
} from 'lucide-react';

const EdgeLinksHome = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: Shield,
      title: 'No Contracts',
      description: 'Flexible plans with no long-term commitments.',
      color: 'from-gold-500 to-amber-600'
    },
    {
      icon: Target,
      title: 'Unlimited Data',
      description: 'No data caps. No throttling. Just unlimited internet.',
      color: 'from-blue-500 to-cyan-600'
    },
    {
      icon: Users,
      title: 'Volume Discounts',
      description: 'Lower prices when you bring your community together.',
      color: 'from-emerald-500 to-green-600'
    },
    {
      icon: Zap,
      title: 'Fast & Reliable',
      description: 'Built for daily use. No more buffering during lectures.',
      color: 'from-purple-500 to-pink-600'
    }
  ];

  const stats = [
    { label: 'Active Clusters', value: '8+', icon: Building2 },
    { label: 'Active Subscribers', value: '120+', icon: Users },
    { label: 'Buildings Live', value: '2', icon: Home },
    { label: 'Uptime', value: '99.9%', icon: CheckCircle }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-[#0A1929] to-slate-950 text-white">
      <Navbar />
      
      {/* HERO SECTION */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-6 px-4 py-2 bg-gradient-to-r from-gold-500/20 to-amber-600/20 border-gold-500/30 text-gold-300">
              <Wifi className="h-3 w-3 mr-2" />
              Shared Infrastructure for Underserved Communities
            </Badge>
            
            <h1 className="font-oswald-black text-4xl sm:text-5xl md:text-6xl font-black mb-4 uppercase tracking-tight leading-tight">
              You Deserve{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-amber-500">
                Better Internet
              </span>
            </h1>
            
            <p className="text-lg md:text-xl text-slate-300/90 mb-6 max-w-2xl mx-auto leading-relaxed">
              Reliable. Unlimited. Accessible. Affordable. Built for underserved communities. Designed for daily use.
            </p>
            
            <div className="flex flex-wrap items-center justify-center gap-4 mb-8">
              <Button
                onClick={() => navigate('/edgelinks/pricing')}
                className="bg-gradient-to-r from-gold-500 to-amber-600 hover:from-gold-400 hover:to-amber-500 text-slate-950 font-oswald-black h-14 px-10 text-lg uppercase shadow-xl shadow-gold-500/20 hover:shadow-gold-500/40 transition-all"
              >
                View Plans
                <ArrowRight className="h-5 w-5 ml-2" />
              </Button>
              <Button
                onClick={() => navigate('/edgelinks/voucher')}
                variant="outline"
                className="border-slate-700 hover:border-gold-500 hover:bg-gold-500/10 text-white h-14 px-10 text-lg uppercase transition-all"
              >
                Buy Voucher
                <Wifi className="h-5 w-5 ml-2" />
              </Button>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-slate-400">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-emerald-400" />
                <span>Unlimited Data</span>
              </div>
              <div className="hidden sm:block w-px h-6 bg-slate-700" />
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-emerald-400" />
                <span>No Contracts</span>
              </div>
              <div className="hidden sm:block w-px h-6 bg-slate-700" />
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-emerald-400" />
                <span>Volume Discounts</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="py-16 bg-slate-900/30 border-y border-slate-800">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div key={stat.label} className="text-center group">
                  <div className="inline-flex p-3 rounded-full bg-gradient-to-br from-gold-500/10 to-amber-600/10 group-hover:from-gold-500/20 group-hover:to-amber-600/20 transition-all mb-3">
                    <Icon className="h-6 w-6 text-gold-400" />
                  </div>
                  <p className="font-oswald-black text-2xl md:text-3xl font-black text-white">
                    {stat.value}
                  </p>
                  <p className="text-xs text-slate-400 uppercase font-bold tracking-widest mt-1">
                    {stat.label}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge className="mb-4 px-4 py-1 bg-gradient-to-r from-gold-500/20 to-amber-600/20 border-gold-500/30 text-gold-300">
              <Zap className="h-3 w-3 mr-2" />
              Why EdgeLinks
            </Badge>
            <h2 className="font-oswald-black text-3xl md:text-4xl font-black text-white uppercase">
              Built for{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-amber-500">
                You
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div key={feature.title} className="bg-slate-900/30 border border-slate-800 rounded-2xl p-6 text-center hover:border-gold-500/30 transition group">
                  <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${feature.color} mb-4`}>
                    <Icon className="h-7 w-7 text-white" />
                  </div>
                  <h3 className="font-oswald-black text-lg text-white uppercase group-hover:text-gold-400 transition">
                    {feature.title}
                  </h3>
                  <p className="text-slate-400 text-sm mt-2">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-gold-900/20 via-amber-900/20 to-gold-900/20 border-y border-gold-500/20">
        <div className="container mx-auto px-4 text-center">
          <Badge className="mb-4 px-4 py-1 bg-gradient-to-r from-gold-500/20 to-amber-600/20 border-gold-500/30 text-gold-300">
            <Rocket className="h-3 w-3 mr-2" />
            Get Connected
          </Badge>
          <h2 className="font-oswald-black text-3xl md:text-4xl font-black text-white uppercase mb-4">
            Ready for{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-amber-500">
              Better Internet?
            </span>
          </h2>
          <p className="text-slate-300/90 max-w-2xl mx-auto mb-8">
            Join the EdgeLinks community and experience internet that works for you.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button
              onClick={() => navigate('/edgelinks/pricing')}
              className="bg-gradient-to-r from-gold-500 to-amber-600 hover:from-gold-400 hover:to-amber-500 text-slate-950 font-oswald-black h-14 px-12 text-lg uppercase shadow-xl shadow-gold-500/20 hover:shadow-gold-500/40 transition-all"
            >
              View Plans
              <ArrowRight className="h-5 w-5 ml-2" />
            </Button>
            <Button
              onClick={() => navigate('/edgelinks/for-residents')}
              variant="outline"
              className="border-slate-700 hover:border-gold-500 hover:bg-gold-500/10 text-white h-14 px-10 text-lg uppercase transition-all"
            >
              Learn More
              <ChevronRight className="h-5 w-5 ml-2" />
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default EdgeLinksHome;
