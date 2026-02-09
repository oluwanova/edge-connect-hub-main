import { Navbar } from "@/components/Navbar";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import {
  Building2,
  TrendingUp,
  Shield,
  DollarSign,
  CheckCircle2,
  ArrowRight,
  FileText,
  Users,
  Wifi,
  Home,
  Calculator,
  Clock,
  BarChart3,
  ChevronRight,
  Sparkles,
  Target,
  Zap,
  Key,
  MapPin
} from "lucide-react";

const benefits = [
  {
    icon: TrendingUp,
    title: "Increase Property Value",
    description: "Properties with premium internet command 15-25% higher rent and attract quality tenants.",
    color: "from-gold-500 to-gold-600",
    bg: "bg-gold-500/10"
  },
  {
    icon: DollarSign,
    title: "Earn Passive Commission",
    description: "Receive 10% of monthly subscriptions from your property as ongoing passive income.",
    color: "from-sky-400 to-sky-500",
    bg: "bg-sky-400/10"
  },
  {
    icon: Shield,
    title: "Zero Risk Partnership",
    description: "No upfront costs. We only install after verifying tenant demand and collecting payments.",
    color: "from-emerald-500 to-emerald-600",
    bg: "bg-emerald-500/10"
  },
  {
    icon: Users,
    title: "Retain Quality Tenants",
    description: "Better connectivity means happier tenants, fewer vacancies, and longer stays.",
    color: "from-purple-500 to-purple-600",
    bg: "bg-purple-500/10"
  },
];

const steps = [
  {
    number: "1",
    title: "Register Your Property",
    description: "Complete our secure verification process to confirm property ownership.",
    icon: Key
  },
  {
    number: "2",
    title: "Monitor Tenant Interest",
    description: "Track real-time demand through your dedicated landlord dashboard.",
    icon: Target
  },
  {
    number: "3",
    title: "Schedule Installation",
    description: "Once demand threshold is reached, we coordinate seamless installation.",
    icon: MapPin
  },
  {
    number: "4",
    title: "Collect Monthly Revenue",
    description: "Receive your 10% commission as tenants pay for their premium service.",
    icon: BarChart3
  },
];

export default function ForLandlords() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 to-[#0A1929] text-white">
      <Navbar />

      <main className="pt-24 pb-20">
        <div className="container mx-auto px-4 max-w-6xl">

          {/* Hero Section */}
          <div className="text-center mb-20">
            <div className="flex justify-center mb-6">
              <Badge className="bg-gradient-to-r from-gold-500 to-gold-600 text-slate-900 font-bold px-6 py-2 text-sm tracking-wide">
                <Building2 className="h-4 w-4 mr-2" />
                For Property Owners & Managers
              </Badge>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Transform Your Property Into a
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-gold-600">
                Passive Revenue Stream
              </span>
            </h1>

            <p className="text-lg text-gray-300 max-w-3xl mx-auto mb-10 leading-relaxed">
              Partner with EdgeLinks to provide premium, high-speed internet to your tenants.
              Increase property value, reduce vacancies, and earn ongoing commission with
              <span className="text-gold-500 font-semibold"> zero upfront investment.</span>
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              <Button
                asChild
                className="bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-slate-900 font-bold h-14 px-10 text-base rounded-xl shadow-lg hover:shadow-xl transition-all"
              >
                <Link to="/landlords/register">
                  Register Your Property
                  <ArrowRight className="h-5 w-5 ml-2" />
                </Link>
              </Button>

              <Button
                variant="outline"
                className="border-sky-400 text-sky-400 hover:bg-sky-400 hover:text-slate-900 h-14 px-10 text-base rounded-xl"
              >
                <FileText className="h-5 w-5 mr-2" />
                Download Information Kit
              </Button>
            </div>
          </div>

          {/* Benefits Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
            {benefits.map((benefit, index) => (
              <Card
                key={index}
                className="bg-gradient-to-b from-slate-900/50 to-slate-950/50 border border-slate-800 group hover:border-gold-500/50 transition-all duration-300"
              >
                <CardContent className="p-6">
                  <div className={`p-4 rounded-xl ${benefit.bg} w-fit mb-5 group-hover:scale-110 transition-transform duration-300`}>
                    <benefit.icon className={`h-7 w-7 bg-gradient-to-r ${benefit.color} bg-clip-text text-transparent`} />
                  </div>

                  <CardTitle className="text-lg font-bold text-white mb-3">
                    {benefit.title}
                  </CardTitle>

                  <CardDescription className="text-gray-400 text-sm leading-relaxed">
                    {benefit.description}
                  </CardDescription>

                  <div className="mt-4 pt-4 border-t border-slate-800/50">
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      <div className="w-2 h-2 bg-gold-500 rounded-full" />
                      <span>Verified results</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* How It Works */}
          <div className="mb-24">
            <div className="text-center mb-14">
              <Badge variant="outline" className="border-gold-500/50 text-gold-400 mb-4 font-medium text-sm px-4 py-1.5">
                Four Simple Steps
              </Badge>

              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                How Our Partnership <span className="text-gold-500">Works</span>
              </h2>

              <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                From registration to revenue in four straightforward steps
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {steps.map((step, index) => (
                <div key={index} className="relative group">
                  <div className="absolute inset-0 bg-gradient-to-br from-gold-500/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  <div className="relative bg-gradient-to-b from-slate-900/40 to-slate-950/40 border border-slate-800 rounded-2xl p-6 h-full">
                    <div className="flex flex-col items-center text-center">
                      <div className="w-14 h-14 rounded-full bg-gradient-to-r from-gold-500/10 to-transparent border border-gold-500/30 flex items-center justify-center mb-6 group-hover:bg-gold-500/20 transition-colors">
                        <step.icon className="h-6 w-6 text-gold-500" />
                      </div>

                      <div className="mb-4">
                        <div className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">
                          Step {step.number}
                        </div>
                        <h3 className="font-bold text-white text-lg mb-3">
                          {step.title}
                        </h3>
                        <p className="text-sm text-gray-400">
                          {step.description}
                        </p>
                      </div>

                      <div className="mt-auto pt-4 border-t border-slate-800 w-full">
                        <div className="flex items-center justify-center gap-1 text-xs text-gray-500">
                          <Clock className="h-3 w-3" />
                          <span>Quick process</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Revenue Calculator */}
          <Card className="bg-gradient-to-b from-slate-900/60 to-slate-950/60 border border-slate-800 shadow-xl mb-24">
            <CardHeader className="pb-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-gold-500/10 rounded-xl">
                    <Calculator className="h-6 w-6 text-gold-500" />
                  </div>
                  <div>
                    <CardTitle className="text-white font-bold text-xl">
                      Revenue Calculator
                    </CardTitle>
                    <CardDescription className="text-sky-400">
                      Estimate your monthly passive income based on property size
                    </CardDescription>
                  </div>
                </div>
                <Badge className="bg-sky-400/10 text-sky-400 text-xs">
                  Updated daily
                </Badge>
              </div>
            </CardHeader>

            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { rooms: 40, monthly: 60000 },
                  { rooms: 80, monthly: 120000 },
                  { rooms: 150, monthly: 225000 }
                ].map((property, idx) => (
                  <div
                    key={idx}
                    className="bg-gradient-to-br from-slate-900/40 to-slate-950/40 border border-slate-800 rounded-2xl p-6 text-center group hover:border-gold-500/50 transition-colors"
                  >
                    <div className="mb-4">
                      <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-slate-800/50 rounded-full">
                        <Home className="h-3 w-3 text-gray-400" />
                        <span className="text-xs font-bold text-gray-400 uppercase">
                          {property.rooms} Room Property
                        </span>
                      </div>
                    </div>

                    <p className="text-3xl font-bold text-white mb-2">
                      ₦{property.monthly.toLocaleString()}
                    </p>

                    <p className="text-sm text-gray-500 mb-4">
                      Monthly passive commission
                    </p>

                    <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-gold-500 to-gold-600"
                        style={{ width: `${Math.min(100, (property.monthly / 300000) * 100)}%` }}
                      />
                    </div>

                    <p className="text-xs text-gray-600 mt-3">
                      Based on ₦15,000/month subscription with 10% commission
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-8 pt-6 border-t border-slate-800">
                <div className="flex items-start gap-3">
                  <Sparkles className="h-5 w-5 text-gold-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-white mb-1">
                      Realistic Projections
                    </p>
                    <p className="text-xs text-gray-500">
                      Calculations assume 85% tenant adoption rate and average ₦15,000 monthly subscription.
                      Commission paid monthly directly to your bank account.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Partnership Process */}
          <div className="mb-24">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-white mb-4">
                The <span className="text-gold-500">EdgeLinks</span> Partnership Model
              </h2>
              <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                A collaborative approach ensuring success for everyone involved
              </p>
            </div>

            <div className="bg-gradient-to-b from-slate-900/40 to-slate-950/40 border border-slate-800 rounded-2xl p-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                  {
                    title: "Show Intent",
                    description: "Reach out through our registration portal with basic property details.",
                    status: "Immediate",
                    color: "text-blue-400"
                  },
                  {
                    title: "Coordinate Tenants",
                    description: "Establish payment structure and service requirements with your tenants.",
                    status: "1-2 weeks",
                    color: "text-emerald-400"
                  },
                  {
                    title: "Project Approval",
                    description: "Property survey, detailed report, commitment signing, and installation.",
                    status: "3-4 weeks",
                    color: "text-gold-500"
                  }
                ].map((phase, idx) => (
                  <div key={idx} className="relative">
                    {idx < 2 && (
                      <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-0.5 bg-slate-700 transform -translate-y-1/2" />
                    )}

                    <div className="bg-slate-900/30 border border-slate-800 rounded-xl p-5 h-full">
                      <div className="flex items-start gap-3 mb-4">
                        <div className="p-2 bg-slate-800/50 rounded-lg">
                          <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                        </div>
                        <Badge className={`${phase.color} bg-slate-800/50 text-xs font-medium`}>
                          {phase.status}
                        </Badge>
                      </div>

                      <h3 className="font-bold text-white text-lg mb-3">
                        {phase.title}
                      </h3>

                      <p className="text-sm text-gray-400 leading-relaxed">
                        {phase.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Final CTA */}
          <div className="text-center">
            <div className="inline-flex items-center gap-3 p-4 bg-gradient-to-r from-gold-500/10 to-transparent border border-gold-500/20 rounded-2xl mb-8">
              <Wifi className="h-6 w-6 text-gold-500" />
              <div className="text-left">
                <p className="text-sm font-medium text-white">
                  Ready to modernize your property?
                </p>
                <p className="text-xs text-gray-400">
                  Join hundreds of property owners already earning with EdgeLinks
                </p>
              </div>
              <ChevronRight className="h-5 w-5 text-gold-500" />
            </div>

            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Start Earning Passive Income
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-gold-600">
                From Day One
              </span>
            </h2>

            <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-10">
              Complete our simple registration process and we'll guide you through every step.
              Your dedicated account manager will handle all the details.
            </p>

            <Button
              asChild
              className="bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-slate-900 font-bold h-16 px-14 text-lg rounded-xl shadow-2xl hover:shadow-3xl transition-all group"
            >
              <Link to="/landlords/register">
                <span className="flex items-center">
                  Begin Your Application
                  <ArrowRight className="h-5 w-5 ml-3 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            </Button>

            <div className="mt-12 pt-8 border-t border-slate-800">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm text-gray-500">
                <div className="flex items-center justify-center gap-2">
                  <Shield className="h-4 w-4 text-green-500" />
                  <span>No upfront costs</span>
                </div>
                <div className="flex items-center justify-center gap-2">
                  <Zap className="h-4 w-4 text-gold-500" />
                  <span>24/7 Professional support</span>
                </div>
                <div className="flex items-center justify-center gap-2">
                  <Users className="h-4 w-4 text-sky-400" />
                  <span>Dedicated account manager</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}