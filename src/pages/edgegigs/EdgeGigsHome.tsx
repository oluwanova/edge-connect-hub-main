// src/pages/edgegigs/EdgeGigsHome.tsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
// Add these to imports in EdgeGigsHome.tsx, FindGigs.tsx, etc.
import {
  Briefcase, Users, Award, TrendingUp,
  ChevronRight, ArrowRight, Target, Heart,
  CheckCircle, Clock, Zap, Shield, Star,
  ThumbsUp, MessageSquare, Share2, Eye,
  Code, Smartphone, Palette, PenTool,
  Rocket, Gift, Crown, Sparkles,
  Globe  // ← Make sure Globe is imported
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { useAuth } from '@/features/auth/AuthContext';

const EdgeGigsHome = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  const gigCategories = [
    {
      icon: ThumbsUp,
      title: 'Social Engagement',
      description: 'Follow, like, comment, and share content across social platforms.',
      tasks: 45,
      color: 'from-blue-500 to-cyan-600'
    },
    {
      icon: Star,
      title: 'Reviews & Ratings',
      description: 'Write reviews, rate products, and provide feedback.',
      tasks: 32,
      color: 'from-gold-500 to-amber-600'
    },
    {
      icon: MessageSquare,
      title: 'Content Creation',
      description: 'Write captions, create posts, and engage with communities.',
      tasks: 28,
      color: 'from-purple-500 to-pink-600'
    },
    {
      icon: Code,
      title: 'Tech Tasks',
      description: 'Small coding, testing, and tech support gigs.',
      tasks: 18,
      color: 'from-emerald-500 to-green-600'
    },
    {
      icon: Smartphone,
      title: 'App Testing',
      description: 'Test apps, provide feedback, and report bugs.',
      tasks: 15,
      color: 'from-orange-500 to-red-600'
    },
    {
      icon: PenTool,
      title: 'Design & Creative',
      description: 'Graphics, animations, and creative design tasks.',
      tasks: 12,
      color: 'from-pink-500 to-rose-600'
    }
  ];

  const stats = [
    { label: 'Active Freelancers', value: '47+', icon: Users },
    { label: 'Gigs Completed', value: '250+', icon: CheckCircle },
    { label: 'Tasks Available', value: '150+', icon: Briefcase },
    { label: 'Community Members', value: '200+', icon: Users }
  ];

  const benefits = [
    {
      icon: Zap,
      title: 'Earn Daily',
      description: 'Complete simple tasks and get paid instantly.',
      color: 'from-gold-500 to-amber-600'
    },
    {
      icon: Globe,
      title: 'Global Community',
      description: 'Connect with members from around the world.',
      color: 'from-blue-500 to-cyan-600'
    },
    {
      icon: Award,
      title: 'Skill Development',
      description: 'Build your portfolio and learn new skills.',
      color: 'from-purple-500 to-pink-600'
    },
    {
      icon: Crown,
      title: 'Member Benefits',
      description: 'Access exclusive opportunities and perks.',
      color: 'from-emerald-500 to-green-600'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-[#0A1929] to-slate-950 text-white">
      <Navbar />

      {/* HERO SECTION */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-6 px-4 py-2 bg-gradient-to-r from-orange-500/20 to-red-600/20 border-orange-500/30 text-orange-300">
              <Briefcase className="h-3 w-3 mr-2" />
              Earn From Simple Tasks
            </Badge>

            <h1 className="font-oswald-black text-4xl sm:text-5xl md:text-6xl font-black mb-4 uppercase tracking-tight leading-tight">
              Turn Simple{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-500">
                Tasks
              </span>
              <br />
              Into Real{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-amber-500">
                Income
              </span>
            </h1>

            <p className="text-lg md:text-xl text-slate-300/90 mb-6 max-w-2xl mx-auto leading-relaxed">
              EdgeGigs connects you with simple, flexible tasks that you can complete
              from anywhere. Follow, review, create, test — and get paid.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 mb-8">
              <Button
                onClick={() => navigate(isAuthenticated ? '/edgegigs/find' : '/signup')}
                className="bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-400 hover:to-red-500 text-white font-oswald-black h-14 px-10 text-lg uppercase shadow-xl shadow-orange-500/20 hover:shadow-orange-500/40 transition-all"
              >
                {isAuthenticated ? 'Find Gigs' : 'Get Started'}
                <ArrowRight className="h-5 w-5 ml-2" />
              </Button>
              <Button
                onClick={() => navigate('/edgegigs/freelancers')}
                variant="outline"
                className="border-slate-700 hover:border-orange-500 hover:bg-orange-500/10 text-white h-14 px-10 text-lg uppercase transition-all"
              >
                Browse Freelancers
                <ChevronRight className="h-5 w-5 ml-2" />
              </Button>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-slate-400">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-emerald-400" />
                <span>Flexible Hours</span>
              </div>
              <div className="hidden sm:block w-px h-6 bg-slate-700" />
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-emerald-400" />
                <span>Work From Anywhere</span>
              </div>
              <div className="hidden sm:block w-px h-6 bg-slate-700" />
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-emerald-400" />
                <span>Instant Payments</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="py-16 bg-slate-900/30 border-y border-slate-800">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div key={stat.label} className="text-center group">
                  <div className="inline-flex p-3 rounded-full bg-gradient-to-br from-orange-500/10 to-red-600/10 group-hover:from-orange-500/20 group-hover:to-red-600/20 transition-all mb-3">
                    <Icon className="h-6 w-6 text-orange-400" />
                  </div>
                  <p className="font-oswald-black text-2xl md:text-3xl font-black text-white">
                    {stat.value}
                  </p>
                  <p className="text-xs text-slate-400 uppercase font-bold tracking-widest mt-1">
                    {stat.label}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* GIG CATEGORIES */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge className="mb-4 px-4 py-1 bg-gradient-to-r from-orange-500/20 to-red-600/20 border-orange-500/30 text-orange-300">
              <Briefcase className="h-3 w-3 mr-2" />
              Gig Categories
            </Badge>
            <h2 className="font-oswald-black text-3xl md:text-4xl font-black text-white uppercase">
              Find Your{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-500">
                Perfect Gig
              </span>
            </h2>
            <p className="text-slate-300/90 max-w-2xl mx-auto mt-2">
              Browse through our wide range of simple, flexible tasks.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {gigCategories.map((category) => {
              const Icon = category.icon;
              return (
                <div
                  key={category.title}
                  className="bg-slate-900/30 border border-slate-800 rounded-2xl p-6 hover:border-orange-500/30 transition group cursor-pointer"
                  onClick={() => navigate('/edgegigs/find')}
                >
                  <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${category.color} mb-4`}>
                    <Icon className="h-7 w-7 text-white" />
                  </div>
                  <h3 className="font-oswald-black text-lg text-white uppercase group-hover:text-orange-400 transition">
                    {category.title}
                  </h3>
                  <p className="text-slate-400 text-sm mt-2">{category.description}</p>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-xs text-gray-500">{category.tasks} tasks available</span>
                    <span className="text-orange-400 font-bold uppercase text-sm group-hover:text-orange-300 transition flex items-center">
                      View Gigs
                      <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="py-20 bg-gradient-to-b from-orange-950/20 to-slate-950/50 border-y border-orange-500/10">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge className="mb-4 px-4 py-1 bg-gradient-to-r from-orange-500/20 to-red-600/20 border-orange-500/30 text-orange-300">
              <Gift className="h-3 w-3 mr-2" />
              Why EdgeGigs?
            </Badge>
            <h2 className="font-oswald-black text-3xl md:text-4xl font-black text-white uppercase">
              Benefits of{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-500">
                Joining
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit) => {
              const Icon = benefit.icon;
              return (
                <div key={benefit.title} className="bg-slate-900/30 border border-slate-800 rounded-2xl p-6 text-center hover:border-orange-500/30 transition group">
                  <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${benefit.color} mb-4`}>
                    <Icon className="h-7 w-7 text-white" />
                  </div>
                  <h3 className="font-oswald-black text-lg text-white uppercase group-hover:text-orange-400 transition">
                    {benefit.title}
                  </h3>
                  <p className="text-slate-400 text-sm mt-2">{benefit.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* MISSION & VISION */}
      <section className="py-20 bg-gradient-to-b from-orange-950/20 to-slate-950/50 border-y border-orange-500/10">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-slate-900/30 border border-orange-500/20 rounded-2xl p-8 text-center">
                <div className="inline-flex p-4 rounded-full bg-orange-500/20 mb-4">
                  <Target className="h-8 w-8 text-orange-400" />
                </div>
                <h3 className="font-oswald-black text-xl text-white uppercase mb-3">Our Mission</h3>
                <p className="text-slate-300 text-sm leading-relaxed">
                  To create economic opportunities by connecting everyday people with
                  simple, flexible tasks that build skills and generate income.
                </p>
              </div>
              <div className="bg-slate-900/30 border border-red-500/20 rounded-2xl p-8 text-center">
                <div className="inline-flex p-4 rounded-full bg-red-500/20 mb-4">
                  <Heart className="h-8 w-8 text-red-400" />
                </div>
                <h3 className="font-oswald-black text-xl text-white uppercase mb-3">Our Vision</h3>
                <p className="text-slate-300 text-sm leading-relaxed">
                  A vibrant global community where anyone can earn, grow, and thrive
                  on their own terms through simple, meaningful work.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-orange-900/20 via-red-900/20 to-orange-900/20 border-y border-orange-500/20">
        <div className="container mx-auto px-4 text-center">
          <Badge className="mb-4 px-4 py-1 bg-gradient-to-r from-orange-500/20 to-red-600/20 border-orange-500/30 text-orange-300">
            <Zap className="h-3 w-3 mr-2" />
            Start Earning Today
          </Badge>
          <h2 className="font-oswald-black text-3xl md:text-4xl font-black text-white uppercase mb-4">
            Ready to{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-500">
              Start Earning?
            </span>
          </h2>
          <p className="text-slate-300/90 max-w-2xl mx-auto mb-8">
            Join our global community of freelancers and start completing simple tasks today.
          </p>
          <Button
            onClick={() => navigate(isAuthenticated ? '/edgegigs/find' : '/signup')}
            className="bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-400 hover:to-red-500 text-white font-oswald-black h-14 px-12 text-lg uppercase shadow-xl shadow-orange-500/20 hover:shadow-orange-500/40 transition-all"
          >
            {isAuthenticated ? 'Find Your First Gig' : 'Join EdgeGigs'}
            <ArrowRight className="h-5 w-5 ml-2" />
          </Button>
        </div>
      </section>
    </div>
  );
};

export default EdgeGigsHome;
