// src/pages/edgelab/Bootcamps.tsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Rocket, Calendar, Clock, Users, Award, 
  TrendingUp, Wifi, Sun, Brain, ArrowRight, 
  CheckCircle, Target, Code, Smartphone, Palette, Film
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

const Bootcamps = () => {
  const navigate = useNavigate();

  const bootcamps = [
    {
      id: 'ai-tech-bootcamp',
      name: 'AI Tech Skills Bootcamp',
      description: 'Comprehensive 12-week program covering web dev, software dev, mobile dev, graphics, and animation.',
      duration: '12 Weeks',
      schedule: 'Full-time & Part-time options',
      startDate: 'October 2026',
      price: '₦550,000',
      skills: ['Web Dev', 'Software Dev', 'Mobile Dev', 'Graphics', 'Animation'],
      color: 'from-purple-500 to-pink-600',
      spots: '15 spots left'
    },
    {
      id: 'forex-bootcamp',
      name: 'Forex Trading Bootcamp',
      description: 'Intensive 8-week program to master currency trading and become a profitable trader.',
      duration: '8 Weeks',
      schedule: 'Evening & Weekend classes',
      startDate: 'September 2026',
      price: '₦350,000',
      skills: ['Technical Analysis', 'Fundamental Analysis', 'Risk Management'],
      color: 'from-emerald-500 to-green-600',
      spots: '12 spots left'
    },
    {
      id: 'solar-bootcamp',
      name: 'Solar Installation & Battery Building Bootcamp',
      description: 'Hands-on 10-week program covering solar installation, inverter setup, and lithium battery assembly.',
      duration: '10 Weeks',
      schedule: 'Weekend intensive',
      startDate: 'November 2026',
      price: '₦450,000',
      skills: ['Solar Installation', 'Inverter Systems', 'Battery Assembly'],
      color: 'from-orange-500 to-red-600',
      spots: '8 spots left'
    },
    {
      id: 'wifi-bootcamp',
      name: 'WiFi Hotspot Business Bootcamp',
      description: '6-week program to set up and scale a profitable WiFi hotspot business.',
      duration: '6 Weeks',
      schedule: 'Evening classes',
      startDate: 'October 2026',
      price: '₦250,000',
      skills: ['Business Planning', 'Equipment Setup', 'Marketing'],
      color: 'from-gold-500 to-amber-600',
      spots: '20 spots left'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-[#0A1929] to-slate-950 text-white">
      <Navbar />
      
      <div className="pt-32 pb-12 px-4">
        <div className="container mx-auto max-w-6xl">
          {/* Header */}
          <div className="text-center mb-12">
            <Badge className="mb-4 px-4 py-1 bg-gradient-to-r from-purple-500/20 to-pink-600/20 border-purple-500/30 text-purple-300">
              <Rocket className="h-3 w-3 mr-2" />
              Intensive Programs
            </Badge>
            <h1 className="font-oswald-black text-4xl md:text-6xl font-black text-white uppercase tracking-tight">
              Our{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">
                Bootcamps
              </span>
            </h1>
            <p className="text-xl text-slate-300/90 max-w-2xl mx-auto mt-4">
              Accelerate your career with our intensive, practical bootcamp programs.
            </p>
          </div>

          {/* Bootcamp Cards */}
          <div className="grid grid-cols-1 gap-8">
            {bootcamps.map((bootcamp) => {
              return (
                <div 
                  key={bootcamp.id} 
                  className="bg-slate-900/30 border border-slate-800 rounded-2xl p-8 hover:border-purple-500/30 transition group"
                >
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
                    <div className="flex-1">
                      <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${bootcamp.color} mb-4`}>
                        {bootcamp.id.includes('ai') && <Brain className="h-7 w-7 text-white" />}
                        {bootcamp.id.includes('forex') && <TrendingUp className="h-7 w-7 text-white" />}
                        {bootcamp.id.includes('solar') && <Sun className="h-7 w-7 text-white" />}
                        {bootcamp.id.includes('wifi') && <Wifi className="h-7 w-7 text-white" />}
                      </div>
                      <h3 className="font-oswald-black text-2xl text-white uppercase group-hover:text-purple-400 transition">
                        {bootcamp.name}
                      </h3>
                      <p className="text-slate-400 mt-2">{bootcamp.description}</p>
                      
                      <div className="flex flex-wrap gap-4 mt-4 text-sm">
                        <div className="flex items-center gap-2 text-slate-400">
                          <Clock className="h-4 w-4" />
                          {bootcamp.duration}
                        </div>
                        <div className="flex items-center gap-2 text-slate-400">
                          <Calendar className="h-4 w-4" />
                          {bootcamp.startDate}
                        </div>
                        <div className="flex items-center gap-2 text-slate-400">
                          <Users className="h-4 w-4" />
                          {bootcamp.spots}
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2 mt-4">
                        {bootcamp.skills.map((skill) => (
                          <Badge key={skill} className="bg-slate-800 text-slate-300 text-[8px] uppercase">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-col items-start md:items-end gap-4 min-w-[150px]">
                      <div className="text-2xl font-oswald-black text-gold-500">
                        {bootcamp.price}
                      </div>
                      <Button
                        onClick={() => navigate(`/edgelab/bootcamps/${bootcamp.id}/apply`)}
                        className={`bg-gradient-to-r ${bootcamp.color} text-white font-oswald-black uppercase`}
                      >
                        Apply Now
                        <ArrowRight className="h-4 w-4 ml-2" />
                      </Button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* CTA */}
          <div className="text-center mt-12">
            <Button
              onClick={() => navigate('/signup')}
              className="bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-400 hover:to-pink-500 text-white font-oswald-black h-12 px-8 text-lg uppercase"
            >
              Get Started with EdgeLab
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Bootcamps;