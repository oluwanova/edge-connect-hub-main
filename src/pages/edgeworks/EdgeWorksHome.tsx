// src/pages/edgeworks/EdgeWorksHome.tsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Sun, Battery, Zap, Shield, Award, 
  ChevronRight, ArrowRight, Target, Heart,
  CheckCircle, Users, Clock, Wrench, 
  Home, Building2, Factory, Gauge
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

const EdgeWorksHome = () => {
  const navigate = useNavigate();

  const services = [
    {
      icon: Sun,
      title: 'Solar Solutions',
      description: 'Complete solar panel installation for homes and businesses.',
      color: 'from-emerald-500 to-green-600',
      href: '/edgeworks/solar'
    },
    {
      icon: Battery,
      title: 'Inverters',
      description: 'High-quality inverters for reliable power backup.',
      color: 'from-blue-500 to-cyan-600',
      href: '/edgeworks/inverters'
    },
    {
      icon: Factory,
      title: 'Manufacturing',
      description: 'Local assembly of solar components and lithium batteries.',
      color: 'from-purple-500 to-pink-600',
      href: '/edgeworks/manufacturing'
    },
    {
      icon: Wrench,
      title: 'Installations',
      description: 'Professional installation and setup services.',
      color: 'from-gold-500 to-amber-600',
      href: '/edgeworks/installations'
    },
    {
      icon: Shield,
      title: 'Maintenance',
      description: 'Ongoing maintenance and support for your solar systems.',
      color: 'from-orange-500 to-red-600',
      href: '/edgeworks/maintenance'
    }
  ];

  const stats = [
    { label: 'Solar Projects', value: '2+', icon: Sun },
    { label: 'Buildings Powered', value: '2', icon: Building2 },
    { label: 'Systems Installed', value: '5+', icon: Zap },
    { label: 'Happy Customers', value: '10+', icon: Users }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-[#0A1929] to-slate-950 text-white">
      <Navbar />
      
      {/* HERO SECTION */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-green-500/10 rounded-full blur-3xl" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-6 px-4 py-2 bg-gradient-to-r from-emerald-500/20 to-green-600/20 border-emerald-500/30 text-emerald-300">
              <Sun className="h-3 w-3 mr-2" />
              Green Energy Solutions
            </Badge>
            
            <h1 className="font-oswald-black text-4xl sm:text-5xl md:text-6xl font-black mb-4 uppercase tracking-tight leading-tight">
              Powering{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-green-500">
                Tomorrow
              </span>
              <br />
              Today
            </h1>
            
            <p className="text-lg md:text-xl text-slate-300/90 mb-6 max-w-2xl mx-auto leading-relaxed">
              EdgeWorks delivers sustainable, affordable solar and renewable energy solutions 
              for homes, businesses, and communities across Africa.
            </p>
            
            <div className="flex flex-wrap items-center justify-center gap-4 mb-8">
              <Button
                onClick={() => navigate('/edgeworks/solar')}
                className="bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-400 hover:to-green-500 text-white font-oswald-black h-14 px-10 text-lg uppercase shadow-xl shadow-emerald-500/20 hover:shadow-emerald-500/40 transition-all"
              >
                Explore Solutions
                <ArrowRight className="h-5 w-5 ml-2" />
              </Button>
              <Button
                onClick={() => navigate('/edgeworks/installations')}
                variant="outline"
                className="border-slate-700 hover:border-emerald-500 hover:bg-emerald-500/10 text-white h-14 px-10 text-lg uppercase transition-all"
              >
                Book Installation
                <ChevronRight className="h-5 w-5 ml-2" />
              </Button>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-slate-400">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-emerald-400" />
                <span>100% Renewable Energy</span>
              </div>
              <div className="hidden sm:block w-px h-6 bg-slate-700" />
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-emerald-400" />
                <span>Local Manufacturing</span>
              </div>
              <div className="hidden sm:block w-px h-6 bg-slate-700" />
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-emerald-400" />
                <span>24/7 Support</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="py-16 bg-slate-900/30 border-y border-slate-800">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div key={stat.label} className="text-center group">
                  <div className="inline-flex p-3 rounded-full bg-gradient-to-br from-emerald-500/10 to-green-600/10 group-hover:from-emerald-500/20 group-hover:to-green-600/20 transition-all mb-3">
                    <Icon className="h-6 w-6 text-emerald-400" />
                  </div>
                  <p className="font-oswald-black text-2xl md:text-3xl font-black text-white">
                    {stat.value}
                  </p>
                  <p className="text-xs text-slate-400 uppercase font-bold tracking-widest mt-1">
                    {stat.label}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge className="mb-4 px-4 py-1 bg-gradient-to-r from-emerald-500/20 to-green-600/20 border-emerald-500/30 text-emerald-300">
              Our Services
            </Badge>
            <h2 className="font-oswald-black text-3xl md:text-4xl font-black text-white uppercase">
              What We{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-green-500">
                Offer
              </span>
            </h2>
            <p className="text-slate-300/90 max-w-2xl mx-auto mt-2">
              Comprehensive renewable energy solutions for every need.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <div 
                  key={service.title} 
                  className="bg-slate-900/30 border border-slate-800 rounded-2xl p-6 hover:border-emerald-500/30 transition group cursor-pointer"
                  onClick={() => navigate(service.href)}
                >
                  <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${service.color} mb-4`}>
                    <Icon className="h-7 w-7 text-white" />
                  </div>
                  <h3 className="font-oswald-black text-lg text-white uppercase group-hover:text-emerald-400 transition">
                    {service.title}
                  </h3>
                  <p className="text-slate-400 text-sm mt-2">{service.description}</p>
                  <div className="mt-4 flex items-center text-emerald-400 font-bold uppercase text-sm group-hover:text-emerald-300 transition">
                    Learn More
                    <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* MISSION & VISION */}
      <section className="py-20 bg-gradient-to-b from-emerald-950/20 to-slate-950/50 border-y border-emerald-500/10">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-slate-900/30 border border-emerald-500/20 rounded-2xl p-8 text-center">
                <div className="inline-flex p-4 rounded-full bg-emerald-500/20 mb-4">
                  <Target className="h-8 w-8 text-emerald-400" />
                </div>
                <h3 className="font-oswald-black text-xl text-white uppercase mb-3">Our Mission</h3>
                <p className="text-slate-300 text-sm leading-relaxed">
                  To provide sustainable, affordable energy solutions that power communities 
                  and drive economic growth across Africa.
                </p>
              </div>
              <div className="bg-slate-900/30 border border-green-500/20 rounded-2xl p-8 text-center">
                <div className="inline-flex p-4 rounded-full bg-green-500/20 mb-4">
                  <Heart className="h-8 w-8 text-green-400" />
                </div>
                <h3 className="font-oswald-black text-xl text-white uppercase mb-3">Our Vision</h3>
                <p className="text-slate-300 text-sm leading-relaxed">
                  A continent powered by clean, renewable energy where every home and 
                  business has reliable, affordable electricity.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-emerald-900/20 via-green-900/20 to-emerald-900/20 border-y border-emerald-500/20">
        <div className="container mx-auto px-4 text-center">
          <Badge className="mb-4 px-4 py-1 bg-gradient-to-r from-emerald-500/20 to-green-600/20 border-emerald-500/30 text-emerald-300">
            <Zap className="h-3 w-3 mr-2" />
            Go Green
          </Badge>
          <h2 className="font-oswald-black text-3xl md:text-4xl font-black text-white uppercase mb-4">
            Ready to Switch to{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-green-500">
              Solar?
            </span>
          </h2>
          <p className="text-slate-300/90 max-w-2xl mx-auto mb-8">
            Join the renewable energy revolution. Get a free consultation today.
          </p>
          <Button
            onClick={() => navigate('/contact')}
            className="bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-400 hover:to-green-500 text-white font-oswald-black h-14 px-12 text-lg uppercase shadow-xl shadow-emerald-500/20 hover:shadow-emerald-500/40 transition-all"
          >
            Get Free Consultation
            <ArrowRight className="h-5 w-5 ml-2" />
          </Button>
        </div>
      </section>
    </div>
  );
};

export default EdgeWorksHome;
