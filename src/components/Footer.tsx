import React from 'react';
import { Link } from 'react-router-dom';
import {
  Building2, Mail, Phone, Twitter, Youtube,
  Wifi, GraduationCap, Sun, TrendingUp, Briefcase
} from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-slate-950 border-t border-slate-800 pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 mb-12">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="p-2 rounded-xl bg-gradient-to-r from-gold-500 to-amber-600">
                <Building2 className="h-6 w-6 text-slate-950" />
              </div>
              <span className="font-black text-2xl tracking-tighter uppercase text-white">
                Showball's <span className="text-gold-500">Edge</span>
              </span>
            </div>
            <p className="text-gray-300 text-base leading-relaxed mb-4 max-w-md">
              Empowering communities through innovation. 5 brands, one mission.
            </p>
            <div className="grid grid-cols-2 gap-2 mb-4 max-w-sm">
              <div className="flex items-center gap-2 text-xs text-gray-500"><Wifi className="w-4 h-4 text-gold-500" /><span>EdgeLinks</span></div>
              <div className="flex items-center gap-2 text-xs text-gray-500"><GraduationCap className="w-4 h-4 text-blue-500" /><span>EdgeLab</span></div>
              <div className="flex items-center gap-2 text-xs text-gray-500"><Sun className="w-4 h-4 text-emerald-500" /><span>EdgeWorks</span></div>
              <div className="flex items-center gap-2 text-xs text-gray-500"><TrendingUp className="w-4 h-4 text-purple-500" /><span>EdgeFunds</span></div>
              <div className="flex items-center gap-2 text-xs text-gray-500"><Briefcase className="w-4 h-4 text-orange-500" /><span>EdgeGigs</span></div>
            </div>
            <div className="flex items-center gap-4">
              <a href="https://twitter.com/showballsedgetech" target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg bg-slate-900 hover:bg-gold-500/20 border border-slate-800 transition-colors">
                <Twitter className="h-5 w-5 text-gray-400 hover:text-gold-500" />
              </a>
              <a href="https://youtube.com/@showballsedgetech" target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg bg-slate-900 hover:bg-gold-500/20 border border-slate-800 transition-colors">
                <Youtube className="h-5 w-5 text-gray-400 hover:text-gold-500" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-bold uppercase text-sm tracking-wider mb-4 flex items-center gap-2"><Wifi className="w-4 h-4 text-gold-500" /> EdgeLinks</h3>
            <ul className="space-y-3">
              <li><Link to="/edgelinks">Overview</Link></li>
              <li><Link to="/edgelinks/for-residents">For Residents</Link></li>
              <li><Link to="/edgelinks/for-landlords">For Landlords</Link></li>
              <li><Link to="/edgelinks/pricing">Pricing</Link></li>
              <li><Link to="/edgelinks/voucher" className="text-gold-500 font-bold">Buy Voucher</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-white font-bold uppercase text-sm tracking-wider mb-4 flex items-center gap-2"><GraduationCap className="w-4 h-4 text-blue-500" /> EdgeLab</h3>
            <ul className="space-y-3">
              <li><Link to="/edgelab">Overview</Link></li>
              <li><Link to="/edgelab/courses">Courses</Link></li>
              <li><Link to="/edgelab/bootcamps">Bootcamps</Link></li>
              <li><Link to="/edgelab/community">Community</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-white font-bold uppercase text-sm tracking-wider mb-4 flex items-center gap-2"><Sun className="w-4 h-4 text-emerald-500" /> EdgeWorks</h3>
            <ul className="space-y-3">
              <li><Link to="/edgeworks">Overview</Link></li>
              <li><Link to="/edgeworks/solar">Solar Solutions</Link></li>
              <li><Link to="/edgeworks/inverters">Inverters</Link></li>
              <li><Link to="/edgeworks/installations">Installations</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-white font-bold uppercase text-sm tracking-wider mb-4 flex items-center gap-2"><TrendingUp className="w-4 h-4 text-purple-500" /> EdgeFunds</h3>
            <ul className="space-y-3">
              <li><Link to="/edgefunds">Overview</Link></li>
              <li><Link to="/edgefunds/plans">Investment Plans</Link></li>
              <li><Link to="/edgefunds/calculator">Calculator</Link></li>
              <li><Link to="/edgefunds/partner-network">Partner Network</Link></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 mt-8 border-t border-slate-800">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex flex-wrap items-center gap-6 text-base text-gray-500">
              <Link to="/about">About</Link><Link to="/story">Our Story</Link><Link to="/impact">Impact</Link>
              <Link to="/blog">Blog</Link><Link to="/contact">Contact</Link>
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-4 text-base text-gray-500">
              <div className="flex items-center gap-2"><Mail className="h-5 w-5" /><a href="mailto:info@showballsedge.com">info@showballsedge.com</a></div>
              <div className="flex items-center gap-2"><Phone className="h-5 w-5" /><a href="tel:+2348103141322">+234 810 314 1322</a></div>
            </div>
          </div>
          <p className="mt-6 text-center text-sm text-gray-600">© {new Date().getFullYear()} Showball's Edge. All rights reserved. Built in Lagos, Nigeria.</p>
        </div>
      </div>
    </footer>
  );
};
