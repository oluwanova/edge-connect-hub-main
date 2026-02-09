import React, { useState, useEffect } from 'react';
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from '@/hooks/use-toast';
import { submitInvestorLead, InvestmentModel } from '@/lib/investor-service';
import { useStats } from '@/hooks/use-stats';
import { InvestorCalculator } from '@/components/InvestorCalculator';
import {
  TrendingUp,
  Users,
  Building2,
  DollarSign,
  BarChart3,
  Target,
  ArrowRight,
  CheckCircle2,
  Shield,
  Zap,
  Loader2,
  Lock,
  Mail,
  PieChart,
  Layers,
  Network,
  ChevronRight,
  ChevronLeft,
  Calendar,
  LineChart,
  Calculator,
  Timer,
  Info,
  Activity,
  BatteryCharging,
  ArrowUpRight,
  Star,
  Users as UsersIcon,
  Globe
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function Investors() {
  const stats = useStats();
  const { toast } = useToast();

  // --- UI STATE ---
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1);

  // --- FORM STATE ---
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    firmName: '',
    investmentModel: '' as InvestmentModel,
    budgetRange: '',
    timeline: '',
    message: ''
  });

  const EMAILS = "xammykennie@gmail.com,sobosml@gmail.com";

  // --- Schedule Call Function ---
  const handleScheduleCall = () => {
    const subject = encodeURIComponent("EdgeLinks Investor Strategy Call Request");
    const body = encodeURIComponent(
      "Hello EdgeLinks Team,\n\n" +
      "I would like to schedule a strategy call to discuss investment opportunities.\n\n" +
      "Please provide available time slots for a 30-minute discussion.\n\n" +
      "Best regards,"
    );
    window.location.href = `mailto:${EMAILS}?subject=${subject}&body=${body}`;
  };

  const formatCurrency = (val: number) => {
    if (val >= 1000000) {
      return `₦${(val / 1000000).toFixed(1)}M`;
    } else if (val >= 1000) {
      return `₦${(val / 1000).toFixed(1)}K`;
    }
    return new Intl.NumberFormat('en-NG', {
      style: 'currency', currency: 'NGN', maximumFractionDigits: 0
    }).format(val);
  };

  const handleFinalSubmit = async () => {
    if (!formData.timeline) {
      toast({ title: "Timeline Required", description: "Select your investment window.", variant: "destructive" });
      return;
    }

    setLoading(true);
    try {
      await submitInvestorLead(formData as any);
      const subject = encodeURIComponent(`INVESTOR INTENT: ${formData.investmentModel} - ${formData.firmName}`);
      const body = encodeURIComponent(
        `INVESTOR IDENTITY:\nFull Name: ${formData.fullName.toUpperCase()}\nFirm: ${formData.firmName.toUpperCase()}\nEmail: ${formData.email}\n\n` +
        `STRATEGY:\nModel: ${formData.investmentModel}\nAllocation: ${formData.budgetRange}\nTimeline: ${formData.timeline}\n\n` +
        `MESSAGE:\n${formData.message}`
      );
      toast({ title: "Intent Logged", description: "Opening email client..." });
      setTimeout(() => { window.location.href = `mailto:${EMAILS}?subject=${subject}&body=${body}`; }, 1000);
      setShowForm(false);
      setStep(1);
    } catch (error: any) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 to-[#0A1929] text-white">
      <Navbar />

      <main className="pt-24 pb-20">
        <div className="container mx-auto px-4 max-w-7xl">

          {/* 1. HERO SECTION */}
          <div className="text-center mb-24 animate-in fade-in slide-in-from-bottom-6 duration-1000">
            <Badge className="bg-gradient-to-r from-gold-500 to-gold-600 text-slate-900 font-bold mb-8 uppercase tracking-[0.2em] px-6 py-2 border-none shadow-lg shadow-gold-500/30">
              Institutional Infrastructure
            </Badge>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-8 leading-tight">
              High-Yield <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-gold-600">
                Campus Connectivity   ....
              </span>
            </h1>
            <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto mb-12 font-medium leading-relaxed">
              Deploying 24/7 internet and power infrastructure in student communities with
              <span className="text-sky-400 font-semibold"> verified demand, reliable operations,</span> and
              <span className="text-gold-500 font-semibold"> institutional-grade returns.</span>
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button
                onClick={() => setShowForm(true)}
                className="bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-slate-900 font-bold h-14 px-10 text-lg uppercase shadow-lg hover:shadow-xl transition-all rounded-xl"
              >
                Submit Intent Form
                <ArrowRight className="h-5 w-5 ml-3" />
              </Button>
              <Button
                onClick={handleScheduleCall}
                variant="outline"
                className="border-gold-500 text-gold-500 hover:bg-gold-500 hover:text-slate-900 h-14 px-10 text-lg uppercase gap-3 transition-all font-bold rounded-xl"
              >
                <Calendar className="w-5 h-5" /> Strategy Call
              </Button>
            </div>
          </div>

          {/* 2. KEY METRICS */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
            {[
              { label: "Active Nodes", val: stats.hostels || 12, icon: Building2, color: "text-blue-400" },
              { label: "Verified Users", val: stats.students || 240, icon: UsersIcon, color: "text-emerald-400" },
              { label: "Commitment Rate", val: `${stats.questionnaireRate || 85}%`, icon: Target, color: "text-amber-400" },
              { label: "Projected MRR", val: formatCurrency(stats.projectedMRR || 2400000), icon: DollarSign, color: "text-gold-500" },
            ].map((metric, index) => (
              <Card key={index} className="bg-slate-900/40 border border-slate-800 backdrop-blur-sm group hover:border-gold-500/50 transition-all">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`p-3 bg-slate-800/50 rounded-xl ${metric.color}`}>
                      <metric.icon className="h-5 w-5" />
                    </div>
                    <Badge className="bg-slate-800 text-xs font-medium">Live</Badge>
                  </div>
                  <p className="text-2xl font-bold text-white tracking-tight mb-1">{metric.val}</p>
                  <p className="text-xs text-gray-500 uppercase font-medium tracking-wider">{metric.label}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* 3. ROI CALCULATOR */}
          <section className="mb-24">
            <div className="text-center mb-12 max-w-3xl mx-auto">
              <Badge variant="outline" className="border-sky-400 text-sky-400 mb-4 font-medium uppercase tracking-wide px-4 py-1.5 text-sm">
                Realistic Projection Engine
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Comprehensive <span className="text-gold-500">ROI Calculator</span>
              </h2>
              <p className="text-gray-400 text-lg">
                Adjust parameters to simulate realistic returns with
                <span className="text-gold-500 font-medium"> 30% operational buffer</span> for real-world expenses.
              </p>
            </div>

            <InvestorCalculator />

            <div className="mt-12 text-center max-w-2xl mx-auto">
              <div className="inline-flex items-center gap-3 text-sm text-gray-500 bg-slate-900/30 border border-slate-800 rounded-xl px-6 py-4">
                <Info className="w-4 h-4 text-sky-400" />
                <span className="font-medium">All projections include comprehensive operational costs: monitoring, security, maintenance, and command center operations.</span>
              </div>
            </div>
          </section>

          {/* 4. INVESTMENT MODELS */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-24">
            {[
              {
                title: "Direct Syndicate",
                icon: Network,
                desc: "Fund specific campus clusters for fractional revenue share. Direct cashflow distributions.",
                features: ["Monthly distributions", "Specific asset backing", "12-24 month term"]
              },
              {
                title: "Asset-Backed",
                icon: Shield,
                desc: "Investment secured by physical hardware nodes and energy infrastructure with buyback options.",
                features: ["Collateralized assets", "Fixed returns", "3-5 year horizon"]
              },
              {
                title: "Growth Equity",
                icon: PieChart,
                desc: "Take an equity stake in the holding company for long-term ecosystem scale and platform value.",
                features: ["Equity ownership", "Board participation", "Strategic partnership"]
              }
            ].map((item, i) => (
              <Card key={i} className="bg-gradient-to-b from-slate-900/50 to-slate-950/50 border border-slate-800 group hover:border-gold-500/30 transition-all">
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between">
                    <div className="p-3 bg-slate-800/50 rounded-xl text-gold-500 group-hover:bg-gold-500 group-hover:text-slate-900 transition-all">
                      <item.icon className="w-6 h-6" />
                    </div>
                    <Badge className="bg-blue-900/30 text-blue-400 text-xs">Available</Badge>
                  </div>
                  <CardTitle className="text-xl font-bold text-white mt-4">{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-400 mb-6">{item.desc}</p>
                  <div className="space-y-2">
                    {item.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-sm">
                        <div className="w-1.5 h-1.5 bg-gold-500 rounded-full" />
                        <span className="text-gray-300">{feature}</span>
                      </div>
                    ))}
                  </div>
                  <Button
                    onClick={() => setShowForm(true)}
                    className="w-full mt-6 bg-slate-800 hover:bg-gold-500 hover:text-slate-900 text-white font-medium"
                  >
                    Request Details
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* 5. FINAL CTA */}
          <Card className="mb-24 bg-gradient-to-br from-slate-900/80 to-blue-950/80 border border-slate-800 shadow-xl">
            <CardContent className="p-8 md:p-12 text-center">
              <div className="inline-flex items-center justify-center p-3 bg-gold-500/10 rounded-xl mb-6">
                <Star className="w-8 h-8 text-gold-500" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                Secure Your <span className="text-gold-500">Infrastructure Allocation</span>
              </h2>
              <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
                Prequalified investors gain access to audited metrics, detailed deployment plans,
                and priority allocation in our 2026 expansion roadmap.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  onClick={() => setShowForm(true)}
                  className="bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-slate-900 font-bold h-14 px-12 text-lg uppercase rounded-xl shadow-lg hover:shadow-xl"
                >
                  Start Application
                </Button>
                <Button
                  onClick={handleScheduleCall}
                  variant="outline"
                  className="border-sky-400 text-sky-400 hover:bg-sky-400 hover:text-slate-900 h-14 px-12 text-lg rounded-xl"
                >
                  <Globe className="w-5 h-5 mr-2" /> Virtual Tour
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* 6. PREQUALIFICATION MODAL */}
          {showForm && (
            <div className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4 backdrop-blur-md">
              <Card className="w-full max-w-2xl bg-slate-900 border border-slate-800 shadow-2xl relative rounded-xl">
                <Button
                  variant="ghost"
                  className="absolute top-4 right-4 text-gray-500 hover:text-white z-10"
                  onClick={() => { setShowForm(false); setStep(1); }}
                >
                  Close
                </Button>

                <CardHeader className="border-b border-slate-800 p-8">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-gold-500/10 rounded-lg">
                      <Lock className="w-6 h-6 text-gold-500" />
                    </div>
                    <div>
                      <CardTitle className="text-white font-bold text-2xl">Investor Application</CardTitle>
                      <p className="text-sm text-gray-500 font-medium">Step {step} of 3 • Secure Form</p>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="p-8">
                  {step === 1 && (
                    <div className="space-y-5 animate-in fade-in duration-300">
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-300">Full Legal Name</label>
                        <Input
                          placeholder="Enter your full name"
                          className="bg-slate-800 border-slate-700 h-12 text-white rounded-lg"
                          onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-300">Firm / Entity Name</label>
                        <Input
                          placeholder="Your company or fund name"
                          className="bg-slate-800 border-slate-700 h-12 text-white rounded-lg"
                          onChange={(e) => setFormData({ ...formData, firmName: e.target.value })}
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-300">Professional Email</label>
                        <Input
                          type="email"
                          placeholder="email@yourfirm.com"
                          className="bg-slate-800 border-slate-700 h-12 text-white rounded-lg"
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        />
                      </div>

                      <Button
                        className="w-full bg-gold-500 hover:bg-gold-400 text-slate-900 font-bold h-12 mt-6 rounded-lg"
                        onClick={() => (formData.fullName && formData.email) ? setStep(2) : toast({
                          title: "Missing Information",
                          description: "Please complete all fields.",
                          variant: "destructive"
                        })}
                      >
                        Continue to Strategy <ChevronRight className="w-5 h-5 ml-2" />
                      </Button>
                    </div>
                  )}

                  {step === 2 && (
                    <div className="space-y-5 animate-in fade-in duration-300">
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-300">Investment Model</label>
                        <Select onValueChange={(val: InvestmentModel) => setFormData({ ...formData, investmentModel: val })}>
                          <SelectTrigger className="bg-slate-800 border-slate-700 h-12 text-white rounded-lg">
                            <SelectValue placeholder="Select preferred model" />
                          </SelectTrigger>
                          <SelectContent className="bg-slate-800 border-slate-700 text-white">
                            <SelectItem value="EQUITY" className="focus:bg-slate-700">Equity (Showball's Edge)</SelectItem>
                            <SelectItem value="ASSET_BACKED" className="focus:bg-slate-700">Asset-Backed (HedgedLinks)</SelectItem>
                            <SelectItem value="CLUSTER_SYNDICATE" className="focus:bg-slate-700">Cluster Syndicate (EdgeLinks)</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-300">Capital Allocation</label>
                        <Select onValueChange={(val) => setFormData({ ...formData, budgetRange: val })}>
                          <SelectTrigger className="bg-slate-800 border-slate-700 h-12 text-white rounded-lg">
                            <SelectValue placeholder="Select budget range" />
                          </SelectTrigger>
                          <SelectContent className="bg-slate-800 border-slate-700 text-white">
                            <SelectItem value="$10k - $50k" className="font-medium">$10K - $50K</SelectItem>
                            <SelectItem value="$50k - $250k" className="font-medium">$50K - $250K</SelectItem>
                            <SelectItem value="$250k - $1M" className="font-medium">$250K - $1M</SelectItem>
                            <SelectItem value="$1M+" className="font-medium">$1M+</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="grid grid-cols-2 gap-4 mt-6">
                        <Button
                          variant="outline"
                          className="border-slate-700 text-gray-400 h-12 font-medium hover:bg-slate-800 rounded-lg"
                          onClick={() => setStep(1)}
                        >
                          <ChevronLeft className="w-5 h-5 mr-2" /> Back
                        </Button>
                        <Button
                          className="bg-gold-500 hover:bg-gold-400 text-slate-900 font-bold h-12 rounded-lg"
                          onClick={() => (formData.investmentModel && formData.budgetRange) ? setStep(3) : toast({
                            title: "Selection Required",
                            description: "Please select investment model and budget.",
                            variant: "destructive"
                          })}
                        >
                          Continue to Timeline
                        </Button>
                      </div>
                    </div>
                  )}

                  {step === 3 && (
                    <div className="space-y-5 animate-in fade-in duration-300">
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-300">Deployment Timeline</label>
                        <Select onValueChange={(val) => setFormData({ ...formData, timeline: val })}>
                          <SelectTrigger className="bg-slate-800 border-slate-700 h-12 text-white rounded-lg">
                            <SelectValue placeholder="Select your timeline" />
                          </SelectTrigger>
                          <SelectContent className="bg-slate-800 border-slate-700 text-white">
                            <SelectItem value="Immediate" className="font-medium">Immediate (0-3 Months)</SelectItem>
                            <SelectItem value="Strategic" className="font-medium">Strategic (3-6 Months)</SelectItem>
                            <SelectItem value="Long-term" className="font-medium">Long-term (6-12 Months)</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-300">Additional Notes</label>
                        <Textarea
                          placeholder="Portfolio synergy, specific interests, or questions..."
                          className="bg-slate-800 border-slate-700 text-white min-h-[120px] rounded-lg"
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4 mt-6">
                        <Button
                          variant="outline"
                          className="border-slate-700 text-gray-400 h-12 font-medium hover:bg-slate-800 rounded-lg"
                          onClick={() => setStep(2)}
                        >
                          <ChevronLeft className="w-5 h-5 mr-2" /> Back
                        </Button>
                        <Button
                          className="bg-gold-500 hover:bg-gold-400 text-slate-900 font-bold h-12 rounded-lg"
                          onClick={handleFinalSubmit}
                          disabled={loading}
                        >
                          {loading ? (
                            <Loader2 className="animate-spin w-5 h-5 mx-auto" />
                          ) : (
                            "Submit Application"
                          )}
                        </Button>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}