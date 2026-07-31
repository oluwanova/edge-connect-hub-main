//C:\Users\Khenzho\Desktop\edge-connect-hub-main\edge-connect-hub-main\src\pages\Investors.tsx  import React, { useState } from 'react';
import { Navbar } from "@/components/Navbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useToast } from '@/hooks/use-toast';
import { useInvestorStats } from '@/hooks/use-investor-stats';
import { InvestorCalculator } from '@/features/investors/components/InvestorCalculator';
import { useAuth } from '@/features/auth/AuthContext';
import { useNavigate } from 'react-router-dom';
import {
  TrendingUp, Users, DollarSign, BarChart3, Target, ArrowRight,
  CheckCircle2, Shield, Zap, Loader2, Mail, PieChart, Network,
  Calendar, Activity, Star, Globe, Phone, Clock, Building2
} from "lucide-react";

export default function Investors() {
  const { profile, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const stats = useInvestorStats();
  const { toast } = useToast();
  const [showContactForm, setShowContactForm] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', organization: '', message: '' });
  const [loading, setLoading] = useState(false);

  const EMAILS = "edgelinks@gmail.com,sobosamuel@edgelinks.biz";

  const handlePrimaryCTA = () => {
    if (!isAuthenticated) { navigate('/auth'); }
    else if (profile?.roles?.is_investor) { navigate('/dashboard/investor'); }
    else { navigate('/onboarding/investor'); }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 to-[#0A1929] text-white">
      <Navbar />
      <main className="pt-32 pb-20">
        <div className="container mx-auto px-4 max-w-7xl space-y-24">

          {/* HERO SECTION */}
          <div className="text-center">
            <Badge className="bg-gold-500 text-slate-950 font-bold mb-8 uppercase px-6 py-2">Infrastructure Investment Opportunity</Badge>
            <h1 className="text-5xl md:text-7xl font-black mb-8 leading-tight uppercase tracking-tighter">
              Invest in <span className="text-gold-500">Campus <br />Connectivity</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-12">
              Join us in building Nigeria's largest campus internet network. Verified demand, predictable returns, and scalable growth.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button onClick={handlePrimaryCTA} className="bg-gold-500 hover:bg-gold-600 text-slate-900 font-bold h-16 px-10 text-lg uppercase">
                {isAuthenticated && profile?.roles?.is_investor ? 'Go to My Dashboard' : 'Send Inquiry'}
              </Button>
              <Button variant="outline" className="border-slate-700 h-16 px-10 text-lg uppercase font-bold hover:bg-slate-900">Download Data Pack</Button>
            </div>
          </div>

          {/* REAL-TIME STATS */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { label: "Active Campaigns", value: stats.loading ? "..." : `${stats.activeCampaigns}+`, icon: Target, color: "text-blue-400" },
              { label: "Installation Ready", value: stats.loading ? "..." : stats.readyForInstallation, icon: Zap, color: "text-emerald-400" },
              { label: "Growth Rate", value: stats.loading ? "..." : `${stats.monthOverMonthGrowth}%`, icon: TrendingUp, color: "text-purple-400" },
            ].map((metric, i) => (
              <Card key={i} className="bg-slate-900/40 border-slate-800 backdrop-blur-xl">
                <CardContent className="p-8 flex items-center gap-6">
                  <div className={`p-4 rounded-2xl ${metric.color.replace('text-', 'bg-')}/10`}><metric.icon className={`h-8 w-8 ${metric.color}`} /></div>
                  <div><p className="text-3xl font-black">{metric.value}</p><p className="text-sm font-bold text-gray-500 uppercase tracking-widest">{metric.label}</p></div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* HIGH-FIDELITY CALCULATOR INJECTION */}
          <div className="space-y-12">
            <div className="text-center"><h2 className="text-3xl font-black uppercase tracking-widest">Build Your <span className="text-gold-500">Scenario</span></h2></div>
            <InvestorCalculator />
          </div>

          {/* PIPELINE STATS */}
          <Card className="bg-slate-900/40 border-slate-800 p-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
              <div><p className="text-4xl font-black text-white">{stats.totalInvestorLeads}</p><p className="text-xs text-gray-500 uppercase font-bold tracking-widest mt-2">Total Leads</p></div>
              <Separator className="bg-slate-800 md:hidden" />
              <div><p className="text-4xl font-black text-gold-500">₦{stats.formatNumber(stats.totalPipelineValue)}</p><p className="text-xs text-gray-500 uppercase font-bold tracking-widest mt-2">Pipeline Value</p></div>
              <Separator className="bg-slate-800 md:hidden" />
              <div><p className="text-4xl font-black text-emerald-500">{stats.qualifiedLeads}</p><p className="text-xs text-gray-500 uppercase font-bold tracking-widest mt-2">Qualified Partners</p></div>
            </div>
          </Card>

          {/* CONTACT SECTION */}
          <div className="bg-gold-500 rounded-3xl p-16 text-center text-slate-950">
            <h2 className="text-4xl font-black uppercase mb-6">Ready to scale campus connectivity?</h2>
            <p className="text-xl font-medium opacity-80 mb-10 max-w-2xl mx-auto">Get access to our detailed financial models and community expansion roadmap.</p>
            <Button onClick={() => setShowContactForm(true)} className="bg-slate-950 text-white font-bold px-12 py-8 text-xl uppercase tracking-widest">Request Private Data Room Access</Button>
          </div>

        </div>
      </main>
    </div>
  );
}