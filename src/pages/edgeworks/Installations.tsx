// src/pages/edgeworks/Installations.tsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Wrench, Home, Building2, Sun,
  CheckCircle, ArrowRight, Shield,
  Clock, Users, Award, Zap
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

const Installations = () => {
  const navigate = useNavigate();

  const installationTypes = [
    {
      title: 'Residential Installation',
      icon: Home,
      description: 'Complete solar and inverter installation for homes and apartments.',
      duration: '1-3 Days',
      features: ['Free Site Assessment', 'Professional Team', 'System Testing'],
      color: 'from-emerald-500 to-green-600'
    },
    {
      title: 'Commercial Installation',
      icon: Building2,
      description: 'Large-scale solar and power backup installations for businesses.',
      duration: '3-7 Days',
      features: ['Custom Design', 'Project Management', 'Certified Installers'],
      color: 'from-blue-500 to-cyan-600'
    },
    {
      title: 'Community Installation',
      icon: Users,
      description: 'Community-wide solar and power infrastructure projects.',
      duration: '5-14 Days',
      features: ['Community Consultation', 'Scalable Solutions', 'Local Team'],
      color: 'from-purple-500 to-pink-600'
    }
  ];

  const process = [
    { step: 1, title: 'Consultation', description: 'We discuss your needs and assess your location.' },
    { step: 2, title: 'Design', description: 'We create a custom solution that fits your requirements.' },
    { step: 3, title: 'Installation', description: 'Our professional team handles the complete installation.' },
    { step: 4, title: 'Testing', description: 'We test everything to ensure optimal performance.' },
    { step: 5, title: 'Handover', description: 'We train you on how to use and maintain your system.' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-[#0A1929] to-slate-950 text-white">
      <Navbar />
      
      <div className="pt-32 pb-12 px-4">
        <div className="container mx-auto max-w-6xl">
          {/* Header */}
          <div className="text-center mb-12">
            <Badge className="mb-4 px-4 py-1 bg-gradient-to-r from-emerald-500/20 to-green-600/20 border-emerald-500/30 text-emerald-300">
              <Wrench className="h-3 w-3 mr-2" />
              Installations
            </Badge>
            <h1 className="font-oswald-black text-4xl md:text-6xl font-black text-white uppercase tracking-tight">
              Professional{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-green-500">
                Installations
              </span>
            </h1>
            <p className="text-xl text-slate-300/90 max-w-2xl mx-auto mt-4">
              Expert installation of solar systems, inverters, and power solutions.
            </p>
          </div>

          {/* Installation Types */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {installationTypes.map((type) => {
              const Icon = type.icon;
              return (
                <div key={type.title} className="bg-slate-900/30 border border-slate-800 rounded-2xl p-8 hover:border-emerald-500/30 transition group">
                  <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${type.color} mb-4`}>
                    <Icon className="h-7 w-7 text-white" />
                  </div>
                  <h3 className="font-oswald-black text-xl text-white uppercase group-hover:text-emerald-400 transition">
                    {type.title}
                  </h3>
                  <p className="text-slate-400 mt-2">{type.description}</p>
                  <div className="mt-3 flex items-center gap-2 text-sm">
                    <Clock className="h-4 w-4 text-gold-500" />
                    <span className="text-gold-500 font-bold">Timeline: {type.duration}</span>
                  </div>
                  <div className="mt-4 space-y-2">
                    {type.features.map((feature) => (
                      <div key={feature} className="flex items-center gap-2 text-sm text-slate-300">
                        <CheckCircle className="h-4 w-4 text-emerald-400" />
                        {feature}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Installation Process */}
          <div className="bg-slate-900/30 border border-slate-800 rounded-2xl p-8 mb-12">
            <h3 className="font-oswald-black text-2xl text-white uppercase text-center mb-6">
              Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-green-500">Process</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              {process.map((step) => (
                <div key={step.step} className="text-center">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-r from-emerald-500 to-green-600 flex items-center justify-center text-slate-950 font-oswald-black text-lg mx-auto mb-2">
                    {step.step}
                  </div>
                  <h4 className="font-oswald-black text-white uppercase text-xs">{step.title}</h4>
                  <p className="text-slate-400 text-[10px] mt-1">{step.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="text-center">
            <Button
              onClick={() => navigate('/contact')}
              className="bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-400 hover:to-green-500 text-white font-oswald-black h-12 px-8 text-lg uppercase shadow-xl shadow-emerald-500/20 hover:shadow-emerald-500/40 transition-all"
            >
              Book Installation
              <ArrowRight className="h-5 w-5 ml-2" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Installations;