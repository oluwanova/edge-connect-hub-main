import React, { useState, useEffect } from 'react';
import { useAuth } from '@/features/auth/AuthContext';
import { referralService } from '../services/referralService';
import { referralCodeGenerator } from '../utils/referralCodeGenerator';
import { Referral, ReferralStats } from '../types/referral.types';
import {
    Users,
    Share2,
    Award,
    TrendingUp,
    Copy,
    CheckCircle,
    Clock,
    Zap,
    Crown,
    Medal,
    Target,
    Gift,
    ChevronRight,
    Loader2,
    Mail,
    MessageSquare,
    Smartphone,
    QrCode
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/hooks/use-toast';

export const ImpactHub = () => {
    const { userData } = useAuth();
    const { toast } = useToast();
    const [referrals, setReferrals] = useState<Referral[]>([]);
    const [stats, setStats] = useState<ReferralStats | null>(null);
    const [loading, setLoading] = useState(true);
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        if (userData?.uid) {
            loadReferralData();
        }
    }, [userData]);

    const loadReferralData = async () => {
        setLoading(true);
        try {
            const [referralsData, statsData] = await Promise.all([
                referralService.getUserReferrals(userData!.uid),
                referralService.getUserReferralStats(userData!.uid)
            ]);
            setReferrals(referralsData);
            setStats(statsData);
        } catch (error) {
            console.error('Error loading referral data:', error);
            toast({
                title: 'Error',
                description: 'Failed to load referral data',
                variant: 'destructive'
            });
        } finally {
            setLoading(false);
        }
    };

    const handleCopyLink = () => {
        if (!userData?.referral_code) return;

        const link = referralService.generateReferralLink(userData.referral_code);
        navigator.clipboard.writeText(link);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);

        toast({
            title: 'Link Copied!',
            description: 'Share this link with friends to earn rewards',
            variant: 'success'
        });
    };

    const handleShare = (method: 'whatsapp' | 'email' | 'sms' | 'qr') => {
        if (!userData?.referral_code) return;

        const shareLink = referralService.shareReferral(userData.referral_code, method);

        if (method === 'qr') {
            // Handle QR code display
            toast({
                title: 'QR Code Generated',
                description: 'Scan this code to share your referral link',
                variant: 'default'
            });
        } else {
            window.open(shareLink, '_blank');
        }
    };

    if (loading) {
        return (
            <Card className="bg-slate-900/50 border-slate-800">
                <CardContent className="p-8 flex items-center justify-center">
                    <Loader2 className="h-8 w-8 text-gold-500 animate-spin" />
                </CardContent>
            </Card>
        );
    }

    return (
        <div className="space-y-6">
            {/* Header with Stats */}
            <Card className="bg-gradient-to-br from-slate-900/50 to-slate-950/50 border-slate-800">
                <CardContent className="p-6">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
                        <div className="flex items-center gap-3">
                            <div className="p-3 rounded-lg bg-gradient-to-r from-gold-500/20 to-gold-600/20">
                                <Users className="h-6 w-6 text-gold-500" />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-white">Your Referral Impact</h3>
                                <p className="text-sm text-gray-400">Track your network growth and earnings</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3">
                            <div className="bg-slate-800/50 px-4 py-2 rounded-lg border border-slate-700">
                                <p className="text-xs text-gray-400 uppercase font-bold">Your Code</p>
                                <p className="text-lg font-mono font-bold text-gold-500">{userData?.referral_code}</p>
                            </div>

                            <Button
                                onClick={handleCopyLink}
                                className="bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-slate-900 font-bold"
                            >
                                {copied ? (
                                    <>
                                        <CheckCircle className="h-4 w-4 mr-2" />
                                        Copied!
                                    </>
                                ) : (
                                    <>
                                        <Copy className="h-4 w-4 mr-2" />
                                        Copy Link
                                    </>
                                )}
                            </Button>
                        </div>
                    </div>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        <div className="bg-slate-800/30 rounded-lg p-4">
                            <p className="text-xs text-gray-400 uppercase font-bold mb-1">Total Referrals</p>
                            <div className="flex items-end justify-between">
                                <span className="text-2xl font-bold text-white">{stats?.totalReferrals || 0}</span>
                                <Users className="h-5 w-5 text-blue-400" />
                            </div>
                        </div>

                        <div className="bg-slate-800/30 rounded-lg p-4">
                            <p className="text-xs text-gray-400 uppercase font-bold mb-1">Converted</p>
                            <div className="flex items-end justify-between">
                                <span className="text-2xl font-bold text-emerald-500">{stats?.convertedCount || 0}</span>
                                <CheckCircle className="h-5 w-5 text-emerald-400" />
                            </div>
                        </div>

                        <div className="bg-slate-800/30 rounded-lg p-4">
                            <p className="text-xs text-gray-400 uppercase font-bold mb-1">Conversion Rate</p>
                            <div className="flex items-end justify-between">
                                <span className="text-2xl font-bold text-purple-500">{stats?.conversionRate.toFixed(1)}%</span>
                                <TrendingUp className="h-5 w-5 text-purple-400" />
                            </div>
                        </div>

                        <div className="bg-slate-800/30 rounded-lg p-4">
                            <p className="text-xs text-gray-400 uppercase font-bold mb-1">Rewards Earned</p>
                            <div className="flex items-end justify-between">
                                <span className="text-2xl font-bold text-gold-500">₦{(stats?.totalRewardsEarned || 0).toLocaleString()}</span>
                                <Award className="h-5 w-5 text-gold-500" />
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Share Options */}
            <Card className="bg-slate-900/50 border-slate-800">
                <CardHeader>
                    <CardTitle className="text-white flex items-center gap-2">
                        <Share2 className="h-5 w-5 text-gold-500" />
                        Share Your Referral Link
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <Button
                            onClick={() => handleShare('whatsapp')}
                            variant="outline"
                            className="h-auto py-4 flex flex-col items-center gap-2 border-slate-700 hover:border-emerald-500 hover:bg-emerald-500/10"
                        >
                            <MessageSquare className="h-6 w-6 text-emerald-500" />
                            <span className="text-xs font-medium">WhatsApp</span>
                        </Button>

                        <Button
                            onClick={() => handleShare('email')}
                            variant="outline"
                            className="h-auto py-4 flex flex-col items-center gap-2 border-slate-700 hover:border-blue-500 hover:bg-blue-500/10"
                        >
                            <Mail className="h-6 w-6 text-blue-500" />
                            <span className="text-xs font-medium">Email</span>
                        </Button>

                        <Button
                            onClick={() => handleShare('sms')}
                            variant="outline"
                            className="h-auto py-4 flex flex-col items-center gap-2 border-slate-700 hover:border-purple-500 hover:bg-purple-500/10"
                        >
                            <Smartphone className="h-6 w-6 text-purple-500" />
                            <span className="text-xs font-medium">SMS</span>
                        </Button>

                        <Button
                            onClick={() => handleShare('qr')}
                            variant="outline"
                            className="h-auto py-4 flex flex-col items-center gap-2 border-slate-700 hover:border-gold-500 hover:bg-gold-500/10"
                        >
                            <QrCode className="h-6 w-6 text-gold-500" />
                            <span className="text-xs font-medium">QR Code</span>
                        </Button>
                    </div>
                </CardContent>
            </Card>

            {/* Recent Referrals */}
            <Card className="bg-slate-900/50 border-slate-800">
                <CardHeader>
                    <CardTitle className="text-white flex items-center gap-2">
                        <Users className="h-5 w-5 text-gold-500" />
                        Recent Referrals
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    {referrals.length > 0 ? (
                        <div className="space-y-3">
                            {referrals.slice(0, 5).map((referral) => (
                                <div key={referral.id} className="flex items-center justify-between p-3 bg-slate-800/30 rounded-lg">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 bg-gradient-to-br from-slate-700 to-slate-800 rounded-full flex items-center justify-center">
                                            <span className="text-xs font-bold text-gold-500">
                                                {referral.referred_name?.charAt(0) || 'U'}
                                            </span>
                                        </div>
                                        <div>
                                            <p className="text-sm font-medium text-white">{referral.referred_name}</p>
                                            <p className="text-xs text-gray-500">
                                                Joined {referral.registered_at?.toDate?.().toLocaleDateString() || 'Recently'}
                                            </p>
                                        </div>
                                    </div>

                                    <Badge className={
                                        referral.status === 'converted'
                                            ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
                                            : 'bg-amber-500/20 text-amber-400 border-amber-500/30'
                                    }>
                                        {referral.status === 'converted' ? 'Converted' : 'Registered'}
                                    </Badge>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-8">
                            <Users className="h-12 w-12 text-gray-600 mx-auto mb-3" />
                            <p className="text-gray-500">No referrals yet</p>
                            <p className="text-xs text-gray-600 mt-1">Share your link to start earning rewards</p>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
};