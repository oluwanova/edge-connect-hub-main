// src/pages/edgeworks/Manufacturing.tsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Factory, Battery, Sun, Gauge, 
  CheckCircle, ArrowRight, Shield,
  Users, Award, Cpu
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

const Manufacturing = () => {
  const navigate = useNavigate();

  const products = [
    {
      name: 'Lithium Batteries',
      icon: Battery,
      description: 'High-capacity lithium batteries for solar systems and backup power.',
      specs: ['12V - 48V', '100Ah - 500Ah', 'Lithium Iron Phosphate'],
      color: 'from-emerald-500 to-green-600'
    },
    {
      name: 'Solar Panels',
      icon: Sun,
      description: 'High-efficiency solar panels manufactured locally for African conditions.',
      specs: ['200W - 600W', 'Monocrystalline', 'Weather-Resistant'],
      color: 'from-blue-500 to-cyan-600'
    },
    {
      name: 'Power Packs',
      icon: Cpu,
      description: 'Portable power packs for mobile and off-grid applications.',
      specs: ['500Wh - 5kWh', 'Compact Design', 'Multiple Outputs'],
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
              <Factory className="h-3 w-3 mr-2" />
              Manufacturing
            </Badge>
            <h1 className="font-oswald-black text-4xl md:text-6xl font-black text-white uppercase tracking-tight">
              Local{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-green-500">
                Manufacturing
              </span>
            </h1>
            <p className="text-xl text-slate-300/90 max-w-2xl mx-auto mt-4">
              Building quality renewable energy components right here in Africa.
            </p>
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {products.map((product) => {
              const Icon = product.icon;
              return (
                <div key={product.name} className="bg-slate-900/30 border border-slate-800 rounded-2xl p-8 hover:border-emerald-500/30 transition group">
                  <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${product.color} mb-4`}>
                    <Icon className="h-7 w-7 text-white" />
                  </div>
                  <h3 className="font-oswald-black text-xl text-white uppercase group-hover:text-emerald-400 transition">
                    {product.name}
                  </h3>
                  <p className="text-slate-400 mt-2">{product.description}</p>
                  <div className="mt-4 space-y-2">
                    {product.specs.map((spec) => (
                      <div key={spec} className="flex items-center gap-2 text-sm text-slate-300">
                        <CheckCircle className="h-4 w-4 text-emerald-400" />
                        {spec}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Values */}
          <div className="bg-slate-900/30 border border-slate-800 rounded-2xl p-8">
            <h3 className="font-oswald-black text-2xl text-white uppercase text-center mb-6">
              Why <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-green-500">Local Manufacturing</span>?
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="inline-flex p-3 rounded-full bg-emerald-500/20 mb-3">
                  <Shield className="h-6 w-6 text-emerald-400" />
                </div>
                <h4 className="font-oswald-black text-white uppercase text-sm">Quality Control</h4>
                <p className="text-slate-400 text-sm">Direct oversight of every component.</p>
              </div>
              <div className="text-center">
                <div className="inline-flex p-3 rounded-full bg-green-500/20 mb-3">
                  <Users className="h-6 w-6 text-green-400" />
                </div>
                <h4 className="font-oswald-black text-white uppercase text-sm">Job Creation</h4>
                <p className="text-slate-400 text-sm">Building local talent and employment.</p>
              </div>
              <div className="text-center">
                <div className="inline-flex p-3 rounded-full bg-cyan-500/20 mb-3">
                  <Award className="h-6 w-6 text-cyan-400" />
                </div>
                <h4 className="font-oswald-black text-white uppercase text-sm">Affordable Prices</h4>
                <p className="text-slate-400 text-sm">Reduced costs through local production.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Manufacturing;