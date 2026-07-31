// src/pages/edgefunds/InvestmentPlans.tsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  TrendingUp, DollarSign, Clock, Shield,
  CheckCircle, ArrowRight, Users, Building2,
  Percent, Zap, Award, Wallet, PiggyBank,
  Briefcase, AlertCircle, Loader2
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/features/auth/AuthContext';
import { collection, query, where, getDocs, doc, updateDoc, increment, serverTimestamp, addDoc } from 'firebase/firestore';
import { db } from '@/core/config/firebase';

interface InvestmentPlan {
  id: string;
  name: string;
  description: string;
  minAmount: number;
  maxAmount: number;
  returns: string;
  lockup: string;
  target: string;
  raised: string;
  progress: number;
  spots: number;
  filled: number;
  color: string;
  features: string[];
}

const InvestmentPlans = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { currentUser, userData, isAuthenticated } = useAuth();
  const [plans, setPlans] = useState<InvestmentPlan[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPlans();
  }, []);

  const fetchPlans = async () => {
    setLoading(true);
    try {
      const plansRef = collection(db, 'investment_plans');
      const plansSnapshot = await getDocs(plansRef);

      const fetchedPlans: InvestmentPlan[] = [];
      plansSnapshot.forEach(doc => {
        const data = doc.data();
        fetchedPlans.push({
          id: doc.id,
          name: data.name || 'Investment Plan',
          description: data.description || '',
          minAmount: data.minAmount || 25000,
          maxAmount: data.maxAmount || 500000,
          returns: data.returns || '5% monthly',
          lockup: data.lockup || '3 months minimum',
          target: data.target || '₦0',
          raised: data.raised || '₦0',
          progress: data.progress || 0,
          spots: data.spots || 10,
          filled: data.filled || 0,
          color: data.color || 'from-gold-500 to-amber-600',
          features: data.features || ['Asset-Backed', 'Monthly Returns']
        });
      });

      if (fetchedPlans.length === 0) {
        setPlans([
          {
            id: 'default-1',
            name: 'Bandwidth Infrastructure',
            description: 'Help us increase network throughput in high-density clusters.',
            minAmount: 25000,
            maxAmount: 500000,
            returns: '5% monthly',
            lockup: '3 months minimum',
            target: '₦2,500,000',
            raised: '₦1,200,000',
            progress: 48,
            spots: 25,
            filled: 12,
            color: 'from-gold-500 to-amber-600',
            features: ['Asset-Backed', 'Monthly Returns', '3-Month Lock-up']
          },
          {
            id: 'default-2',
            name: 'Solar Infrastructure',
            description: 'Power our network equipment with renewable energy solutions.',
            minAmount: 50000,
            maxAmount: 1000000,
            returns: '5% monthly',
            lockup: '3 months minimum',
            target: '₦5,000,000',
            raised: '₦850,000',
            progress: 17,
            spots: 50,
            filled: 8,
            color: 'from-emerald-500 to-green-600',
            features: ['Green Energy', 'Asset-Backed', 'Monthly Returns']
          },
          {
            id: 'default-3',
            name: 'Premium Portfolio',
            description: 'Diversified investment across bandwidth, solar, and new markets.',
            minAmount: 250000,
            maxAmount: 5000000,
            returns: '5-7% monthly',
            lockup: '6 months minimum',
            target: '₦10,000,000',
            raised: '₦2,500,000',
            progress: 25,
            spots: 10,
            filled: 3,
            color: 'from-purple-500 to-pink-600',
            features: ['Diversified', 'Higher Returns', 'Priority Support']
          }
        ]);
      } else {
        setPlans(fetchedPlans);
      }
    } catch (error) {
      console.error('Error fetching investment plans:', error);
      setPlans([
        {
          id: 'default-1',
          name: 'Bandwidth Infrastructure',
          description: 'Help us increase network throughput in high-density clusters.',
          minAmount: 25000,
          maxAmount: 500000,
          returns: '5% monthly',
          lockup: '3 months minimum',
          target: '₦2,500,000',
          raised: '₦1,200,000',
          progress: 48,
          spots: 25,
          filled: 12,
          color: 'from-gold-500 to-amber-600',
          features: ['Asset-Backed', 'Monthly Returns', '3-Month Lock-up']
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleJoinPlan = async (plan: InvestmentPlan) => {
    if (!isAuthenticated) {
      toast({
        title: 'Authentication Required',
        description: 'Please sign up or log in to invest.',
        variant: 'default'
      });
      navigate('/signup');
      return;
    }

    if (!userData?.roles?.is_investor) {
      toast({
        title: 'Investor Role Required',
        description: 'Please complete the investor onboarding to invest.',
        variant: 'default'
      });
      navigate('/onboarding/investor');
      return;
    }

    try {
      const investmentsRef = collection(db, 'investments');
      await addDoc(investmentsRef, {
        userId: currentUser?.uid,
        userEmail: currentUser?.email,
        userFullName: userData?.full_name || '',
        planId: plan.id,
        planName: plan.name,
        amount: plan.minAmount,
        returns: plan.returns,
        lockup: plan.lockup,
        status: 'pending',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });

      const planRef = doc(db, 'investment_plans', plan.id);
      await updateDoc(planRef, {
        filled: increment(1)
      });

      toast({
        title: 'Investment Request Submitted!',
        description: `You've selected the ${plan.name} plan. An investment representative will contact you shortly.`,
        variant: 'success'
      });

      navigate('/dashboard/investor');
    } catch (error) {
      console.error('Error joining plan:', error);
      toast({
        title: 'Error',
        description: 'Failed to submit investment request. Please try again.',
        variant: 'destructive'
      });
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-950 via-[#0A1929] to-slate-950 text-white flex items-center justify-center">
        <Loader2 className="h-12 w-12 animate-spin text-gold-500" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-[#0A1929] to-slate-950 text-white">
      <Navbar />

      <div className="pt-32 pb-12 px-4">
        <div className="container mx-auto max-w-6xl">
          {/* Header */}
          <div className="text-center mb-12">
            <Badge className="mb-4 px-4 py-1 bg-gradient-to-r from-gold-500/20 to-amber-600/20 border-gold-500/30 text-gold-300">
              <Wallet className="h-3 w-3 mr-2" />
              Investment Plans
            </Badge>
            <h1 className="font-oswald-black text-4xl md:text-6xl font-black text-white uppercase tracking-tight">
              Choose Your{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-amber-500">
                Plan
              </span>
            </h1>
            <p className="text-xl text-slate-300/90 max-w-2xl mx-auto mt-4">
              Invest in real infrastructure and earn sustainable returns.
            </p>
          </div>

          {/* Plans Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {plans.map((plan) => {
              return (
                <Card key={plan.id} className="bg-slate-900/30 border border-slate-800 hover:border-gold-500/30 transition-all">
                  <CardContent className="p-6">
                    <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${plan.color} mb-4`}>
                      <TrendingUp className="h-7 w-7 text-white" />
                    </div>
                    <h3 className="font-oswald-black text-xl text-white uppercase">{plan.name}</h3>
                    <p className="text-slate-400 text-sm mt-2">{plan.description}</p>

                    <div className="mt-4 space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-400">Min Investment</span>
                        <span className="text-white font-bold">₦{plan.minAmount.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-400">Max Investment</span>
                        <span className="text-white font-bold">₦{plan.maxAmount.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-400">Returns</span>
                        <span className="text-emerald-400 font-bold">{plan.returns}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-400">Lock-up</span>
                        <span className="text-amber-400 font-bold">{plan.lockup}</span>
                      </div>
                    </div>

                    {/* Progress */}
                    <div className="mt-4 space-y-2">
                      <div className="flex justify-between text-xs">
                        <span className="text-gray-400">Funding Progress</span>
                        <span className="text-gold-500">{plan.raised} / {plan.target}</span>
                      </div>
                      <div className="w-full bg-slate-800 rounded-full h-1.5">
                        <div
                          className="bg-gradient-to-r from-gold-500 to-amber-600 h-1.5 rounded-full transition-all"
                          style={{ width: `${plan.progress}%` }}
                        />
                      </div>
                    </div>

                    <div className="flex justify-between text-xs text-gray-500 mt-2">
                      <span>{plan.filled} of {plan.spots} spots filled</span>
                      <span>{plan.spots - plan.filled} spots left</span>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {plan.features.map((feature) => (
                        <Badge key={feature} className="bg-slate-800 text-slate-300 text-[8px] uppercase">
                          {feature}
                        </Badge>
                      ))}
                    </div>

                    <Button
                      onClick={() => handleJoinPlan(plan)}
                      className="w-full mt-4 bg-gradient-to-r from-gold-500 to-amber-600 hover:from-gold-400 hover:to-amber-500 text-slate-950 font-oswald-black uppercase"
                    >
                      Invest Now
                      <ArrowRight className="h-4 w-4 ml-2" />
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Disclaimers */}
          <div className="bg-slate-900/30 border border-slate-800 rounded-2xl p-6">
            <div className="flex items-start gap-3">
              <AlertCircle className="h-5 w-5 text-amber-500 mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-sm text-amber-400 font-bold">Important Disclaimers</p>
                <ul className="text-xs text-gray-400 space-y-1 mt-2">
                  <li>• All returns are projections and not guaranteed. Actual returns may vary.</li>
                  <li>• Investments are asset-backed and secured by physical infrastructure.</li>
                  <li>• Minimum lock-up periods apply. Early withdrawal may incur penalties.</li>
                  <li>• Always conduct your own due diligence before investing.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InvestmentPlans;