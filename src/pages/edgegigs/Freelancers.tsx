// src/pages/edgegigs/Freelancers.tsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Users, Search, Star, Award, ThumbsUp,
  Code, Smartphone, Palette, PenTool,
  MessageSquare, Share2, Eye, CheckCircle,
  ArrowRight, Mail, Briefcase
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

const Freelancers = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');

  const freelancers = [
    {
      id: 1,
      name: 'Adeola Ogunleye',
      avatar: 'AO',
      skills: ['Social Engagement', 'Content Creation'],
      completedGigs: 45,
      rating: 4.9,
      bio: 'Social media enthusiast. Love helping brands grow their online presence.',
      color: 'from-blue-500 to-cyan-600'
    },
    {
      id: 2,
      name: 'Chidi Emeka',
      avatar: 'CE',
      skills: ['Tech Tasks', 'App Testing'],
      completedGigs: 32,
      rating: 4.8,
      bio: 'Tech-savvy freelancer with a passion for testing and debugging.',
      color: 'from-emerald-500 to-green-600'
    },
    {
      id: 3,
      name: 'Folake Adeyemi',
      avatar: 'FA',
      skills: ['Design & Creative', 'Content Creation'],
      completedGigs: 28,
      rating: 4.7,
      bio: 'Creative designer with an eye for detail. Love creating beautiful content.',
      color: 'from-pink-500 to-rose-600'
    },
    {
      id: 4,
      name: 'Oluwaseun Bamidele',
      avatar: 'OB',
      skills: ['Reviews & Ratings', 'Social Engagement'],
      completedGigs: 38,
      rating: 4.6,
      bio: 'Detail-oriented reviewer. I provide honest and helpful feedback.',
      color: 'from-gold-500 to-amber-600'
    },
    {
      id: 5,
      name: 'Zainab Ibrahim',
      avatar: 'ZI',
      skills: ['Tech Tasks', 'Design & Creative'],
      completedGigs: 22,
      rating: 4.5,
      bio: 'Versatile freelancer. I code and design with equal passion.',
      color: 'from-purple-500 to-pink-600'
    }
  ];

  const filteredFreelancers = freelancers.filter(f =>
    f.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    f.bio.toLowerCase().includes(searchTerm.toLowerCase()) ||
    f.skills.some(s => s.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-[#0A1929] to-slate-950 text-white">
      <Navbar />

      <div className="pt-32 pb-12 px-4">
        <div className="container mx-auto max-w-6xl">
          {/* Header */}
          <div className="text-center mb-8">
            <Badge className="mb-4 px-4 py-1 bg-gradient-to-r from-orange-500/20 to-red-600/20 border-orange-500/30 text-orange-300">
              <Users className="h-3 w-3 mr-2" />
              Freelancers
            </Badge>
            <h1 className="font-oswald-black text-4xl md:text-5xl font-black text-white uppercase tracking-tight">
              Top{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-500">
                Freelancers
              </span>
            </h1>
            <p className="text-slate-300/90 max-w-2xl mx-auto mt-2">
              Connect with talented freelancers from our global community.
            </p>
          </div>

          {/* Search */}
          <div className="max-w-md mx-auto mb-8">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-500" />
              <Input
                type="text"
                placeholder="Search freelancers..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-slate-900/50 border-slate-700 text-white"
              />
            </div>
          </div>

          {/* Freelancer Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredFreelancers.map((freelancer) => (
              <Card key={freelancer.id} className="bg-slate-900/30 border border-slate-800 hover:border-orange-500/30 transition">
                <CardContent className="p-6 text-center">
                  <div className={`w-20 h-20 rounded-full bg-gradient-to-br ${freelancer.color} flex items-center justify-center text-slate-950 font-oswald-black text-2xl mx-auto mb-4`}>
                    {freelancer.avatar}
                  </div>
                  <h3 className="font-oswald-black text-xl text-white uppercase">{freelancer.name}</h3>
                  <div className="flex items-center justify-center gap-2 mt-1">
                    <Star className="h-4 w-4 fill-gold-500 text-gold-500" />
                    <span className="text-sm font-bold text-white">{freelancer.rating}</span>
                    <span className="text-xs text-gray-500">({freelancer.completedGigs} gigs)</span>
                  </div>
                  <p className="text-slate-400 text-sm mt-2">{freelancer.bio}</p>
                  <div className="flex flex-wrap justify-center gap-2 mt-3">
                    {freelancer.skills.map((skill) => (
                      <Badge key={skill} className="bg-slate-800 text-slate-300 text-[8px] uppercase">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                  <Button
                    onClick={() => navigate('/edgegigs/find')}
                    variant="outline"
                    className="w-full mt-4 border-slate-700 hover:border-orange-500 text-white hover:bg-orange-500/10"
                  >
                    <Mail className="h-4 w-4 mr-2" />
                    View Profile
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredFreelancers.length === 0 && (
            <div className="text-center py-12">
              <Users className="h-12 w-12 text-gray-600 mx-auto mb-4" />
              <p className="text-slate-400">No freelancers found matching your search.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Freelancers;