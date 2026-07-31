// src/pages/edgeworks/SolarSolutions.tsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Sun, Home, Building2, Zap, Shield, 
  Battery, CheckCircle, ArrowRight, 
  ChevronRight, Users, Clock, Award
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

const SolarSolutions = () => {
  const navigate = useNavigate();

  const solutions = [
    {
      title: 'Residential Solar',
      icon: Home,
      description: 'Complete solar systems for homes, including panels, inverters, and batteries.',
      features: ['Reduce Electricity Bills', 'Energy Independence', 'Reliable Power'],
      color: 'from-emerald-500 to-green-600'
    },
    {
      title: 'Commercial Solar',
      icon: Building2,
      description: 'Scalable solar solutions for businesses, offices, and commercial properties.',
      features: ['Lower Operating Costs', 'Tax Incentives', 'Sustainable Brand Image'],
      color: 'from-blue-500 to-cyan-600'
    },
    {
      title: 'Community Solar',
      icon: Users,
      description: 'Shared solar systems for communities, apartment buildings, and estates.',
      features: ['Shared Costs', 'Community Benefits', 'Scalable Infrastructure'],
      color: 'from-purple-500 to-pink-600'
    },
    {
      title: 'Solar Water Pumps',
      icon: Zap,
      description: 'Solar-powered water pumping systems for agriculture and community water supply.',
      features: ['Off-Grid Operation', 'Low Maintenance', 'Cost-Effective'],
      color: 'from-amber-500 to-orange-600'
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
              <Sun className="h-3 w-3 mr-2" />
              Solar Solutions
            </Badge>
            <h1 className="font-oswald-black text-4xl md:text-6xl font-black text-white uppercase tracking-tight">
              Solar{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-green-500">
                Solutions
              </span>
            </h1>
            <p className="text-xl text-slate-300/90 max-w-2xl mx-auto mt-4">
              Harness the power of the sun with our comprehensive solar solutions.
            </p>
          </div>

          {/* Solutions Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {solutions.map((solution) => {
              const Icon = solution.icon;
              return (
                <div key={solution.title} className="bg-slate-900/30 border border-slate-800 rounded-2xl p-8 hover:border-emerald-500/30 transition group">
                  <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${solution.color} mb-4`}>
                    <Icon className="h-7 w-7 text-white" />
                  </div>
                  <h3 className="font-oswald-black text-xl text-white uppercase group-hover:text-emerald-400 transition">
                    {solution.title}
                  </h3>
                  <p className="text-slate-400 mt-2">{solution.description}</p>
                  <div className="mt-4 space-y-2">
                    {solution.features.map((feature) => (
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
                    Get Quote
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                </div>
              );
            })}
          </div>

          {/* Why Solar */}
          <div className="bg-slate-900/30 border border-slate-800 rounded-2xl p-8">
            <h3 className="font-oswald-black text-2xl text-white uppercase text-center mb-6">
              Why Choose <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-green-500">Solar</span>?
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="inline-flex p-3 rounded-full bg-emerald-500/20 mb-3">
                  <Clock className="h-6 w-6 text-emerald-400" />
                </div>
                <h4 className="font-oswald-black text-white uppercase text-sm">Save Money</h4>
                <p className="text-slate-400 text-sm">Reduce or eliminate your electricity bills.</p>
              </div>
              <div className="text-center">
                <div className="inline-flex p-3 rounded-full bg-green-500/20 mb-3">
                  <Shield className="h-6 w-6 text-green-400" />
                </div>
                <h4 className="font-oswald-black text-white uppercase text-sm">Energy Independence</h4>
                <p className="text-slate-400 text-sm">Stop relying on the grid. Generate your own power.</p>
              </div>
              <div className="text-center">
                <div className="inline-flex p-3 rounded-full bg-cyan-500/20 mb-3">
                  <Award className="h-6 w-6 text-cyan-400" />
                </div>
                <h4 className="font-oswald-black text-white uppercase text-sm">Green Energy</h4>
                <p className="text-slate-400 text-sm">Reduce your carbon footprint and help the environment.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SolarSolutions;