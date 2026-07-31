// src/pages/edgegigs/Employers.tsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Building2, Users, Briefcase, Star,
  CheckCircle, ArrowRight, Clock, Award,
  Mail, Calendar, MessageSquare
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { useAuth } from '@/features/auth/AuthContext';
import { useToast } from '@/hooks/use-toast';

const Employers = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { isAuthenticated } = useAuth();

  const employers = [
    {
      id: 1,
      name: 'TechStart Inc',
      industry: 'Technology',
      gigsPosted: 25,
      rating: 4.8,
      description: 'We build innovative tech solutions and are always looking for talent.',
      color: 'from-blue-500 to-cyan-600'
    },
    {
      id: 2,
      name: 'ReviewHub',
      industry: 'Reviews & Feedback',
      gigsPosted: 18,
      rating: 4.6,
      description: 'We help businesses gather authentic reviews and feedback.',
      color: 'from-gold-500 to-amber-600'
    },
    {
      id: 3,
      name: 'Creative Agency',
      industry: 'Design & Creative',
      gigsPosted: 15,
      rating: 4.7,
      description: 'We create beautiful designs for brands across Africa.',
      color: 'from-pink-500 to-rose-600'
    }
  ];

  const handlePostGig = () => {
    if (!isAuthenticated) {
      toast({
        title: 'Authentication Required',
        description: 'Please sign up or log in to post a gig.',
        variant: 'default'
      });
      navigate('/signup');
    } else {
      navigate('/edgegigs/post');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-[#0A1929] to-slate-950 text-white">
      <Navbar />

      <div className="pt-32 pb-12 px-4">
        <div className="container mx-auto max-w-6xl">
          {/* Header */}
          <div className="text-center mb-8">
            <Badge className="mb-4 px-4 py-1 bg-gradient-to-r from-orange-500/20 to-red-600/20 border-orange-500/30 text-orange-300">
              <Building2 className="h-3 w-3 mr-2" />
              Employers
            </Badge>
            <h1 className="font-oswald-black text-4xl md:text-5xl font-black text-white uppercase tracking-tight">
              Trusted{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-500">
                Employers
              </span>
            </h1>
            <p className="text-slate-300/90 max-w-2xl mx-auto mt-2">
              Find employers who are looking for talented freelancers like you.
            </p>
          </div>

          {/* CTA */}
          <div className="bg-gradient-to-r from-orange-900/20 to-red-900/20 border border-orange-500/20 rounded-2xl p-6 mb-8 text-center">
            <h3 className="font-oswald-black text-xl text-white uppercase mb-2">
              Hire Freelancers
            </h3>
            <p className="text-slate-400 text-sm mb-4">
              Post a gig and connect with talented freelancers from our community.
            </p>
            <Button
              onClick={handlePostGig}
              className="bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-400 hover:to-red-500 text-white font-oswald-black uppercase"
            >
              Post a Gig
              <Briefcase className="h-4 w-4 ml-2" />
            </Button>
          </div>

          {/* Employer Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {employers.map((employer) => (
              <Card key={employer.id} className="bg-slate-900/30 border border-slate-800 hover:border-orange-500/30 transition">
                <CardContent className="p-6 text-center">
                  <div className={`inline-flex p-4 rounded-xl bg-gradient-to-br ${employer.color} mb-4`}>
                    <Building2 className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="font-oswald-black text-xl text-white uppercase">{employer.name}</h3>
                  <Badge className="bg-slate-800 text-slate-300 text-[8px] uppercase mb-2">
                    {employer.industry}
                  </Badge>
                  <p className="text-slate-400 text-sm">{employer.description}</p>
                  <div className="flex items-center justify-center gap-4 mt-3 text-sm">
                    <span className="text-gray-400">📋 {employer.gigsPosted} gigs</span>
                    <span className="text-gold-500">⭐ {employer.rating}</span>
                  </div>
                  <Button
                    onClick={() => navigate('/edgegigs/find')}
                    variant="outline"
                    className="w-full mt-4 border-slate-700 hover:border-orange-500 text-white hover:bg-orange-500/10"
                  >
                    <Briefcase className="h-4 w-4 mr-2" />
                    View Gigs
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Employers;