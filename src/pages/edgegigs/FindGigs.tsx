// src/pages/edgegigs/FindGigs.tsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search, Filter, Briefcase, Clock, DollarSign,
  Users, Star, ArrowRight, CheckCircle,
  ThumbsUp, MessageSquare, Share2, Eye,
  Code, Smartphone, Palette, PenTool
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { useAuth } from '@/features/auth/AuthContext';
import { useToast } from '@/hooks/use-toast';

const FindGigs = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { isAuthenticated } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('all');

  const gigs = [
    {
      id: 1,
      title: 'Follow & Like 10 Social Media Accounts',
      description: 'Follow 10 Instagram accounts and like 5 posts each. Quick and easy!',
      category: 'Social Engagement',
      budget: '₦500',
      duration: '15 mins',
      icon: ThumbsUp,
      color: 'from-blue-500 to-cyan-600',
      poster: 'TechStart Inc',
      available: 15
    },
    {
      id: 2,
      title: 'Write Product Review (100 words)',
      description: 'Write a genuine review for a new product. Must be original and detailed.',
      category: 'Reviews & Ratings',
      budget: '₦1,000',
      duration: '30 mins',
      icon: Star,
      color: 'from-gold-500 to-amber-600',
      poster: 'ReviewHub',
      available: 8
    },
    {
      id: 3,
      title: 'Comment on 5 Community Posts',
      description: 'Engage with 5 posts in our community forum. Add value to discussions.',
      category: 'Content Creation',
      budget: '₦300',
      duration: '10 mins',
      icon: MessageSquare,
      color: 'from-purple-500 to-pink-600',
      poster: 'EdgeGigs Community',
      available: 20
    },
    {
      id: 4,
      title: 'Test Mobile App (15 mins)',
      description: 'Download and test our new app. Report any bugs and provide feedback.',
      category: 'App Testing',
      budget: '₦2,000',
      duration: '15 mins',
      icon: Smartphone,
      color: 'from-orange-500 to-red-600',
      poster: 'AppDev Studio',
      available: 5
    },
    {
      id: 5,
      title: 'Design Social Media Graphic',
      description: 'Create a simple Instagram post graphic. Provide source files.',
      category: 'Design & Creative',
      budget: '₦3,000',
      duration: '1 hour',
      icon: PenTool,
      color: 'from-pink-500 to-rose-600',
      poster: 'Creative Agency',
      available: 3
    },
    {
      id: 6,
      title: 'Review & Rate 5 Websites',
      description: 'Visit 5 websites, review their content, and rate user experience.',
      category: 'Reviews & Ratings',
      budget: '₦750',
      duration: '20 mins',
      icon: Star,
      color: 'from-gold-500 to-amber-600',
      poster: 'WebReview Co',
      available: 12
    },
    {
      id: 7,
      title: 'Simple HTML/CSS Fix',
      description: 'Fix a small bug on a website. Simple HTML/CSS changes needed.',
      category: 'Tech Tasks',
      budget: '₦2,500',
      duration: '45 mins',
      icon: Code,
      color: 'from-emerald-500 to-green-600',
      poster: 'WebDev Solutions',
      available: 4
    },
    {
      id: 8,
      title: 'Share & Promote 5 Posts',
      description: 'Share 5 community posts on your social media. Use provided captions.',
      category: 'Social Engagement',
      budget: '₦400',
      duration: '10 mins',
      icon: Share2,
      color: 'from-blue-500 to-cyan-600',
      poster: 'SocialBoost',
      available: 18
    }
  ];

  const categories = ['all', 'Social Engagement', 'Reviews & Ratings', 'Content Creation', 'Tech Tasks', 'App Testing', 'Design & Creative'];

  const filteredGigs = gigs.filter(gig => {
    const matchesSearch = gig.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      gig.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filter === 'all' || gig.category === filter;
    return matchesSearch && matchesFilter;
  });

  const handleApply = (gigTitle: string) => {
    if (!isAuthenticated) {
      toast({
        title: 'Authentication Required',
        description: 'Please sign up or log in to apply for gigs.',
        variant: 'default'
      });
      navigate('/signup');
    } else {
      toast({
        title: 'Application Submitted!',
        description: `You've applied for "${gigTitle}". The poster will review your application.`,
        variant: 'success'
      });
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
              <Briefcase className="h-3 w-3 mr-2" />
              Available Gigs
            </Badge>
            <h1 className="font-oswald-black text-4xl md:text-5xl font-black text-white uppercase tracking-tight">
              Find Your{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-500">
                Next Gig
              </span>
            </h1>
            <p className="text-slate-300/90 max-w-2xl mx-auto mt-2">
              Browse through hundreds of simple tasks that match your skills.
            </p>
          </div>

          {/* Search & Filter */}
          <div className="flex flex-col md:flex-row gap-4 mb-8">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-500" />
              <Input
                type="text"
                placeholder="Search gigs..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-slate-900/50 border-slate-700 text-white"
              />
            </div>
            <div className="flex gap-2 overflow-x-auto pb-2 flex-wrap">
              {categories.map((cat) => (
                <Button
                  key={cat}
                  variant={filter === cat ? 'default' : 'outline'}
                  className={filter === cat
                    ? 'bg-gradient-to-r from-orange-500 to-red-600 text-white'
                    : 'border-slate-700 text-slate-400 hover:text-white'
                  }
                  onClick={() => setFilter(cat)}
                  size="sm"
                >
                  {cat === 'all' ? 'All' : cat}
                </Button>
              ))}
            </div>
          </div>

          {/* Gig Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredGigs.map((gig) => {
              const Icon = gig.icon;
              return (
                <Card key={gig.id} className="bg-slate-900/30 border border-slate-800 hover:border-orange-500/30 transition">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-3">
                        <div className={`inline-flex p-2 rounded-xl bg-gradient-to-br ${gig.color} mt-1`}>
                          <Icon className="h-5 w-5 text-white" />
                        </div>
                        <div>
                          <h3 className="font-oswald-black text-lg text-white uppercase">{gig.title}</h3>
                          <p className="text-slate-400 text-sm mt-1">{gig.description}</p>
                          <div className="flex flex-wrap items-center gap-3 mt-2 text-xs">
                            <Badge className="bg-slate-800 text-slate-300 text-[8px] uppercase">
                              {gig.category}
                            </Badge>
                            <span className="text-gray-500 flex items-center gap-1">
                              <Clock className="h-3 w-3" /> {gig.duration}
                            </span>
                            <span className="text-gray-500 flex items-center gap-1">
                              <Users className="h-3 w-3" /> {gig.available} spots
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-oswald-black text-gold-500">{gig.budget}</p>
                        <p className="text-[10px] text-gray-500">Posted by {gig.poster}</p>
                      </div>
                    </div>
                    <div className="mt-4 pt-4 border-t border-slate-800 flex items-center justify-end">
                      <Button
                        onClick={() => handleApply(gig.title)}
                        className="bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-400 hover:to-red-500 text-white font-oswald-black uppercase text-xs"
                      >
                        Apply Now
                        <ArrowRight className="h-4 w-4 ml-2" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {filteredGigs.length === 0 && (
            <div className="text-center py-12">
              <Briefcase className="h-12 w-12 text-gray-600 mx-auto mb-4" />
              <p className="text-slate-400">No gigs found matching your search.</p>
              <Button
                onClick={() => {
                  setSearchTerm('');
                  setFilter('all');
                }}
                variant="outline"
                className="mt-4 border-slate-700 text-white"
              >
                Clear Filters
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FindGigs;