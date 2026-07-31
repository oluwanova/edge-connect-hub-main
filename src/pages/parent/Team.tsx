// src/pages/parent/Team.tsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, Mail, Linkedin, Twitter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

const Team = () => {
  const navigate = useNavigate();

  const teamMembers = [
    {
      name: 'Samuel Obos',
      role: 'Founder & CEO',
      bio: 'Visionary leader driving innovation across all 5 Showball\'s Edge brands.',
      image: 'SO'
    },
    {
      name: 'Team Member 2',
      role: 'CTO',
      bio: 'Technical architect building scalable solutions for African communities.',
      image: 'TM'
    },
    {
      name: 'Team Member 3',
      role: 'Head of Operations',
      bio: 'Ensuring seamless delivery across all Showball\'s Edge services.',
      image: 'TM'
    },
    {
      name: 'Team Member 4',
      role: 'Community Lead',
      bio: 'Building and nurturing the Showball\'s Edge community ecosystem.',
      image: 'TM'
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-[#0A1929] to-slate-950 text-white">
      <Navbar />
      <div className="pt-32 pb-12 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <Badge className="mb-4 px-4 py-1 bg-gradient-to-r from-gold-500/20 to-amber-600/20 border-gold-500/30 text-gold-300">
              Our Team
            </Badge>
            <h1 className="font-oswald-black text-4xl md:text-6xl font-black text-white uppercase tracking-tight">
              Meet the{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-amber-500">
                Team
              </span>
            </h1>
            <p className="text-xl text-slate-300/90 max-w-2xl mx-auto mt-4">
              The passionate people behind Showball's Edge and our 5 brands.
            </p>
          </div>

          {/* Team Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {teamMembers.map((member) => (
              <div key={member.name} className="bg-slate-900/30 border border-slate-800 rounded-2xl p-6 text-center hover:border-gold-500/30 transition">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-gold-500 to-amber-600 flex items-center justify-center text-slate-950 font-oswald-black text-2xl mx-auto mb-4">
                  {member.image}
                </div>
                <h3 className="font-oswald-black text-lg text-white uppercase">{member.name}</h3>
                <p className="text-gold-500 font-bold text-sm uppercase tracking-wider">{member.role}</p>
                <p className="text-slate-400 text-sm mt-2">{member.bio}</p>
                <div className="flex items-center justify-center gap-2 mt-4">
                  <a href="#" className="p-2 rounded-lg bg-slate-800 hover:bg-gold-500/20 transition">
                    <Linkedin className="h-4 w-4 text-slate-400 hover:text-gold-500" />
                  </a>
                  <a href="#" className="p-2 rounded-lg bg-slate-800 hover:bg-gold-500/20 transition">
                    <Twitter className="h-4 w-4 text-slate-400 hover:text-gold-500" />
                  </a>
                  <a href="#" className="p-2 rounded-lg bg-slate-800 hover:bg-gold-500/20 transition">
                    <Mail className="h-4 w-4 text-slate-400 hover:text-gold-500" />
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="text-center">
            <Button
              onClick={() => navigate('/contact')}
              className="bg-gradient-to-r from-gold-500 to-amber-600 hover:from-gold-400 hover:to-amber-500 text-slate-950 font-oswald-black h-12 px-8 text-lg uppercase"
            >
              Contact Our Team
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Team;