import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import {
    ArrowLeft,
    Wifi,
    Zap,
    Shield,
    Check,
    Clock,
    Calendar,
    DollarSign,
    Users,
    TrendingUp,
    AlertCircle
} from 'lucide-react';

const SubscriptionsPage: React.FC = () => {
    const navigate = useNavigate();

    // Mock subscription plans
    const plans = [
        {
            id: 'basic',
            name: 'Basic Unlimited',
            price: 7000 - 12000,
            period: 'month',
            speed: '50 Mbps',
            data: '500 GB',
            devices: 'Up to 3 devices',
            features: [
                'Basic internet access',
                'Email support',
                'Standard speed',
                'Monthly billing'
            ],
            popular: false,
            color: 'text-blue-500',
            bgColor: 'bg-blue-500/10'
        },
        {
            id: 'premium',
            name: 'Premium Unlimited',
            price: 12000 - 17000,
            period: 'month',
            speed: '100 Mbps',
            data: 'Unlimited',
            devices: 'Up to 8 devices',
            features: [
                'High-speed internet',
                'Priority support',
                'No data caps',
                'Advanced security',
                'Streaming optimized',
                'Monthly billing'
            ],
            popular: true,
            color: 'text-gold-500',
            bgColor: 'bg-gold-500/10'
        },
        {
            id: 'pro',
            name: 'Pro Unlimited',
            price: 17000 - 25000,
            period: 'month',
            speed: '200 Mbps',
            data: 'Unlimited',
            devices: 'Up to 15 devices',
            features: [
                'Ultra-high-speed internet',
                '24/7 dedicated support',
                'No data caps',
                'Premium security suite',
                'Gaming optimized',
                'Static IP available',
                'Monthly billing'
            ],
            popular: false,
            color: 'text-purple-500',
            bgColor: 'bg-purple-500/10'
        }
    ];

    // Mock current subscription
    const currentSubscription = {
        plan: 'Premium Unlimited',
        status: 'active',
        nextBilling: '2024-02-15',
        amount: 20000,
        dataUsed: 342,
        dataLimit: 'Unlimited',
        daysRemaining: 15
    };

    const handleUpgrade = (planId: string) => {
        navigate(`/subscription/upgrade?plan=${planId}`);
    };

    return (
        <div className="min-h-screen bg-gradient-to-b from-[#0A1929] to-[#0A1929]/95 pt-24 pb-12 px-4">
            <div className="max-w-7xl mx-auto">
                {/* Back Navigation */}
                <Button
                    variant="ghost"
                    onClick={() => navigate('/dashboard')}
                    className="mb-6 text-gold-500 hover:text-gold-400 hover:bg-gold-500/10"
                >
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back to Dashboard
                </Button>

                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Internet Subscriptions</h1>
                    <p className="text-slate-300">
                        Choose the perfect plan for your internet needs. All plans include 24/7 support and reliable internet connectivity.
                    </p>
                </div>

                {/* Current Subscription Status */}
                <Card className="border-gold-500/20 bg-gradient-to-br from-slate-900/50 to-slate-950/50 mb-8">
                    <CardHeader>
                        <CardTitle className="text-white">Current Subscription</CardTitle>
                        <CardDescription>Your active internet plan and usage details</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            <div className="space-y-2">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 rounded-lg bg-gradient-to-r from-gold-500/20 to-gold-600/20">
                                        <Wifi className="h-5 w-5 text-gold-500" />
                                    </div>
                                    <div>
                                        <p className="text-sm text-slate-400">Current Plan</p>
                                        <h3 className="text-xl font-bold text-white">{currentSubscription.plan}</h3>
                                    </div>
                                </div>
                                <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-500/30">
                                    {currentSubscription.status.toUpperCase()}
                                </Badge>
                            </div>

                            <div className="space-y-2">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 rounded-lg bg-blue-500/20">
                                        <Calendar className="h-5 w-5 text-blue-400" />
                                    </div>
                                    <div>
                                        <p className="text-sm text-slate-400">Next Billing</p>
                                        <h3 className="text-xl font-bold text-white">{currentSubscription.nextBilling}</h3>
                                    </div>
                                </div>
                                <p className="text-sm text-slate-400">{currentSubscription.daysRemaining} days remaining</p>
                            </div>

                            <div className="space-y-2">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 rounded-lg bg-purple-500/20">
                                        <DollarSign className="h-5 w-5 text-purple-400" />
                                    </div>
                                    <div>
                                        <p className="text-sm text-slate-400">Monthly Cost</p>
                                        <h3 className="text-xl font-bold text-white">₦{currentSubscription.amount.toLocaleString()}</h3>
                                    </div>
                                </div>
                                <p className="text-sm text-slate-400">Auto-renew enabled</p>
                            </div>

                            <div className="space-y-2">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 rounded-lg bg-emerald-500/20">
                                        <TrendingUp className="h-5 w-5 text-emerald-400" />
                                    </div>
                                    <div>
                                        <p className="text-sm text-slate-400">Data Usage</p>
                                        <h3 className="text-xl font-bold text-white">{currentSubscription.dataUsed} GB</h3>
                                    </div>
                                </div>
                                <div className="w-full">
                                    <Progress
                                        value={currentSubscription.dataLimit === 'Unlimited' ? 0 : (currentSubscription.dataUsed / 1000) * 100}
                                        className="h-2"
                                    />
                                    <p className="text-xs text-slate-400 mt-1">
                                        {currentSubscription.dataLimit === 'Unlimited' ? 'Unlimited data' : `${currentSubscription.dataUsed} of ${currentSubscription.dataLimit} GB used`}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                    <CardFooter>
                        <Button
                            variant="outline"
                            className="border-slate-600 text-slate-300 hover:bg-slate-700"
                            onClick={() => navigate('/subscription/upgrade')}
                        >
                            Upgrade Plan
                        </Button>
                        <Button
                            variant="outline"
                            className="ml-4 border-red-500/30 text-red-400 hover:bg-red-500/10 hover:text-red-300"
                            onClick={() => alert('Cancellation would be processed here')}
                        >
                            Cancel Subscription
                        </Button>
                    </CardFooter>
                </Card>

                {/* Available Plans */}
                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-white mb-6">Available Plans</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {plans.map((plan) => (
                            <Card
                                key={plan.id}
                                className={`bg-gradient-to-br from-slate-900/50 to-slate-950/50 border ${plan.popular ? 'border-gold-500/50' : 'border-slate-800'
                                    } relative hover:border-gold-500/30 transition-all duration-300`}
                            >
                                {plan.popular && (
                                    <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                                        <Badge className="bg-gradient-to-r from-gold-500 to-gold-600 text-slate-900 font-bold px-4 py-1">
                                            MOST POPULAR
                                        </Badge>
                                    </div>
                                )}

                                <CardHeader>
                                    <div className="flex items-center justify-between mb-4">
                                        <div className={`p-3 rounded-xl ${plan.bgColor}`}>
                                            <Zap className={`h-6 w-6 ${plan.color}`} />
                                        </div>
                                        {currentSubscription.plan === plan.name && (
                                            <Badge className="bg-emerald-500/20 text-emerald-400">Current</Badge>
                                        )}
                                    </div>
                                    <CardTitle className="text-white">{plan.name}</CardTitle>
                                    <div className="flex items-baseline mt-2">
                                        <span className="text-3xl font-bold text-white">₦{plan.price.toLocaleString()}</span>
                                        <span className="text-slate-400 ml-2">/{plan.period}</span>
                                    </div>
                                </CardHeader>

                                <CardContent>
                                    <div className="space-y-4">
                                        <div className="space-y-2">
                                            <div className="flex items-center justify-between">
                                                <span className="text-slate-400">Speed</span>
                                                <span className="text-white font-medium">{plan.speed}</span>
                                            </div>
                                            <div className="flex items-center justify-between">
                                                <span className="text-slate-400">Data Limit</span>
                                                <span className="text-white font-medium">{plan.data}</span>
                                            </div>
                                            <div className="flex items-center justify-between">
                                                <span className="text-slate-400">Devices</span>
                                                <span className="text-white font-medium">{plan.devices}</span>
                                            </div>
                                        </div>

                                        <div className="space-y-2 pt-4 border-t border-slate-700/50">
                                            {plan.features.map((feature, index) => (
                                                <div key={index} className="flex items-center gap-2">
                                                    <Check className="h-4 w-4 text-emerald-500" />
                                                    <span className="text-sm text-slate-300">{feature}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </CardContent>

                                <CardFooter>
                                    <Button
                                        className={`w-full ${currentSubscription.plan === plan.name
                                            ? 'bg-slate-700 text-white hover:bg-slate-600'
                                            : 'bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-slate-900 font-bold'
                                            }`}
                                        onClick={() => handleUpgrade(plan.id)}
                                        disabled={currentSubscription.plan === plan.name}
                                    >
                                        {currentSubscription.plan === plan.name ? 'Current Plan' : 'Select Plan'}
                                    </Button>
                                </CardFooter>
                            </Card>
                        ))}
                    </div>
                </div>

                {/* Additional Info */}
                <Card className="bg-gradient-to-br from-slate-900/50 to-slate-950/50 border border-slate-800">
                    <CardHeader>
                        <CardTitle className="text-white">Plan Features & Benefits</CardTitle>
                        <CardDescription>What you get with all our unlimited plans</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            <div className="space-y-3">
                                <div className="p-3 rounded-lg bg-blue-500/20 inline-flex">
                                    <Shield className="h-6 w-6 text-blue-400" />
                                </div>
                                <h4 className="font-semibold text-white">Secure Connection</h4>
                                <p className="text-sm text-slate-400">Enterprise-grade security with end-to-end encryption</p>
                            </div>

                            <div className="space-y-3">
                                <div className="p-3 rounded-lg bg-emerald-500/20 inline-flex">
                                    <Clock className="h-6 w-6 text-emerald-400" />
                                </div>
                                <h4 className="font-semibold text-white">24/7 Support</h4>
                                <p className="text-sm text-slate-400">Round-the-clock technical support and maintenance</p>
                            </div>

                            <div className="space-y-3">
                                <div className="p-3 rounded-lg bg-purple-500/20 inline-flex">
                                    <Users className="h-6 w-6 text-purple-400" />
                                </div>
                                <h4 className="font-semibold text-white">Multi-Device</h4>
                                <p className="text-sm text-slate-400">Connect multiple devices simultaneously</p>
                            </div>

                            <div className="space-y-3">
                                <div className="p-3 rounded-lg bg-amber-500/20 inline-flex">
                                    <AlertCircle className="h-6 w-6 text-amber-400" />
                                </div>
                                <h4 className="font-semibold text-white">No Hidden Fees</h4>
                                <p className="text-sm text-slate-400">Transparent pricing with no surprise charges</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};

export default SubscriptionsPage;