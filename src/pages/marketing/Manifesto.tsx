// src/pages/marketing/Manifesto.tsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Users, Shield, Zap, Heart, Globe, 
  TrendingUp, Award, Handshake, Target,
  ArrowRight, CheckCircle, Sparkles,
  TrendingDown
} from 'lucide-react';

export default function ManifestoPage() {
  const navigate = useNavigate();

  const principles = [
    {
      title: "Internet is Infrastructure",
      description: "Like water and electricity, connectivity should be reliable, affordable, and community-owned — not extracted from.",
      icon: Globe,
      color: "text-blue-500"
    },
    {
      title: "Those Who Build, Benefit",
      description: "Champions, landlords, caretakers — everyone who helps connect a building earns from it. Forever.",
      icon: Handshake,
      color: "text-gold-500"
    },
    {
      title: "Scale Should Lower Cost",
      description: "The more neighbours join, the cheaper it gets. That's not a discount. It's mathematics.",
      icon: TrendingDown,
      color: "text-emerald-500"
    },
    {
      title: "No Shareholders. Only Stakeholders.",
      description: "We don't answer to Wall Street. We answer to the buildings we connect.",
      icon: Users,
      color: "text-purple-500"
    }
  ];

  const pledges = [
    "Never sell your data",
    "Never introduce data caps",
    "Never throttle based on usage",
    "Never lock you into contracts",
    "Always share revenue with the community"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 to-[#0A1929] text-white">      
      {/* Hero */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <Badge className="bg-gold-500/20 text-gold-400 border-gold-500/30 mb-6 px-4 py-2">
            <Heart className="h-3 w-3 mr-2" /> THE EDGELINKS MANIFESTO
          </Badge>
          <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-8 leading-tight">
            NOT A TELECOM.
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-gold-500 to-amber-500">
              A COALITION.
            </span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-8">
            We are students, landlords, champions, and investors who believe 
            the internet should be built by the people who use it — and reward 
            the people who build it.
          </p>
          <Button
            onClick={() => navigate('/signup')}
            size="lg"
            className="bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-slate-900 font-bold h-14 px-8 text-lg"
          >
            Join the Coalition <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </section>

      {/* Principles Grid */}
      <section className="py-20 px-4 bg-slate-900/20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-black uppercase mb-4">
              WHAT WE <span className="text-gold-500">BELIEVE</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {principles.map((principle, index) => {
              const Icon = principle.icon;
              return (
                <div key={index} className="p-8 bg-slate-900/50 rounded-2xl border border-slate-800">
                  <div className={`p-3 rounded-xl ${principle.color.replace('text', 'bg')}/10 w-fit mb-6`}>
                    <Icon className={`h-8 w-8 ${principle.color}`} />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-3">{principle.title}</h3>
                  <p className="text-gray-500 leading-relaxed">{principle.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* The Pledge */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <Badge className="bg-gold-500/20 text-gold-400 mb-4">OUR COMMITMENT</Badge>
            <h2 className="text-3xl md:text-4xl font-black uppercase mb-4">
              THE <span className="text-gold-500">EDGELINKS</span> PLEDGE
            </h2>
          </div>

          <div className="bg-gradient-to-br from-slate-900/50 to-slate-950/50 rounded-2xl border border-slate-800 p-8 md:p-12">
            <div className="space-y-4">
              {pledges.map((pledge, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <CheckCircle className="h-6 w-6 text-gold-500" />
                  </div>
                  <p className="text-lg text-white">{pledge}</p>
                </div>
              ))}
            </div>

            <div className="mt-12 pt-8 border-t border-slate-800">
              <p className="text-sm text-gray-500 italic">
                "We didn't start EdgeLinks to become Nigeria's largest telecom. 
                We started it so students in Yaba could watch lectures without buffering, 
                and the people who made it happen could share in the value they created."
              </p>
              <p className="text-sm text-gray-600 mt-4">
                — The EdgeLinks Community
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 bg-gradient-to-r from-gold-500/5 to-amber-500/5">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-black uppercase mb-6">
            THIS ISN'T A <span className="text-gold-500">SERVICE</span>.
            <span className="block">IT'S A MOVEMENT.</span>
          </h2>
          <p className="text-lg text-gray-400 mb-8">
            Telecoms extract. Communities create. Choose which side you're on.
          </p>
          <Button
            onClick={() => navigate('/signup')}
            size="lg"
            className="bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-slate-900 font-bold h-14 px-8 text-lg"
          >
            Join the Movement <ArrowRight className="ml-2 h-5 w-5" />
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