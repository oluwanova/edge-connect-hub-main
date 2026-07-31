// src/pages/parent/Story.tsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Rocket, Building2, Users, Wifi, GraduationCap, Sun, TrendingUp, Briefcase } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

const Story = () => {
  const navigate = useNavigate();

  const timeline = [
    {
      year: '2023',
      title: 'The Vision Begins',
      description: 'Showball\'s Edge was founded with a vision to create integrated solutions for African communities.',
      icon: Rocket
    },
    {
      year: '2024',
      title: 'EdgeLinks Launches',
      description: 'Our first brand, EdgeLinks, brings reliable internet to underserved communities.',
      icon: Wifi
    },
    {
      year: '2024',
      title: 'EdgeLab Opens',
      description: 'Tech education becomes accessible through our coding bootcamps and courses.',
      icon: GraduationCap
    },
    {
      year: '2025',
      title: 'EdgeWorks Begins',
      description: 'Solar and renewable energy solutions start powering homes and businesses.',
      icon: Sun
    },
    {
      year: '2025',
      title: 'EdgeFunds & EdgeGigs Launch',
      description: 'The ecosystem expands with investment opportunities and freelance marketplace.',
      icon: TrendingUp
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-[#0A1929] to-slate-950 text-white">
      <Navbar />
      <div className="pt-32 pb-12 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <Badge className="mb-4 px-4 py-1 bg-gradient-to-r from-gold-500/20 to-amber-600/20 border-gold-500/30 text-gold-300">
              Our Journey
            </Badge>
            <h1 className="font-oswald-black text-4xl md:text-6xl font-black text-white uppercase tracking-tight">
              Our{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-amber-500">
                Story
              </span>
            </h1>
            <p className="text-xl text-slate-300/90 max-w-2xl mx-auto mt-4">
              From a single idea to a family of 5 brands impacting communities across Africa.
            </p>
          </div>

          {/* Timeline */}
          <div className="relative">
            {/* Vertical Line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-gold-500/50 via-gold-500/30 to-transparent" />
            
            {timeline.map((event, index) => {
              const Icon = event.icon;
              return (
                <div key={index} className="relative pl-16 pb-12 last:pb-0">
                  {/* Timeline Dot */}
                  <div className="absolute left-0 top-0 w-16 flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gold-500 to-amber-600 flex items-center justify-center">
                      <Icon className="h-6 w-6 text-slate-950" />
                    </div>
                  </div>
                  
                  {/* Content */}
                  <div className="bg-slate-900/30 border border-slate-800 rounded-2xl p-6 hover:border-gold-500/30 transition">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-gold-500 font-oswald-black text-lg">{event.year}</span>
                      <span className="text-xs text-slate-500 uppercase tracking-wider">Milestone</span>
                    </div>
                    <h3 className="text-xl font-oswald-black text-white uppercase">{event.title}</h3>
                    <p className="text-slate-300 mt-2">{event.description}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* CTA */}
          <div className="text-center mt-12">
            <Button
              onClick={() => navigate('/about')}
              className="bg-gradient-to-r from-gold-500 to-amber-600 hover:from-gold-400 hover:to-amber-500 text-slate-950 font-oswald-black h-12 px-8 text-lg uppercase"
            >
              Learn More About Us
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Story;