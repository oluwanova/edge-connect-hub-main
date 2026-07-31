// src/dashboards/admin/components/InvestmentManager.tsx
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
    Wallet, 
    TrendingUp, 
    Users, 
    Clock, 
    CheckCircle, 
    AlertCircle,
    Eye,
    Download,
    Filter,
    Loader2,
    Calendar,
    DollarSign,
    Percent
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export const InvestmentManager = () => {
    const { toast } = useToast();
    const [loading, setLoading] = useState(false);

    // Mock data - replace with real data from your backend
    const investments = [
        {
            id: 1,
            user: 'John Doe',
            amount: 100000,
            program: 'Bandwidth Infrastructure',
            date: '2025-01-15',
            returns: 5000,
            status: 'active',
            nextPayout: '2025-03-15'
        },
        {
            id: 2,
            user: 'Jane Smith',
            amount: 25000,
            program: 'Solar Infrastructure',
            date: '2025-02-01',
            returns: 1250,
            status: 'active',
            nextPayout: '2025-04-01'
        },
        {
            id: 3,
            user: 'Samuel Ade',
            amount: 50000,
            program: 'Bandwidth Infrastructure',
            date: '2025-01-20',
            returns: 2500,
            status: 'completed',
            nextPayout: '2025-02-20'
        }
    ];

    const stats = {
        totalInvested: 175000,
        activeInvestments: 2,
        totalReturns: 8750,
        pendingPayouts: 6250
    };

    if (loading) {
        return (
            <Card className="bg-slate-900/50 border-slate-800">
                <CardContent className="p-12 text-center">
                    <Loader2 className="h-8 w-8 text-gold-500 animate-spin mx-auto mb-4" />
                    <p className="text-gray-400">Loading investments...</p>
                </CardContent>
            </Card>
        );
    }

    return (
        <div className="space-y-6">
            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <Card className="bg-slate-900/50 border-slate-800">
                    <CardContent className="p-4">
                        <div className="flex items-center gap-3">
                            <div className="p-2 rounded-lg bg-blue-500/20">
                                <Wallet className="h-5 w-5 text-blue-500" />
                            </div>
                            <div>
                                <p className="text-xs text-gray-400">Total Invested</p>
                                <p className="text-xl font-bold text-white">₦{stats.totalInvested.toLocaleString()}</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card className="bg-slate-900/50 border-slate-800">
                    <CardContent className="p-4">
                        <div className="flex items-center gap-3">
                            <div className="p-2 rounded-lg bg-emerald-500/20">
                                <TrendingUp className="h-5 w-5 text-emerald-500" />
                            </div>
                            <div>
                                <p className="text-xs text-gray-400">Active Investments</p>
                                <p className="text-xl font-bold text-white">{stats.activeInvestments}</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card className="bg-slate-900/50 border-slate-800">
                    <CardContent className="p-4">
                        <div className="flex items-center gap-3">
                            <div className="p-2 rounded-lg bg-gold-500/20">
                                <DollarSign className="h-5 w-5 text-gold-500" />
                            </div>
                            <div>
                                <p className="text-xs text-gray-400">Total Returns</p>
                                <p className="text-xl font-bold text-white">₦{stats.totalReturns.toLocaleString()}</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card className="bg-slate-900/50 border-slate-800">
                    <CardContent className="p-4">
                        <div className="flex items-center gap-3">
                            <div className="p-2 rounded-lg bg-amber-500/20">
                                <Clock className="h-5 w-5 text-amber-500" />
                            </div>
                            <div>
                                <p className="text-xs text-gray-400">Pending Payouts</p>
                                <p className="text-xl font-bold text-white">₦{stats.pendingPayouts.toLocaleString()}</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Actions Bar */}
            <Card className="bg-slate-900/50 border-slate-800">
                <CardContent className="p-4">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                        <div className="flex items-center gap-2">
                            <Button variant="outline" size="sm" className="border-slate-700">
                                <Filter className="h-4 w-4 mr-2" /> Filter
                            </Button>
                            <Button variant="outline" size="sm" className="border-slate-700">
                                <Calendar className="h-4 w-4 mr-2" /> Date Range
                            </Button>
                        </div>
                        <Button variant="outline" size="sm" className="border-slate-700">
                            <Download className="h-4 w-4 mr-2" /> Export Report
                        </Button>
                    </div>
                </CardContent>
            </Card>

            {/* Investments List */}
            <Card className="bg-slate-900/50 border-slate-800">
                <CardHeader>
                    <CardTitle className="text-white">Investment Transactions</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        {investments.map((investment) => (
                            <Card key={investment.id} className="bg-slate-800/30 border-slate-700">
                                <CardContent className="p-4">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <div className="flex items-center gap-2 mb-1">
                                                <span className="font-bold text-white">{investment.user}</span>
                                                <Badge className={
                                                    investment.status === 'active' 
                                                        ? 'bg-emerald-500/20 text-emerald-400' 
                                                        : 'bg-blue-500/20 text-blue-400'
                                                }>
                                                    {investment.status}
                                                </Badge>
                                            </div>
                                            <p className="text-xs text-gray-500">{investment.program}</p>
                                            <div className="flex items-center gap-4 mt-2 text-xs">
                                                <span className="text-gray-400">Amount: <span className="text-white font-bold">₦{investment.amount.toLocaleString()}</span></span>
                                                <span className="text-gray-400">Returns: <span className="text-emerald-500 font-bold">₦{investment.returns.toLocaleString()}</span></span>
                                                <span className="text-gray-400">Next Payout: <span className="text-amber-500">{investment.nextPayout}</span></span>
                                            </div>
                                        </div>
                                        <Button variant="ghost" size="sm" className="text-gray-400">
                                            <Eye className="h-4 w-4" />
                                        </Button>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};