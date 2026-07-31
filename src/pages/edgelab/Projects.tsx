// src/pages/edgelab/Projects.tsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Code, Users, Award, Star, GitFork,
  ChevronRight, ArrowRight, Calendar, CheckCircle
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

const Projects = () => {
  const navigate = useNavigate();

  const projects = [
    {
      id: 1,
      title: 'Community WiFi Dashboard',
      description: 'A real-time dashboard for managing community WiFi networks and usage analytics.',
      tech: ['React', 'Node.js', 'WebSocket', 'MongoDB'],
      students: 4,
      status: 'In Progress',
      stars: 12,
      color: 'from-gold-500 to-amber-600'
    },
    {
      id: 2,
      title: 'Solar Energy Monitor',
      description: 'IoT-based solar panel monitoring system with real-time data visualization.',
      tech: ['Python', 'Arduino', 'React', 'Firebase'],
      students: 3,
      status: 'Completed',
      stars: 8,
      color: 'from-emerald-500 to-green-600'
    },
    {
      id: 3,
      title: 'Freelance Marketplace Platform',
      description: 'A decentralized platform connecting freelancers with clients across Africa.',
      tech: ['Next.js', 'TypeScript', 'Prisma', 'Stripe'],
      students: 5,
      status: 'In Progress',
      stars: 15,
      color: 'from-purple-500 to-pink-600'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-[#0A1929] to-slate-950 text-white">
      <Navbar />
      
      <div className="pt-32 pb-12 px-4">
        <div className="container mx-auto max-w-6xl">
          {/* Header */}
          <div className="text-center mb-12">
            <Badge className="mb-4 px-4 py-1 bg-gradient-to-r from-blue-500/20 to-cyan-600/20 border-blue-500/30 text-blue-300">
              <Code className="h-3 w-3 mr-2" />
              Student Projects
            </Badge>
            <h1 className="font-oswald-black text-4xl md:text-6xl font-black text-white uppercase tracking-tight">
              Real{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-500">
                Projects
              </span>
            </h1>
            <p className="text-xl text-slate-300/90 max-w-2xl mx-auto mt-4">
              See what our students are building — real solutions for real problems.
            </p>
          </div>

          {/* Project Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <div 
                key={project.id} 
                className="bg-slate-900/30 border border-slate-800 rounded-2xl p-6 hover:border-blue-500/30 transition group cursor-pointer"
                onClick={() => navigate(`/edgelab/projects/${project.id}`)}
              >
                <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${project.color} mb-4`}>
                  <Code className="h-6 w-6 text-white" />
                </div>
                <h3 className="font-oswald-black text-lg text-white uppercase group-hover:text-blue-400 transition">
                  {project.title}
                </h3>
                <p className="text-slate-400 text-sm mt-2">{project.description}</p>
                <div className="flex flex-wrap gap-2 mt-3">
                  {project.tech.map((tech) => (
                    <Badge key={tech} className="bg-slate-800 text-slate-300 text-[8px] uppercase">
                      {tech}
                    </Badge>
                  ))}
                </div>
                <div className="flex items-center gap-4 mt-4 pt-4 border-t border-slate-800 text-sm">
                  <span className="text-slate-400 flex items-center gap-1">
                    <Users className="h-4 w-4" /> {project.students}
                  </span>
                  <span className="text-slate-400 flex items-center gap-1">
                    <Star className="h-4 w-4" /> {project.stars}
                  </span>
                  <Badge className={project.status === 'Completed' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-amber-500/20 text-amber-400'}>
                    {project.status}
                  </Badge>
                </div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="text-center mt-12">
            <Button
              onClick={() => navigate('/signup')}
              className="bg-gradient-to-r from-blue-500 to-cyan-600 hover:from-blue-400 hover:to-cyan-500 text-white font-oswald-black h-12 px-8 text-lg uppercase"
            >
              Start Building with Us
              <ArrowRight className="h-5 w-5 ml-2" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Projects;