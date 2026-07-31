// src/pages/marketing/ForEveryone.tsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Users, Building2, Crown, ClipboardCheck, Briefcase,
  ArrowRight, Zap, Home, Wifi, TrendingUp,
  DollarSign, Target, Shield, Sparkles
} from 'lucide-react';

export default function ForEveryonePage() {
  const navigate = useNavigate();

  const roles = [
    {
      id: 'residents',
      title: 'Residents',
      tagline: 'Pay less when more neighbours join',
      description: 'Reliable connectivity. Community pricing. Vouchers when you share.',
      icon: Home,
      color: 'text-blue-500',
      bg: 'bg-blue-500/10',
      path: '/for-residents',
      badge: 'Save up to 40%'
    },
    {
      id: 'landlords',
      title: 'Landlords',
      tagline: 'Zero CAPEX. Monthly commissions.',
      description: 'We fund and install. You earn 3-5% of every subscription. Forever.',
      icon: Building2,
      color: 'text-purple-500',
      bg: 'bg-purple-500/10',
      path: '/for-landlords',
      badge: 'Passive income'
    },
    {
      id: 'champions',
      title: 'Champions',
      tagline: 'Lead your building. Earn monthly.',
      description: 'Rally your neighbours. Earn 2-4% of every subscription. No investment.',
      icon: Crown,
      color: 'text-gold-500',
      bg: 'bg-gold-500/10',
      path: '/for-champions',
      badge: 'Recurring rewards'
    },
    {
      id: 'caretakers',
      title: 'Caretakers',
      tagline: 'Zero tech work. Monthly commission.',
      description: 'You\'re already on-site. We handle everything else. You earn 2-3%.',
      icon: ClipboardCheck,
      color: 'text-emerald-500',
      bg: 'bg-emerald-500/10',
      path: '/for-caretakers',
      badge: 'Zero hours'
    },
    {
      id: 'investors',
      title: 'Investors',
      tagline: 'Asset-backed infrastructure',
      description: 'Institutional-grade returns. Capital-efficient scaling. Physical assets.',
      icon: Briefcase,
      color: 'text-amber-500',
      bg: 'bg-amber-500/10',
      path: '/for-investors',
      badge: 'Institutional'
    }
  ];

  const principles = [
    {
      title: 'Infrastructure-as-a-Service',
      description: 'We own and operate the hardware. Stakeholders subscribe for access.'
    },
    {
      title: 'Aligned Incentives',
      description: 'Everyone who helps build the network earns from its growth.'
    },
    {
      title: 'Density Drives Value',
      description: 'More users = better unit economics = lower cost for everyone.'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 to-[#0A1929] text-white">      
      {/* Hero */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <Badge className="bg-gold-500/20 text-gold-400 border-gold-500/30 mb-6 px-4 py-2">
            <Users className="h-3 w-3 mr-2" /> NOT SURE WHERE YOU FIT?
          </Badge>
          <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-6">
            EVERY ROLE EARNS.{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-500 to-amber-500">
              EVERY ROLE MATTERS.
            </span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-8">
            Whether you live in a building, own it, manage it, or want to help connect it — 
            there's a place for you. And every place comes with recurring rewards.
          </p>
          <Button
            onClick={() => navigate('/signup')}
            size="lg"
            className="bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-slate-900 font-bold h-14 px-8 text-lg"
          >
            Find Your Role <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </section>

      {/* Role Cards */}
      <section className="py-20 px-4 bg-slate-900/20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-black uppercase mb-4">
              FIVE WAYS TO{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-500 to-amber-500">
                PARTICIPATE
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {roles.map((role) => {
              const Icon = role.icon;
              return (
                <Card 
                  key={role.id} 
                  className="bg-slate-900/50 border-slate-800 hover:border-gold-500/30 transition-all cursor-pointer group"
                  onClick={() => navigate(role.path)}
                >
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className={`p-3 rounded-xl ${role.bg}`}>
                        <Icon className={`h-6 w-6 ${role.color}`} />
                      </div>
                      <Badge className="bg-gold-500/20 text-gold-400">
                        {role.badge}
                      </Badge>
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-gold-500 transition-colors">
                      {role.title}
                    </h3>
                    <p className="text-sm text-gold-500 mb-2">{role.tagline}</p>
                    <p className="text-sm text-gray-500 mb-4">{role.description}</p>
                    <div className="flex items-center text-xs text-gold-500 group-hover:gap-2 transition-all">
                      Learn more <ArrowRight className="h-3 w-3 ml-1" />
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Core Principles */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <Badge className="bg-gold-500/20 text-gold-400 mb-4">HOW IT WORKS</Badge>
            <h2 className="text-3xl md:text-4xl font-black uppercase mb-4">
              SAME MODEL.{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-500 to-amber-500">
                DIFFERENT ROLES.
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {principles.map((principle, index) => (
              <div key={index} className="p-6 bg-slate-900/30 rounded-xl border border-slate-800">
                <div className="w-12 h-12 rounded-full bg-gold-500/10 flex items-center justify-center mb-4">
                  <span className="text-xl font-bold text-gold-500">{index + 1}</span>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{principle.title}</h3>
                <p className="text-gray-500">{principle.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Universal CTA */}
      <section className="py-20 px-4 bg-gradient-to-r from-gold-500/5 to-amber-500/5">
        <div className="max-w-4xl mx-auto text-center">
          <Sparkles className="h-12 w-12 text-gold-500 mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-black uppercase mb-6">
            STILL NOT SURE?
          </h2>
          <p className="text-lg text-gray-400 mb-8">
            Two minutes to sign up. Zero commitment. You can explore your options 
            and choose your role after you're in.
          </p>
          <Button
            onClick={() => navigate('/signup')}
            size="lg"
            className="bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-slate-900 font-bold h-14 px-8 text-lg"
          >
            Create Your Account <ArrowRight className="ml-2 h-5 w-5" />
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