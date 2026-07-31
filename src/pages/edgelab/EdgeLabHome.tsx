// src/pages/edgelab/EdgeLabHome.tsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
// Add Clock to imports
import {
  GraduationCap, TrendingUp, Wifi, Sun,
  Code, Users, Award, Rocket, ChevronRight,
  ArrowRight, Target, Heart, Zap, CheckCircle,
  Brain, Cpu, Globe, DollarSign, Battery,
  Clock  // ← ADD THIS
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

const EdgeLabHome = () => {
  const navigate = useNavigate();

  const courses = [
    {
      id: 'forex',
      name: 'Forex Trading',
      icon: TrendingUp,
      color: 'from-emerald-500 to-green-600',
      description: 'Master currency trading, technical analysis, and risk management.',
      duration: '8 Weeks',
      level: 'Beginner - Advanced'
    },
    {
      id: 'wifi',
      name: 'WiFi Hotspot Business',
      icon: Wifi,
      color: 'from-gold-500 to-amber-600',
      description: 'Learn to set up and run a profitable WiFi hotspot business.',
      duration: '6 Weeks',
      level: 'Beginner'
    },
    {
      id: 'solar',
      name: 'Solar Installation & Battery Building',
      icon: Sun,
      color: 'from-orange-500 to-red-600',
      description: 'Hands-on training in solar panel installation and lithium battery assembly.',
      duration: '10 Weeks',
      level: 'Beginner - Intermediate'
    },
    {
      id: 'ai-tech',
      name: 'AI Tech Skills',
      icon: Brain,
      color: 'from-purple-500 to-pink-600',
      description: 'Web, software, mobile dev, programming, graphics, and animation.',
      duration: '12 Weeks',
      level: 'Beginner - Advanced'
    }
  ];

  const features = [
    {
      icon: Users,
      title: 'Expert Instructors',
      description: 'Learn from industry professionals with years of experience.',
      color: 'from-blue-500 to-cyan-600'
    },
    {
      icon: Rocket,
      title: 'Hands-On Training',
      description: 'Practical, project-based learning that builds real skills.',
      color: 'from-purple-500 to-pink-600'
    },
    {
      icon: Award,
      title: 'Industry Certifications',
      description: 'Earn recognized certifications to boost your career.',
      color: 'from-gold-500 to-amber-600'
    },
    {
      icon: Users,
      title: 'Community Support',
      description: 'Join a network of learners, mentors, and industry professionals.',
      color: 'from-emerald-500 to-green-600'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-[#0A1929] to-slate-950 text-white">
      <Navbar />

      {/* HERO SECTION */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-6 px-4 py-2 bg-gradient-to-r from-purple-500/20 to-pink-600/20 border-purple-500/30 text-purple-300">
              <GraduationCap className="h-3 w-3 mr-2" />
              Tech & Skills Academy
            </Badge>

            <h1 className="font-oswald-black text-4xl sm:text-5xl md:text-6xl font-black mb-4 uppercase tracking-tight leading-tight">
              Learn Skills That{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">
                Pay the Bills
              </span>
            </h1>

            <p className="text-lg md:text-xl text-slate-300/90 mb-6 max-w-2xl mx-auto leading-relaxed">
              EdgeLab offers practical, hands-on training in Forex Trading, WiFi Hotspot Business,
              Solar Installation, Battery Building, and AI Tech Skills.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 mb-8">
              <Button
                onClick={() => navigate('/edgelab/courses')}
                className="bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-400 hover:to-pink-500 text-white font-oswald-black h-14 px-10 text-lg uppercase shadow-xl shadow-purple-500/20 hover:shadow-purple-500/40 transition-all"
              >
                Explore Courses
                <ArrowRight className="h-5 w-5 ml-2" />
              </Button>
              <Button
                onClick={() => navigate('/edgelab/bootcamps')}
                variant="outline"
                className="border-slate-700 hover:border-purple-500 hover:bg-purple-500/10 text-white h-14 px-10 text-lg uppercase transition-all"
              >
                View Programs
                <ChevronRight className="h-5 w-5 ml-2" />
              </Button>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-slate-400">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-emerald-400" />
                <span>4 Practical Courses</span>
              </div>
              <div className="hidden sm:block w-px h-6 bg-slate-700" />
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-emerald-400" />
                <span>Hands-On Training</span>
              </div>
              <div className="hidden sm:block w-px h-6 bg-slate-700" />
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-emerald-400" />
                <span>Industry Certifications</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-20 bg-slate-900/30 border-y border-slate-800">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-oswald-black text-3xl md:text-4xl font-black text-white uppercase">
              Why <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">EdgeLab</span>?
            </h2>
            <p className="text-slate-300/90 max-w-2xl mx-auto mt-2">
              We teach skills that create real opportunities.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div key={feature.title} className="bg-slate-900/30 border border-slate-800 rounded-2xl p-6 text-center hover:border-purple-500/30 transition group">
                  <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${feature.color} mb-4`}>
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="font-oswald-black text-lg text-white uppercase">{feature.title}</h3>
                  <p className="text-slate-400 text-sm mt-2">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* COURSES PREVIEW */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge className="mb-4 px-4 py-1 bg-gradient-to-r from-purple-500/20 to-pink-600/20 border-purple-500/30 text-purple-300">
              Our Programs
            </Badge>
            <h2 className="font-oswald-black text-3xl md:text-4xl font-black text-white uppercase">
              What We{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">
                Teach
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {courses.map((course) => {
              const Icon = course.icon;
              return (
                <div
                  key={course.id}
                  className="bg-slate-900/30 border border-slate-800 rounded-2xl p-6 hover:border-purple-500/30 transition group cursor-pointer"
                  onClick={() => navigate(`/edgelab/courses/${course.id}`)}
                >
                  <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${course.color} mb-4`}>
                    <Icon className="h-7 w-7 text-white" />
                  </div>
                  <h3 className="font-oswald-black text-lg text-white uppercase group-hover:text-purple-400 transition">
                    {course.name}
                  </h3>
                  <p className="text-slate-400 text-sm mt-2">{course.description}</p>
                  <div className="flex items-center gap-3 mt-3 text-xs text-slate-500">
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" /> {course.duration}
                    </span>
                    <span className="flex items-center gap-1">
                      <Award className="h-3 w-3" /> {course.level}
                    </span>
                  </div>
                  <div className="mt-4 flex items-center text-purple-400 font-bold uppercase text-sm group-hover:text-purple-300 transition">
                    Learn More
                    <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-8">
            <Button
              onClick={() => navigate('/edgelab/courses')}
              variant="outline"
              className="border-slate-700 hover:border-purple-500 text-white hover:bg-purple-500/10"
            >
              View All Courses
              <ChevronRight className="h-4 w-4 ml-2" />
            </Button>
          </div>
        </div>
      </section>

      {/* MISSION & VISION */}
      <section className="py-20 bg-gradient-to-b from-purple-950/20 to-slate-950/50 border-y border-purple-500/10">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-slate-900/30 border border-purple-500/20 rounded-2xl p-8 text-center">
                <div className="inline-flex p-4 rounded-full bg-purple-500/20 mb-4">
                  <Target className="h-8 w-8 text-purple-400" />
                </div>
                <h3 className="font-oswald-black text-xl text-white uppercase mb-3">Our Mission</h3>
                <p className="text-slate-300 text-sm leading-relaxed">
                  To equip individuals with practical, income-generating skills that create
                  opportunities and build financial independence.
                </p>
              </div>
              <div className="bg-slate-900/30 border border-pink-500/20 rounded-2xl p-8 text-center">
                <div className="inline-flex p-4 rounded-full bg-pink-500/20 mb-4">
                  <Heart className="h-8 w-8 text-pink-400" />
                </div>
                <h3 className="font-oswald-black text-xl text-white uppercase mb-3">Our Vision</h3>
                <p className="text-slate-300 text-sm leading-relaxed">
                  A world where anyone can learn valuable skills and build a sustainable
                  livelihood, regardless of their background.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-purple-900/20 via-pink-900/20 to-purple-900/20 border-y border-purple-500/20">
        <div className="container mx-auto px-4 text-center">
          <Badge className="mb-4 px-4 py-1 bg-gradient-to-r from-purple-500/20 to-pink-600/20 border-purple-500/30 text-purple-300">
            <Zap className="h-3 w-3 mr-2" />
            Start Learning
          </Badge>
          <h2 className="font-oswald-black text-3xl md:text-4xl font-black text-white uppercase mb-4">
            Ready to Build Your{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">
              Future?
            </span>
          </h2>
          <p className="text-slate-300/90 max-w-2xl mx-auto mb-8">
            Join EdgeLab today and start learning skills that create real opportunities.
          </p>
          <Button
            onClick={() => navigate('/signup')}
            className="bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-400 hover:to-pink-500 text-white font-oswald-black h-14 px-12 text-lg uppercase shadow-xl shadow-purple-500/20 hover:shadow-purple-500/40 transition-all"
          >
            Get Started
            <ArrowRight className="h-5 w-5 ml-2" />
          </Button>
        </div>
      </section>
    </div>
  );
};

export default EdgeLabHome;
