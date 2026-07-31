// src/pages/edgeworks/Maintenance.tsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Shield, CheckCircle, ArrowRight, 
  Clock, Users, Award, Wrench,
  Zap, Sun, Battery
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

const Maintenance = () => {
  const navigate = useNavigate();

  const services = [
    {
      title: 'Preventive Maintenance',
      description: 'Regular checkups to ensure your system operates at peak efficiency.',
      frequency: 'Quarterly',
      features: ['System Inspection', 'Cleaning', 'Performance Testing'],
      color: 'from-emerald-500 to-green-600'
    },
    {
      title: 'Repair Services',
      description: 'Fast, reliable repair services for all types of solar and power systems.',
      frequency: 'As Needed',
      features: ['Diagnostic Testing', 'Component Replacement', 'System Recovery'],
      color: 'from-blue-500 to-cyan-600'
    },
    {
      title: 'Performance Optimization',
      description: 'Upgrade and optimize your system for maximum efficiency and longevity.',
      frequency: 'Annual',
      features: ['System Tuning', 'Software Updates', 'Capacity Upgrades'],
      color: 'from-purple-500 to-pink-600'
    }
  ];

  const packages = [
    {
      name: 'Basic Care',
      price: '₦50,000/year',
      features: ['Quarterly Inspection', 'Cleaning Service', 'Priority Support'],
      color: 'from-emerald-500 to-green-600'
    },
    {
      name: 'Premium Care',
      price: '₦100,000/year',
      features: ['Monthly Inspection', 'Cleaning Service', 'Repair Coverage', 'Priority Support'],
      color: 'from-blue-500 to-cyan-600',
      popular: true
    },
    {
      name: 'Enterprise Care',
      price: 'Custom Quote',
      features: ['Custom Schedule', 'Full Coverage', 'Dedicated Team', '24/7 Support'],
      color: 'from-purple-500 to-pink-600'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-[#0A1929] to-slate-950 text-white">
      <Navbar />
      
      <div className="pt-32 pb-12 px-4">
        <div className="container mx-auto max-w-6xl">
          {/* Header */}
          <div className="text-center mb-12">
            <Badge className="mb-4 px-4 py-1 bg-gradient-to-r from-emerald-500/20 to-green-600/20 border-emerald-500/30 text-emerald-300">
              <Shield className="h-3 w-3 mr-2" />
              Maintenance
            </Badge>
            <h1 className="font-oswald-black text-4xl md:text-6xl font-black text-white uppercase tracking-tight">
              System{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-green-500">
                Maintenance
              </span>
            </h1>
            <p className="text-xl text-slate-300/90 max-w-2xl mx-auto mt-4">
              Keep your solar and power systems running at peak performance.
            </p>
          </div>

          {/* Maintenance Services */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {services.map((service) => {
              return (
                <div key={service.title} className="bg-slate-900/30 border border-slate-800 rounded-2xl p-8 hover:border-emerald-500/30 transition group">
                  <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${service.color} mb-4`}>
                    <Shield className="h-7 w-7 text-white" />
                  </div>
                  <h3 className="font-oswald-black text-xl text-white uppercase group-hover:text-emerald-400 transition">
                    {service.title}
                  </h3>
                  <p className="text-slate-400 mt-2">{service.description}</p>
                  <div className="mt-3 flex items-center gap-2 text-sm">
                    <Clock className="h-4 w-4 text-gold-500" />
                    <span className="text-gold-500 font-bold">{service.frequency}</span>
                  </div>
                  <div className="mt-4 space-y-2">
                    {service.features.map((feature) => (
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

          {/* Maintenance Packages */}
          <h3 className="font-oswald-black text-2xl text-white uppercase text-center mb-6">
            Maintenance <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-green-500">Packages</span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {packages.map((pkg) => (
              <div key={pkg.name} className={`bg-slate-900/30 border ${pkg.popular ? 'border-emerald-500' : 'border-slate-800'} rounded-2xl p-8 hover:border-emerald-500/30 transition relative`}>
                {pkg.popular && (
                  <Badge className="absolute -top-2 right-4 bg-gradient-to-r from-emerald-500 to-green-600 text-white text-[8px] uppercase">
                    Most Popular
                  </Badge>
                )}
                <h4 className="font-oswald-black text-xl text-white uppercase">{pkg.name}</h4>
                <p className="text-2xl font-oswald-black text-gold-500 mt-2">{pkg.price}</p>
                <div className="mt-4 space-y-2">
                  {pkg.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-2 text-sm text-slate-300">
                      <CheckCircle className="h-4 w-4 text-emerald-400" />
                      {feature}
                    </div>
                  ))}
                </div>
                <Button
                  onClick={() => navigate('/contact')}
                  variant="outline"
                  className="mt-6 border-slate-700 hover:border-emerald-500 text-white hover:bg-emerald-500/10 w-full"
                >
                  Sign Up
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="text-center">
            <Button
              onClick={() => navigate('/contact')}
              className="bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-400 hover:to-green-500 text-white font-oswald-black h-12 px-8 text-lg uppercase shadow-xl shadow-emerald-500/20 hover:shadow-emerald-500/40 transition-all"
            >
              Schedule Maintenance
              <ArrowRight className="h-5 w-5 ml-2" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Maintenance;