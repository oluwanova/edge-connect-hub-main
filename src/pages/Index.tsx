import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ParticleBackground } from "@/components/ParticleBackground";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { HostelSearch } from "@/components/HostelSearch";
import { DemandMap } from "@/components/DemandMap";
import { HowItWorks } from "@/components/HowItWorks";
import { LiveActivityFeed } from "@/components/LiveActivityFeed";
import { TrustBadges } from "@/components/TrustBadges";
import { Navbar } from "@/components/Navbar";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Zap, Building2, Users, Wifi, Globe, Shield, Clock, Target, CheckCircle, Star } from "lucide-react";
import { useStats } from "@/hooks/use-stats";

export default function Index() {
  const stats = useStats(); // Dynamic Humble stats
  const navigate = useNavigate();

  const scrollToHowItWorks = () => {
    const el = document.getElementById('how-it-works');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 to-[#0A1929] text-white">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden">
        <ParticleBackground />

        <div className="container mx-auto px-4 py-20 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <Badge variant="gold" className="mb-6 animate-fade-in px-4 py-1 bg-gradient-to-r from-gold-500/20 to-gold-600/20 border-gold-500/30">
              <Zap className="h-3 w-3 mr-2 text-gold-300" />
              <span className="text-gold-300 font-bold">Community-Powered Internet Infrastructure</span>
            </Badge>

            <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-black mb-6 animate-fade-in tracking-tighter uppercase leading-tight" style={{ animationDelay: '0.1s' }}>
              Your Hostel and Home Deserves{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-gold-500">Better Internet</span>
            </h1>

            <h2 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold mb-8 animate-fade-in text-slate-300" style={{ animationDelay: '0.15s' }}>
              Unlimited. Reliable. Truly Connected.
            </h2>

            <p className="text-lg md:text-xl text-slate-300/90 mb-12 max-w-2xl mx-auto animate-fade-in leading-relaxed" style={{ animationDelay: '0.2s' }}>
              Access 24/7 unlimited internet by organizing your building mates. 24/7 support,
              verified demand, and professional community-driven installation.
            </p>

            {/* Stats Counter */}
            <div className="flex flex-wrap items-center justify-center gap-8 mb-12 animate-fade-in" style={{ animationDelay: '0.3s' }}>
              <div className="text-center group">
                <div className="flex items-center gap-2 justify-center mb-2">
                  <div className="p-3 rounded-full bg-gradient-to-br from-gold-500/10 to-gold-600/10 group-hover:from-gold-500/20 group-hover:to-gold-600/20 transition-all">
                    <Building2 className="h-6 w-6 text-gold-400" />
                  </div>
                </div>
                <span className="font-display text-4xl md:text-5xl font-black bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
                  <AnimatedCounter end={stats.hostels} />
                </span>
                <p className="text-xs text-slate-400 uppercase font-bold tracking-widest mt-2">Hostels Campaigning</p>
              </div>

              <div className="hidden md:block">
                <div className="w-px h-16 bg-gradient-to-b from-transparent via-gold-500/20 to-transparent" />
              </div>

              <div className="text-center group">
                <div className="flex items-center gap-2 justify-center mb-2">
                  <div className="p-3 rounded-full bg-gradient-to-br from-blue-500/10 to-blue-600/10 group-hover:from-blue-500/20 group-hover:to-blue-600/20 transition-all">
                    <Users className="h-6 w-6 text-blue-400" />
                  </div>
                </div>
                <span className="font-display text-4xl md:text-5xl font-black bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
                  <AnimatedCounter end={stats.students} />
                </span>
                <p className="text-xs text-slate-400 uppercase font-bold tracking-widest mt-2">Students Registered</p>
              </div>

              <div className="hidden md:block">
                <div className="w-px h-16 bg-gradient-to-b from-transparent via-blue-500/20 to-transparent" />
              </div>

              <div className="text-center group">
                <div className="flex items-center gap-2 justify-center mb-2">
                  <div className="p-3 rounded-full bg-gradient-to-br from-emerald-500/10 to-emerald-600/10 group-hover:from-emerald-500/20 group-hover:to-emerald-600/20 transition-all">
                    <Wifi className="h-6 w-6 text-emerald-400" />
                  </div>
                </div>
                <span className="font-display text-4xl md:text-5xl font-black bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
                  <AnimatedCounter end={stats.installations} />
                </span>
                <p className="text-xs text-slate-400 uppercase font-bold tracking-widest mt-2">Buildings Active</p>
              </div>
            </div>

            <div className="animate-fade-in" style={{ animationDelay: '0.4s' }}>
              <HostelSearch />
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4 mt-12 animate-fade-in" style={{ animationDelay: '0.5s' }}>
              <Button
                onClick={() => navigate('/campaign/register')}
                className="bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-slate-900 font-black h-14 px-10 text-lg uppercase shadow-xl shadow-gold-500/20 hover:shadow-gold-500/40 transition-all duration-300"
              >
                Start Your Campaign
                <ArrowRight className="h-5 w-5 ml-2" />
              </Button>
              <Button
                onClick={scrollToHowItWorks}
                variant="outline"
                className="border-slate-700 hover:border-gold-500 hover:bg-gold-500/10 text-white h-14 px-10 text-lg uppercase transition-all duration-300"
              >
                How It Works
                <Clock className="h-5 w-5 ml-2" />
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="mt-16 pt-8 border-t border-slate-800/50 animate-fade-in" style={{ animationDelay: '0.6s' }}>
              <div className="flex flex-wrap items-center justify-center gap-8 text-sm text-slate-400">
                <div className="flex items-center gap-2">
                  <Shield className="h-4 w-4 text-emerald-400" />
                  <span>make commitment</span>
                </div>
                <div className="hidden sm:block w-1 h-1 rounded-full bg-slate-700" />
                <div className="flex items-center gap-2">
                  <Target className="h-4 w-4 text-blue-400" />
                  <span>100% Verified Demand</span>
                </div>
                <div className="hidden sm:block w-1 h-1 rounded-full bg-slate-700" />
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-gold-400" />
                  <span>Professional Installation</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 rounded-full border-2 border-gold-500/20 flex items-start justify-center p-2 backdrop-blur-sm">
            <div className="w-1 h-3 bg-gradient-to-b from-gold-400 to-gold-600 rounded-full animate-pulse" />
          </div>
        </div>
      </section>

      {/* Demand Map Section */}
      <section id="demand-map" className="py-24 relative overflow-hidden bg-gradient-to-b from-slate-900/50 to-[#0A1929]">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-transparent to-purple-500/5" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <Badge variant="gold" className="mb-4 uppercase tracking-tighter px-3 bg-gradient-to-r from-blue-500/20 to-purple-500/20 border-blue-500/30">
              <Globe className="h-3 w-3 mr-2 text-blue-300" />
              Live Network Map
            </Badge>
            <h2 className="font-display text-3xl md:text-5xl font-black text-white mb-4 uppercase">
              See the Demand <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">Across The Country</span>
            </h2>
            <p className="text-slate-300/90 max-w-2xl mx-auto text-lg leading-relaxed">
              Track progress in real-time. Join existing cluster movements or pin your building to begin a new campaign.
            </p>
          </div>
          <div className="bg-slate-900/30 border border-slate-800/50 rounded-2xl p-2 backdrop-blur-sm">
            <DemandMap />
          </div>

          {/* Map Stats Overlay */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-slate-900/40 border border-slate-800/50 rounded-xl p-6 backdrop-blur-sm">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-gradient-to-br from-blue-500/10 to-blue-600/10">
                  <Target className="h-5 w-5 text-blue-400" />
                </div>
                <div>
                  <p className="text-sm text-slate-400 font-medium">Active Campaigns</p>
                  <p className="text-2xl font-bold text-white">42+</p>
                </div>
              </div>
              <p className="text-xs text-slate-500">Campaigns reaching critical mass</p>
            </div>

            <div className="bg-slate-900/40 border border-slate-800/50 rounded-xl p-6 backdrop-blur-sm">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-gradient-to-br from-emerald-500/10 to-emerald-600/10">
                  <Zap className="h-5 w-5 text-emerald-400" />
                </div>
                <div>
                  <p className="text-sm text-slate-400 font-medium">Ready for Installation</p>
                  <p className="text-2xl font-bold text-white">18</p>
                </div>
              </div>
              <p className="text-xs text-slate-500">Buildings at 75%+ verified demand</p>
            </div>

            <div className="bg-slate-900/40 border border-slate-800/50 rounded-xl p-6 backdrop-blur-sm">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-gradient-to-br from-purple-500/10 to-purple-600/10">
                  <Users className="h-5 w-5 text-purple-400" />
                </div>
                <div>
                  <p className="text-sm text-slate-400 font-medium">New Signups Today</p>
                  <p className="text-2xl font-bold text-white">156</p>
                </div>
              </div>
              <p className="text-xs text-slate-500">Students joined in last 24 hours</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-24 relative overflow-hidden bg-gradient-to-b from-[#0A1929] to-slate-950">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/20 to-transparent" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <Badge variant="gold" className="mb-4 uppercase tracking-tighter px-3 bg-gradient-to-r from-gold-500/20 to-orange-500/20 border-gold-500/30">
              <Clock className="h-3 w-3 mr-2 text-gold-300" />
              Simple Onboarding
            </Badge>
            <h2 className="font-display text-3xl md:text-5xl font-black text-white mb-4 uppercase">
              How <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-orange-400">EdgeLinks</span> Connects You
            </h2>
            <p className="text-slate-300/90 max-w-2xl mx-auto text-lg leading-relaxed">
              From initial pin to high-speed activation in four transparent steps.
            </p>
          </div>
          <div className="relative">
            <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-gold-500/10 via-gold-500/20 to-gold-500/10 transform -translate-y-1/2 hidden lg:block" />
            <HowItWorks />
          </div>
        </div>
      </section>

      {/* Live Activity + Trust Section */}
      <section className="py-24 relative overflow-hidden bg-gradient-to-b from-slate-950 to-[#0A1929]">
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <div className="mb-10">
                <Badge variant="gold" className="mb-4 uppercase tracking-tighter px-3 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 border-blue-500/30">
                  <Zap className="h-3 w-3 mr-2 text-blue-300" />
                  Real-Time Pulse
                </Badge>
                <h2 className="font-display text-3xl md:text-4xl font-black text-white mb-4 uppercase">
                  Live <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">Activity</span>
                </h2>
                <p className="text-slate-300/90 text-lg font-medium leading-relaxed">
                  Global data streams showing student and building activation across the federation.
                </p>
              </div>
              <div className="bg-slate-900/30 border border-slate-800/50 rounded-2xl overflow-hidden backdrop-blur-sm">
                <LiveActivityFeed />
              </div>

              {/* Additional Stats */}
              <div className="mt-8 grid grid-cols-2 gap-4">
                <div className="bg-slate-900/40 border border-slate-800/50 rounded-xl p-4">
                  <p className="text-xs text-slate-400 font-medium mb-1">Avg. Signup Time</p>
                  <p className="text-xl font-bold text-white">2.4 mins</p>
                </div>
                <div className="bg-slate-900/40 border border-slate-800/50 rounded-xl p-4">
                  <p className="text-xs text-slate-400 font-medium mb-1">Campaign Success Rate</p>
                  <p className="text-xl font-bold text-emerald-400">92%</p>
                </div>
              </div>
            </div>

            <div>
              <div className="mb-10">
                <Badge variant="gold" className="mb-4 uppercase tracking-tighter px-3 bg-gradient-to-r from-emerald-500/20 to-green-500/20 border-emerald-500/30">
                  <Shield className="h-3 w-3 mr-2 text-emerald-300" />
                  Integrity First
                </Badge>
                <h2 className="font-display text-3xl md:text-4xl font-black text-white mb-4 uppercase">
                  Why <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-green-400">Trust Us?</span>
                </h2>
                <p className="text-slate-300/90 text-lg font-medium leading-relaxed">
                  Built-in fraud protection and physical verification for every single node.
                </p>
              </div>
              <div className="bg-slate-900/30 border border-slate-800/50 rounded-2xl p-6 backdrop-blur-sm">
                <TrustBadges />
              </div>

              {/* Trust Metrics */}
              <div className="mt-8 space-y-4">
                <div className="flex items-center justify-between p-4 bg-slate-900/40 border border-slate-800/50 rounded-xl">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-gradient-to-br from-emerald-500/10 to-emerald-600/10">
                      <CheckCircle className="h-5 w-5 text-emerald-400" />
                    </div>
                    <div>
                      <p className="font-medium text-white">Verified Landlords</p>
                      <p className="text-sm text-slate-400">On-site property verification</p>
                    </div>
                  </div>
                  <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-500/30">100%</Badge>
                </div>

                <div className="flex items-center justify-between p-4 bg-slate-900/40 border border-slate-800/50 rounded-xl">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-gradient-to-br from-blue-500/10 to-blue-600/10">
                      <Star className="h-5 w-5 text-blue-400" />
                    </div>
                    <div>
                      <p className="font-medium text-white">Student Satisfaction</p>
                      <p className="text-sm text-slate-400">Based on post-installation surveys</p>
                    </div>
                  </div>
                  <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30">4.8/5</Badge>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-32 relative overflow-hidden bg-gradient-to-b from-blue-950/50 to-slate-950">
        <div className="absolute inset-0 bg-gradient-to-r from-gold-500/5 via-transparent to-blue-500/5" />
        <div className="container mx-auto px-4 relative z-10 text-center">
          <Badge variant="gold" className="mb-6 uppercase tracking-tighter px-3 bg-gradient-to-r from-gold-500/20 to-gold-600/20 border-gold-500/30">
            <Zap className="h-3 w-3 mr-2 text-gold-300" />
            Join the Revolution
          </Badge>

          <h2 className="font-display text-4xl md:text-7xl font-black text-white mb-8 uppercase tracking-tighter leading-none">
            Ready to <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-gold-500">Take Your Edge?</span>
          </h2>

          <p className="text-xl text-slate-300/90 mb-12 max-w-xl mx-auto font-medium leading-relaxed">
            Join thousands of students and landlords already connected to the future.
            Your high-speed edge is one pin away.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-6">
            <Button
              onClick={() => navigate('/campaign/register')}
              className="bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-slate-900 font-black h-16 px-14 text-lg uppercase shadow-2xl shadow-gold-500/30 hover:shadow-gold-500/50 transition-all duration-300"
            >
              Find Your Hostel
              <ArrowRight className="h-5 w-5 ml-3" />
            </Button>

            <Button
              onClick={() => navigate('/dashboard')}
              variant="outline"
              className="border-slate-700 hover:border-blue-500 hover:bg-blue-500/10 text-white h-16 px-10 text-lg uppercase transition-all duration-300"
            >
              View Dashboard
              <Building2 className="h-5 w-5 ml-3" />
            </Button>
          </div>

          {/* Final Stats */}
          <div className="mt-20 pt-12 border-t border-slate-800/50">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="text-center">
                <p className="text-3xl font-bold text-white">24/7</p>
                <p className="text-sm text-slate-400 mt-2">Support Available</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-white">99.9%</p>
                <p className="text-sm text-slate-400 mt-2">Uptime Guarantee</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-white">30-day</p>
                <p className="text-sm text-slate-400 mt-2">Money Back</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-white">∞ GB</p>
                <p className="text-sm text-slate-400 mt-2">No Data Caps</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}