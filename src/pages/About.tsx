import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Navbar } from '@/components/Navbar';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Briefcase, Target, Users, Building2, 
  ArrowRight, Wifi, Zap, TrendingUp,
  Shield, BarChart3, Network
} from 'lucide-react';

export default function AboutUsPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 to-[#0A1929] text-white">
      <Navbar />
      
      {/* Hero */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <Badge className="bg-gold-500/20 text-gold-400 border-gold-500/30 mb-6 px-4 py-2">
            <Briefcase className="h-3 w-3 mr-2" /> INFRASTRUCTURE-AS-A-SERVICE
          </Badge>
          <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-6">
            CONNECTING{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-500 to-amber-500">
              UNDERSERVED COMMUNITIES
            </span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-8">
            We deploy shared infrastructure in clusters. Stakeholders subscribe for access.
            Reliable, affordable, and built to scale — without the telecom markup.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={() => navigate('/signup')}
              className="bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-slate-900 font-bold h-14 px-8 text-lg"
            >
              Explore Opportunities <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              onClick={() => navigate('/for-investors')}
              variant="outline"
              className="border-slate-700 text-white hover:bg-slate-800 h-14 px-8 text-lg"
            >
              <BarChart3 className="mr-2 h-5 w-5" /> Investor Overview
            </Button>
          </div>
        </div>
      </section>

      {/* The Problem & Solution */}
      <section className="py-20 px-4 bg-slate-900/20">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <Badge className="bg-blue-500/20 text-blue-400 mb-4">THE GAP</Badge>
              <h2 className="text-3xl md:text-4xl font-black uppercase mb-6">
                MILLIONS STILL{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
                  UNDERCONNECTED
                </span>
              </h2>
              <p className="text-gray-400 leading-relaxed mb-6">
                In dense clusters — hostels, estates, markets — residents and businesses 
                rely on individual mobile data or fragmented building WiFi. 
                Unreliable. Expensive. No leverage.
              </p>
              <p className="text-gray-400 leading-relaxed">
                Traditional ISPs don't build for these densities profitably. 
                So communities improvise. We saw an opportunity to standardise the model.
              </p>
            </div>
            
            <div>
              <Badge className="bg-emerald-500/20 text-emerald-400 mb-4">OUR APPROACH</Badge>
              <h2 className="text-3xl md:text-4xl font-black uppercase mb-6">
                SHARED INFRASTRUCTURE.{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-green-500">
                  SUBSCRIPTION ACCESS.
                </span>
              </h2>
              <p className="text-gray-400 leading-relaxed mb-6">
                We deploy the core infrastructure. Clusters subscribe for access at a 
                fraction of comparable alternatives. The more users in a cluster, 
                the more efficient the unit economics.
              </p>
              <p className="text-gray-400 leading-relaxed">
                This isn't charity. It's better unit economics applied to underserved 
                density — and stakeholders share in the efficiency they help create.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* The Origin - Refined */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-slate-900/50 to-slate-950/50 rounded-2xl border border-slate-800 p-8 md:p-12">
            <Badge className="bg-gold-500/20 text-gold-400 mb-6">HOW WE STARTED</Badge>
            
            <blockquote className="text-xl md:text-2xl text-white leading-relaxed mb-8">
              "We didn't start EdgeLinks to become Nigeria's largest telecom. 
              We started it so students in clusters could watch lectures without buffering, 
              freelancers could take gigs without dropped calls, and small businesses 
              could operate without erratic connectivity.
            </blockquote>
            
            <blockquote className="text-xl md:text-2xl text-white leading-relaxed mb-8">
              The people who make it happen — champions, landlords, caretakers — 
              share in the value they create. Not because we're altruistic. 
              Because aligned incentives build better infrastructure."
            </blockquote>
            
            <div className="flex items-center gap-4 text-gray-500">
              <div className="w-px h-8 bg-slate-700" />
              <p className="text-sm">— EdgeLinks Founding Team</p>
            </div>
          </div>
        </div>
      </section>

      {/* The Model - High Level */}
      <section className="py-20 px-4 bg-slate-900/20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <Badge className="bg-gold-500/20 text-gold-400 mb-4">HOW IT WORKS</Badge>
            <h2 className="text-3xl md:text-4xl font-black uppercase mb-4">
              INFRASTRUCTURE-AS-A-SERVICE
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              We own and operate the hardware. Clusters subscribe for access.
              No capital expenditure for stakeholders. Just predictable operational costs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 bg-slate-900/50 rounded-xl border border-slate-800">
              <div className="w-12 h-12 rounded-full bg-gold-500/10 flex items-center justify-center mb-4">
                <Network className="h-6 w-6 text-gold-500" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">1. DEPLOY</h3>
              <p className="text-sm text-gray-500">
                We install shared infrastructure in qualified clusters. 
                Density determines viability.
              </p>
            </div>
            
            <div className="p-6 bg-slate-900/50 rounded-xl border border-slate-800">
              <div className="w-12 h-12 rounded-full bg-gold-500/10 flex items-center justify-center mb-4">
                <Users className="h-6 w-6 text-gold-500" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">2. SUBSCRIBE</h3>
              <p className="text-sm text-gray-500">
                Stakeholders pay a monthly access fee. Volume drives down 
                per-user cost across the cluster.
              </p>
            </div>
            
            <div className="p-6 bg-slate-900/50 rounded-xl border border-slate-800">
              <div className="w-12 h-12 rounded-full bg-gold-500/10 flex items-center justify-center mb-4">
                <TrendingUp className="h-6 w-6 text-gold-500" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">3. SCALE</h3>
              <p className="text-sm text-gray-500">
                Revenue funds next deployments. Capital-efficient growth 
                without diluting stakeholder value.
              </p>
            </div>
          </div>
          
          <p className="text-xs text-gray-600 text-center mt-8">
            *Specific pricing, technology stack, and unit economics disclosed during investor discussions.
          </p>
        </div>
      </section>

      {/* CTA - Balanced */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-black uppercase mb-6">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-500 to-amber-500">
              TWO ENTRY POINTS
            </span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto mb-8">
            <div className="p-6 bg-slate-900/50 rounded-xl border border-slate-800">
              <h3 className="text-xl font-bold text-white mb-2">DEPLOY WITH US</h3>
              <p className="text-sm text-gray-500 mb-4">
                Champion, landlord, or caretaker — earn recurring revenue 
                by activating your cluster.
              </p>
              <Button
                onClick={() => navigate('/signup')}
                variant="outline"
                className="w-full border-gold-500/30 text-gold-500 hover:bg-gold-500/10"
              >
                Get Started
              </Button>
            </div>
            
            <div className="p-6 bg-slate-900/50 rounded-xl border border-slate-800">
              <h3 className="text-xl font-bold text-white mb-2">CAPITAL PARTNER</h3>
              <p className="text-sm text-gray-500 mb-4">
                Institutional or retail — deploy capital into asset-backed 
                infrastructure with institutional-grade returns.
              </p>
              <Button
                onClick={() => navigate('/for-investors')}
                variant="outline"
                className="w-full border-gold-500/30 text-gold-500 hover:bg-gold-500/10"
              >
                View Opportunity
              </Button>
            </div>
          </div>
          <p className="text-xs text-gray-700">
            Not a telecom. Not a charity. An infrastructure model that finally makes sense for dense clusters.
          </p>
        </div>
      </section>
    </div>
  );
}