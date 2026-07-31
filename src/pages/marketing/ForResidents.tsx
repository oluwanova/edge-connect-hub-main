// src/pages/marketing/ForResidents.tsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Wifi, Users, Zap, Gift, ArrowRight, CheckCircle,
  Home, TrendingDown, Share2, Trophy, Clock,
  Wallet, Download, Video, Gamepad2, BookOpen,
  Briefcase, Target, Sparkles, UsersRound,
  Building2, DollarSign, Infinity, Shield,
  Calendar  // ← Missing import added
} from 'lucide-react';

export default function ForResidentsPage() {
  const navigate = useNavigate();

  const benefits = [
    {
      title: 'Lower Cost Together',
      description: 'The more neighbours join, the lower everyone pays. Community pricing, not corporate tiers.',
      icon: TrendingDown,
      color: 'text-emerald-500',
      stat: '40%',
      statLabel: 'potential savings'
    },
    {
      title: 'Earn Vouchers',
      description: 'Refer friends and get ₦2,000 - ₦10,000 in monthly vouchers. No cash? No problem.',
      icon: Gift,
      color: 'text-gold-500',
      stat: '₦2k-₦10k',
      statLabel: 'monthly vouchers'
    },
    {
      title: 'Unlimited. Really.',
      description: 'No data caps. No throttling. No surprise charges. Just reliable connectivity.',
      icon: Infinity,
      color: 'text-blue-500',
      stat: '∞',
      statLabel: 'no data limits'
    },
    {
      title: 'Solar Backup',
      description: 'Internet stays on when the grid goes down. Solar power keeps you connected 24/7.',
      icon: Zap,
      color: 'text-amber-500',
      stat: '24/7',
      statLabel: 'power included'
    }
  ];

  const useCases = [
    {
      title: "Freelancers & Remote Work",
      description: "Join calls without drops. Upload portfolios without timeout errors. Meet deadlines reliably.",
      icon: Briefcase,
      color: "text-blue-500"
    },
    {
      title: "Students & Researchers",
      description: "Watch lectures, download papers, submit assignments: without buffering or night sub.",
      icon: BookOpen,
      color: "text-emerald-500"
    },
    {
      title: "Creators & Streamers",
      description: "Upload content. Host live streams. No buffering, no dropped frames.",
      icon: Video,
      color: "text-purple-500"
    },
    {
      title: "Gamers",
      description: "Low latency. Stable connection. Actually enjoy multiplayer without lag.",
      icon: Gamepad2,
      color: "text-pink-500"
    }
  ];

  const steps = [
    {
      icon: Users,
      title: '1. Join or Create',
      description: 'Find your building or start a new campaign. Takes 2 minutes.'
    },
    {
      icon: Share2,
      title: '2. Share & Invite',
      description: 'Invite neighbours. More people = lower cost for everyone.'
    },
    {
      icon: Target,
      title: '3. Reach Minimum',
      description: '20 neighbours for Dedicated plan, 50+ for Cluster pricing.'
    },
    {
      icon: Clock,
      title: '4. First Payment',
      description: 'First payment is double your monthly rate. This builds your infrastructure.',
      highlight: true
    },
    {
      icon: Wallet,
      title: '5. We Install',
      description: 'First kit installed immediately. Full coverage within one month.'
    },
    {
      icon: Zap,
      title: '6. Solar Backup',
      description: 'Solar power installed. 24/7 internet, even when grid fails.'
    }
  ];

  // THREE CLEAR PRICING TYPES
  const individualPlans = [
    {
      name: 'Daily Pass',
      price: '₦500',
      duration: '12 hours',
      description: 'For quick tasks, browsing, light use',
      features: ['Unlimited data', 'Single device', 'No contract'],
      icon: Clock,
      color: 'text-blue-500'
    },
    {
      name: 'Daily Plus',
      price: '₦1,000',
      duration: '24 hours',
      description: 'Full day of unlimited access',
      features: ['Unlimited data', '2 devices', 'Priority support'],
      icon: Zap,
      color: 'text-emerald-500',
      popular: true
    },
    {
      name: 'Weekly',
      price: '₦5,000',
      duration: '7 days',
      description: 'Best for short-term visitors',
      features: ['Unlimited data', '3 devices', 'Week-long access'],
      icon: Calendar,
      color: 'text-purple-500'
    },
    {
      name: 'Monthly',
      price: '₦15,000',
      duration: '30 days',
      description: 'For regular users, best value',
      features: ['Unlimited data', '5 devices', '24/7 support', 'Static IP'],
      icon: Infinity,
      color: 'text-gold-500',
      badge: 'Most Popular'
    }
  ];

  const dedicatedPlan = {
    name: 'Dedicated Circuit',
    price: '₦20,000',
    duration: 'per person / month',
    description: 'For small groups who want guaranteed bandwidth',
    features: [
      '20 people maximum',
      'Guaranteed bandwidth: no sharing',
      'Private circuit',
      'Static IP for each user',
      '24/7 priority support'
    ],
    firstPayment: '₦15,000',
    totalMonthly: '₦300,000',
    icon: Shield,
    color: 'text-gold-500',
    badge: 'Premium'
  };

  const clusterPricing = [
    { people: 20, firstPayment: '₦20,000', monthly: '₦10,000', note: 'Dedicated minimum' },
    { people: 30, firstPayment: '₦18,500', monthly: '₦9,250', note: 'Save ₦1,500' },
    { people: 40, firstPayment: '₦17,000', monthly: '₦8,500', note: 'Save ₦3,000' },
    { people: 50, firstPayment: '₦15,000', monthly: '₦7,500', note: 'Save ₦5,000' },
    { people: 60, firstPayment: '₦14,000', monthly: '₦7,000', note: 'Save ₦6,000' },
    { people: 70, firstPayment: '₦13,000', monthly: '₦6,500', note: 'Save ₦7,000' },
    { people: 80, firstPayment: '₦12,000', monthly: '₦6,000', note: 'Save ₦8,000' },
    { people: 90, firstPayment: '₦11,000', monthly: '₦5,500', note: 'Save ₦9,000' },
    { people: 100, firstPayment: '₦10,000', monthly: '₦5,000', note: 'Save ₦10,000' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 to-[#0A1929] text-white">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <Badge className="bg-gold-500/20 text-gold-400 border-gold-500/30 mb-6 px-4 py-2">
            <Users className="h-3 w-3 mr-2" /> FOR TENANTS & COMMUNITIES
          </Badge>
          <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-6">
            INTERNET THAT{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-500 to-amber-500">
              ACTUALLY WORKS
            </span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-8">
            No night sub. No network switching. No counting MBs. Just unlimited, reliable internet
            with solar backup: priced by how many join.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={() => navigate('/signup')}
              className="bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-slate-900 font-bold h-14 px-8 text-lg"
            >
              Find Your Building <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              onClick={() => navigate('/how-it-works')}
              variant="outline"
              className="border-slate-700 text-white hover:bg-slate-800 h-14 px-8 text-lg"
            >
              <Wifi className="mr-2 h-5 w-5" /> How It Works
            </Button>
          </div>
        </div>
      </section>

      {/* Benefits Grid */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-black uppercase mb-4">
              WHY <span className="text-gold-500">EDGELINKS</span>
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

      {/* Use Cases */}
      <section className="py-20 px-4 bg-slate-900/20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <Badge className="bg-blue-500/20 text-blue-400 mb-4">BUILT FOR REAL PEOPLE</Badge>
            <h2 className="text-3xl md:text-4xl font-black uppercase mb-4">
              WHO USES{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
                EDGELINKS
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {useCases.map((item, index) => {
              const Icon = item.icon;
              return (
                <div key={index} className="p-6 bg-slate-900/50 rounded-xl border border-slate-800 hover:border-blue-500/30 transition-all">
                  <div className="flex items-start gap-4">
                    <div className={`p-3 rounded-xl ${item.color.replace('text', 'bg')}/10`}>
                      <Icon className={`h-6 w-6 ${item.color}`} />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                      <p className="text-gray-500">{item.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <Badge className="bg-gold-500/20 text-gold-400 mb-4">FROM SIGNUP TO SURFING</Badge>
            <h2 className="text-3xl md:text-4xl font-black uppercase mb-4">
              YOUR <span className="text-gold-500">6-STEP</span> JOURNEY
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {steps.map((step, index) => (
              <div key={index} className={`flex gap-4 p-6 rounded-xl border transition-all ${step.highlight
                ? 'bg-gradient-to-r from-gold-500/10 to-amber-500/10 border-gold-500/30'
                : 'bg-slate-900/30 border-slate-800'
                }`}>
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gold-500/20 to-gold-600/20 flex items-center justify-center">
                    <step.icon className="h-6 w-6 text-gold-500" />
                  </div>
                </div>
                <div>
                  <h3 className="font-bold text-white mb-1">{step.title}</h3>
                  <p className="text-sm text-gray-500">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING SECTION - THREE CLEAR TYPES */}
      <section className="py-20 px-4 bg-slate-900/20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <Badge className="bg-gold-500/20 text-gold-400 mb-4">THREE WAYS TO CONNECT</Badge>
            <h2 className="text-3xl md:text-4xl font-black uppercase mb-4">
              SIMPLE{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-500 to-amber-500">
                PRICING
              </span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Individual passes. Dedicated circuits. Community clusters. Same unlimited data. Same reliability.
            </p>
          </div>

          {/* Type 1: Individual Plans */}
          <div className="mb-16">
            <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
              <Wifi className="h-5 w-5 text-gold-500" />
              INDIVIDUAL PLANS: Pay as you go
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {individualPlans.map((plan, index) => {
                const Icon = plan.icon;
                return (
                  <Card key={index} className={`bg-slate-900/50 border ${plan.popular ? 'border-gold-500/50 ring-1 ring-gold-500/20' : 'border-slate-800'} relative`}>
                    {plan.badge && (
                      <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-gold-500 text-slate-900 font-bold whitespace-nowrap px-3">
                        {plan.badge}
                      </Badge>
                    )}
                    <CardContent className="p-6">
                      <div className={`p-3 rounded-xl ${plan.color.replace('text', 'bg')}/10 w-fit mb-4`}>
                        <Icon className={`h-6 w-6 ${plan.color}`} />
                      </div>
                      <h4 className="text-xl font-bold text-white mb-1">{plan.name}</h4>
                      <p className="text-sm text-gray-500 mb-2">{plan.duration}</p>
                      <p className="text-3xl font-bold text-gold-500 mb-4">{plan.price}</p>
                      <p className="text-xs text-gray-400 mb-4 italic">{plan.description}</p>
                      <div className="space-y-2 mb-6">
                        {plan.features.map((feature, i) => (
                          <div key={i} className="flex items-center gap-2 text-xs">
                            <CheckCircle className="h-3 w-3 text-gold-500 flex-shrink-0" />
                            <span className="text-gray-400">{feature}</span>
                          </div>
                        ))}
                      </div>
                      <Button
                        onClick={() => navigate('/signup')}
                        className="w-full bg-slate-800 hover:bg-slate-700 text-white"
                      >
                        Get Started
                      </Button>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* Type 2: Dedicated Plan - 20 People */}
          <div className="mb-16">
            <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
              <Shield className="h-5 w-5 text-gold-500" />
              DEDICATED CIRCUIT: For small groups (20 people max)
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="bg-gradient-to-br from-gold-500/10 to-amber-500/10 border-gold-500/30 col-span-1 md:col-span-2 lg:col-span-1">
                <CardContent className="p-8">
                  <Badge className="bg-gold-500/20 text-gold-400 mb-4">{dedicatedPlan.badge}</Badge>
                  <h4 className="text-3xl font-bold text-white mb-2">{dedicatedPlan.name}</h4>
                  <p className="text-sm text-gray-400 mb-4">{dedicatedPlan.description}</p>
                  <div className="mb-6">
                    <p className="text-4xl font-bold text-gold-500">{dedicatedPlan.price}</p>
                    <p className="text-sm text-gray-500">{dedicatedPlan.duration}</p>
                  </div>

                  <div className="bg-slate-800/50 p-4 rounded-lg mb-6">
                    <p className="text-sm text-gray-300 mb-2">First payment: <span className="text-white font-bold">{dedicatedPlan.firstPayment}</span> per person</p>
                    <p className="text-sm text-gray-300">Total monthly: <span className="text-white font-bold">{dedicatedPlan.totalMonthly}</span> for 20 people</p>
                  </div>

                  <div className="space-y-3 mb-6">
                    {dedicatedPlan.features.map((feature, i) => (
                      <div key={i} className="flex items-center gap-2 text-sm">
                        <CheckCircle className="h-4 w-4 text-gold-500 flex-shrink-0" />
                        <span className="text-gray-300">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <Button
                    onClick={() => navigate('/signup')}
                    className="w-full bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-slate-900 font-bold"
                  >
                    Start a Dedicated Campaign
                  </Button>
                </CardContent>
              </Card>

              <Card className="bg-slate-900/50 border-slate-800">
                <CardContent className="p-6">
                  <h4 className="text-xl font-bold text-white mb-4">Why choose Dedicated?</h4>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="h-4 w-4 text-gold-500 mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-gray-400">Perfect for 20 friends, colleagues, or small hostel block</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="h-4 w-4 text-gold-500 mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-gray-400">Guaranteed bandwidth: no sharing with outside users</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="h-4 w-4 text-gold-500 mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-gray-400">Static IP for each subscriber: great for servers, remote access</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="h-4 w-4 text-gold-500 mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-gray-400">First payment builds your dedicated infrastructure</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Type 3: Cluster Pricing - Scales with Numbers */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
              <UsersRound className="h-5 w-5 text-gold-500" />
              CLUSTER PRICING: The more people, the cheaper it gets
            </h3>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
              <div>
                <p className="text-gray-400 mb-6 text-lg">
                  <span className="text-white font-bold">For every 10 people that join, the price drops by approximately ₦1,500 for everyone.</span>
                  <br />
                  First payment is double your monthly rate. That initial commitment builds your community infrastructure.
                </p>

                <div className="space-y-4 mb-8">
                  <div className="flex items-start gap-3">
                    <Building2 className="h-5 w-5 text-gold-500 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-bold text-white">Apartment buildings</p>
                      <p className="text-sm text-gray-500">50+ residents, everyone pays less</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Home className="h-5 w-5 text-gold-500 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-bold text-white">Student hostels</p>
                      <p className="text-sm text-gray-500">Perfect for university accommodations</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <UsersRound className="h-5 w-5 text-gold-500 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-bold text-white">Neighbourhood clusters</p>
                      <p className="text-sm text-gray-500">Multiple buildings, one community network</p>
                    </div>
                  </div>
                </div>

                <Button
                  onClick={() => navigate('/signup')}
                  className="bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-slate-900 font-bold"
                >
                  Start a Cluster Campaign <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </div>

              <Card className="bg-slate-900/50 border-slate-800">
                <CardContent className="p-6">
                  <h4 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                    <TrendingDown className="h-5 w-5 text-gold-500" />
                    How Cluster Pricing Works
                  </h4>
                  <div className="space-y-3 max-h-[500px] overflow-y-auto pr-2">
                    {clusterPricing.map((tier, index) => (
                      <div key={index} className={`p-4 rounded-lg border ${index === 0 ? 'bg-slate-800/50 border-slate-700' : 'bg-slate-800/30 border-slate-700'}`}>
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <Users className="h-4 w-4 text-gold-500" />
                            <p className="font-bold text-white">{tier.people} people</p>
                          </div>
                          {index > 0 && (
                            <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-500/30 text-[10px]">
                              {tier.note}
                            </Badge>
                          )}
                        </div>
                        <div className="grid grid-cols-2 gap-2 mt-2">
                          <div className="p-2 bg-slate-900/50 rounded">
                            <p className="text-xs text-gray-500">First Payment</p>
                            <p className="text-sm font-bold text-gold-500">{tier.firstPayment}</p>
                          </div>
                          <div className="p-2 bg-slate-900/50 rounded">
                            <p className="text-xs text-gray-500">Monthly</p>
                            <p className="text-sm font-bold text-white">{tier.monthly}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <p className="text-xs text-gray-600 mt-4">
                    *Minimum 20 people for Dedicated plan, 50+ for Cluster pricing to activate volume discounts.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <Sparkles className="h-12 w-12 text-gold-500 mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-black uppercase mb-6">
            READY TO{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-500 to-amber-500">
              STOP STRUGGLING?
            </span>
          </h2>
          <p className="text-lg text-gray-400 mb-8">
            No more night sub. No more network switching. Just unlimited internet that actually works.
          </p>
          <Button
            onClick={() => navigate('/signup')}
            size="lg"
            className="bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-slate-900 font-bold h-14 px-8 text-lg"
          >
            Find Your Building <ArrowRight className="ml-2 h-5 w-5" />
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