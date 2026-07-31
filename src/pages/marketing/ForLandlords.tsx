// src/pages/marketing/ForLandlords.tsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Building2, TrendingUp, DollarSign, Shield, 
  Users, CheckCircle, ArrowRight, Clock,
  Home, Key, Percent, Zap, Wifi,
  Briefcase, Award, Target, Handshake
} from 'lucide-react';

export default function ForLandlordsPage() {
  const navigate = useNavigate();

  const benefits = [
    {
      title: 'Zero CAPEX',
      description: 'We fund and install the infrastructure. You don\'t pay a naira upfront.',
      icon: Shield,
      color: 'text-emerald-500',
      stat: '₦0',
      statLabel: 'upfront cost'
    },
    {
      title: 'Monthly Commission',
      description: 'Earn 3-5% of every tenant subscription. Paid monthly. Forever.',
      icon: DollarSign,
      color: 'text-gold-500',
      stat: '3-5%',
      statLabel: 'of monthly revenue'
    },
    {
      title: 'Property Value',
      description: 'Internet is the #1 amenity tenants look for. Keep your units filled.',
      icon: TrendingUp,
      color: 'text-blue-500',
      stat: '+21%',
      statLabel: 'avg. appreciation'
    },
    {
      title: 'Zero Work',
      description: 'We handle installation, maintenance, support, and billing. You just earn.',
      icon: Briefcase,
      color: 'text-purple-500',
      stat: '0',
      statLabel: 'hours per month'
    }
  ];

  const earnings = [
    { tenants: 20, revenue: 300000, commission: 15000, percent: '5%' },
    { tenants: 50, revenue: 750000, commission: 30000, percent: '4%' },
    { tenants: 100, revenue: 1500000, commission: 52500, percent: '3.5%' },
    { tenants: 200, revenue: 3000000, commission: 90000, percent: '3%' }
  ];

  const steps = [
    {
      icon: Key,
      title: '1. Register Property',
      description: '5 minutes. No paperwork. No commitment.'
    },
    {
      icon: Shield,
      title: '2. Quick Verification',
      description: 'We visit your property. 15 minutes, schedule at your convenience.'
    },
    {
      icon: Users,
      title: '3. Campaign Launches',
      description: 'Champion recruits tenants. You just watch.'
    },
    {
      icon: Zap,
      title: '4. We Install',
      description: 'Once minimum is reached, we install at zero cost to you.'
    },
    {
      icon: Wifi,
      title: '5. Internet Live',
      description: 'Tenants connected. Revenue starts flowing.'
    },
    {
      icon: DollarSign,
      title: '6. Monthly Commission',
      description: 'Automatic deposits. Every single month.'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 to-[#0A1929] text-white">      
      {/* Hero */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <Badge className="bg-gold-500/20 text-gold-400 border-gold-500/30 mb-6 px-4 py-2">
            <Building2 className="h-3 w-3 mr-2" /> FOR PROPERTY OWNERS
          </Badge>
          <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-6">
            YOUR BUILDING.{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-500 to-amber-500">
              OUR INFRASTRUCTURE.
            </span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-8">
            We fund and install. You earn 3-5% of every tenant subscription — monthly, automatically.
            No CAPEX. No operational headaches. Just passive income from an asset you already own.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={() => navigate('/signup')}
              className="bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-slate-900 font-bold h-14 px-8 text-lg"
            >
              Register Your Property <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              onClick={() => navigate('/how-it-works')}
              variant="outline"
              className="border-slate-700 text-white hover:bg-slate-800 h-14 px-8 text-lg"
            >
              <Building2 className="mr-2 h-5 w-5" /> How It Works
            </Button>
          </div>
        </div>
      </section>

      {/* Benefits Grid */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-black uppercase mb-4">
              WHY <span className="text-gold-500">SMART LANDLORDS</span> JOIN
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
            <Badge className="bg-emerald-500/20 text-emerald-400 mb-4">WHAT YOU'LL EARN</Badge>
            <h2 className="text-3xl md:text-4xl font-black uppercase mb-4">
              3-5% <span className="text-gold-500">MONTHLY COMMISSION</span>
            </h2>
            <p className="text-gray-400">
              No tiers. No caps. Just a clean percentage of total building revenue every month.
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
                *Based on ₦15,000 average subscription. Your actual commission depends on tenant count and plan mix.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <Badge className="bg-blue-500/20 text-blue-400 mb-4">FROM REGISTRATION TO PAYOUT</Badge>
            <h2 className="text-3xl md:text-4xl font-black uppercase mb-4">
              SIX STEPS.{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
                ZERO WORK.
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={index} className="flex gap-4 p-6 bg-slate-900/30 rounded-xl border border-slate-800">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gold-500/20 to-gold-600/20 flex items-center justify-center">
                      <Icon className="h-6 w-6 text-gold-500" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-bold text-white mb-1">{step.title}</h3>
                    <p className="text-sm text-gray-500">{step.description}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-8 text-center">
            <p className="text-sm text-gray-600">
              ⏱️ Total time from registration to first payout: <span className="text-gold-500 font-bold">2-3 weeks</span>
            </p>
          </div>
        </div>
      </section>

      {/* Stakeholder Model */}
      <section className="py-20 px-4 bg-slate-900/20">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Handshake className="h-6 w-6 text-gold-500" />
            <Badge className="bg-gold-500/20 text-gold-400">ALIGNED INCENTIVES</Badge>
          </div>
          <h2 className="text-3xl md:text-4xl font-black uppercase mb-6">
            YOU EARN WHEN{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-500 to-amber-500">
              YOUR TENANTS WIN
            </span>
          </h2>
          <p className="text-lg text-gray-400 mb-8 max-w-2xl mx-auto">
            This isn't a vendor relationship. It's a partnership. Better service for them =
            better returns for you. No conflict. Just alignment.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
            <div className="p-4 bg-slate-900/50 rounded-lg border border-slate-800">
              <p className="text-2xl font-bold text-gold-500 mb-1">100%</p>
              <p className="text-xs text-gray-500">Tenant satisfaction</p>
            </div>
            <div className="p-4 bg-slate-900/50 rounded-lg border border-slate-800">
              <p className="text-2xl font-bold text-gold-500 mb-1">94%</p>
              <p className="text-xs text-gray-500">Retention rate</p>
            </div>
            <div className="p-4 bg-slate-900/50 rounded-lg border border-slate-800">
              <p className="text-2xl font-bold text-gold-500 mb-1">0%</p>
              <p className="text-xs text-gray-500">Churn from connectivity</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-black uppercase mb-6">
            <span className="text-gold-500">ZERO CAPEX.</span> ZERO RISK.
          </h2>
          <p className="text-lg text-gray-400 mb-8">
            Just monthly deposits from a service your tenants actually want.
          </p>
          <Button
            onClick={() => navigate('/signup')}
            size="lg"
            className="bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-slate-900 font-bold h-14 px-8 text-lg"
          >
            Register Your Building <ArrowRight className="ml-2 h-5 w-5" />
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