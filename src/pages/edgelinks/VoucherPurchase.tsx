// src/pages/edgelinks/VoucherPurchase.tsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/features/auth/AuthContext';
import { collection, addDoc, doc, updateDoc, increment, serverTimestamp } from 'firebase/firestore';
import { db } from '@/core/config/firebase';
import paymentService, { PaymentRequest } from '@/services/paymentService';
import omadaService, { VOUCHER_PLANS } from '@/services/omadaService';
import {
  Wifi, CheckCircle, ArrowRight, Shield,
  DollarSign, Clock, Users, Zap, TrendingDown, Loader2,
  CreditCard, Wallet as WalletIcon, AlertCircle, Bug
} from 'lucide-react';

// Label component
const Label = ({ children, className }: { children: React.ReactNode; className?: string }) => (
  <label className={className}>{children}</label>
);

const VoucherPurchase = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { currentUser, userData } = useAuth();
  const [quantity, setQuantity] = useState(1);
  const [selectedPlanId, setSelectedPlanId] = useState('daily');
  const [loading, setLoading] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'paystack' | 'flutterwave'>('paystack');

  const selectedPlan = VOUCHER_PLANS.find(p => p.id === selectedPlanId) || VOUCHER_PLANS[0];
  const totalPrice = selectedPlan.price * quantity;

  // ============================================================
  // TEST: Create voucher directly (skip payment)
  // ============================================================
  const handleCreateTestVoucher = async () => {
    if (!currentUser) {
      toast({
        title: 'Authentication Required',
        description: 'Please sign up or log in to create test vouchers.',
        variant: 'default'
      });
      navigate('/signup');
      return;
    }

    setLoading(true);
    try {
      const plan = selectedPlan;
      const mockCode = `TEST-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
      
      // Create voucher in Firestore
      await addDoc(collection(db, 'vouchers'), {
        code: mockCode,
        userId: currentUser.uid,
        userEmail: currentUser.email,
        userName: userData?.full_name || '',
        planId: plan.id,
        planName: plan.name,
        price: plan.price,
        data: plan.dataLimitGB ? `${plan.dataLimitGB}GB` : 'Unlimited',
        duration: `${plan.durationHours / 24} days`,
        status: 'active',
        isTest: true,
        purchasedAt: serverTimestamp(),
        expiresAt: new Date(Date.now() + plan.durationHours * 60 * 60 * 1000),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });

      // Update user's data usage
      const userRef = doc(db, 'users', currentUser.uid);
      await updateDoc(userRef, {
        'dataUsage.total': plan.dataLimitGB ? increment(plan.dataLimitGB) : increment(100),
        'dataUsage.used': increment(0),
        lastTestVoucher: serverTimestamp(),
      });

      toast({
        title: '✅ Test Voucher Created!',
        description: `Voucher code: ${mockCode} (${plan.name})`,
        variant: 'success',
      });

      // Navigate to dashboard to see the voucher
      setTimeout(() => {
        navigate('/dashboard');
      }, 2000);

    } catch (error) {
      console.error('❌ Error creating test voucher:', error);
      toast({
        title: 'Test Voucher Failed',
        description: 'Failed to create test voucher. Please try again.',
        variant: 'destructive'
      });
    } finally {
      setLoading(false);
    }
  };

  // ============================================================
  // REAL PAYMENT FLOW
  // ============================================================
  const handlePurchase = async () => {
    if (!currentUser) {
      toast({
        title: 'Authentication Required',
        description: 'Please sign up or log in to purchase vouchers.',
        variant: 'default'
      });
      navigate('/signup');
      return;
    }

    setLoading(true);
    try {
      // 1. Generate payment reference
      const reference = paymentService.generateReference();
      console.log('📝 Generated reference:', reference);

      // 2. Create payment request
      const paymentRequest: PaymentRequest = {
        email: currentUser.email || userData?.email || '',
        amount: totalPrice,
        reference: reference,
        metadata: {
          userId: currentUser.uid,
          planId: selectedPlan.id,
          planName: selectedPlan.name,
          durationHours: selectedPlan.durationHours,
          dataLimitGB: selectedPlan.dataLimitGB,
        },
      };
      console.log('📝 Payment request:', paymentRequest);

      // 3. Store pending transaction in Firestore
      const transactionRef = await addDoc(collection(db, 'transactions'), {
        userId: currentUser.uid,
        userEmail: currentUser.email,
        userName: userData?.full_name || '',
        planId: selectedPlan.id,
        planName: selectedPlan.name,
        amount: totalPrice,
        quantity: quantity,
        reference: reference,
        status: 'pending',
        paymentMethod: paymentMethod,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      console.log('📝 Transaction stored:', transactionRef.id);

      // 4. Initialize payment based on selected method
      let paymentResponse;
      if (paymentMethod === 'paystack') {
        paymentResponse = await paymentService.initializePaystackPayment(paymentRequest);
      } else {
        paymentResponse = await paymentService.initializeFlutterwavePayment(paymentRequest);
      }
      console.log('📝 Payment response:', paymentResponse);

      if (paymentResponse.status === 'success') {
        const paymentUrl = paymentResponse.authorizationUrl || paymentResponse.paymentUrl;
        if (paymentUrl) {
          console.log('🔗 Redirecting to:', paymentUrl);
          window.location.href = paymentUrl;
        } else {
          throw new Error('No payment URL returned');
        }
      } else {
        throw new Error(paymentResponse.message || 'Payment initialization failed');
      }
    } catch (error: any) {
      console.error('❌ Purchase error:', error);
      toast({
        title: 'Payment Failed',
        description: error.message || 'Failed to initialize payment. Please try again.',
        variant: 'destructive'
      });
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-[#0A1929] to-slate-950 text-white">
      <Navbar />
      
      <div className="pt-32 pb-12 px-4">
        <div className="container mx-auto max-w-3xl">
          {/* Header */}
          <div className="text-center mb-8">
            <Badge className="mb-4 px-4 py-1 bg-gradient-to-r from-gold-500/20 to-amber-600/20 border-gold-500/30 text-gold-300">
              <Wifi className="h-3 w-3 mr-2" />
              Purchase Voucher
            </Badge>
            <h1 className="font-oswald-black text-4xl md:text-5xl font-black text-white uppercase tracking-tight">
              Buy{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-amber-500">
                EdgeLinks
              </span>
            </h1>
            <p className="text-slate-300/90 max-w-2xl mx-auto mt-2">
              Get instant access to reliable, unlimited internet.
            </p>
          </div>

          <Card className="bg-slate-900/30 border border-slate-800">
            <CardContent className="p-6 space-y-6">
              {/* Plan Selection */}
              <div>
                <Label className="text-white font-oswald-bold uppercase text-sm">Select Plan</Label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-2">
                  {VOUCHER_PLANS.map((plan) => (
                    <button
                      key={plan.id}
                      className={`p-3 rounded-lg border-2 transition ${
                        selectedPlanId === plan.id 
                          ? 'border-gold-500 bg-gold-500/10' 
                          : 'border-slate-700 hover:border-slate-600'
                      }`}
                      onClick={() => setSelectedPlanId(plan.id)}
                    >
                      <p className="font-oswald-bold text-white uppercase text-xs">{plan.name}</p>
                      <p className="text-gold-500 font-bold text-sm">₦{plan.price.toLocaleString()}</p>
                      {plan.dataLimitGB ? (
                        <p className="text-[8px] text-gray-500">{plan.dataLimitGB}GB</p>
                      ) : (
                        <p className="text-[8px] text-emerald-500">Unlimited</p>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity */}
              <div>
                <Label className="text-white font-oswald-bold uppercase text-sm">Quantity</Label>
                <div className="flex items-center gap-4 mt-2">
                  <Button
                    variant="outline"
                    className="border-slate-700 text-white w-10 h-10"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    disabled={loading}
                  >
                    -
                  </Button>
                  <span className="text-2xl font-oswald-black text-white w-12 text-center">{quantity}</span>
                  <Button
                    variant="outline"
                    className="border-slate-700 text-white w-10 h-10"
                    onClick={() => setQuantity(quantity + 1)}
                    disabled={loading}
                  >
                    +
                  </Button>
                </div>
              </div>

              {/* Payment Method */}
              <div>
                <Label className="text-white font-oswald-bold uppercase text-sm">Payment Method</Label>
                <div className="grid grid-cols-2 gap-3 mt-2">
                  <button
                    className={`p-3 rounded-lg border-2 transition ${
                      paymentMethod === 'paystack' 
                        ? 'border-gold-500 bg-gold-500/10' 
                        : 'border-slate-700 hover:border-slate-600'
                    }`}
                    onClick={() => setPaymentMethod('paystack')}
                  >
                    <CreditCard className="h-5 w-5 text-gold-500 mx-auto mb-1" />
                    <p className="text-xs font-bold text-white">Paystack</p>
                  </button>
                  <button
                    className={`p-3 rounded-lg border-2 transition ${
                      paymentMethod === 'flutterwave' 
                        ? 'border-gold-500 bg-gold-500/10' 
                        : 'border-slate-700 hover:border-slate-600'
                    }`}
                    onClick={() => setPaymentMethod('flutterwave')}
                  >
                    <WalletIcon className="h-5 w-5 text-gold-500 mx-auto mb-1" />
                    <p className="text-xs font-bold text-white">Flutterwave</p>
                  </button>
                </div>
              </div>

              {/* Plan Details */}
              <div className="bg-slate-800/30 rounded-lg p-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Plan</span>
                  <span className="text-white font-bold">{selectedPlan.name}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Data</span>
                  <span className="text-white font-bold">{selectedPlan.dataLimitGB ? `${selectedPlan.dataLimitGB}GB` : 'Unlimited'}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Duration</span>
                  <span className="text-white font-bold">{selectedPlan.durationHours / 24} days</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Quantity</span>
                  <span className="text-white font-bold">{quantity}</span>
                </div>
                <div className="border-t border-slate-700 pt-2 flex justify-between">
                  <span className="text-lg font-oswald-bold text-white">Total</span>
                  <span className="text-2xl font-oswald-black text-gold-500">₦{totalPrice.toLocaleString()}</span>
                </div>
              </div>

              {/* Features */}
              <div className="grid grid-cols-2 gap-2">
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <CheckCircle className="h-4 w-4 text-emerald-400" />
                  Fast Speed
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <CheckCircle className="h-4 w-4 text-emerald-400" />
                  No Contracts
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <CheckCircle className="h-4 w-4 text-emerald-400" />
                  Instant Activation
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <CheckCircle className="h-4 w-4 text-emerald-400" />
                  99.9% Uptime
                </div>
              </div>

              {/* ============================================================ */}
              {/* PURCHASE BUTTONS */}
              {/* ============================================================ */}
              
              {/* Real Payment Button */}
              <Button
                onClick={handlePurchase}
                disabled={loading}
                className="w-full bg-gradient-to-r from-gold-500 to-amber-600 hover:from-gold-400 hover:to-amber-500 text-slate-950 font-oswald-black h-14 text-lg uppercase shadow-xl shadow-gold-500/20 hover:shadow-gold-500/40 transition-all"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>
                    <CreditCard className="h-5 w-5 mr-2" />
                    Pay ₦{totalPrice.toLocaleString()}
                  </>
                )}
              </Button>

              {/* Secure Payment Note */}
              <div className="flex items-center justify-center gap-2 text-xs text-gray-500">
                <Shield className="h-4 w-4 text-emerald-400" />
                <span>Secure payment via {paymentMethod === 'paystack' ? 'Paystack' : 'Flutterwave'}</span>
              </div>

              {/* ============================================================ */}
              {/* TEST BUTTON - Skip Payment (Only for testing) */}
              {/* ============================================================ */}
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-slate-700/50"></div>
                </div>
                <div className="relative flex justify-center text-xs">
                  <span className="bg-slate-900 px-4 text-gray-500">TEST MODE</span>
                </div>
              </div>

              <Button
                onClick={handleCreateTestVoucher}
                disabled={loading}
                variant="outline"
                className="w-full border-emerald-500/50 text-emerald-400 hover:bg-emerald-500/10 hover:text-emerald-300 font-oswald-black h-12 text-sm uppercase"
              >
                <Bug className="h-4 w-4 mr-2" />
                Create Test Voucher (Skip Payment)
              </Button>

              <p className="text-[10px] text-center text-gray-600">
                ⚡ Test mode: Creates a voucher directly in Firestore without payment.
                <br />
                For testing purposes only. No real money will be charged.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default VoucherPurchase;