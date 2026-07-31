// src/pages/marketing/ForLandlords.tsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/features/auth/AuthContext';
import { Building2, TrendingUp, Users, DollarSign, ArrowRight, CheckCircle, Clock, Zap, Shield } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export default function ForLandlordsPage() {
  const navigate = useNavigate();
  const { userData, isAuthenticated, hasRole } = useAuth();

  // --- SMART CTA LOGIC ---
  const handleRegisterProperty = () => {
    if (!isAuthenticated) {
      navigate('/signup', { state: { from: '/onboarding/landlord' } });
    } else if (hasRole('landlord')) {
      navigate('/dashboard/landlord');
    } else {
      navigate('/onboarding/landlord');
    }
  };

  const earnings = [
    { tenants: 20, revenue: 300000, commission: 15000, percent: '5%' },
    { tenants: 50, revenue: 750000, commission: 26250, percent: '3.5%' },
    { tenants: 100, revenue: 1500000, commission: 45000, percent: '3%' },
    { tenants: 200, revenue: 3000000, commission: 90000, percent: '3%' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 to-[#0A1929] text-white pt-32 pb-20 px-4">
      <div className="max-w-7xl mx-auto space-y-16">

        {/* HERO */}
        <div className="text-center space-y-6">
          <Badge className="bg-gold-500/10 text-gold-400 border-gold-500/30 px-4 py-2">
            🏆 REVENUE PARTNER PROGRAM
          </Badge>
          <h1 className="text-5xl md:text-6xl font-black uppercase tracking-tighter">
            TURN YOUR <span className="text-gold-500">PROPERTY</span> <br />INTO A PASSIVE INCOME STREAM
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Earn 2-5% monthly commission on high-speed internet subscriptions in your building. 
            Zero CAPEX. Zero work. Just monthly deposits.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Button
              onClick={handleRegisterProperty}
              className="bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-slate-900 font-bold h-14 px-10 text-lg"
            >
              {isAuthenticated && hasRole('landlord') ? "GO TO MY PORTFOLIO" : "REGISTER YOUR PROPERTY"}
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              onClick={() => navigate('/how-it-works')}
              variant="outline"
              className="border-slate-700 text-white hover:bg-slate-800 h-14 px-10 text-lg"
            >
              <Building2 className="mr-2 h-5 w-5" /> HOW IT WORKS
            </Button>
          </div>
          
          <p className="text-sm text-gray-500 pt-4">
            Already have an account?{' '}
            <button onClick={() => navigate('/login')} className="text-gold-500 hover:underline">
              Sign in
            </button>
          </p>
        </div>

        {/* STATS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center p-8 bg-slate-900/40 rounded-3xl border border-slate-800">
            <DollarSign className="h-10 w-10 text-gold-500 mx-auto mb-4" />
            <h3 className="text-4xl font-black text-gold-500">2-5%</h3>
            <p className="text-gray-400">Monthly Commission</p>
            <p className="text-xs text-gray-600 mt-2">Of every tenant subscription</p>
          </div>
          <div className="text-center p-8 bg-slate-900/40 rounded-3xl border border-slate-800">
            <TrendingUp className="h-10 w-10 text-gold-500 mx-auto mb-4" />
            <h3 className="text-4xl font-black text-gold-500">₦150K+</h3>
            <p className="text-gray-400">Avg. Monthly Revenue</p>
            <p className="text-xs text-gray-600 mt-2">Per 50 tenants</p>
          </div>
          <div className="text-center p-8 bg-slate-900/40 rounded-3xl border border-slate-800">
            <Shield className="h-10 w-10 text-gold-500 mx-auto mb-4" />
            <h3 className="text-4xl font-black text-gold-500">₦0</h3>
            <p className="text-gray-400">Capital Required</p>
            <p className="text-xs text-gray-600 mt-2">We fund the infrastructure</p>
          </div>
        </div>

        {/* EARNINGS CALCULATOR */}
        <div className="space-y-8">
          <div className="text-center">
            <Badge className="bg-emerald-500/20 text-emerald-400 mb-4">WHAT YOU'LL EARN</Badge>
            <h2 className="text-3xl md:text-4xl font-black uppercase mb-4">
              2-5% <span className="text-gold-500">MONTHLY COMMISSION</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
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

        {/* HOW IT WORKS */}
        <div className="space-y-12">
          <h2 className="text-3xl font-bold text-center uppercase tracking-widest">
            How It <span className="text-gold-500">Works</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { step: "01", title: "Register Property", desc: "5 minutes. No paperwork. No commitment." },
              { step: "02", title: "Campaign Launch", desc: "Champion recruits tenants. You just watch." },
              { step: "03", title: "Installation", desc: "We install at zero cost. You don't lift a finger." },
              { step: "04", title: "Earn Monthly", desc: "Automatic deposits. Every single month." }
            ].map((item, i) => (
              <Card key={i} className="bg-slate-900/30 border-slate-800">
                <CardContent className="p-6">
                  <span className="text-2xl font-bold text-gold-500">{item.step}</span>
                  <h3 className="text-lg font-bold mt-2">{item.title}</h3>
                  <p className="text-sm text-gray-500 mt-2">{item.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
          <p className="text-sm text-gray-600 text-center">
            ⏱️ Total time from registration to first payout: <span className="text-gold-500 font-bold">2-3 weeks</span>
          </p>
        </div>

        {/* FINAL CTA */}
        <div className="bg-gradient-to-r from-gold-500 to-amber-500 rounded-3xl p-12 text-center text-slate-950">
          <h2 className="text-3xl md:text-4xl font-black uppercase mb-4">
            Start earning today
          </h2>
          <p className="text-lg font-medium opacity-80 mb-8 max-w-2xl mx-auto">
            No hidden fees. No CAPEX. Just enterprise-grade connectivity for your tenants and passive income for you.
          </p>
          <Button 
            onClick={handleRegisterProperty} 
            className="bg-slate-950 hover:bg-slate-800 text-white font-bold px-12 py-6 text-lg"
          >
            {isAuthenticated && hasRole('landlord') ? "GO TO DASHBOARD" : "REGISTER YOUR PROPERTY"}
          </Button>
          <p className="text-sm text-slate-800 mt-6">
            Already have an account?{' '}
            <button onClick={() => navigate('/login')} className="text-slate-950 font-bold underline">
              Sign in
            </button>
          </p>
        </div>

      </div>
    </div>
  );
}