import React from 'react';
import { useNavigate } from 'react-router-dom';
import { HelpCircle, MessageSquare, Phone, Mail, FileText, Users, Wifi, Building2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

const faqs = [
    {
        question: 'How does EdgeLinks work?',
        answer: 'EdgeLinks connects students in the same building to collectively campaign for high-speed fiber internet. Once enough residents sign up, we handle professional installation at no upfront cost.',
        icon: Wifi
    },
    {
        question: 'Is there any upfront cost?',
        answer: 'No, there are zero upfront costs. You only pay for the service once installation is complete and the internet is live in your building.',
        icon: FileText
    },
    {
        question: 'How long does installation take?',
        answer: 'Installation typically takes 2-4 weeks after reaching the target number of verified signups in your hostel.',
        icon: Building2
    },
    {
        question: 'Can I invite my roommates?',
        answer: 'Yes! The more residents who join, the faster we reach our target. Use the invite link from your hostel dashboard.',
        icon: Users
    },
    {
        question: 'What if my hostel doesn\'t reach the target?',
        answer: 'Your campaign remains active until the target is met. We\'ll help promote it and you can keep inviting more residents.',
        icon: HelpCircle
    },
    {
        question: 'How do I contact support?',
        answer: 'You can reach us via email at support@edgelinks.com, WhatsApp at +234-XXX-XXXX, or submit a ticket through the support page.',
        icon: MessageSquare
    }
];

export default function HelpCenterPage() {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-gradient-to-b from-slate-950 to-[#0A1929] text-white pt-24 pb-12 px-4">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <div className="text-center mb-12">
                    <div className="flex items-center justify-center gap-3 mb-4">
                        <div className="p-3 rounded-lg bg-gradient-to-r from-gold-500/20 to-gold-600/20">
                            <HelpCircle className="h-8 w-8 text-gold-500" />
                        </div>
                        <h1 className="text-4xl md:text-5xl font-bold text-white">Help Center</h1>
                    </div>
                    <p className="text-slate-300/90 text-lg max-w-2xl mx-auto">
                        Find answers to frequently asked questions and get support for your EdgeLinks experience
                    </p>
                </div>

                {/* Contact Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                    <Card className="bg-gradient-to-br from-slate-900/50 to-slate-950/50 border border-slate-800 hover:border-blue-500/30 transition-colors">
                        <CardContent className="p-6 text-center">
                            <div className="p-3 rounded-full bg-gradient-to-r from-blue-500/10 to-blue-600/10 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                                <MessageSquare className="h-8 w-8 text-blue-400" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-2">Live Chat</h3>
                            <p className="text-gray-400 mb-4">Chat with our support team in real-time</p>
                            <Button
                                onClick={() => window.open('https://wa.me/234XXXXXXXXXX', '_blank')}
                                className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-400 hover:to-blue-500 text-white"
                            >
                                Start Chat
                            </Button>
                        </CardContent>
                    </Card>

                    <Card className="bg-gradient-to-br from-slate-900/50 to-slate-950/50 border border-slate-800 hover:border-green-500/30 transition-colors">
                        <CardContent className="p-6 text-center">
                            <div className="p-3 rounded-full bg-gradient-to-r from-green-500/10 to-green-600/10 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                                <Phone className="h-8 w-8 text-green-400" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-2">Phone Support</h3>
                            <p className="text-gray-400 mb-4">Call us directly for immediate assistance</p>
                            <p className="text-gold-500 font-bold text-lg mb-4">+234-XXX-XXXX</p>
                            <Button
                                variant="outline"
                                className="border-green-500/30 text-green-400 hover:bg-green-500/10"
                                onClick={() => window.open('tel:+234XXXXXXXXXX')}
                            >
                                Call Now
                            </Button>
                        </CardContent>
                    </Card>

                    <Card className="bg-gradient-to-br from-slate-900/50 to-slate-950/50 border border-slate-800 hover:border-purple-500/30 transition-colors">
                        <CardContent className="p-6 text-center">
                            <div className="p-3 rounded-full bg-gradient-to-r from-purple-500/10 to-purple-600/10 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                                <Mail className="h-8 w-8 text-purple-400" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-2">Email Support</h3>
                            <p className="text-gray-400 mb-4">Send us an email and we'll respond within 24 hours</p>
                            <p className="text-gold-500 font-bold text-lg mb-4">support@edgelinks.com</p>
                            <Button
                                variant="outline"
                                className="border-purple-500/30 text-purple-400 hover:bg-purple-500/10"
                                onClick={() => window.open('mailto:support@edgelinks.com')}
                            >
                                Send Email
                            </Button>
                        </CardContent>
                    </Card>
                </div>

                {/* FAQ Section */}
                <div className="mb-12">
                    <h2 className="text-3xl font-bold text-white mb-8 text-center">Frequently Asked Questions</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {faqs.map((faq, index) => {
                            const Icon = faq.icon;
                            return (
                                <Card key={index} className="bg-gradient-to-br from-slate-900/50 to-slate-950/50 border border-slate-800 hover:border-gold-500/30 transition-colors">
                                    <CardContent className="p-6">
                                        <div className="flex items-start gap-4">
                                            <div className="p-3 rounded-lg bg-gradient-to-r from-gold-500/10 to-gold-600/10">
                                                <Icon className="h-5 w-5 text-gold-500" />
                                            </div>
                                            <div>
                                                <h3 className="text-lg font-bold text-white mb-2">{faq.question}</h3>
                                                <p className="text-gray-300">{faq.answer}</p>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            );
                        })}
                    </div>
                </div>

                {/* Quick Ticket Form */}
                <Card className="bg-gradient-to-br from-slate-900/50 to-slate-950/50 border border-slate-800">
                    <CardHeader>
                        <CardTitle className="text-white flex items-center gap-2">
                            <MessageSquare className="h-5 w-5 text-gold-500" />
                            Quick Support Ticket
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-2">Subject</label>
                                <Input
                                    placeholder="What do you need help with?"
                                    className="bg-slate-800 border-slate-700 text-white"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-2">Message</label>
                                <Textarea
                                    placeholder="Describe your issue in detail..."
                                    className="bg-slate-800 border-slate-700 text-white min-h-[120px]"
                                />
                            </div>
                            <div className="flex justify-end gap-4">
                                <Button
                                    onClick={() => navigate('/dashboard')}
                                    variant="outline"
                                    className="border-slate-700 text-gray-400 hover:text-white hover:bg-slate-800/50"
                                >
                                    Cancel
                                </Button>
                                <Button
                                    onClick={() => navigate('/support/ticket')}
                                    className="bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-slate-900 font-bold"
                                >
                                    Submit Ticket
                                </Button>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}