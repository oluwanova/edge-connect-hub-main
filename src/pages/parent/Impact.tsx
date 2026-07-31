// src/pages/parent/Impact.tsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Target, Users, Wifi, GraduationCap, Sun, TrendingUp, Briefcase, Building2, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

const Impact = () => {
  const navigate = useNavigate();

  const impactStats = [
    { label: 'Communities Served', value: '8+', icon: Building2, color: 'gold' },
    { label: 'Students Trained', value: '120+', icon: GraduationCap, color: 'blue' },
    { label: 'Solar Projects', value: '2', icon: Sun, color: 'emerald' },
    { label: 'Active Investors', value: '47', icon: TrendingUp, color: 'purple' },
    { label: 'Active Freelancers', value: '50+', icon: Briefcase, color: 'orange' },
    { label: 'Community Members', value: '200+', icon: Users, color: 'sky' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-[#0A1929] to-slate-950 text-white">
      <Navbar />
      <div className="pt-32 pb-12 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <Badge className="mb-4 px-4 py-1 bg-gradient-to-r from-gold-500/20 to-amber-600/20 border-gold-500/30 text-gold-300">
              Our Impact
            </Badge>
            <h1 className="font-oswald-black text-4xl md:text-6xl font-black text-white uppercase tracking-tight">
              Making a{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-amber-500">
                Difference
              </span>
            </h1>
            <p className="text-xl text-slate-300/90 max-w-2xl mx-auto mt-4">
              The numbers speak for themselves. Here's how we're changing lives.
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mb-12">
            {impactStats.map((stat) => {
              const Icon = stat.icon;
              const colorMap = {
                gold: 'from-gold-500/20 to-gold-600/20',
                blue: 'from-blue-500/20 to-blue-600/20',
                emerald: 'from-emerald-500/20 to-emerald-600/20',
                purple: 'from-purple-500/20 to-purple-600/20',
                orange: 'from-orange-500/20 to-orange-600/20',
                sky: 'from-sky-500/20 to-sky-600/20',
              };
              const textColorMap = {
                gold: 'text-gold-500',
                blue: 'text-blue-400',
                emerald: 'text-emerald-400',
                purple: 'text-purple-400',
                orange: 'text-orange-400',
                sky: 'text-sky-400',
              };
              return (
                <div key={stat.label} className={`bg-gradient-to-br ${colorMap[stat.color as keyof typeof colorMap]} border border-slate-800 rounded-2xl p-6 text-center`}>
                  <div className={`inline-flex p-3 rounded-full bg-gradient-to-br ${colorMap[stat.color as keyof typeof colorMap]} mb-3`}>
                    <Icon className={`h-8 w-8 ${textColorMap[stat.color as keyof typeof textColorMap]}`} />
                  </div>
                  <p className="text-3xl font-oswald-black text-white font-black">{stat.value}</p>
                  <p className="text-sm text-slate-400 uppercase tracking-wider mt-1">{stat.label}</p>
                </div>
              );
            })}
          </div>

          {/* Impact Stories */}
          <div className="bg-slate-900/30 border border-slate-800 rounded-2xl p-8 mb-8">
            <h2 className="text-2xl font-oswald-black text-white uppercase mb-4 text-center">
              Stories of <span className="text-gold-500">Impact</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-slate-800/30 rounded-xl p-6">
                <p className="text-slate-300 italic text-sm leading-relaxed">
                  "EdgeLinks changed everything for our hostel. Now all 50 rooms have fast, reliable internet. 
                  Our students can finally study without interruption."
                </p>
                <p className="text-gold-500 font-bold text-sm mt-3">- Sarah Adebayo, Landlord</p>
              </div>
              <div className="bg-slate-800/30 rounded-xl p-6">
                <p className="text-slate-300 italic text-sm leading-relaxed">
                  "The EdgeLab bootcamp gave me the skills I needed to land my first developer job in 6 months. 
                  It completely changed my life."
                </p>
                <p className="text-gold-500 font-bold text-sm mt-3">- Chidi Okonkwo, Developer</p>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center">
            <Button
              onClick={() => navigate('/signup')}
              className="bg-gradient-to-r from-gold-500 to-amber-600 hover:from-gold-400 hover:to-amber-500 text-slate-950 font-oswald-black h-12 px-8 text-lg uppercase"
            >
              Join Our Community
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Impact;