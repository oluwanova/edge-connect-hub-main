// src/pages/marketing/Pricing.tsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Wifi, Zap, Users, Building2, Home,
  TrendingDown, CheckCircle, ArrowRight,
  Clock, Shield, Sparkles, Infinity,
  Calendar, DollarSign, UsersRound
} from 'lucide-react';

export default function PricingPage() {
  const navigate = useNavigate();

  // INDIVIDUAL PLANS - Daily/Weekly/Monthly
  const individualPlans = [
    {
      name: 'Daily Pass',
      duration: '12 hours',
      price: '₦500',
      description: 'For quick tasks, browsing, light use',
      features: [
        'Unlimited data',
        'Single device',
        'No contract'
      ],
      color: 'text-blue-500',
      bg: 'bg-blue-500/10',
      id: 'daily'
    },
    {
      name: 'Daily Plus',
      duration: '24 hours',
      price: '₦1,000',
      description: 'Full day of unlimited access',
      features: [
        'Unlimited data',
        '2 devices',
        'Priority support'
      ],
      color: 'text-emerald-500',
      bg: 'bg-emerald-500/10',
      popular: true,
      id: 'daily-plus'
    },
    {
      name: 'Weekly',
      duration: '7 days',
      price: '₦5,000',
      description: 'Best for short-term visitors',
      features: [
        'Unlimited data',
        '3 devices',
        'Week-long access'
      ],
      color: 'text-purple-500',
      bg: 'bg-purple-500/10',
      id: 'weekly'
    },
    {
      name: 'Monthly',
      duration: '30 days',
      price: '₦15,000',
      description: 'For regular users, best value',
      features: [
        'Unlimited data',
        '5 devices',
        '24/7 support',
        'Static IP included'
      ],
      color: 'text-gold-500',
      bg: 'bg-gold-500/10',
      badge: 'Most Popular',
      id: 'monthly'
    }
  ];

  // CLUSTER PRICING - Building-wide, scales with numbers
  const clusterPricing = [
    { people: 20, firstPayment: '₦20,000', monthly: '₦10,000', discount: 'Base', savings: '₦0' },
    { people: 30, firstPayment: '₦18,500', monthly: '₦9,250', discount: '-₦1,500', savings: '₦4,500' },
    { people: 40, firstPayment: '₦17,000', monthly: '₦8,500', discount: '-₦3,000', savings: '₦12,000' },
    { people: 50, firstPayment: '₦15,000', monthly: '₦7,500', discount: '-₦5,000', savings: '₦25,000' },
    { people: 60, firstPayment: '₦14,000', monthly: '₦7,000', discount: '-₦6,000', savings: '₦36,000' },
    { people: 70, firstPayment: '₦13,000', monthly: '₦6,500', discount: '-₦7,000', savings: '₦49,000' },
    { people: 80, firstPayment: '₦12,000', monthly: '₦6,000', discount: '-₦8,000', savings: '₦64,000' },
    { people: 90, firstPayment: '₦11,000', monthly: '₦5,500', discount: '-₦9,000', savings: '₦81,000' },
    { people: 100, firstPayment: '₦10,000', monthly: '₦5,000', discount: '-₦10,000', savings: '₦100,000' }
  ];

  // DEDICATED SOLUTIONS - Small group, premium circuit
  const dedicatedTiers = [
    {
      subscribers: 20,
      pricePerUser: '₦20,000',
      total: '₦400,000',
      description: 'Dedicated circuit for small groups',
      features: [
        'Guaranteed bandwidth',
        'Priority support',
        'Static IP included',
        'No sharing'
      ],
      badge: 'Premium Circuit'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 to-[#0A1929] text-white">
      {/* Navbar */}
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <Badge className="bg-gold-500/20 text-gold-400 border-gold-500/30 mb-6 px-4 py-2">
            <Wifi className="h-3 w-3 mr-2" /> TRANSPARENT PRICING
          </Badge>
          <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-6">
            PAY FOR WHAT{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-500 to-amber-500">
              YOU NEED
            </span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Three simple ways to get unlimited internet. No hidden fees. No surprises.
          </p>
          <Button
            onClick={() => navigate('/signup')}
            size="lg"
            className="bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-slate-900 font-bold h-14 px-8 text-lg mt-8"
          >
            Get Started <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </section>

      {/* Pricing Tabs */}
      <section className="py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <Tabs defaultValue="individual" className="w-full">
            <TabsList className="grid w-full grid-cols-3 bg-slate-900/50 border border-slate-800 p-1 rounded-xl mb-12">
              <TabsTrigger value="individual" className="data-[state=active]:bg-gold-500 data-[state=active]:text-slate-900 font-bold text-xs md:text-sm py-3">
                Individual Plans
              </TabsTrigger>
              <TabsTrigger value="cluster" className="data-[state=active]:bg-gold-500 data-[state=active]:text-slate-900 font-bold text-xs md:text-sm py-3">
                Cluster Pricing
              </TabsTrigger>
              <TabsTrigger value="dedicated" className="data-[state=active]:bg-gold-500 data-[state=active]:text-slate-900 font-bold text-xs md:text-sm py-3">
                Dedicated
              </TabsTrigger>
            </TabsList>

            {/* INDIVIDUAL PLANS */}
            <TabsContent value="individual" className="mt-6">
              <div id="individual" className="scroll-mt-24">
                <div className="text-center mb-12">
                  <h2 className="text-3xl md:text-4xl font-black uppercase mb-4">
                    FLEXIBLE{' '}
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-500 to-amber-500">
                      INDIVIDUAL PLANS
                    </span>
                  </h2>
                  <p className="text-gray-400 max-w-2xl mx-auto">
                    No contracts. No commitments. Just unlimited data when you need it.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {individualPlans.map((plan, index) => (
                    <Card key={index} className={`bg-slate-900/50 border ${plan.popular ? 'border-gold-500/50 ring-1 ring-gold-500/20' : 'border-slate-800'} relative`}>
                      {plan.badge && (
                        <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-gold-500 text-slate-900 font-bold whitespace-nowrap px-3">
                          {plan.badge}
                        </Badge>
                      )}
                      <CardContent className="p-6">
                        <div className={`p-3 rounded-xl ${plan.bg} w-fit mb-4`}>
                          {plan.id === 'daily' && <Clock className={`h-6 w-6 ${plan.color}`} />}
                          {plan.id === 'daily-plus' && <Zap className={`h-6 w-6 ${plan.color}`} />}
                          {plan.id === 'weekly' && <Calendar className={`h-6 w-6 ${plan.color}`} />}
                          {plan.id === 'monthly' && <Infinity className={`h-6 w-6 ${plan.color}`} />}
                        </div>
                        <div className="mb-4">
                          <h3 className="text-2xl font-bold text-white mb-1">{plan.name}</h3>
                          <p className="text-sm text-gray-500">{plan.duration}</p>
                        </div>
                        <div className="mb-4">
                          <span className="text-3xl font-bold text-gold-500">{plan.price}</span>
                        </div>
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
                          className={`w-full ${plan.popular
                            ? 'bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-slate-900 font-bold'
                            : 'bg-slate-800 hover:bg-slate-700 text-white'}`}
                        >
                          Get Started
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </TabsContent>

            {/* CLUSTER PRICING */}
            <TabsContent value="cluster" className="mt-6">
              <div id="cluster" className="scroll-mt-24">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                  <div>
                    <Badge className="bg-gold-500/20 text-gold-400 mb-4">FOR BUILDINGS & COMMUNITIES</Badge>
                    <h2 className="text-3xl md:text-4xl font-black uppercase mb-4">
                      CLUSTER{' '}
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-500 to-amber-500">
                        PRICING
                      </span>
                    </h2>
                    <p className="text-gray-400 mb-6 text-lg">
                      <span className="text-white font-bold">The more people join, the cheaper it gets for everyone.</span>
                      <br />
                      First payment is double your monthly rate. That initial commitment builds your infrastructure.
                    </p>

                    <div className="space-y-4 mb-8">
                      <div className="flex items-start gap-3">
                        <Building2 className="h-5 w-5 text-gold-500 mt-1 flex-shrink-0" />
                        <div>
                          <p className="font-bold text-white">Apartment buildings</p>
                          <p className="text-sm text-gray-500">20+ rooms in a single building</p>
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
                          <p className="text-sm text-gray-500">Multiple buildings, one community</p>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 bg-slate-800/30 rounded-lg border border-slate-700 mb-6">
                      <p className="text-sm text-gray-300">
                        <span className="text-gold-500 font-bold">How it works:</span> For every 10 people that join,
                        the price drops by approximately ₦1,500 for everyone.
                        <br />20 people = ₦20,000 first payment, ₦10,000 monthly.
                        <br />100 people = ₦10,000 first payment, ₦5,000 monthly.
                      </p>
                    </div>

                    <Button
                      onClick={() => navigate('/for-residents')}
                      className="bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-slate-900 font-bold"
                    >
                      Check Your Cluster <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  </div>

                  <Card className="bg-slate-900/50 border-slate-800">
                    <CardContent className="p-6">
                      <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                        <TrendingDown className="h-5 w-5 text-gold-500" />
                        Cluster Pricing Table
                      </h3>
                      <div className="space-y-3 max-h-[500px] overflow-y-auto pr-2">
                        {clusterPricing.map((tier, index) => (
                          <div key={index} className={`p-4 rounded-lg border ${index === 0 ? 'bg-slate-800/50 border-slate-700' : 'bg-slate-800/30 border-slate-700'}`}>
                            <div className="flex items-center justify-between mb-2">
                              <div className="flex items-center gap-2">
                                <Users className="h-4 w-4 text-gold-500" />
                                <p className="font-bold text-white">{tier.people} people</p>
                              </div>
                              {index > 0 && (
                                <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-500/30">
                                  Save {tier.savings}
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
                            {index > 0 && (
                              <p className="text-xs text-emerald-500 mt-2">
                                ↓ {tier.discount} per person vs 20-person rate
                              </p>
                            )}
                          </div>
                        ))}
                      </div>
                      <p className="text-xs text-gray-600 mt-4">
                        *Minimum 20 people to qualify for cluster pricing.
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>

            {/* DEDICATED SOLUTIONS */}
            <TabsContent value="dedicated" className="mt-6">
              <div id="dedicated" className="scroll-mt-24">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                  <div>
                    <Badge className="bg-gold-500/20 text-gold-400 mb-4">SMALL GROUPS & BUSINESSES</Badge>
                    <h2 className="text-3xl md:text-4xl font-black uppercase mb-4">
                      DEDICATED{' '}
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-500 to-amber-500">
                        CIRCUIT
                      </span>
                    </h2>
                    <p className="text-gray-400 mb-6 text-lg">
                      For groups who need guaranteed bandwidth and privacy.
                      <br />
                      <span className="text-white font-bold">₦20,000/month per person — flat rate for 20 people.</span>
                    </p>

                    <div className="space-y-4 mb-8">
                      <div className="flex items-start gap-3">
                        <Shield className="h-5 w-5 text-gold-500 mt-1 flex-shrink-0" />
                        <div>
                          <p className="font-bold text-white">Guaranteed bandwidth</p>
                          <p className="text-sm text-gray-500">No sharing with outside users</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <Zap className="h-5 w-5 text-gold-500 mt-1 flex-shrink-0" />
                        <div>
                          <p className="font-bold text-white">Priority support</p>
                          <p className="text-sm text-gray-500">24/7 dedicated line</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <Infinity className="h-5 w-5 text-gold-500 mt-1 flex-shrink-0" />
                        <div>
                          <p className="font-bold text-white">Static IP included</p>
                          <p className="text-sm text-gray-500">Perfect for servers, remote access</p>
                        </div>
                      </div>
                    </div>

                    <Button
                      onClick={() => navigate('/contact')}
                      className="bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-slate-900 font-bold"
                    >
                      Request Dedicated Circuit <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  </div>

                  <Card className="bg-slate-900/50 border-slate-800">
                    <CardContent className="p-6">
                      <Badge className="bg-gold-500/20 text-gold-400 mb-4">PREMIUM</Badge>
                      <h3 className="text-2xl font-bold text-white mb-2">20-Person Dedicated</h3>
                      <div className="mb-4">
                        <span className="text-4xl font-bold text-gold-500">₦20,000</span>
                        <span className="text-gray-500">/month per person</span>
                      </div>
                      <p className="text-sm text-gray-400 mb-6">
                        Perfect for small offices, study groups, or close-knit communities who want exclusive access.
                      </p>

                      <div className="space-y-3 mb-6">
                        <div className="flex items-center gap-2">
                          <CheckCircle className="h-4 w-4 text-gold-500 flex-shrink-0" />
                          <span className="text-sm text-gray-300">Guaranteed bandwidth — no congestion</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <CheckCircle className="h-4 w-4 text-gold-500 flex-shrink-0" />
                          <span className="text-sm text-gray-300">Private circuit, no sharing</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <CheckCircle className="h-4 w-4 text-gold-500 flex-shrink-0" />
                          <span className="text-sm text-gray-300">Static IP for each subscriber</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <CheckCircle className="h-4 w-4 text-gold-500 flex-shrink-0" />
                          <span className="text-sm text-gray-300">24/7 priority support</span>
                        </div>
                      </div>

                      <div className="p-4 bg-slate-800/30 rounded-lg border border-slate-700">
                        <p className="text-sm text-gray-300">
                          <span className="text-gold-500 font-bold">Total monthly: </span>
                          <span className="text-white font-bold">₦400,000</span> for 20 people
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          First payment: ₦40,000 per person (double monthly)
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Value Proposition */}
      <section className="py-20 px-4 bg-slate-900/20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-black uppercase mb-6">
            EVERY PLAN INCLUDES
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div>
              <Infinity className="h-8 w-8 text-gold-500 mx-auto mb-3" />
              <p className="text-sm font-bold text-white">Unlimited Data</p>
              <p className="text-xs text-gray-500">No caps. Ever.</p>
            </div>
            <div>
              <Shield className="h-8 w-8 text-gold-500 mx-auto mb-3" />
              <p className="text-sm font-bold text-white">No Contracts</p>
              <p className="text-xs text-gray-500">Month-to-month</p>
            </div>
            <div>
              <Clock className="h-8 w-8 text-gold-500 mx-auto mb-3" />
              <p className="text-sm font-bold text-white">24/7 Support</p>
              <p className="text-xs text-gray-500">Real humans</p>
            </div>
            <div>
              <TrendingDown className="h-8 w-8 text-gold-500 mx-auto mb-3" />
              <p className="text-sm font-bold text-white">Volume Discounts</p>
              <p className="text-xs text-gray-500">More = cheaper</p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <Sparkles className="h-12 w-12 text-gold-500 mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-black uppercase mb-6">
            READY TO GET{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-500 to-amber-500">
              CONNECTED?
            </span>
          </h2>
          <p className="text-lg text-gray-400 mb-8">
            Find your plan, start your campaign, or request a custom quote.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={() => navigate('/signup')}
              size="lg"
              className="bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-slate-900 font-bold h-14 px-8 text-lg"
            >
              Get Started Today
            </Button>
            <Button
              onClick={() => navigate('/for-residents')}
              size="lg"
              variant="outline"
              className="border-slate-700 text-white hover:bg-slate-800 h-14 px-8 text-lg"
            >
              Learn More
            </Button>
          </div>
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