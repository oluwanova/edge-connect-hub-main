// src/pages/parent/About.tsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Building2, Target, Heart, Users, Globe, Award, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

const About = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-[#0A1929] to-slate-950 text-white">
      <Navbar />
      <div className="pt-32 pb-12 px-4">
        <div className="container mx-auto max-w-6xl">
          {/* Header */}
          <div className="text-center mb-12">
            <Badge className="mb-4 px-4 py-1 bg-gradient-to-r from-gold-500/20 to-amber-600/20 border-gold-500/30 text-gold-300">
              About Us
            </Badge>
            <h1 className="font-oswald-black text-4xl md:text-6xl font-black text-white uppercase tracking-tight">
              About{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-amber-500">
                Showball's Edge
              </span>
            </h1>
            <p className="text-xl text-slate-300/90 max-w-2xl mx-auto mt-4">
              Empowering communities through innovation, technology, and opportunity.
            </p>
          </div>

          {/* Our Story */}
          <div className="bg-slate-900/30 border border-slate-800 rounded-2xl p-8 mb-8">
            <h2 className="text-2xl font-black text-white uppercase mb-4">Our Story</h2>
            <p className="text-slate-300 leading-relaxed mb-4">
              Showball's Edge was born from a vision to create lasting impact across African communities. 
              What started as a single idea has grown into a family of 5 innovative brands, each tackling 
              a critical need: connectivity, education, energy, investment, and employment.
            </p>
            <p className="text-slate-300 leading-relaxed">
              We believe that access to technology, knowledge, and opportunity shouldn't be a luxury. 
              By building integrated solutions that work together, we're creating ecosystems where 
              communities can thrive.
            </p>
          </div>

          {/* Our Values */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-slate-900/30 border border-slate-800 rounded-2xl p-6 text-center">
              <div className="inline-flex p-3 rounded-full bg-gold-500/20 mb-4">
                <Target className="h-8 w-8 text-gold-500" />
              </div>
              <h3 className="font-oswald-black text-lg text-white uppercase">Mission Driven</h3>
              <p className="text-sm text-slate-400 mt-2">
                Every decision we make is guided by our mission to empower communities.
              </p>
            </div>
            <div className="bg-slate-900/30 border border-slate-800 rounded-2xl p-6 text-center">
              <div className="inline-flex p-3 rounded-full bg-blue-500/20 mb-4">
                <Heart className="h-8 w-8 text-blue-400" />
              </div>
              <h3 className="font-oswald-black text-lg text-white uppercase">Community First</h3>
              <p className="text-sm text-slate-400 mt-2">
                We build for and with the communities we serve.
              </p>
            </div>
            <div className="bg-slate-900/30 border border-slate-800 rounded-2xl p-6 text-center">
              <div className="inline-flex p-3 rounded-full bg-emerald-500/20 mb-4">
                <Award className="h-8 w-8 text-emerald-400" />
              </div>
              <h3 className="font-oswald-black text-lg text-white uppercase">Excellence</h3>
              <p className="text-sm text-slate-400 mt-2">
                We strive for quality and impact in everything we do.
              </p>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center">
            <Button
              onClick={() => navigate('/contact')}
              className="bg-gradient-to-r from-gold-500 to-amber-600 hover:from-gold-400 hover:to-amber-500 text-slate-950 font-oswald-black h-12 px-8 text-lg uppercase"
            >
              Get in Touch
              <ChevronRight className="h-5 w-5 ml-2" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;