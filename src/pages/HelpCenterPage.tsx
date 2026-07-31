import React from 'react';
import { useNavigate } from 'react-router-dom';
import { HelpCircle, MessageSquare, Phone, Mail, FileText, Users, Wifi, Building2, ChevronRight } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { SupportForm } from '@/features/support/components/SupportForm';
import { Navbar } from '@/components/Navbar';

const faqs = [
    { question: 'How does EdgeLinks work?', answer: 'EdgeLinks connects residents to collectively campaign for high-speed UNLIMITED internet.', icon: Wifi },
    { question: 'Is there any upfront cost?', answer: 'No upfront costs for equipment. You only pay for your subscription.', icon: FileText },
    { question: 'How long does installation take?', answer: 'Typically 1-2 weeks after reaching the target signups.', icon: Building2 },
    { question: 'Can I invite roommates?', answer: 'Yes! Use your invite link to reach targets faster.', icon: Users }
];

export default function HelpCenterPage() {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-gradient-to-b from-slate-950 to-[#0A1929] text-white">
            <Navbar />
            <main className="max-w-6xl mx-auto pt-32 pb-20 px-4 space-y-20">

                {/* HERO */}
                <div className="text-center space-y-4">
                    <div className="p-4 rounded-3xl bg-gold-500/10 border border-gold-500/20 w-fit mx-auto">
                        <HelpCircle className="h-10 w-10 text-gold-500" />
                    </div>
                    <h1 className="text-5xl font-black uppercase tracking-tighter">Help Center</h1>
                    <p className="text-slate-400 max-w-xl mx-auto uppercase text-xs font-bold tracking-widest">Support Operations & Documentation</p>
                </div>

                {/* CONTACT CHANNELS */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {[
                        { title: 'Live Chat', desc: 'Real-time WhatsApp support', icon: MessageSquare, action: 'Start Chat', link: 'https://wa.me/2348103141322', color: 'blue' },
                        { title: 'Phone Support', desc: '+234 810 314 1322', icon: Phone, action: 'Call Now', link: 'tel:+2348103141322', color: 'green' },
                        { title: 'Email Support', desc: 'Response within 24 hours', icon: Mail, action: 'Send Email', link: 'mailto:support@edgelinks.io', color: 'purple' }
                    ].map((c, i) => (
                        <Card key={i} className="bg-slate-900/40 border-slate-800 hover:border-gold-500/30 transition-all">
                            <CardContent className="p-8 text-center space-y-4">
                                <div className={`p-4 rounded-full bg-${c.color}-500/10 w-16 h-16 mx-auto flex items-center justify-center`}>
                                    <c.icon className={`h-8 w-8 text-${c.color}-400`} />
                                </div>
                                <h3 className="text-xl font-bold uppercase">{c.title}</h3>
                                <p className="text-xs text-slate-500">{c.desc}</p>
                                <Button onClick={() => window.open(c.link)} variant="outline" className="w-full border-slate-800 uppercase font-black text-[10px]">{c.action}</Button>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                {/* FAQ GRID */}
                <div className="space-y-10">
                    <h2 className="text-2xl font-black uppercase text-center tracking-widest">Common Questions</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {faqs.map((faq, i) => (
                            <Card key={i} className="bg-slate-900/20 border-slate-800">
                                <CardContent className="p-6 flex gap-6">
                                    <div className="p-3 rounded-xl bg-gold-500/10 h-fit"><faq.icon className="w-5 h-5 text-gold-500" /></div>
                                    <div>
                                        <h4 className="font-bold text-white uppercase text-sm mb-2">{faq.question}</h4>
                                        <p className="text-xs text-slate-500 leading-relaxed">{faq.answer}</p>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>

                {/* FORM INJECTION */}
                <div className="pt-20 border-t border-slate-900">
                    <div className="max-w-3xl mx-auto">
                        <SupportForm />
                    </div>
                </div>

            </main>
        </div>
    );
}