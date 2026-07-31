// src/pages/marketing/AboutUs.tsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { CommunityPulse } from '@/components/marketing/CommunityPulse';
import {
  Heart, Zap, Users, Building2, Crown,
  ArrowRight, Coffee, Wifi,
  TrendingUp, Shield, Sparkles, Home,
  Share2, Infinity, Clock, CheckCircle,
  Target
} from 'lucide-react';

export default function AboutUsPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 to-[#0A1929] text-white">
      <Navbar />

      {/* Hero - BRAND VOICE */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <Badge className="bg-gold-500/20 text-gold-400 border-gold-500/30 mb-6 px-4 py-2">
            <Heart className="h-3 w-3 mr-2" /> BUILT BY RESIDENTS, FOR RESIDENTS
          </Badge>
          <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-6">
            SHARED INTERNET FOR{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-500 to-amber-500">
              UNDERSERVED COMMUNITIES
            </span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-8">
            EdgeLinks started in a hostel with six residents: students, freelancers, and remote workers
            frustrated by expensive data plans, unreliable connections, and endless buffering during
            lectures and calls. The solution was not only a faster internet but also a better model.
          </p>
          <Button
            onClick={() => navigate('/signup')}
            size="lg"
            className="bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-slate-900 font-bold h-14 px-8 text-lg"
          >
            Join a Community <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </section>

      {/* The Origin Story */}
      <section className="py-20 px-4 bg-slate-900/20">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-black uppercase mb-6">
                FROM A{' '}
                <span className="text-gold-500">HOSTEL ROOM</span>
              </h2>
              <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
                <p>
                  Six people. Three students. One freelancer. Everyone paying for their own expensive data plan.
                  Everyone suffering the same buffering, the same dropped calls, the same frustration.
                </p>
                <p>
                  So we asked a simple question: What if we pooled our money and got one really good connection
                  for everyone?
                </p>
                <p>
                  We split the cost. Everyone paid less. Everyone got faster internet. And suddenly,
                  the buffering stopped.
                </p>
                <div className="pt-4">
                  <div className="flex items-center gap-2 text-gold-500">
                    <Zap className="h-5 w-5" />
                    <span className="font-bold text-xl">That's when EdgeLinks was born.</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-gold-500/10 to-transparent border border-gold-500/30 rounded-2xl p-8">
              <CommunityPulse />
            </div>
          </div>
        </div>
      </section>

      {/* The Insight */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <Badge className="bg-gold-500/20 text-gold-400 border-gold-500/30 mb-6">
            <Sparkles className="h-3 w-3 mr-2" /> THE REALIZATION
          </Badge>
          <h2 className="text-3xl md:text-4xl font-black uppercase mb-6">
            THE PROBLEM WASN'T JUST THE INTERNET.
          </h2>
          <p className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-gold-500 to-amber-500 mb-8">
            IT IS ALSO THE MODEL.
          </p>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Traditional telecoms focus on urban centers and sell to highest bidders, they neglect rural areas and remote communities. We bridge the gap by sharing among many, making it affordable and accessible for everyone.
            EdgeLinks was built to connect the community.
          </p>
        </div>
      </section>

      {/* Why EdgeLinks - OUR ACTUAL MODEL */}
      <section className="py-20 px-4 bg-slate-900/20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-black uppercase mb-4">
              WHY <span className="text-gold-500">SHARED INTERNET</span> WORKS
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              What started as a solution for six roommates became a model for entire hostels.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 bg-slate-900/30 rounded-xl border border-slate-800 text-center">
              <div className="w-12 h-12 bg-gold-500/20 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Users className="h-6 w-6 text-gold-500" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Shared Cost</h3>
              <p className="text-sm text-gray-500">
                Split one connection between roommates. Everyone pays less.
              </p>
            </div>

            <div className="p-6 bg-slate-900/30 rounded-xl border border-slate-800 text-center">
              <div className="w-12 h-12 bg-gold-500/20 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Infinity className="h-6 w-6 text-gold-500" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Unlimited Data</h3>
              <p className="text-sm text-gray-500">
                No caps. No throttling. No counting gigabytes.
              </p>
            </div>

            <div className="p-6 bg-slate-900/30 rounded-xl border border-slate-800 text-center">
              <div className="w-12 h-12 bg-gold-500/20 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Clock className="h-6 w-6 text-gold-500" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">24/7 Uptime</h3>
              <p className="text-sm text-gray-500">
                Study at 3am. Stream at midnight. Always connected.
              </p>
            </div>

            <div className="p-6 bg-slate-900/30 rounded-xl border border-slate-800 text-center">
              <div className="w-12 h-12 bg-gold-500/20 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Home className="h-6 w-6 text-gold-500" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">First Subscription Only</h3>
              <p className="text-sm text-gray-500">
                Show commitment with your first payment. No installation fees.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* The Model - VS Traditional */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-black uppercase mb-4">
              INDIVIDUAL PLANS VS{' '}
              <span className="text-gold-500">COMMUNITY MODEL</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {/* Traditional */}
            <div className="p-6 bg-slate-900/30 rounded-xl border border-slate-800">
              <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <Building2 className="h-5 w-5 text-gray-500" />
                Traditional Approach
              </h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-2 text-sm text-gray-400">
                  <span className="text-red-500">✗</span> Everyone pays individually
                </li>
                <li className="flex items-center gap-2 text-sm text-gray-400">
                  <span className="text-red-500">✗</span> Data caps
                </li>
                <li className="flex items-center gap-2 text-sm text-gray-400">
                  <span className="text-red-500">✗</span> Expensive installation
                </li>
                <li className="flex items-center gap-2 text-sm text-gray-400">
                  <span className="text-red-500">✗</span> Long-term contracts
                </li>
              </ul>
            </div>

            {/* EdgeLinks */}
            <div className="p-6 bg-gradient-to-br from-gold-500/20 to-amber-500/20 rounded-xl border border-gold-500/30">
              <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <Users className="h-5 w-5 text-gold-500" />
                EdgeLinks Model
              </h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-2 text-sm text-gray-200">
                  <span className="text-emerald-500">✓</span> Share one connection
                </li>
                <li className="flex items-center gap-2 text-sm text-gray-200">
                  <span className="text-emerald-500">✓</span> Unlimited data
                </li>
                <li className="flex items-center gap-2 text-sm text-gray-200">
                  <span className="text-emerald-500">✓</span> No installation fees*
                </li>
                <li className="flex items-center gap-2 text-sm text-gray-200">
                  <span className="text-emerald-500">✓</span> Month-to-month
                </li>
              </ul>
              <p className="text-xs text-gray-500 mt-4">
                *First subscription required to activate
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* The Commitment */}
      <section className="py-20 px-4 bg-slate-900/20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-black uppercase mb-6">
            SHOW COMMITMENT WITH{' '}
            <span className="text-gold-500">YOUR FIRST SUBSCRIPTION</span>
          </h2>
          <p className="text-xl text-gray-400 mb-8">
            No installation fees. No hidden costs. Just a simple commitment:
            your first payment gets the whole hostel connected.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
            <div className="p-4 bg-slate-900/50 rounded-lg border border-slate-800">
              <CheckCircle className="h-6 w-6 text-emerald-500 mx-auto mb-2" />
              <p className="text-sm text-gray-300">One payment activates your hostel</p>
            </div>
            <div className="p-4 bg-slate-900/50 rounded-lg border border-slate-800">
              <Users className="h-6 w-6 text-gold-500 mx-auto mb-2" />
              <p className="text-sm text-gray-300">Roommates join at reduced rates</p>
            </div>
            <div className="p-4 bg-slate-900/50 rounded-lg border border-slate-800">
              <Infinity className="h-6 w-6 text-blue-500 mx-auto mb-2" />
              <p className="text-sm text-gray-300">Everyone enjoys unlimited data</p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-black uppercase mb-6">
            SHARE WIFI. SHARE COST.
          </h2>
          <p className="text-xl text-gray-400 mb-8">
            Join the thousands of students who've discovered that the best internet
            is the one you share.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={() => navigate('/signup')}
              size="lg"
              className="bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-slate-900 font-bold h-14 px-8 text-lg"
            >
              Find Your Hostel <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              onClick={() => navigate('/how-it-works')}
              size="lg"
              variant="outline"
              className="border-gold-500/30 text-gold-500 hover:bg-gold-500/10 h-14 px-8 text-lg"
            >
              How It Works
            </Button>
          </div>
          <p className="text-sm text-gray-500 mt-6">
            Already have a group?{' '}
            <button onClick={() => navigate('/login')} className="text-gold-500 hover:underline">
              Activate your hostel
            </button>
          </p>
        </div>
      </section>
    </div>
  );
}