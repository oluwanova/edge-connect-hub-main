import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { InvestorCalculator } from '@/features/investors/components/InvestorCalculator';
import { InvestorForm } from '@/features/investors/components/InvestorForm';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/features/auth/AuthContext';
import {
  Briefcase,
  TrendingUp,
  DollarSign,
  Target,
  Shield,
  Zap,
  Clock,
  ArrowRight,
  Network,
  Globe,
  BarChart3,
  Users,
  Building2,
  Calculator,
  AlertCircle,
  Download,
  Mail,
  Phone,
  Calendar,
  X
} from 'lucide-react';

export default function ForInvestorsPage() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { isAuthenticated, profile } = useAuth();
  const [showCalculator, setShowCalculator] = useState(false);
  const [showForm, setShowForm] = useState(false);

  const handleGetStarted = () => {
    console.log('🔵 Get Started clicked - isAuthenticated:', isAuthenticated);
    console.log('🔵 Profile:', profile);

    if (!isAuthenticated) {
      // Not logged in - go to signup
      console.log('🔵 Not authenticated, going to signup');
      navigate('/signup');
    } else if (profile?.roles?.is_investor) {
      // Already investor - go to dashboard
      console.log('🔵 Already investor, going to dashboard');
      navigate('/dashboard/investor');
    } else {
      // Logged in as user - go to investor onboarding
      console.log('🔵 Logged in as user, going to investor onboarding');
      navigate('/onboarding/investor');
    }
  };

  const handleInquiry = () => {
    if (!isAuthenticated) {
      toast({
        title: 'Authentication Required',
        description: 'Please sign up or log in to submit an inquiry.',
        variant: 'default'
      });
      navigate('/signup');
    } else {
      setShowForm(true);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 to-[#0A1929] text-white">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <Badge className="bg-gold-500/20 text-gold-400 border-gold-500/30 mb-6 px-4 py-2">
            <Briefcase className="h-3 w-3 mr-2" /> FOR INSTITUTIONAL & RETAIL INVESTORS
          </Badge>
          <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-6">
            Invest In{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-500 to-amber-500">
              Real Infrastructure
            </span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-8">
            Asset-backed, high-growth investments in Nigeria's underserved campus communities.
            Target returns of 25-35% IRR with 6-12 month payback periods.
          </p>

          {/* Disclaimer */}
          <div className="max-w-2xl mx-auto mb-8 p-4 bg-amber-500/10 border border-amber-500/30 rounded-lg">
            <div className="flex items-start gap-3 text-left">
              <AlertCircle className="h-5 w-5 text-amber-500 mt-0.5 flex-shrink-0" />
              <p className="text-xs text-amber-400">
                <span className="font-bold">Important:</span> All return projections are estimates based on current market conditions.
                Actual returns may vary significantly. Past performance does not guarantee future results.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={handleGetStarted}
              className="bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-slate-900 font-bold h-14 px-8 text-lg"
            >
              {isAuthenticated && profile?.roles?.is_investor ? 'Go to Dashboard' : 'Get Started'}{' '}
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              onClick={handleInquiry}
              variant="outline"
              className="border-slate-700 text-white hover:bg-slate-800 h-14 px-8 text-lg"
            >
              <Mail className="mr-2 h-5 w-5" /> Submit Inquiry
            </Button>
            <Button
              onClick={() => setShowCalculator(true)}
              variant="outline"
              className="border-slate-700 text-white hover:bg-slate-800 h-14 px-8 text-lg"
            >
              <Calculator className="h-5 w-5 mr-2" /> Try ROI Calculator
            </Button>
          </div>
        </div>
      </section>

      {/* CALCULATOR MODAL - FIXED VERSION */}
      {showCalculator && (
        <div className="fixed inset-0 bg-black/90 z-50 overflow-y-auto">
          <div className="min-h-screen px-2 md:px-4 py-8 md:py-12">
            <div className="max-w-7xl mx-auto relative">
              <Button
                onClick={() => setShowCalculator(false)}
                variant="ghost"
                className="absolute -top-12 right-0 bg-slate-800 hover:bg-slate-700 text-white z-10"
              >
                <X className="h-4 w-4 mr-2" /> Close Calculator
              </Button>
              <InvestorCalculator onClose={() => setShowCalculator(false)} />
            </div>
          </div>
        </div>
      )}

      {/* INQUIRY FORM MODAL - FIXED VERSION */}
      {showForm && (
        <div className="fixed inset-0 bg-black/90 z-50 overflow-y-auto">
          <div className="min-h-screen px-2 md:px-4 py-8 md:py-12">
            <div className="max-w-3xl mx-auto relative">
              <Button
                onClick={() => setShowForm(false)}
                variant="ghost"
                className="absolute -top-12 right-0 bg-slate-800 hover:bg-slate-700 text-white z-10"
              >
                <X className="h-4 w-4 mr-2" /> Close Form
              </Button>
              <InvestorForm
                onSuccess={() => {
                  setShowForm(false);
                  toast({
                    title: 'Inquiry Submitted!',
                    description: 'Our investment team will contact you within 24 hours.',
                    variant: 'success'
                  });
                }}
              />
            </div>
          </div>
        </div>
      )}

      {/* Key Metrics */}
      <section className="py-16 px-4 bg-slate-900/20">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card className="bg-slate-900/50 border-slate-800">
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-gold-500 mb-2">₦2.8M</div>
                <p className="text-sm text-gray-400">Average Cluster Investment</p>
              </CardContent>
            </Card>
            <Card className="bg-slate-900/50 border-slate-800">
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-gold-500 mb-2">6-9 mo</div>
                <p className="text-sm text-gray-400">Average Payback Period*</p>
              </CardContent>
            </Card>
            <Card className="bg-slate-900/50 border-slate-800">
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-gold-500 mb-2">25-35%</div>
                <p className="text-sm text-gray-400">Target IRR*</p>
              </CardContent>
            </Card>
            <Card className="bg-slate-900/50 border-slate-800">
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-gold-500 mb-2">100%</div>
                <p className="text-sm text-gray-400">Asset-Backed</p>
              </CardContent>
            </Card>
          </div>
          <p className="text-xs text-gray-600 text-center mt-4">
            *Projected estimates. Actual returns may vary.
          </p>
        </div>
      </section>

      {/* Investment Thesis */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-black uppercase mb-4">
              Why <span className="text-gold-500">EdgeLinks</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="bg-slate-900/50 border-slate-800">
              <CardContent className="p-6">
                <div className="p-3 rounded-xl bg-blue-500/10 w-fit mb-4">
                  <Shield className="h-6 w-6 text-blue-500" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Asset-Backed</h3>
                <p className="text-gray-500 text-sm">
                  Every investment is backed by physical infrastructure - routers, switches,
                  fiber, and solar equipment. Not paper. Not speculation.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-slate-900/50 border-slate-800">
              <CardContent className="p-6">
                <div className="p-3 rounded-xl bg-purple-500/10 w-fit mb-4">
                  <TrendingUp className="h-6 w-6 text-purple-500" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">High Growth</h3>
                <p className="text-gray-500 text-sm">
                  Target 25-35% IRR with 6-12 month payback periods. Reinvestment opportunities
                  as we scale to new campuses.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-slate-900/50 border-slate-800">
              <CardContent className="p-6">
                <div className="p-3 rounded-xl bg-gold-500/10 w-fit mb-4">
                  <Users className="h-6 w-6 text-gold-500" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Impact</h3>
                <p className="text-gray-500 text-sm">
                  Connect underserved students and communities. Enable remote work, education,
                  and digital commerce. Profit with purpose.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 bg-gradient-to-r from-gold-500/5 to-amber-500/5">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-black uppercase mb-6">
            Ready to{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-500 to-amber-500">
              Deploy Capital?
            </span>
          </h2>
          <p className="text-lg text-gray-400 mb-8">
            Join our syndicate of institutional and retail investors building Nigeria's
            largest campus network.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={handleGetStarted}
              className="bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-slate-900 font-bold h-14 px-8 text-lg"
            >
              {isAuthenticated && profile?.roles?.is_investor ? 'Go to Dashboard' : 'Get Started'}{' '}
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              onClick={handleInquiry}
              variant="outline"
              className="border-slate-700 text-white hover:bg-slate-800 h-14 px-8 text-lg"
            >
              <Mail className="mr-2 h-5 w-5" /> Submit Inquiry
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