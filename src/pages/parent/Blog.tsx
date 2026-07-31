// src/pages/parent/Blog.tsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, Clock, User, ChevronRight, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

const Blog = () => {
  const navigate = useNavigate();

  const posts = [
    {
      id: 1,
      title: 'How EdgeLinks is Bridging the Digital Divide',
      excerpt: 'Reliable internet access is no longer a luxury. Here\'s how we\'re making it accessible to everyone.',
      date: 'July 15, 2026',
      author: 'Samuel Obos',
      readTime: '5 min read',
      brand: 'EdgeLinks',
      category: 'Connectivity'
    },
    {
      id: 2,
      title: 'The Future of Tech Education in Africa',
      excerpt: 'EdgeLab is training the next generation of African developers and innovators.',
      date: 'July 10, 2026',
      author: 'Samuel Obos',
      readTime: '4 min read',
      brand: 'EdgeLab',
      category: 'Education'
    },
    {
      id: 3,
      title: 'Powering Communities with Solar Energy',
      excerpt: 'EdgeWorks is bringing clean, renewable energy to underserved communities.',
      date: 'July 5, 2026',
      author: 'Samuel Obos',
      readTime: '6 min read',
      brand: 'EdgeWorks',
      category: 'Energy'
    },
    {
      id: 4,
      title: 'Democratizing Investment in Africa',
      excerpt: 'EdgeFunds is making it possible for everyone to invest in infrastructure development.',
      date: 'June 28, 2026',
      author: 'Samuel Obos',
      readTime: '5 min read',
      brand: 'EdgeFunds',
      category: 'Investment'
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-[#0A1929] to-slate-950 text-white">
      <Navbar />
      <div className="pt-32 pb-12 px-4">
        <div className="container mx-auto max-w-5xl">
          <div className="text-center mb-12">
            <Badge className="mb-4 px-4 py-1 bg-gradient-to-r from-gold-500/20 to-amber-600/20 border-gold-500/30 text-gold-300">
              Blog
            </Badge>
            <h1 className="font-oswald-black text-4xl md:text-6xl font-black text-white uppercase tracking-tight">
              Latest{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-amber-500">
                Updates
              </span>
            </h1>
            <p className="text-xl text-slate-300/90 max-w-2xl mx-auto mt-4">
              News, stories, and insights from across the Showball's Edge ecosystem.
            </p>
          </div>

          {/* Blog Posts */}
          <div className="space-y-6">
            {posts.map((post) => (
              <div 
                key={post.id} 
                className="bg-slate-900/30 border border-slate-800 rounded-2xl p-6 hover:border-gold-500/30 transition cursor-pointer group"
                onClick={() => navigate(`/blog/${post.id}`)}
              >
                <div className="flex flex-wrap items-center gap-3 mb-3">
                  <Badge className="bg-gold-500/20 text-gold-400 border-gold-500/30 text-[8px] uppercase">
                    {post.brand}
                  </Badge>
                  <Badge className="bg-slate-800 text-slate-400 text-[8px] uppercase">
                    {post.category}
                  </Badge>
                  <span className="text-xs text-slate-500 flex items-center gap-1">
                    <Calendar className="h-3 w-3" /> {post.date}
                  </span>
                  <span className="text-xs text-slate-500 flex items-center gap-1">
                    <Clock className="h-3 w-3" /> {post.readTime}
                  </span>
                </div>
                <h3 className="text-xl font-oswald-black text-white uppercase group-hover:text-gold-500 transition">
                  {post.title}
                </h3>
                <p className="text-slate-400 mt-2">{post.excerpt}</p>
                <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-800">
                  <span className="text-sm text-slate-500 flex items-center gap-2">
                    <User className="h-4 w-4" /> {post.author}
                  </span>
                  <span className="text-gold-500 font-bold uppercase text-sm group-hover:text-gold-400 transition flex items-center">
                    Read More
                    <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Load More */}
          <div className="text-center mt-8">
            <Button
              onClick={() => navigate('/blog')}
              variant="outline"
              className="border-slate-700 hover:border-gold-500 text-white hover:bg-gold-500/10"
            >
              Load More Posts
              <ChevronRight className="h-4 w-4 ml-2" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Blog;