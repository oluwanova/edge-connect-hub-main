// src/pages/marketing/HowItWorks.tsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Users, Building2, Crown, ClipboardCheck, Briefcase,
  Search, Share2, Target, Clock, Wifi, Zap,
  CheckCircle, ArrowRight, Home
} from 'lucide-react';

export default function HowItWorksPage() {
  const navigate = useNavigate();

  const roles = [
    {
      role: 'Resident',
      icon: Home,
      color: 'text-blue-500',
      bg: 'bg-blue-500/10',
      steps: [
        'Find or create your hostel',
        'Invite neighbours (more = lower cost)',
        'Complete verification',
        'Pay first month (20% discount)',
        'Get connected within 7 days',
        'Earn vouchers for referrals'
      ]
    },
    {
      role: 'Champion',
      icon: Crown,
      color: 'text-gold-500',
      bg: 'bg-gold-500/10',
      steps: [
        'Start a campaign',
        'Share your unique link',
        'Track signups in real-time',
        'Hit 18+ committed neighbours',
        'We verify and install',
        'Earn 2-4% monthly. Forever.'
      ]
    },
    {
      role: 'Landlord',
      icon: Building2,
      color: 'text-purple-500',
      bg: 'bg-purple-500/10',
      steps: [
        'Register your property',
        'Quick site inspection (15 mins)',
        'Campaign launches automatically',
        'We install at zero cost',
        'Tenants get connected',
        'Earn 3-5% monthly. No work.'
      ]
    },
    {
      role: 'Caretaker',
      icon: ClipboardCheck,
      color: 'text-emerald-500',
      bg: 'bg-emerald-500/10',
      steps: [
        'Register as point person',
        'Verify tenant residency',
        'Grant installation access',
        'Occasional maintenance entry',
        'Zero technical work',
        'Earn 2-3% monthly'
      ]
    },
    {
      role: 'Investor',
      icon: Briefcase,
      color: 'text-amber-500',
      bg: 'bg-amber-500/10',
      steps: [
        'Review investment opportunities',
        'Run ROI scenarios',
        'Deploy capital',
        '6-9 month payback period',
        '25-35% target IRR',
        'Asset-backed infrastructure'
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 to-[#0A1929] text-white">      
      {/* Hero */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <Badge className="bg-gold-500/20 text-gold-400 border-gold-500/30 mb-6 px-4 py-2">
            <Zap className="h-3 w-3 mr-2" /> HOW IT WORKS
          </Badge>
          <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-6">
            One Platform.{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-500 to-amber-500">
              Five Ways to Win.
            </span>
          </h1>
          <p className="text-xl text-gray-400 mb-8">
            Whether you're a resident, champion, landlord, caretaker, or investor — 
            the process is simple, transparent, and designed for you.
          </p>
          <Button
            onClick={() => navigate('/signup')}
            size="lg"
            className="bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-slate-900 font-bold h-14 px-8 text-lg"
          >
            Get Started <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </section>

      {/* Role-Specific Processes */}
      <section className="py-20 px-4 bg-slate-900/20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-black uppercase mb-4">
              Your Role,{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-500 to-amber-500">
                Your Journey
              </span>
            </h2>
          </div>

          <div className="space-y-8">
            {roles.map((item, index) => {
              const Icon = item.icon;
              return (
                <div key={index} className="grid grid-cols-1 lg:grid-cols-3 gap-6 p-6 bg-slate-900/50 rounded-2xl border border-slate-800">
                  <div className="lg:col-span-1">
                    <div className="flex items-center gap-3 mb-4">
                      <div className={`p-3 rounded-xl ${item.bg}`}>
                        <Icon className={`h-6 w-6 ${item.color}`} />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-white">{item.role}</h3>
                        <p className="text-sm text-gray-500">Your path to value</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="lg:col-span-2">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {item.steps.map((step, stepIndex) => (
                        <div key={stepIndex} className="flex items-start gap-2">
                          <div className="flex-shrink-0 w-5 h-5 rounded-full bg-gold-500/20 flex items-center justify-center mt-0.5">
                            <span className="text-xs font-bold text-gold-500">{stepIndex + 1}</span>
                          </div>
                          <p className="text-sm text-gray-400">{step}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* The Universal Timeline */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <Badge className="bg-blue-500/20 text-blue-400 mb-4">FOR EVERYONE</Badge>
            <h2 className="text-3xl md:text-4xl font-black uppercase mb-4">
              The{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
                Universal Timeline
              </span>
            </h2>
            <p className="text-gray-400">
              From day one to connection day. No surprises.
            </p>
          </div>

          <div className="space-y-6">
            <div className="flex items-start gap-4 p-4 bg-slate-900/30 rounded-lg">
              <div className="w-16 text-center">
                <span className="text-xs font-bold text-gold-500">DAY 1</span>
              </div>
              <div className="flex-1">
                <p className="font-bold text-white">Campaign launches</p>
                <p className="text-sm text-gray-500">Champion creates hostel. First tenants join.</p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 bg-slate-900/30 rounded-lg">
              <div className="w-16 text-center">
                <span className="text-xs font-bold text-gold-500">DAY 2-14</span>
              </div>
              <div className="flex-1">
                <p className="font-bold text-white">Building momentum</p>
                <p className="text-sm text-gray-500">Tenants invite neighbours. Progress tracked live.</p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 bg-slate-900/30 rounded-lg">
              <div className="w-16 text-center">
                <span className="text-xs font-bold text-gold-500">DAY 15</span>
              </div>
              <div className="flex-1">
                <p className="font-bold text-white">Minimum reached</p>
                <p className="text-sm text-gray-500">18+ committed. Campaign is GO.</p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 bg-slate-900/30 rounded-lg">
              <div className="w-16 text-center">
                <span className="text-xs font-bold text-gold-500">DAY 16-17</span>
              </div>
              <div className="flex-1">
                <p className="font-bold text-white">Site verification</p>
                <p className="text-sm text-gray-500">We inspect. Landlord confirms. Caretaker assists.</p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 bg-slate-900/30 rounded-lg">
              <div className="w-16 text-center">
                <span className="text-xs font-bold text-gold-500">DAY 18-24</span>
              </div>
              <div className="flex-1">
                <p className="font-bold text-white">Installation week</p>
                <p className="text-sm text-gray-500">Full kit installed. Configuration. Testing.</p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 bg-gradient-to-r from-gold-500/10 to-transparent rounded-lg border border-gold-500/30">
              <div className="w-16 text-center">
                <span className="text-xs font-bold text-gold-500">DAY 25</span>
              </div>
              <div className="flex-1">
                <p className="font-bold text-white">LIVE! 🚀</p>
                <p className="text-sm text-gray-500">Internet active. First billing cycle starts.</p>
              </div>
            </div>
          </div>

          <div className="mt-8 p-4 bg-blue-900/20 border border-blue-800/30 rounded-lg">
            <p className="text-sm text-blue-400">
              ⚡ <span className="font-bold">First month discount:</span> Commit at verification and get 20% off. 
              That's our way of saying thank you for getting your building connected.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 bg-slate-900/20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-black uppercase mb-6">
            Ready to{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-500 to-amber-500">
              Start Your Journey?
            </span>
          </h2>
          <p className="text-lg text-gray-400 mb-8">
            Two minutes to sign up. Two weeks to connection. 
            A lifetime of better internet — and earnings.
          </p>
          <Button
            onClick={() => navigate('/signup')}
            size="lg"
            className="bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-slate-900 font-bold h-14 px-8 text-lg"
          >
            Get Started <ArrowRight className="ml-2 h-5 w-5" />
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