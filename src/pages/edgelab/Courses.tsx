// src/pages/edgelab/Courses.tsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Search, TrendingUp, Wifi, Sun, Brain,
  DollarSign, Battery, Code, Globe, Server,
  Clock, Award, Users, ArrowRight, CheckCircle,
  BarChart3, Zap, Cpu, Smartphone, Palette, Film
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

const Courses = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('all');

  const courses = [
    {
      id: 'forex',
      name: 'Forex Trading Mastery',
      description: 'Learn currency trading, technical analysis, fundamental analysis, and risk management strategies.',
      icon: TrendingUp,
      level: 'Beginner - Advanced',
      duration: '8 Weeks',
      students: 45,
      rating: 4.8,
      category: 'Finance',
      color: 'from-emerald-500 to-green-600',
      modules: ['Technical Analysis', 'Fundamental Analysis', 'Risk Management', 'Trading Psychology']
    },
    {
      id: 'wifi',
      name: 'WiFi Hotspot Business',
      description: 'Set up and run a profitable WiFi hotspot business from scratch.',
      icon: Wifi,
      level: 'Beginner',
      duration: '6 Weeks',
      students: 32,
      rating: 4.6,
      category: 'Entrepreneurship',
      color: 'from-gold-500 to-amber-600',
      modules: ['Business Planning', 'Equipment Setup', 'Marketing', 'Operations']
    },
    {
      id: 'solar',
      name: 'Solar Installation & Battery Building',
      description: 'Hands-on training in solar panel installation, inverter setup, and lithium battery assembly.',
      icon: Sun,
      level: 'Beginner - Intermediate',
      duration: '10 Weeks',
      students: 28,
      rating: 4.7,
      category: 'Renewable Energy',
      color: 'from-orange-500 to-red-600',
      modules: ['Solar Panel Installation', 'Inverter Systems', 'Lithium Battery Building', 'Maintenance']
    },
    {
      id: 'web-dev',
      name: 'Web Development (AI Tech Skills)',
      description: 'Build modern websites and web applications using HTML, CSS, JavaScript, React, and AI tools.',
      icon: Globe,
      level: 'Beginner - Advanced',
      duration: '12 Weeks',
      students: 55,
      rating: 4.9,
      category: 'AI Tech Skills',
      color: 'from-blue-500 to-cyan-600',
      modules: ['HTML/CSS', 'JavaScript', 'React', 'AI-Powered Development']
    },
    {
      id: 'software-dev',
      name: 'Software Engineering (AI Tech Skills)',
      description: 'Master software development with Python, Java, C#, and AI-powered coding assistance.',
      icon: Code,
      level: 'Intermediate - Advanced',
      duration: '14 Weeks',
      students: 40,
      rating: 4.8,
      category: 'AI Tech Skills',
      color: 'from-purple-500 to-indigo-600',
      modules: ['Python', 'Java', 'Data Structures', 'AI-Assisted Programming']
    },
    {
      id: 'mobile-dev',
      name: 'Mobile App Development (AI Tech Skills)',
      description: 'Build cross-platform mobile apps with React Native, Flutter, and AI-powered development tools.',
      icon: Smartphone,
      level: 'Intermediate',
      duration: '10 Weeks',
      students: 35,
      rating: 4.7,
      category: 'AI Tech Skills',
      color: 'from-emerald-500 to-teal-600',
      modules: ['React Native', 'Flutter', 'Firebase', 'AI App Development']
    },
    {
      id: 'graphics',
      name: 'Graphics Design (AI Tech Skills)',
      description: 'Learn graphic design fundamentals, branding, UI/UX, and AI-powered design tools.',
      icon: Palette,
      level: 'Beginner - Intermediate',
      duration: '8 Weeks',
      students: 38,
      rating: 4.5,
      category: 'AI Tech Skills',
      color: 'from-pink-500 to-rose-600',
      modules: ['Design Fundamentals', 'Branding', 'UI/UX Design', 'AI Design Tools']
    },
    {
      id: 'animation',
      name: 'Animation & Motion Graphics (AI Tech Skills)',
      description: 'Create 2D/3D animations, motion graphics, and visual effects using AI-powered tools.',
      icon: Film,
      level: 'Intermediate',
      duration: '10 Weeks',
      students: 25,
      rating: 4.6,
      category: 'AI Tech Skills',
      color: 'from-amber-500 to-yellow-600',
      modules: ['2D Animation', '3D Animation', 'Motion Graphics', 'AI Animation Tools']
    }
  ];

  const categories = ['all', ...new Set(courses.map(c => c.category))];

  const filteredCourses = courses.filter(course => {
    const matchesSearch = course.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          course.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filter === 'all' || course.category === filter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-[#0A1929] to-slate-950 text-white">
      <Navbar />
      
      <div className="pt-32 pb-12 px-4">
        <div className="container mx-auto max-w-6xl">
          {/* Header */}
          <div className="text-center mb-8">
            <Badge className="mb-4 px-4 py-1 bg-gradient-to-r from-purple-500/20 to-pink-600/20 border-purple-500/30 text-purple-300">
              Our Courses
            </Badge>
            <h1 className="font-oswald-black text-4xl md:text-5xl font-black text-white uppercase tracking-tight">
              Explore Our{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">
                Programs
              </span>
            </h1>
            <p className="text-slate-300/90 max-w-2xl mx-auto mt-2">
              Choose from our practical, hands-on courses that build real skills.
            </p>
          </div>

          {/* Search & Filter */}
          <div className="flex flex-col md:flex-row gap-4 mb-8">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-500" />
              <Input
                type="text"
                placeholder="Search courses..."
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
                    ? 'bg-gradient-to-r from-purple-500 to-pink-600 text-white' 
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

          {/* Course Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCourses.map((course) => {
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
                  <p className="text-slate-400 text-sm mt-2 line-clamp-2">{course.description}</p>
                  <div className="flex flex-wrap items-center gap-3 mt-3 text-xs">
                    <Badge className="bg-slate-800 text-slate-400 text-[8px] uppercase">
                      {course.level}
                    </Badge>
                    <span className="text-slate-500 flex items-center gap-1">
                      <Clock className="h-3 w-3" /> {course.duration}
                    </span>
                    <span className="text-slate-500 flex items-center gap-1">
                      <Users className="h-3 w-3" /> {course.students}
                    </span>
                  </div>
                  <div className="mt-3">
                    <div className="flex flex-wrap gap-1">
                      {course.modules.slice(0, 2).map((module) => (
                        <Badge key={module} className="bg-slate-800/50 text-slate-500 text-[7px] uppercase">
                          {module}
                        </Badge>
                      ))}
                      {course.modules.length > 2 && (
                        <Badge className="bg-slate-800/50 text-slate-500 text-[7px] uppercase">
                          +{course.modules.length - 2} more
                        </Badge>
                      )}
                    </div>
                  </div>
                  <div className="mt-4 pt-4 border-t border-slate-800 flex items-center justify-between">
                    <span className="text-gold-500 font-bold text-sm">★ {course.rating}</span>
                    <span className="text-purple-400 font-bold uppercase text-sm group-hover:text-purple-300 transition flex items-center">
                      Enroll
                      <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {filteredCourses.length === 0 && (
            <div className="text-center py-12">
              <p className="text-slate-400">No courses found matching your search.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Courses;