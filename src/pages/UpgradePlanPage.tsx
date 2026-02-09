import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/components/ui/use-toast';
import {
    ArrowLeft,
    Check,
    Zap,
    Shield,
    Clock,
    Users,
    CreditCard,
    Calendar,
    AlertCircle
} from 'lucide-react';

const UpgradePlanPage: React.FC = () => {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const { toast } = useToast();
    const [selectedPlan, setSelectedPlan] = useState(searchParams.get('plan') || 'premium');
    const [paymentMethod, setPaymentMethod] = useState('card');
    const [isProcessing, setIsProcessing] = useState(false);

    // Plan details
    const plans = {
        basic: {
            name: 'Basic Fiber',
            price: 3000,
            speed: '50 Mbps',
            data: '500 GB',
            devices: '3 devices'
        },
        premium: {
            name: 'Premium Fiber',
            price: 5000,
            speed: '100 Mbps',
            data: 'Unlimited',
            devices: '8 devices'
        },
        pro: {
            name: 'Pro Fiber',
            price: 8000,
            speed: '200 Mbps',
            data: 'Unlimited',
            devices: '15 devices'
        }
    };

    const selectedPlanDetails = plans[selectedPlan as keyof typeof plans] || plans.premium;

    const handleUpgrade = async () => {
        setIsProcessing(true);

        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 2000));

            toast({
                title: 'Upgrade Successful!',
                description: `Your plan has been upgraded to ${selectedPlanDetails.name}.`,
                variant: 'default',
            });

            // Redirect to subscriptions page after success
            setTimeout(() => {
                navigate('/subscriptions');
            }, 1500);
        } catch (error) {
            toast({
                title: 'Upgrade Failed',
                description: 'Please try again or contact support.',
                variant: 'destructive',
            });
        } finally {
            setIsProcessing(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-b from-[#0A1929] to-[#0A1929]/95 pt-24 pb-12 px-4">
            <div className="max-w-4xl mx-auto">
                {/* Back Navigation */}
                <Button
                    variant="ghost"
                    onClick={() => navigate('/subscriptions')}
                    className="mb-6 text-gold-500 hover:text-gold-400 hover:bg-gold-500/10"
                >
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back to Plans
                </Button>

                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Upgrade Your Plan</h1>
                    <p className="text-slate-300">
                        Select your preferred plan and payment method to upgrade your internet service
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Left Column - Plan Selection */}
                    <div className="lg:col-span-2 space-y-8">
                        {/* Plan Selection */}
                        <Card className="bg-gradient-to-br from-slate-900/50 to-slate-950/50 border border-slate-800">
                            <CardHeader>
                                <CardTitle className="text-white">Select Plan</CardTitle>
                                <CardDescription>Choose the plan that best fits your needs</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <RadioGroup value={selectedPlan} onValueChange={setSelectedPlan} className="space-y-4">
                                    {Object.entries(plans).map(([key, plan]) => (
                                        <div key={key}>
                                            <RadioGroupItem value={key} id={key} className="sr-only" />
                                            <Label
                                                htmlFor={key}
                                                className={`flex flex-col p-4 rounded-xl border-2 cursor-pointer transition-all duration-300 ${selectedPlan === key
                                                        ? 'border-gold-500 bg-gradient-to-r from-gold-500/5 to-gold-600/5'
                                                        : 'border-slate-700 hover:border-slate-600'
                                                    }`}
                                            >
                                                <div className="flex items-center justify-between mb-3">
                                                    <div className="flex items-center gap-3">
                                                        <div className={`p-2 rounded-lg ${key === 'basic' ? 'bg-blue-500/20' :
                                                                key === 'premium' ? 'bg-gold-500/20' :
                                                                    'bg-purple-500/20'
                                                            }`}>
                                                            <Zap className={`h-5 w-5 ${key === 'basic' ? 'text-blue-400' :
                                                                    key === 'premium' ? 'text-gold-400' :
                                                                        'text-purple-400'
                                                                }`} />
                                                        </div>
                                                        <div>
                                                            <h3 className="font-bold text-white">{plan.name}</h3>
                                                            <p className="text-sm text-slate-400">Perfect for {key === 'basic' ? 'light users' : key === 'premium' ? 'most users' : 'power users'}</p>
                                                        </div>
                                                    </div>
                                                    <div className="text-right">
                                                        <div className="text-2xl font-bold text-white">₦{plan.price.toLocaleString()}</div>
                                                        <div className="text-sm text-slate-400">per month</div>
                                                    </div>
                                                </div>

                                                <div className="grid grid-cols-3 gap-4 mb-3">
                                                    <div className="text-center p-2 bg-slate-800/50 rounded-lg">
                                                        <div className="text-sm text-slate-400">Speed</div>
                                                        <div className="font-semibold text-white">{plan.speed}</div>
                                                    </div>
                                                    <div className="text-center p-2 bg-slate-800/50 rounded-lg">
                                                        <div className="text-sm text-slate-400">Data</div>
                                                        <div className="font-semibold text-white">{plan.data}</div>
                                                    </div>
                                                    <div className="text-center p-2 bg-slate-800/50 rounded-lg">
                                                        <div className="text-sm text-slate-400">Devices</div>
                                                        <div className="font-semibold text-white">{plan.devices}</div>
                                                    </div>
                                                </div>

                                                <div className="flex items-center justify-between">
                                                    <div className="flex items-center gap-2">
                                                        <Check className="h-4 w-4 text-emerald-500" />
                                                        <span className="text-sm text-slate-300">No setup fee</span>
                                                    </div>
                                                    {selectedPlan === key && (
                                                        <Badge className="bg-gradient-to-r from-gold-500 to-gold-600 text-slate-900">
                                                            Selected
                                                        </Badge>
                                                    )}
                                                </div>
                                            </Label>
                                        </div>
                                    ))}
                                </RadioGroup>
                            </CardContent>
                        </Card>

                        {/* Payment Method */}
                        <Card className="bg-gradient-to-br from-slate-900/50 to-slate-950/50 border border-slate-800">
                            <CardHeader>
                                <CardTitle className="text-white">Payment Method</CardTitle>
                                <CardDescription>Choose how you'd like to pay</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod} className="space-y-4">
                                    <div>
                                        <RadioGroupItem value="card" id="card" className="sr-only" />
                                        <Label
                                            htmlFor="card"
                                            className={`flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer transition-all duration-300 ${paymentMethod === 'card'
                                                    ? 'border-gold-500 bg-gradient-to-r from-gold-500/5 to-gold-600/5'
                                                    : 'border-slate-700 hover:border-slate-600'
                                                }`}
                                        >
                                            <div className="flex items-center gap-3">
                                                <div className="p-2 rounded-lg bg-blue-500/20">
                                                    <CreditCard className="h-5 w-5 text-blue-400" />
                                                </div>
                                                <div>
                                                    <h3 className="font-bold text-white">Credit/Debit Card</h3>
                                                    <p className="text-sm text-slate-400">Pay with your card securely</p>
                                                </div>
                                            </div>
                                            {paymentMethod === 'card' && (
                                                <Badge className="bg-gradient-to-r from-gold-500 to-gold-600 text-slate-900">
                                                    Selected
                                                </Badge>
                                            )}
                                        </Label>
                                    </div>

                                    <div>
                                        <RadioGroupItem value="transfer" id="transfer" className="sr-only" />
                                        <Label
                                            htmlFor="transfer"
                                            className={`flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer transition-all duration-300 ${paymentMethod === 'transfer'
                                                    ? 'border-gold-500 bg-gradient-to-r from-gold-500/5 to-gold-600/5'
                                                    : 'border-slate-700 hover:border-slate-600'
                                                }`}
                                        >
                                            <div className="flex items-center gap-3">
                                                <div className="p-2 rounded-lg bg-purple-500/20">
                                                    <CreditCard className="h-5 w-5 text-purple-400" />
                                                </div>
                                                <div>
                                                    <h3 className="font-bold text-white">Bank Transfer</h3>
                                                    <p className="text-sm text-slate-400">Make a direct bank transfer</p>
                                                </div>
                                            </div>
                                            {paymentMethod === 'transfer' && (
                                                <Badge className="bg-gradient-to-r from-gold-500 to-gold-600 text-slate-900">
                                                    Selected
                                                </Badge>
                                            )}
                                        </Label>
                                    </div>
                                </RadioGroup>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Right Column - Order Summary */}
                    <div>
                        <Card className="bg-gradient-to-br from-slate-900/50 to-slate-950/50 border border-slate-800 sticky top-24">
                            <CardHeader>
                                <CardTitle className="text-white">Order Summary</CardTitle>
                                <CardDescription>Review your upgrade details</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-4">
                                    {/* Selected Plan */}
                                    <div className="pb-4 border-b border-slate-700/50">
                                        <div className="flex items-center justify-between mb-2">
                                            <span className="text-slate-400">Selected Plan:</span>
                                            <span className="font-semibold text-white">{selectedPlanDetails.name}</span>
                                        </div>
                                        <div className="flex items-center justify-between mb-2">
                                            <span className="text-slate-400">Speed:</span>
                                            <span className="font-semibold text-white">{selectedPlanDetails.speed}</span>
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <span className="text-slate-400">Billing:</span>
                                            <span className="font-semibold text-white">Monthly</span>
                                        </div>
                                    </div>

                                    {/* Price Breakdown */}
                                    <div className="space-y-2 pb-4 border-b border-slate-700/50">
                                        <div className="flex items-center justify-between">
                                            <span className="text-slate-400">Plan Price:</span>
                                            <span className="text-white">₦{selectedPlanDetails.price.toLocaleString()}</span>
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <span className="text-slate-400">Setup Fee:</span>
                                            <span className="text-emerald-400">₦0</span>
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <span className="text-slate-400">Tax:</span>
                                            <span className="text-white">₦0</span>
                                        </div>
                                    </div>

                                    {/* Total */}
                                    <div className="flex items-center justify-between py-4">
                                        <span className="text-lg font-semibold text-white">Total Amount</span>
                                        <div className="text-right">
                                            <div className="text-2xl font-bold text-white">₦{selectedPlanDetails.price.toLocaleString()}</div>
                                            <div className="text-sm text-slate-400">per month</div>
                                        </div>
                                    </div>

                                    {/* Features Included */}
                                    <div className="space-y-3 pt-4 border-t border-slate-700/50">
                                        <h4 className="font-semibold text-white">Included Features:</h4>
                                        <div className="space-y-2">
                                            <div className="flex items-center gap-2">
                                                <Shield className="h-4 w-4 text-emerald-500" />
                                                <span className="text-sm text-slate-300">Advanced Security</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <Clock className="h-4 w-4 text-emerald-500" />
                                                <span className="text-sm text-slate-300">24/7 Support</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <Users className="h-4 w-4 text-emerald-500" />
                                                <span className="text-sm text-slate-300">Multi-Device Access</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <Calendar className="h-4 w-4 text-emerald-500" />
                                                <span className="text-sm text-slate-300">Flexible Billing</span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Important Note */}
                                    <div className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/20">
                                        <div className="flex items-start gap-2">
                                            <AlertCircle className="h-4 w-4 text-amber-500 mt-0.5" />
                                            <p className="text-xs text-amber-300">
                                                Your current plan will be upgraded immediately. The new rate applies from your next billing cycle.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                            <CardFooter>
                                <Button
                                    className="w-full bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-slate-900 font-bold py-6 text-lg"
                                    onClick={handleUpgrade}
                                    disabled={isProcessing}
                                >
                                    {isProcessing ? (
                                        <>
                                            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-slate-900" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                            </svg>
                                            Processing Upgrade...
                                        </>
                                    ) : (
                                        `Upgrade to ${selectedPlanDetails.name}`
                                    )}
                                </Button>
                            </CardFooter>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UpgradePlanPage;