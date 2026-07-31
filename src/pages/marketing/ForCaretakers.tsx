// src/pages/marketing/ForCaretakers.tsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  ClipboardCheck, Users, Building2, DollarSign,
  Shield, CheckCircle, ArrowRight, Clock,
  Phone, Mail, Home, Key, Wrench,
  Handshake, Award, Zap
} from 'lucide-react';

export default function ForCaretakersPage() {
  const navigate = useNavigate();

  const benefits = [
    {
      title: 'Monthly Commission',
      description: 'Earn 2-3% of every tenant subscription. Paid monthly. Forever.',
      icon: DollarSign,
      color: 'text-gold-500',
      stat: '2-3%',
      statLabel: 'of monthly revenue'
    },
    {
      title: 'Zero Technical Work',
      description: 'We handle installation, maintenance, and support. You just earn.',
      icon: Wrench,
      color: 'text-blue-500',
      stat: '0',
      statLabel: 'tech hours'
    },
    {
      title: 'Already On-Site',
      description: 'You\'re already managing the building. This is just one more service.',
      icon: Home,
      color: 'text-emerald-500',
      stat: '5min',
      statLabel: 'per month'
    },
    {
      title: 'Tenant Relations',
      description: 'Better internet = happier tenants. Your job gets easier.',
      icon: Users,
      color: 'text-purple-500',
      stat: '94%',
      statLabel: 'retention'
    }
  ];

  const earnings = [
    { tenants: 20, revenue: 300000, commission: 9000, percent: '3%' },
    { tenants: 50, revenue: 750000, commission: 18750, percent: '2.5%' },
    { tenants: 100, revenue: 1500000, commission: 30000, percent: '2%' },
    { tenants: 200, revenue: 3000000, commission: 60000, percent: '2%' }
  ];

  const yourRole = [
    {
      task: 'Verify tenants',
      time: '2 seconds',
      detail: 'Confirm "Yes, this person lives here."'
    },
    {
      task: 'Grant access',
      time: '5 minutes',
      detail: 'Let our team in for installation and annual maintenance.'
    },
    {
      task: 'Be the contact',
      time: 'Ongoing',
      detail: 'Someone tenants already know and trust.'
    }
  ];

  const ourRole = [
    {
      task: 'Installation',
      time: 'Zero hours',
      detail: 'We do it. You watch (or don\'t).'
    },
    {
      task: 'Maintenance',
      time: 'Zero hours',
      detail: '24/7 monitoring. We fix issues before you notice.'
    },
    {
      task: 'Support & Billing',
      time: 'Zero hours',
      detail: 'Tenants contact us. Payments are automatic.'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 to-[#0A1929] text-white">
      
      {/* Hero */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <Badge className="bg-gold-500/20 text-gold-400 border-gold-500/30 mb-6 px-4 py-2">
            <ClipboardCheck className="h-3 w-3 mr-2" /> FOR CARETAKERS & MANAGERS
          </Badge>
          <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-6">
            YOU RUN THE BUILDING.{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-500 to-amber-500">
              WE RUN THE INTERNET.
            </span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-8">
            Zero maintenance. Zero tech work. You earn 2-3% of every tenant subscription — 
            just for being the on-site point person.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={() => navigate('/signup')}
              className="bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-slate-900 font-bold h-14 px-8 text-lg"
            >
              Register as Caretaker <ArrowRight className="ml-2 h-5 w-5" />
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
              WHY <span className="text-gold-500">CARETAKERS</span> JOIN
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
            <Badge className="bg-emerald-500/20 text-emerald-400 mb-4">YOUR COMMISSION</Badge>
            <h2 className="text-3xl md:text-4xl font-black uppercase mb-4">
              2-3% <span className="text-gold-500">FOR ZERO WORK</span>
            </h2>
            <p className="text-gray-400">
              You're already on-site. You already know the tenants. This is just one more reason to get paid.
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
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Role Comparison */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <Badge className="bg-blue-500/20 text-blue-400 mb-4">YOUR ROLE VS. OUR ROLE</Badge>
            <h2 className="text-3xl md:text-4xl font-black uppercase mb-4">
              <span className="text-gold-500">ZERO</span> TECHNICAL RESPONSIBILITY
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Your Role */}
            <Card className="bg-slate-900/50 border-slate-800">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 rounded-xl bg-blue-500/10">
                    <ClipboardCheck className="h-6 w-6 text-blue-500" />
                  </div>
                  <h3 className="text-2xl font-bold text-white">YOUR RESPONSIBILITY</h3>
                </div>
                <div className="space-y-4">
                  {yourRole.map((item, index) => (
                    <div key={index} className="flex items-start gap-3 p-4 bg-slate-800/30 rounded-lg">
                      <CheckCircle className="h-5 w-5 text-emerald-500 mt-0.5 flex-shrink-0" />
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <p className="font-bold text-white">{item.task}</p>
                          <Badge className="bg-gold-500/20 text-gold-400 text-[10px]">
                            {item.time}
                          </Badge>
                        </div>
                        <p className="text-sm text-gray-500">{item.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Our Role */}
            <Card className="bg-slate-900/50 border-slate-800">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 rounded-xl bg-gold-500/10">
                    <Shield className="h-6 w-6 text-gold-500" />
                  </div>
                  <h3 className="text-2xl font-bold text-white">EDGELINKS HANDLES</h3>
                </div>
                <div className="space-y-4">
                  {ourRole.map((item, index) => (
                    <div key={index} className="flex items-start gap-3 p-4 bg-slate-800/30 rounded-lg">
                      <Zap className="h-5 w-5 text-gold-500 mt-0.5 flex-shrink-0" />
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <p className="font-bold text-white">{item.task}</p>
                          <Badge className="bg-emerald-500/20 text-emerald-400 text-[10px]">
                            {item.time}
                          </Badge>
                        </div>
                        <p className="text-sm text-gray-500">{item.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 bg-slate-900/20">
        <div className="max-w-4xl mx-auto text-center">
          <Handshake className="h-16 w-16 text-gold-500 mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-black uppercase mb-6">
            YOU ALREADY MANAGE THE BUILDING.{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-500 to-amber-500">
              GET PAID FOR IT.
            </span>
          </h2>
          <p className="text-lg text-gray-400 mb-8">
            Register as a caretaker. Zero extra work. Just monthly deposits.
          </p>
          <Button
            onClick={() => navigate('/signup')}
            size="lg"
            className="bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-slate-900 font-bold h-14 px-8 text-lg"
          >
            Register Now <ArrowRight className="ml-2 h-5 w-5" />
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