// src/pages/parent/Contact.tsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Phone, MapPin, MessageSquare, Send, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { useToast } from '@/hooks/use-toast';

const Contact = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    toast({
      title: 'Message Sent!',
      description: 'We\'ll get back to you within 24 hours.',
      variant: 'success'
    });
    setTimeout(() => setSubmitted(false), 3000);
  };

  const contactInfo = [
    { icon: Mail, label: 'Email', value: 'info@showballsedge.com', href: 'mailto:info@showballsedge.com' },
    { icon: Phone, label: 'Phone', value: '+234 810 314 1322', href: 'tel:+2348103141322' },
    { icon: MapPin, label: 'Location', value: 'Lagos, Nigeria', href: '#' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-[#0A1929] to-slate-950 text-white">
      <Navbar />
      <div className="pt-32 pb-12 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <Badge className="mb-4 px-4 py-1 bg-gradient-to-r from-gold-500/20 to-amber-600/20 border-gold-500/30 text-gold-300">
              Get in Touch
            </Badge>
            <h1 className="font-oswald-black text-4xl md:text-6xl font-black text-white uppercase tracking-tight">
              Contact{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-amber-500">
                Us
              </span>
            </h1>
            <p className="text-xl text-slate-300/90 max-w-2xl mx-auto mt-4">
              Have questions about any of our 5 brands? We're here to help.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Contact Form */}
            <div className="bg-slate-900/30 border border-slate-800 rounded-2xl p-8">
              <h3 className="font-oswald-black text-xl text-white uppercase mb-4">Send a Message</h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-slate-400 uppercase tracking-wider mb-2">Full Name</label>
                    <Input 
                      type="text" 
                      placeholder="Your name" 
                      className="bg-slate-900/50 border-slate-700 text-white"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-slate-400 uppercase tracking-wider mb-2">Email</label>
                    <Input 
                      type="email" 
                      placeholder="you@example.com" 
                      className="bg-slate-900/50 border-slate-700 text-white"
                      required
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm text-slate-400 uppercase tracking-wider mb-2">Subject</label>
                  <Input 
                    type="text" 
                    placeholder="What's this about?" 
                    className="bg-slate-900/50 border-slate-700 text-white"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm text-slate-400 uppercase tracking-wider mb-2">Message</label>
                  <Textarea 
                    placeholder="Tell us how we can help..." 
                    className="bg-slate-900/50 border-slate-700 text-white min-h-[150px]"
                    required
                  />
                </div>
                <Button 
                  type="submit"
                  className="w-full bg-gradient-to-r from-gold-500 to-amber-600 hover:from-gold-400 hover:to-amber-500 text-slate-950 font-oswald-black uppercase"
                  disabled={submitted}
                >
                  {submitted ? (
                    <>
                      <CheckCircle className="h-5 w-5 mr-2" />
                      Sent Successfully
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send className="h-5 w-5 ml-2" />
                    </>
                  )}
                </Button>
              </form>
            </div>

            {/* Contact Info */}
            <div>
              <div className="bg-slate-900/30 border border-slate-800 rounded-2xl p-8 mb-6">
                <h3 className="font-oswald-black text-xl text-white uppercase mb-4">Contact Information</h3>
                <div className="space-y-4">
                  {contactInfo.map((item) => {
                    const Icon = item.icon;
                    return (
                      <a 
                        key={item.label} 
                        href={item.href}
                        className="flex items-center gap-4 p-3 bg-slate-800/30 rounded-xl hover:bg-slate-800/50 transition group"
                      >
                        <div className="p-2 rounded-lg bg-gold-500/10 group-hover:bg-gold-500/20 transition">
                          <Icon className="h-5 w-5 text-gold-500" />
                        </div>
                        <div>
                          <p className="text-xs text-slate-400 uppercase tracking-wider">{item.label}</p>
                          <p className="text-white font-bold">{item.value}</p>
                        </div>
                      </a>
                    );
                  })}
                </div>
              </div>

              {/* Quick Links to Brands */}
              <div className="bg-slate-900/30 border border-slate-800 rounded-2xl p-8">
                <h4 className="font-oswald-black text-white uppercase text-sm mb-4">Our Brands</h4>
                <div className="grid grid-cols-2 gap-2">
                  {['EdgeLinks', 'EdgeLab', 'EdgeWorks', 'EdgeFunds', 'EdgeGigs'].map((brand) => (
                    <button
                      key={brand}
                      onClick={() => navigate(`/${brand.toLowerCase()}`)}
                      className="text-left text-sm text-slate-400 hover:text-gold-500 transition"
                    >
                      {brand}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;