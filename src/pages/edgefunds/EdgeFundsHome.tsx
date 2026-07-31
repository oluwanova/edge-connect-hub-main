// src/pages/edgefunds/EdgeFundsHome.tsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
// Add Heart to imports
import {
  TrendingUp, Briefcase, DollarSign, Target, Shield,
  Zap, Clock, ArrowRight, Users, Building2, Calculator,
  AlertCircle, Mail, Calendar, X, Percent, BarChart3,
  Network, Globe, Award, CheckCircle, Wallet, PiggyBank,
  Heart  // ← ADD THIS
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/features/auth/AuthContext';
import { InvestorCalculator } from '@/features/investors/components/InvestorCalculator';
import { InvestorForm } from '@/features/investors/components/InvestorForm';


const EdgeFundsHome = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { isAuthenticated, profile } = useAuth();
  const [showCalculator, setShowCalculator] = useState(false);
  const [showForm, setShowForm] = useState(false);

  const handleGetStarted = () => {
    if (!isAuthenticated) {
      navigate('/signup');
    } else if (profile?.roles?.is_investor) {
      navigate('/dashboard/investor');
    } else {
      navigate('/onboarding/investor');
    }
  };

  const handleInquiry = () => {
    if (!isAuthenticated) {
      toast({
        title: 'Authentication Required',
        description: 'Please sign up or log in to submit an inquiry.',
        variant: 'default'
      });
      navigate('/signup');
    } else {
      setShowForm(true);
    }
  };

  const features = [
    {
      icon: Shield,
      title: 'Asset-Backed',
      description: 'Every investment is backed by physical infrastructure - routers, switches, fiber, and solar equipment.',
      color: 'from-blue-500 to-cyan-600'
    },
    {
      icon: TrendingUp,
      title: 'High Growth',
      description: 'Target 25-35% IRR with 6-12 month payback periods. Reinvestment opportunities as we scale.',
      color: 'from-purple-500 to-pink-600'
    },
    {
      icon: Users,
      title: 'Impact Investing',
      description: 'Connect underserved communities. Enable remote work, education, and digital commerce.',
      color: 'from-emerald-500 to-green-600'
    },
    {
      icon: Shield,
      title: 'Secure & Transparent',
      description: 'All investments are secured, tracked, and reported with full transparency.',
      color: 'from-gold-500 to-amber-600'
    }
  ];

  const metrics = [
    { label: 'Average Investment', value: '₦2.8M', icon: DollarSign },
    { label: 'Payback Period', value: '6-9 mo', icon: Clock },
    { label: 'Target IRR', value: '25-35%', icon: Percent },
    { label: 'Asset-Backed', value: '100%', icon: Shield }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-[#0A1929] to-slate-950 text-white">
      <Navbar />

      {/* CALCULATOR MODAL */}
      {showCalculator && (
        <div className="fixed inset-0 bg-black/90 z-50 overflow-y-auto">
          <div className="min-h-screen px-2 md:px-4 py-8 md:py-12">
            <div className="max-w-7xl mx-auto relative">
              <Button
                onClick={() => setShowCalculator(false)}
                variant="ghost"
                className="absolute -top-12 right-0 bg-slate-800 hover:bg-slate-700 text-white z-10"
              >
                <X className="h-4 w-4 mr-2" /> Close Calculator
              </Button>
              <InvestorCalculator onClose={() => setShowCalculator(false)} />
            </div>
          </div>
        </div>
      )}

      {/* INQUIRY FORM MODAL */}
      {showForm && (
        <div className="fixed inset-0 bg-black/90 z-50 overflow-y-auto">
          <div className="min-h-screen px-2 md:px-4 py-8 md:py-12">
            <div className="max-w-3xl mx-auto relative">
              <Button
                onClick={() => setShowForm(false)}
                variant="ghost"
                className="absolute -top-12 right-0 bg-slate-800 hover:bg-slate-700 text-white z-10"
              >
                <X className="h-4 w-4 mr-2" /> Close Form
              </Button>
              <InvestorForm
                onSuccess={() => {
                  setShowForm(false);
                  toast({
                    title: 'Inquiry Submitted!',
                    description: 'Our investment team will contact you within 24 hours.',
                    variant: 'success'
                  });
                }}
              />
            </div>
          </div>
        </div>
      )}

      {/* HERO SECTION */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-6 px-4 py-2 bg-gradient-to-r from-gold-500/20 to-amber-600/20 border-gold-500/30 text-gold-300">
              <Briefcase className="h-3 w-3 mr-2" />
              For Institutional & Retail Investors
            </Badge>

            <h1 className="font-oswald-black text-4xl sm:text-5xl md:text-6xl font-black mb-4 uppercase tracking-tight leading-tight">
              Invest In{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-amber-500">
                Real Infrastructure
              </span>
            </h1>

            <p className="text-lg md:text-xl text-slate-300/90 mb-6 max-w-2xl mx-auto leading-relaxed">
              Asset-backed, high-growth investments in underserved communities.
              Target returns of 25-35% IRR with 6-12 month payback periods.
            </p>

            {/* Disclaimer */}
            <div className="max-w-2xl mx-auto mb-8 p-4 bg-amber-500/10 border border-amber-500/30 rounded-lg">
              <div className="flex items-start gap-3 text-left">
                <AlertCircle className="h-5 w-5 text-amber-500 mt-0.5 flex-shrink-0" />
                <p className="text-xs text-amber-400">
                  <span className="font-bold">Important:</span> All return projections are estimates based on current market conditions.
                  Actual returns may vary significantly. Past performance does not guarantee future results.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4 mb-8">
              <Button
                onClick={handleGetStarted}
                className="bg-gradient-to-r from-gold-500 to-amber-600 hover:from-gold-400 hover:to-amber-500 text-slate-950 font-oswald-black h-14 px-10 text-lg uppercase shadow-xl shadow-gold-500/20 hover:shadow-gold-500/40 transition-all"
              >
                {isAuthenticated && profile?.roles?.is_investor ? 'Go to Dashboard' : 'Get Started'}
                <ArrowRight className="h-5 w-5 ml-2" />
              </Button>
              <Button
                onClick={handleInquiry}
                variant="outline"
                className="border-slate-700 hover:border-gold-500 hover:bg-gold-500/10 text-white h-14 px-10 text-lg uppercase transition-all"
              >
                <Mail className="h-5 w-5 mr-2" />
                Submit Inquiry
              </Button>
              <Button
                onClick={() => setShowCalculator(true)}
                variant="outline"
                className="border-slate-700 hover:border-gold-500 hover:bg-gold-500/10 text-white h-14 px-10 text-lg uppercase transition-all"
              >
                <Calculator className="h-5 w-5 mr-2" />
                ROI Calculator
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* METRICS */}
      <section className="py-16 bg-slate-900/30 border-y border-slate-800">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {metrics.map((metric) => {
              const Icon = metric.icon;
              return (
                <div key={metric.label} className="text-center group">
                  <div className="inline-flex p-3 rounded-full bg-gradient-to-br from-gold-500/10 to-amber-600/10 group-hover:from-gold-500/20 group-hover:to-amber-600/20 transition-all mb-3">
                    <Icon className="h-6 w-6 text-gold-400" />
                  </div>
                  <p className="font-oswald-black text-2xl md:text-3xl font-black text-gold-500">
                    {metric.value}
                  </p>
                  <p className="text-xs text-slate-400 uppercase font-bold tracking-widest mt-1">
                    {metric.label}
                  </p>
                </div>
              );
            })}
          </div>
          <p className="text-xs text-gray-600 text-center mt-4">
            *Projected estimates. Actual returns may vary.
          </p>
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge className="mb-4 px-4 py-1 bg-gradient-to-r from-gold-500/20 to-amber-600/20 border-gold-500/30 text-gold-300">
              <Target className="h-3 w-3 mr-2" />
              Why Invest
            </Badge>
            <h2 className="font-oswald-black text-3xl md:text-4xl font-black text-white uppercase">
              Why <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-amber-500">EdgeFunds</span>?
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

      {/* MISSION & VISION */}
      <section className="py-20 bg-gradient-to-b from-gold-950/20 to-slate-950/50 border-y border-gold-500/10">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-slate-900/30 border border-gold-500/20 rounded-2xl p-8 text-center">
                <div className="inline-flex p-4 rounded-full bg-gold-500/20 mb-4">
                  <Target className="h-8 w-8 text-gold-400" />
                </div>
                <h3 className="font-oswald-black text-xl text-white uppercase mb-3">Our Mission</h3>
                <p className="text-slate-300 text-sm leading-relaxed">
                  To democratize investment opportunities and enable community-driven
                  infrastructure development across Africa.
                </p>
              </div>
              <div className="bg-slate-900/30 border border-amber-500/20 rounded-2xl p-8 text-center">
                <div className="inline-flex p-4 rounded-full bg-amber-500/20 mb-4">
                  <Heart className="h-8 w-8 text-amber-400" />
                </div>
                <h3 className="font-oswald-black text-xl text-white uppercase mb-3">Our Vision</h3>
                <p className="text-slate-300 text-sm leading-relaxed">
                  A future where everyone can participate in building their communities
                  while earning sustainable returns.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-gold-900/20 via-amber-900/20 to-gold-900/20 border-y border-gold-500/20">
        <div className="container mx-auto px-4 text-center">
          <Badge className="mb-4 px-4 py-1 bg-gradient-to-r from-gold-500/20 to-amber-600/20 border-gold-500/30 text-gold-300">
            <Zap className="h-3 w-3 mr-2" />
            Deploy Capital
          </Badge>
          <h2 className="font-oswald-black text-3xl md:text-4xl font-black text-white uppercase mb-4">
            Ready to{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-amber-500">
              Grow Your Wealth?
            </span>
          </h2>
          <p className="text-slate-300/90 max-w-2xl mx-auto mb-8">
            Join our syndicate of investors building Nigeria's largest network infrastructure.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button
              onClick={handleGetStarted}
              className="bg-gradient-to-r from-gold-500 to-amber-600 hover:from-gold-400 hover:to-amber-500 text-slate-950 font-oswald-black h-14 px-12 text-lg uppercase shadow-xl shadow-gold-500/20 hover:shadow-gold-500/40 transition-all"
            >
              {isAuthenticated && profile?.roles?.is_investor ? 'Go to Dashboard' : 'Get Started'}
              <ArrowRight className="h-5 w-5 ml-2" />
            </Button>
            <Button
              onClick={() => setShowCalculator(true)}
              variant="outline"
              className="border-slate-700 hover:border-gold-500 hover:bg-gold-500/10 text-white h-14 px-10 text-lg uppercase transition-all"
            >
              <Calculator className="h-5 w-5 mr-2" />
              Calculate Returns
            </Button>
          </div>
          <p className="text-sm text-slate-400 mt-6">
            Already have an account?{' '}
            <button onClick={() => navigate('/login')} className="text-gold-500 hover:underline font-bold">
              Sign in
            </button>
          </p>
        </div>
      </section>
    </div>
  );
};

export default EdgeFundsHome;
