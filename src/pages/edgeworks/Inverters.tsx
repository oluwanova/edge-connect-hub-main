// src/pages/edgeworks/Inverters.tsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Battery, Zap, Home, Building2,
  CheckCircle, ArrowRight, Shield,
  Gauge, Clock, Award
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

const Inverters = () => {
  const navigate = useNavigate();

  const inverterTypes = [
    {
      name: 'Pure Sine Wave Inverter',
      description: 'High-quality pure sine wave inverters for sensitive electronics and appliances.',
      capacity: '3kW - 10kW',
      features: ['Clean Power Output', 'High Efficiency', 'Overload Protection'],
      color: 'from-emerald-500 to-green-600'
    },
    {
      name: 'Hybrid Inverter',
      description: 'Versatile hybrid inverters that work with solar panels, batteries, and the grid.',
      capacity: '3kW - 15kW',
      features: ['Solar-Ready', 'Grid Backup', 'Battery Charging'],
      color: 'from-blue-500 to-cyan-600'
    },
    {
      name: 'Off-Grid Inverter',
      description: 'Dedicated off-grid inverters for locations without grid access.',
      capacity: '3kW - 20kW',
      features: ['Self-Sufficient', 'Battery Compatible', 'Remote Monitoring'],
      color: 'from-purple-500 to-pink-600'
    },
    {
      name: 'Industrial Inverter',
      description: 'Heavy-duty inverters for commercial and industrial applications.',
      capacity: '10kW - 100kW',
      features: ['High Capacity', 'Three-Phase Ready', 'Industrial Grade'],
      color: 'from-orange-500 to-red-600'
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
              <Battery className="h-3 w-3 mr-2" />
              Inverters
            </Badge>
            <h1 className="font-oswald-black text-4xl md:text-6xl font-black text-white uppercase tracking-tight">
              Power{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-green-500">
                Inverters
              </span>
            </h1>
            <p className="text-xl text-slate-300/90 max-w-2xl mx-auto mt-4">
              Reliable power backup solutions for every need.
            </p>
          </div>

          {/* Inverter Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {inverterTypes.map((inverter) => (
              <div key={inverter.name} className="bg-slate-900/30 border border-slate-800 rounded-2xl p-8 hover:border-emerald-500/30 transition group">
                <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${inverter.color} mb-4`}>
                  <Battery className="h-7 w-7 text-white" />
                </div>
                <h3 className="font-oswald-black text-xl text-white uppercase group-hover:text-emerald-400 transition">
                  {inverter.name}
                </h3>
                <p className="text-slate-400 mt-2">{inverter.description}</p>
                <div className="mt-3 flex items-center gap-2 text-sm">
                  <Gauge className="h-4 w-4 text-gold-500" />
                  <span className="text-gold-500 font-bold">Capacity: {inverter.capacity}</span>
                </div>
                <div className="mt-4 space-y-2">
                  {inverter.features.map((feature) => (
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
                  Request Quote
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="text-center">
            <Button
              onClick={() => navigate('/contact')}
              className="bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-400 hover:to-green-500 text-white font-oswald-black h-12 px-8 text-lg uppercase"
            >
              Get Expert Advice
              <ArrowRight className="h-5 w-5 ml-2" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Inverters;