import React from 'react';
import { Navbar } from "@/components/Navbar";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import {
    Target,
    Eye,
    Sparkles,
    Scale,
    Handshake,
    Lightbulb,
    Globe,
    Zap,
    Shield,
    Users,
    Rocket,
    Award
} from "lucide-react";

export default function About() {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-gradient-to-b from-slate-950 via-[#0A1929] to-slate-950 text-white overflow-hidden">
            <Navbar />

            {/* Background Decorative Elements */}
            <div className="fixed inset-0 pointer-events-none">
                <div className="absolute top-1/4 -left-32 w-96 h-96 bg-gold-500/5 rounded-full blur-[120px]" />
                <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-sky-500/5 rounded-full blur-[120px]" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gold-500/3 rounded-full blur-[150px]" />
            </div>

            <main className="relative pt-24 pb-32">
                <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-6xl">
                    {/* HERO SECTION */}
                    <div className="text-center mb-32 animate-in fade-in slide-in-from-bottom-6 duration-1000">
                        <div className="flex justify-center mb-12">
                            <Badge className="bg-gradient-to-r from-gold-500 to-gold-400 text-slate-900 font-black uppercase tracking-[0.2em] px-8 py-3 border-none shadow-lg hover:shadow-gold-500/30 transition-shadow duration-300">
                                About EdgeLinks
                            </Badge>
                        </div>

                        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-10 leading-tight">
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 via-gold-500 to-gold-300">
                                Redefining
                            </span>
                            <br />
                            <span className="text-white">
                                Campus Connectivity
                            </span>
                        </h1>

                        <div className="max-w-3xl mx-auto mt-16">
                            <p className="text-2xl md:text-3xl text-sky-300 font-semibold leading-relaxed px-6 py-8 border border-gold-500/30 rounded-3xl bg-gradient-to-b from-slate-900/50 to-transparent backdrop-blur-sm">
                                "We're not just providing internet: we're building communities, enabling dreams, and creating opportunities where they matter most."
                            </p>
                        </div>
                    </div>

                    {/* MISSION & VISION CARDS */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-40">
                        {/* Mission Card */}
                        <div className="flex flex-col items-center text-center">
                            <div className="mb-10 p-5 bg-gradient-to-br from-gold-500 to-gold-600 rounded-2xl shadow-xl shadow-gold-500/20">
                                <Target className="w-16 h-16 text-slate-900" />
                            </div>

                            <Card className="w-full bg-gradient-to-b from-slate-900/80 to-slate-950/80 border border-slate-800 rounded-3xl p-10 shadow-2xl">
                                <CardContent className="p-0 space-y-8">
                                    <h2 className="text-4xl font-black text-white">
                                        Our Mission
                                    </h2>
                                    <div className="h-1 w-20 bg-gradient-to-r from-gold-500 to-transparent rounded-full mx-auto" />
                                    <p className="text-lg text-slate-300 leading-relaxed">
                                        We're solving the internet problem where it hurts the most: student hostels and educational communities. By focusing on specific locations, we deliver
                                        <span className="text-gold-400 font-semibold"> reliable, high-speed connectivity</span> that actually works when you need it. We're here to ensure that where you live doesn't limit what you can achieve.
                                    </p>
                                </CardContent>
                            </Card>
                        </div>

                        {/* Vision Card */}
                        <div className="flex flex-col items-center text-center">
                            <div className="mb-10 p-5 bg-gradient-to-br from-sky-400 to-sky-500 rounded-2xl shadow-xl shadow-sky-500/20">
                                <Lightbulb className="w-16 h-16 text-slate-900" />
                            </div>

                            <Card className="w-full bg-gradient-to-b from-slate-900/80 to-slate-950/80 border border-slate-800 rounded-3xl p-10 shadow-2xl">
                                <CardContent className="p-0 space-y-8">
                                    <h2 className="text-4xl font-black text-white">
                                        Our Vision
                                    </h2>
                                    <div className="h-1 w-20 bg-gradient-to-r from-sky-400 to-transparent rounded-full mx-auto" />
                                    <p className="text-lg text-slate-300 leading-relaxed">
                                        Imagine a future where every student has access to the same opportunities, regardless of their physical location. We're building that future: starting with campuses, expanding to communities, and eventually creating
                                        <span className="text-gold-400 font-semibold"> nationwide networks that empower innovation and growth</span> for everyone.
                                    </p>
                                </CardContent>
                            </Card>
                        </div>
                    </div>

                    {/* THE PROBLEM WE SOLVE */}
                    <div className="text-center mb-40">
                        <div className="inline-flex items-center gap-4 mb-16">
                            <div className="w-12 h-1 bg-gradient-to-r from-transparent via-gold-500 to-transparent rounded-full" />
                            <h2 className="text-5xl font-black text-white">
                                The Challenge
                            </h2>
                            <div className="w-12 h-1 bg-gradient-to-r from-transparent via-gold-500 to-transparent rounded-full" />
                        </div>

                        <div className="max-w-4xl mx-auto space-y-12">
                            <div className="bg-gradient-to-br from-slate-900/50 to-slate-950/50 border border-slate-800 rounded-3xl p-10">
                                <p className="text-xl text-slate-300 leading-relaxed">
                                    Traditional ISPs treat student housing as an afterthought. They promise high-speed internet but deliver inconsistent connections during peak hours: exactly when students need them most for classes, projects, and opportunities.
                                </p>
                            </div>

                            <div className="relative">
                                <div className="absolute inset-0 bg-gradient-to-r from-gold-500/10 to-sky-500/10 blur-xl rounded-3xl" />
                                <div className="relative bg-gradient-to-r from-gold-500/20 to-sky-500/20 border border-gold-500/30 rounded-3xl p-10">
                                    <p className="text-2xl text-white font-bold leading-relaxed">
                                        We're different. We focus exclusively on educational communities, ensuring that your internet works when it matters most: during exams, project deadlines, and virtual interviews.
                                    </p>
                                </div>
                            </div>

                            <div className="bg-gradient-to-br from-slate-900/50 to-slate-950/50 border border-slate-800 rounded-3xl p-10">
                                <p className="text-xl text-slate-300 leading-relaxed">
                                    Our model brings together students, property owners, and investors to create sustainable networks that grow with the community. Everyone wins: better connectivity, better opportunities, better outcomes.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* OUR APPROACH - THREE PILLARS */}
                    <div className="mb-40">
                        <div className="text-center mb-20">
                            <h2 className="text-5xl font-black text-white mb-6">
                                How We Do It
                            </h2>
                            <p className="text-xl text-sky-300 max-w-2xl mx-auto">
                                Our three-pillar approach ensures quality, reliability, and community focus
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {[
                                {
                                    icon: Shield,
                                    title: "Premium Infrastructure",
                                    description: "We invest in top-tier hardware and network architecture designed specifically for high-density environments like student hostels.",
                                    color: "from-gold-500 to-gold-600",
                                    iconBg: "bg-gradient-to-br from-gold-500 to-gold-600"
                                },
                                {
                                    icon: Users,
                                    title: "Community Partnership",
                                    description: "We work directly with student representatives and property owners to build networks that serve real needs and grow with the community.",
                                    color: "from-sky-400 to-sky-500",
                                    iconBg: "bg-gradient-to-br from-sky-400 to-sky-500"
                                },
                                {
                                    icon: Rocket,
                                    title: "Future-Ready Solutions",
                                    description: "We're not just solving today's problems: we're building infrastructure that can scale and adapt to tomorrow's technological needs.",
                                    color: "from-gold-500 to-gold-600",
                                    iconBg: "bg-gradient-to-br from-gold-500 to-gold-600"
                                }
                            ].map((pillar, index) => (
                                <div key={index} className="group flex flex-col items-center text-center p-8 bg-gradient-to-b from-slate-900/50 to-slate-950/50 border border-slate-800 rounded-3xl hover:border-gold-500/50 transition-all duration-500 hover:scale-[1.02]">
                                    <div className={`${pillar.iconBg} p-6 rounded-2xl mb-8 shadow-lg transform transition-transform duration-500 group-hover:scale-110`}>
                                        <pillar.icon className="w-10 h-10 text-slate-900" />
                                    </div>

                                    <h3 className="text-2xl font-bold text-white mb-4">
                                        {pillar.title}
                                    </h3>

                                    <div className="h-1 w-12 bg-gradient-to-r from-transparent via-current to-transparent rounded-full mb-6 opacity-50" />

                                    <p className="text-slate-300 leading-relaxed flex-grow">
                                        {pillar.description}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* IMPACT METRICS */}
                    <div className="mb-40">
                        <div className="text-center mb-16">
                            <h2 className="text-5xl font-black text-white mb-6">
                                Our Impact
                            </h2>
                            <p className="text-xl text-sky-300 max-w-2xl mx-auto">
                                Numbers that show our commitment to changing the connectivity landscape
                            </p>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                            {[
                                { value: "99.9%", label: "Network Uptime", icon: Shield },
                                { value: "10x", label: "Faster Than Average", icon: Zap },
                                { value: "24/7", label: "Support Available", icon: Globe },
                                { value: "100%", label: "Community Focused", icon: Users }
                            ].map((metric, index) => (
                                <div key={index} className="text-center p-8 bg-gradient-to-b from-slate-900/30 to-slate-950/30 border border-slate-800 rounded-3xl">
                                    <div className="flex justify-center mb-4">
                                        <div className="p-4 bg-gradient-to-br from-gold-500/10 to-transparent rounded-2xl">
                                            <metric.icon className="w-8 h-8 text-gold-500" />
                                        </div>
                                    </div>

                                    <div className="text-4xl font-black text-white mb-2">
                                        {metric.value}
                                    </div>

                                    <div className="text-sm text-slate-400 font-semibold uppercase tracking-wider">
                                        {metric.label}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* FINAL CTA */}
                    <div className="text-center relative">
                        <div className="absolute inset-0 bg-gradient-to-r from-gold-500/10 via-transparent to-sky-500/10 blur-3xl rounded-[4rem]" />

                        <div className="relative bg-gradient-to-b from-slate-900/80 to-slate-950/80 border border-slate-800 rounded-[3rem] p-12 md:p-16 shadow-2xl">
                            <div className="space-y-12">
                                <div>
                                    <Award className="w-20 h-20 text-gold-500 mx-auto mb-8" />

                                    <h2 className="text-5xl md:text-7xl font-black text-white mb-8 leading-tight">
                                        Ready for <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-gold-500">Better</span>
                                        <br />
                                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-300 to-sky-400">Connectivity?</span>
                                    </h2>

                                    <p className="text-xl text-slate-300 max-w-2xl mx-auto">
                                        Join the growing community of students, property owners, and partners who are tired of unreliable internet.
                                    </p>
                                </div>

                                <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
                                    <Button
                                        onClick={() => navigate('/campaign/register')}
                                        className="group bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-slate-900 font-bold h-16 px-12 text-lg uppercase shadow-lg hover:shadow-xl hover:shadow-gold-500/30 transition-all duration-300 active:scale-95 rounded-2xl min-w-[220px]"
                                    >
                                        <span className="flex items-center gap-3">
                                            Get Connected
                                            <Sparkles className="w-5 h-5 group-hover:rotate-12 transition-transform duration-300" />
                                        </span>
                                    </Button>

                                    <Button
                                        onClick={() => navigate('/investors')}
                                        className="group bg-transparent hover:bg-white/10 text-white font-bold h-16 px-12 text-lg uppercase border-2 border-gold-500/50 hover:border-gold-500 transition-all duration-300 active:scale-95 rounded-2xl min-w-[220px]"
                                    >
                                        <span className="flex items-center gap-3">
                                            Partner With Us
                                            <Handshake className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
                                        </span>
                                    </Button>
                                </div>

                                <p className="text-slate-500 text-sm max-w-md mx-auto">
                                    Students, property owners, investors: everyone has a role in building better campus connectivity.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}