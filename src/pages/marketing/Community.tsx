// src/pages/marketing/Community.tsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Users, Building2, Crown, Handshake,
  TrendingUp, Gift, Target, ArrowRight,
  CircleDot, Sparkles, Heart, Shield,
  Zap
} from 'lucide-react';

export default function CommunityPage() {
  const navigate = useNavigate();

  const stakeholders = [
    {
      role: "Students",
      contribution: "You bring the demand. You invite your neighbours.",
      reward: "Lower bills + vouchers",
      icon: Users,
      color: "text-blue-500"
    },
    {
      role: "Champions",
      contribution: "You lead the campaign. You rally the building.",
      reward: "2-4% monthly commission",
      icon: Crown,
      color: "text-gold-500"
    },
    {
      role: "Landlords",
      contribution: "You provide the roof. You approve the installation.",
      reward: "3-5% monthly commission",
      icon: Building2,
      color: "text-purple-500"
    },
    {
      role: "Caretakers",
      contribution: "You're on the ground. You verify and assist.",
      reward: "2-3% monthly commission",
      icon: Handshake,
      color: "text-emerald-500"
    },
    {
      role: "Investors",
      contribution: "You deploy capital. You fund the hardware.",
      reward: "25-35% IRR",
      icon: TrendingUp,
      color: "text-amber-500"
    }
  ];

  const collectivePool = [
    {
      title: "50%",
      subtitle: "Operations & Maintenance",
      description: "Keeps the internet running 24/7"
    },
    {
      title: "30%",
      subtitle: "Community Pool",
      description: "Reinvested into new buildings & solar"
    },
    {
      title: "20%",
      subtitle: "Stakeholder Rewards",
      description: "Split among champions, landlords, caretakers"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 to-[#0A1929] text-white">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <Badge className="bg-gold-500/20 text-gold-400 border-gold-500/30 mb-6 px-4 py-2">
            <Users className="h-3 w-3 mr-2" /> NOT CROWDFUNDED. CROWD-BUILT.
          </Badge>
          <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-6">
            Everyone Who Builds,
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-gold-500 to-amber-500">
              Earns.
            </span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-8">
            This isn't charity. It's not investment banking. It's collective action with
            transparent rewards. You contribute. You earn. Simple.
          </p>
          <Button
            onClick={() => navigate('/signup')}
            size="lg"
            className="bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-slate-900 font-bold h-14 px-8 text-lg"
          >
            Become a Stakeholder <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </section>

      {/* The Stakeholder Model */}
      <section className="py-20 px-4 bg-slate-900/20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-black uppercase mb-4">
              THE <span className="text-gold-500">STAKEHOLDER</span> MODEL
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Every role has a contribution. Every contribution has a reward.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {stakeholders.map((item, index) => {
              const Icon = item.icon;
              return (
                <Card key={index} className="bg-slate-900/50 border-slate-800 hover:border-gold-500/30 transition-all">
                  <CardContent className="p-6">
                    <div className={`p-3 rounded-xl ${item.color.replace('text', 'bg')}/10 w-fit mb-4`}>
                      <Icon className={`h-6 w-6 ${item.color}`} />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-3">{item.role}</h3>
                    <div className="space-y-2 mb-4">
                      <p className="text-sm text-gray-500">
                        <span className="text-gold-500 font-bold">→</span> {item.contribution}
                      </p>
                      <p className="text-sm text-gray-500">
                        <span className="text-emerald-500 font-bold">✓</span> {item.reward}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* The Collective Pool */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="bg-gold-500/20 text-gold-400 mb-4">HOW REVENUE FLOWS</Badge>
              <h2 className="text-3xl md:text-4xl font-black uppercase mb-6">
                YOUR MONTHLY SUBCSRIPTION GOES TO:
              </h2>
              <div className="space-y-4">
                {collectivePool.map((item, index) => (
                  <div key={index} className="flex items-center gap-4 p-4 bg-slate-900/30 rounded-lg border border-slate-800">
                    <div className="flex-shrink-0 w-16 text-center">
                      <p className="text-2xl font-bold text-gold-500">{item.title}</p>
                    </div>
                    <div>
                      <p className="font-bold text-white">{item.subtitle}</p>
                      <p className="text-xs text-gray-600">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-sm text-gray-600 mt-6">
                *Stakeholder rewards distributed monthly. Every building's revenue
                is split transparently — you can see exactly where your money goes.
              </p>
            </div>

            <div className="bg-gradient-to-br from-gold-500/10 to-transparent border border-gold-500/30 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                <Sparkles className="h-6 w-6 text-gold-500" />
                Why This Matters
              </h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-5 h-5 rounded-full bg-gold-500/20 flex items-center justify-center mt-0.5">
                    <span className="text-xs font-bold text-gold-500">1</span>
                  </div>
                  <p className="text-sm text-gray-400">
                    <span className="text-white font-bold">No shareholder extraction.</span> Every naira you pay
                    stays in the community ecosystem.
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-5 h-5 rounded-full bg-gold-500/20 flex items-center justify-center mt-0.5">
                    <span className="text-xs font-bold text-gold-500">2</span>
                  </div>
                  <p className="text-sm text-gray-400">
                    <span className="text-white font-bold">Incentives are aligned.</span> Your champion, landlord,
                    and caretaker all want you to stay connected.
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-5 h-5 rounded-full bg-gold-500/20 flex items-center justify-center mt-0.5">
                    <span className="text-xs font-bold text-gold-500">3</span>
                  </div>
                  <p className="text-sm text-gray-400">
                    <span className="text-white font-bold">Reinvestment is automatic.</span> 30% of revenue
                    builds the next building, then the next.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Flywheel */}
      <section className="py-20 px-4 bg-slate-900/20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-black uppercase mb-8">
            THE <span className="text-gold-500">COMMUNITY</span> FLYWHEEL
          </h2>

          <div className="relative">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 bg-slate-900/50 rounded-xl border border-slate-800">
                <div className="w-12 h-12 rounded-full bg-gold-500/20 flex items-center justify-center mx-auto mb-4">
                  <Users className="h-6 w-6 text-gold-500" />
                </div>
                <h4 className="font-bold text-white mb-2">1. BUILDING JOINS</h4>
                <p className="text-xs text-gray-500">Champion starts campaign. Tenants sign up.</p>
              </div>

              <div className="p-6 bg-slate-900/50 rounded-xl border border-slate-800">
                <div className="w-12 h-12 rounded-full bg-gold-500/20 flex items-center justify-center mx-auto mb-4">
                  <Zap className="h-6 w-6 text-gold-500" />
                </div>
                <h4 className="font-bold text-white mb-2">2. REVENUE FLOWS</h4>
                <p className="text-xs text-gray-500">Monthly subscriptions. Split transparently.</p>
              </div>

              <div className="p-6 bg-slate-900/50 rounded-xl border border-slate-800">
                <div className="w-12 h-12 rounded-full bg-gold-500/20 flex items-center justify-center mx-auto mb-4">
                  <Building2 className="h-6 w-6 text-gold-500" />
                </div>
                <h4 className="font-bold text-white mb-2">3. NEXT BUILDING</h4>
                <p className="text-xs text-gray-500">Community pool funds the next installation.</p>
              </div>
            </div>

            <div className="mt-8 p-4 bg-gradient-to-r from-gold-500/10 to-transparent rounded-lg border border-gold-500/30">
              <p className="text-sm text-gold-400">
                <span className="font-bold">→ This is not a zero-sum game.</span> Every building connected
                makes the next one cheaper to connect. Scale benefits everyone.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-black uppercase mb-6">
            DON'T JUST BE A{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-500 to-amber-500">
              CUSTOMER.
            </span>
            <span className="block">BE A STAKEHOLDER.</span>
          </h2>
          <p className="text-lg text-gray-400 mb-8">
            Every building you help connect earns you more. Every tenant you bring
            lowers your own bill. This is how community infrastructure should work.
          </p>
          <Button
            onClick={() => navigate('/signup')}
            size="lg"
            className="bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-slate-900 font-bold h-14 px-8 text-lg"
          >
            Become a Stakeholder <ArrowRight className="ml-2 h-5 w-5" />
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