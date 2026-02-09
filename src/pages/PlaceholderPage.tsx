// src/pages/PlaceholderPage.tsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Construction, ArrowLeft, Home } from 'lucide-react';

interface PlaceholderPageProps {
    title: string;
    description?: string;
    showBackButton?: boolean;
}

export default function PlaceholderPage({
    title,
    description = "This page is under construction and will be available soon.",
    showBackButton = true
}: PlaceholderPageProps) {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-gradient-to-b from-slate-950 to-[#0A1929] text-white pt-24 pb-12 px-4">
            <div className="max-w-2xl mx-auto">
                <Card className="bg-gradient-to-br from-slate-900/50 to-slate-950/50 border border-slate-800">
                    <CardHeader>
                        <div className="flex items-center gap-3">
                            <div className="p-3 rounded-lg bg-gradient-to-r from-amber-500/10 to-amber-600/10">
                                <Construction className="h-8 w-8 text-amber-500" />
                            </div>
                            <CardTitle className="text-2xl font-bold text-white">{title}</CardTitle>
                        </div>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <p className="text-gray-300 text-lg">{description}</p>

                        <div className="flex gap-4">
                            {showBackButton && (
                                <Button
                                    onClick={() => navigate(-1)}
                                    variant="outline"
                                    className="border-slate-700 text-gray-400 hover:text-white hover:bg-slate-800/50"
                                >
                                    <ArrowLeft className="h-4 w-4 mr-2" />
                                    Go Back
                                </Button>
                            )}

                            <Button
                                onClick={() => navigate('/dashboard')}
                                className="bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-slate-900 font-bold"
                            >
                                <Home className="h-4 w-4 mr-2" />
                                Go to Dashboard
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}