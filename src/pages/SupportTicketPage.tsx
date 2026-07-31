import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowLeft, LifeBuoy } from 'lucide-react';
import { SupportForm } from '@/features/support/components/SupportForm';
import { Navbar } from '@/components/Navbar';

export default function SupportTicketPage() {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-[#070e18] text-white">
            <Navbar />
            <main className="max-w-4xl mx-auto pt-32 pb-20 px-6">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
                    <div className="space-y-2">
                        <Button
                            variant="ghost"
                            onClick={() => navigate('/help')}
                            className="p-0 h-auto text-gold-500 hover:text-gold-400 hover:bg-transparent uppercase font-black text-[10px] tracking-widest mb-4"
                        >
                            <ArrowLeft className="w-3 h-3 mr-2" /> Back to Help Center
                        </Button>
                        <h1 className="text-4xl font-black uppercase tracking-tighter">System <span className="text-gold-500">Support</span></h1>
                        <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">Encrypted communication channel</p>
                    </div>
                </div>

                {/* THE MODULAR FEATURE */}
                <SupportForm />

                <p className="mt-12 text-center text-[9px] text-slate-700 uppercase font-black tracking-[0.3em]">
                    Infrastructure Support v3.0 • Response time: 24h
                </p>
            </main>
        </div>
    );
}