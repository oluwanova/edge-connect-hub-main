// src/pages/Index.tsx
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ParticleBackground } from "@/components/ParticleBackground";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { HostelSearch } from "@/components/HostelSearch";
import { DemandMap } from "@/components/DemandMap";
import { HowItWorks } from "@/components/HowItWorks";
import { LiveActivityFeed } from "@/components/LiveActivityFeed";
import { TrustBadges } from "@/components/TrustBadges";
import { Navbar } from "@/components/Navbar";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Zap, Building2, Users, Wifi, Globe, Shield, Clock, Target, CheckCircle, Star, Wallet, TrendingUp, Percent } from "lucide-react";
import { useStats } from "@/hooks/use-stats";

export default function Index() {
  const stats = useStats();
  const navigate = useNavigate();

  const scrollToHowItWorks = () => {
    const el = document.getElementById('how-it-works');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToHostelSearch = () => {
    const el = document.getElementById('hostel-search');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 to-[#0A1929] text-white">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden">
        <ParticleBackground />

        <div className="container mx-auto px-4 py-20 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <Badge variant="gold" className="mb-6 animate-fade-in px-4 py-1 bg-gradient-to-r from-gold-500/20 to-gold-600/20 border-gold-500/30">
              <Zap className="h-3 w-3 mr-2 text-gold-300" />
              <span className="text-gold-300 font-bold">Shared Infrastructure for Underserved communities</span>
            </Badge>

            <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-black mb-4 animate-fade-in tracking-tighter uppercase leading-tight">
              You Deserve{' '}
       <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-amber-500">
  Better Internet
</span>
            </h1>

            <p className="text-lg md:text-xl text-slate-300/90 mb-6 max-w-2xl mx-auto">
              Reliable. Unlimited. Accessible. Affordable.
            </p>

            <div className="space-y-1 text-sm text-slate-400 max-w-xl mx-auto">
              <p>✓ Stop buffering during lectures and calls</p>
              <p>✓ No more data running out mid-month</p>
              <p>✓ Fair pricing</p>
              <p className="text-gold-500 mt-2">Built for underserved communities. Designed for daily use.</p>
            </div>

            {/* Stats Counter */}
            <div className="flex flex-wrap items-center justify-center gap-8 mb-12 animate-fade-in">
              <div className="text-center group">
                <div className="flex items-center gap-2 justify-center mb-2">
                  <div className="p-3 rounded-full bg-gradient-to-br from-gold-500/10 to-gold-600/10 group-hover:from-gold-500/20 group-hover:to-gold-600/20 transition-all">
                    <Building2 className="h-6 w-6 text-gold-400" />
                  </div>
                </div>
                <span className="font-display text-4xl md:text-5xl font-black bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
                  {stats.loading ? "8" : <AnimatedCounter end={stats.hostels || 8} />}
                </span>
                <p className="text-xs text-slate-400 uppercase font-bold tracking-widest mt-2">Active Clusters</p>
              </div>

              <div className="hidden md:block">
                <div className="w-px h-16 bg-gradient-to-b from-transparent via-gold-500/20 to-transparent" />
              </div>

              <div className="text-center group">
                <div className="flex items-center gap-2 justify-center mb-2">
                  <div className="p-3 rounded-full bg-gradient-to-br from-blue-500/10 to-blue-600/10 group-hover:from-blue-500/20 group-hover:to-blue-600/20 transition-all">
                    <Users className="h-6 w-6 text-blue-400" />
                  </div>
                </div>
                <span className="font-display text-4xl md:text-5xl font-black bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
                  {stats.loading ? "120" : <AnimatedCounter end={stats.students || 120} />}
                </span>
                <p className="text-xs text-slate-400 uppercase font-bold tracking-widest mt-2">Active Subscribers</p>
              </div>

              <div className="hidden md:block">
                <div className="w-px h-16 bg-gradient-to-b from-transparent via-blue-500/20 to-transparent" />
              </div>

              <div className="text-center group">
                <div className="flex items-center gap-2 justify-center mb-2">
                  <div className="p-3 rounded-full bg-gradient-to-br from-emerald-500/10 to-emerald-600/10 group-hover:from-emerald-500/20 group-hover:to-emerald-600/20 transition-all">
                    <Wifi className="h-6 w-6 text-emerald-400" />
                  </div>
                </div>
                <span className="font-display text-4xl md:text-5xl font-black bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
                  {stats.loading ? "2" : <AnimatedCounter end={stats.installations || 2} />}
                </span>
                <p className="text-xs text-slate-400 uppercase font-bold tracking-widest mt-2">Buildings Live</p>
              </div>
            </div>

            {/* Hostel Search Section */}
            <div id="hostel-search" className="animate-fade-in">
              <HostelSearch />
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4 mt-12 animate-fade-in">
              <Button
                onClick={() => navigate('/pricing')}
                className="bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-slate-900 font-black h-14 px-10 text-lg uppercase shadow-xl shadow-gold-500/20 hover:shadow-gold-500/40 transition-all duration-300"
              >
                View Plans
                <ArrowRight className="h-5 w-5 ml-2" />
              </Button>
              <Button
                onClick={scrollToHowItWorks}
                variant="outline"
                className="border-slate-700 hover:border-gold-500 hover:bg-gold-500/10 text-white h-14 px-10 text-lg uppercase transition-all duration-300"
              >
                How It Works
                <Clock className="h-5 w-5 ml-2" />
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="mt-16 pt-8 border-t border-slate-800/50 animate-fade-in">
              <div className="flex flex-wrap items-center justify-center gap-8 text-sm text-slate-400">
                <div className="flex items-center gap-2">
                  <Shield className="h-4 w-4 text-emerald-400" />
                  <span>No Contracts</span>
                </div>
                <div className="hidden sm:block w-1 h-1 rounded-full bg-slate-700" />
                <div className="flex items-center gap-2">
                  <Target className="h-4 w-4 text-blue-400" />
                  <span>Unlimited Data</span>
                </div>
                <div className="hidden sm:block w-1 h-1 rounded-full bg-slate-700" />
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-gold-400" />
                  <span>Volume Discounts</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 rounded-full border-2 border-gold-500/20 flex items-start justify-center p-2 backdrop-blur-sm">
            <div className="w-1 h-3 bg-gradient-to-b from-gold-400 to-gold-600 rounded-full animate-pulse" />
          </div>
        </div>
      </section>

      {/* MICRO INVESTMENT CALL TO ACTION - NEW SECTION */}
      <section className="py-16 bg-gradient-to-r from-gold-900/20 via-amber-900/20 to-gold-900/20 border-y border-gold-500/20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="flex-1 text-center md:text-left">
                <Badge className="bg-gold-500/20 text-gold-400 border-gold-500/30 mb-4 px-3 py-1">
                  <Wallet className="h-3 w-3 mr-2" /> PARTNER WITH US
                </Badge>
                <h3 className="text-2xl md:text-3xl font-black uppercase mb-3">
                  Earn <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-amber-500">5% Monthly</span>
                </h3>
                <p className="text-gray-400 mb-4">
                  Want to earn on the side? Provide internet and solar infrastructure for residents and businesses. 
                  Join our Partner Network to help us serve clusters better.
                </p>
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <Badge className="bg-gold-500/20 text-gold-400">
                    <Percent className="h-3 w-3 mr-1" /> 5% Monthly Returns
                  </Badge>
                  <Badge className="bg-gold-500/20 text-gold-400">
                    <Clock className="h-3 w-3 mr-1" /> 3 Month Lock-up
                  </Badge>
                  <Badge className="bg-gold-500/20 text-gold-400">
                    <TrendingUp className="h-3 w-3 mr-1" /> Revenue Share
                  </Badge>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Button
                    onClick={() => navigate('/partner-network')}
                    className="bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-slate-900 font-bold"
                  >
                    Become a Partner <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                  <Button
                    onClick={() => navigate('/partner-network#calculator')}
                    variant="outline"
                    className="border-gold-500/30 text-gold-500 hover:bg-gold-500/10"
                  >
                    Calculate Returns
                  </Button>
                </div>
              </div>
              <div className="flex-1 grid grid-cols-2 gap-3">
                <div className="bg-slate-800/30 p-4 rounded-lg text-center">
                  <Wallet className="h-6 w-6 text-gold-500 mx-auto mb-2" />
                  <p className="text-2xl font-bold text-white">₦2.1M</p>
                  <p className="text-xs text-gray-500">Total Invested</p>
                </div>
                <div className="bg-slate-800/30 p-4 rounded-lg text-center">
                  <Users className="h-6 w-6 text-blue-400 mx-auto mb-2" />
                  <p className="text-2xl font-bold text-white">47</p>
                  <p className="text-xs text-gray-500">Active Partners</p>
                </div>
                <div className="bg-slate-800/30 p-4 rounded-lg text-center">
                  <Zap className="h-6 w-6 text-emerald-400 mx-auto mb-2" />
                  <p className="text-2xl font-bold text-white">12</p>
                  <p className="text-xs text-gray-500">Projects Funded</p>
                </div>
                <div className="bg-slate-800/30 p-4 rounded-lg text-center">
                  <Percent className="h-6 w-6 text-purple-400 mx-auto mb-2" />
                  <p className="text-2xl font-bold text-white">5%</p>
                  <p className="text-xs text-gray-500">Monthly Return</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Demand Map Section */}
      <section id="demand-map" className="py-24 relative overflow-hidden bg-gradient-to-b from-slate-900/50 to-[#0A1929]">
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <Badge variant="gold" className="mb-4 uppercase tracking-tighter px-3 bg-gradient-to-r from-blue-500/20 to-purple-500/20 border-blue-500/30">
              <Globe className="h-3 w-3 mr-2 text-blue-300" />
              Live Network Map
            </Badge>
            <h2 className="font-display text-3xl md:text-5xl font-black text-white mb-4 uppercase">
              See the Demand <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">Across Clusters</span>
            </h2>
            <p className="text-slate-300/90 max-w-2xl mx-auto text-lg leading-relaxed">
              Track real-time demand. Join existing clusters or start your own campaign.
            </p>
          </div>
          <div className="bg-slate-900/30 border border-slate-800/50 rounded-2xl p-2 backdrop-blur-sm">
            <DemandMap />
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-24 relative overflow-hidden bg-gradient-to-b from-[#0A1929] to-slate-950">
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <Badge variant="gold" className="mb-4 uppercase tracking-tighter px-3 bg-gradient-to-r from-gold-500/20 to-orange-500/20 border-gold-500/30">
              <Clock className="h-3 w-3 mr-2 text-gold-300" />
              Simple Process
            </Badge>
            <h2 className="font-display text-3xl md:text-5xl font-black text-white mb-4 uppercase">
              From <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-orange-400">Campaign</span> to Connection
            </h2>
          </div>
          <div className="relative">
            <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-gold-500/10 via-gold-500/20 to-gold-500/10 transform -translate-y-1/2 hidden lg:block" />
            <HowItWorks />
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 relative overflow-hidden bg-gradient-to-b from-blue-950/50 to-slate-950">
        <div className="container mx-auto px-4 relative z-10 text-center">
          <Badge variant="gold" className="mb-6 uppercase tracking-tighter px-3 bg-gradient-to-r from-gold-500/20 to-gold-600/20 border-gold-500/30">
            <Zap className="h-3 w-3 mr-2 text-gold-300" />
            Start Today
          </Badge>

          <h2 className="font-display text-4xl md:text-7xl font-black text-white mb-8 uppercase tracking-tighter leading-none">
            Ready to Get{' '}
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-gold-500">
              Connected?
            </span>
          </h2>

          <p className="text-xl text-slate-300/90 mb-12 max-w-xl mx-auto font-medium leading-relaxed">
            From daily passes to dedicated infrastructure. Find the plan that fits your community.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-6">
            <Button
              onClick={() => navigate('/pricing')}
              className="bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-slate-900 font-black h-16 px-14 text-lg uppercase shadow-2xl shadow-gold-500/30 hover:shadow-gold-500/50 transition-all duration-300"
            >
              View Plans
              <ArrowRight className="h-5 w-5 ml-3" />
            </Button>

            <Button
              onClick={() => navigate('/for-landlords')}
              variant="outline"
              className="border-slate-700 hover:border-emerald-500 hover:bg-emerald-500/10 text-white h-16 px-10 text-lg uppercase transition-all duration-300"
            >
              For Property Owners
            </Button>
          </div>

          {/* Partner Network Link */}
          <div className="mt-8 pt-8 border-t border-slate-800/50">
            <p className="text-sm text-gray-500">
              Want to earn while helping communities connect?{' '}
              <button
                onClick={() => navigate('/partner-network')}
                className="text-gold-500 hover:text-gold-400 font-bold underline underline-offset-4"
              >
                Join our Partner Network
              </button>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}