// src/pages/edgelinks/EdgeLinksVoucher.tsx

import React, { useState, useEffect } from 'react';
import { useAuth } from '../../features/auth/AuthContext';
import { useNavigate } from 'react-router-dom';
import { VOUCHER_PLANS, VoucherPlan } from '../../features/edgelinks/types/voucher.types';
import { isVoucherAvailable, initializePaystackPayment, initializeFlutterwavePayment } from '../../features/edgelinks/services/paymentService';
import { VoucherCard } from '../../features/edgelinks/components/VoucherCard';
import { Navbar } from '../../components/Navbar';
import { Footer } from '../../components/Footer';

export default function EdgeLinksVoucher() {
  const { user, userRole } = useAuth();
  const navigate = useNavigate();
  const [selectedPlan, setSelectedPlan] = useState<VoucherPlan | null>(null);
  const [loading, setLoading] = useState(false);
  const [availability, setAvailability] = useState<Record<string, { available: boolean; count: number }>>({});
  const [paymentMethod, setPaymentMethod] = useState<'paystack' | 'flutterwave'>('paystack');
  const [phoneNumber, setPhoneNumber] = useState('');

  useEffect(() => {
    const checkAvailability = async () => {
      const results: Record<string, { available: boolean; count: number }> = {};
      for (const plan of VOUCHER_PLANS) {
        const result = await isVoucherAvailable(plan.id);
        results[plan.id] = result;
      }
      setAvailability(results);
    };
    checkAvailability();
  }, []);

  const handleSubscribe = async (plan: VoucherPlan) => {
    if (!user) {
      navigate('/login', { state: { returnTo: '/edgelinks/voucher' } });
      return;
    }
    setSelectedPlan(plan);
  };

  const handlePayment = async () => {
    if (!selectedPlan || !user) return;

    setLoading(true);
    try {
      const userEmail = user.email || '';
      const userName = user.displayName || user.email?.split('@')[0] || 'User';
      const userRoleStr = userRole || 'user';

      let result;
      if (paymentMethod === 'paystack') {
        result = await initializePaystackPayment(
          selectedPlan,
          userEmail,
          user.uid,
          userName,
          userRoleStr
        );
      } else {
        if (!phoneNumber) {
          alert('Please enter your phone number');
          setLoading(false);
          return;
        }
        result = await initializeFlutterwavePayment(
          selectedPlan,
          userEmail,
          user.uid,
          userName,
          phoneNumber,
          userRoleStr
        );
      }

      if (result.success && result.authorization_url) {
        window.location.href = result.authorization_url;
      } else {
        alert(result.message || 'Payment initialization failed. Please try again.');
      }
    } catch (error) {
      console.error('Payment error:', error);
      alert('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const closeModal = () => {
    setSelectedPlan(null);
    setPaymentMethod('paystack');
    setPhoneNumber('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 to-[#0A1929] text-white">
      <Navbar />
      <div className="pt-24 pb-12 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              EdgeLinks <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-gold-600">Unlimited</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Affordable. Unlimited. Reliable. Accessible.
            </p>
            <p className="text-gray-400 mt-2">
              We supply the kit. We power it. You just subscribe & browse.
            </p>
          </div>

          {/* Voucher Plans Grid */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-white text-center mb-8">
              VOUCHER PLANS
            </h2>
            <p className="text-gray-400 text-center mb-8">
              Unlimited data on all voucher plans.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {VOUCHER_PLANS.map((plan) => (
                <VoucherCard
                  key={plan.id}
                  plan={plan}
                  onSubscribe={() => handleSubscribe(plan)}
                  isAvailable={availability[plan.id]?.available ?? true}
                  availableCount={availability[plan.id]?.count}
                />
              ))}
            </div>
          </div>

          {/* Features Section */}
          <div className="bg-slate-800/50 rounded-2xl p-8 mt-12">
            <h3 className="text-xl font-bold text-white text-center mb-6">Why Choose Us</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              <div>
                <div className="text-3xl mb-2">📜</div>
                <p className="text-white font-semibold">No Contracts</p>
              </div>
              <div>
                <div className="text-3xl mb-2">♾️</div>
                <p className="text-white font-semibold">Unlimited Data</p>
              </div>
              <div>
                <div className="text-3xl mb-2">☀️</div>
                <p className="text-white font-semibold">Solar Backup</p>
              </div>
              <div>
                <div className="text-3xl mb-2">🔄</div>
                <p className="text-white font-semibold">24/7 Support</p>
              </div>
            </div>
          </div>

          {/* Contact Section */}
          <div className="text-center mt-12 pt-8 border-t border-slate-800">
            <p className="text-gray-400">
              Need help? Contact us on WhatsApp:{' '}
              <a 
                href="https://wa.me/2348103141322" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-emerald-500 hover:text-emerald-400"
              >
                +234 810 314 1322
              </a>
            </p>
          </div>
        </div>
      </div>

      {/* Payment Modal */}
      {selectedPlan && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
          <div className="bg-slate-900 rounded-2xl max-w-md w-full p-6 border border-slate-800">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold text-white">
                Complete Payment - {selectedPlan.name}
              </h3>
              <button
                onClick={closeModal}
                className="text-gray-400 hover:text-white text-2xl"
              >
                ×
              </button>
            </div>
            
            <div className="mb-6">
              <div className="bg-slate-800 rounded-lg p-4 mb-4">
                <p className="text-gray-300">Plan: <span className="text-white font-semibold">{selectedPlan.name}</span></p>
                <p className="text-gray-300">Amount: <span className="text-gold-500 font-bold text-xl">₦{selectedPlan.price.toLocaleString()}</span></p>
                <p className="text-gray-300">Devices: <span className="text-white">{selectedPlan.maxDevices} devices</span></p>
                <p className="text-gray-300">Valid for: <span className="text-white">{selectedPlan.durationDays} days</span></p>
              </div>
              
              <label className="block text-white mb-2">Payment Method</label>
              <div className="flex gap-4 mb-4">
                <label className="flex items-center gap-2 text-white">
                  <input
                    type="radio"
                    value="paystack"
                    checked={paymentMethod === 'paystack'}
                    onChange={(e) => setPaymentMethod(e.target.value as 'paystack')}
                    className="w-4 h-4"
                  />
                  Paystack (Card)
                </label>
                <label className="flex items-center gap-2 text-white">
                  <input
                    type="radio"
                    value="flutterwave"
                    checked={paymentMethod === 'flutterwave'}
                    onChange={(e) => setPaymentMethod(e.target.value as 'flutterwave')}
                    className="w-4 h-4"
                  />
                  Flutterwave
                </label>
              </div>
              
              {paymentMethod === 'flutterwave' && (
                <input
                  type="tel"
                  placeholder="Your phone number (e.g., 08012345678)"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  className="w-full px-4 py-2 rounded-lg bg-slate-800 text-white border border-slate-700 focus:outline-none focus:border-gold-500 mb-4"
                />
              )}
              
              <p className="text-sm text-gray-400 mb-4">
                {user ? `Paying as: ${user.email}` : 'Please login to continue'}
              </p>
            </div>
            
            <button
              onClick={handlePayment}
              disabled={loading || (paymentMethod === 'flutterwave' && !phoneNumber)}
              className="w-full bg-gradient-to-r from-gold-500 to-gold-600 text-slate-900 py-3 rounded-lg font-semibold hover:from-gold-400 hover:to-gold-500 transition disabled:opacity-50"
            >
              {loading ? 'Processing...' : `Pay ₦${selectedPlan.price.toLocaleString()}`}
            </button>
            
            <button
              onClick={closeModal}
              className="w-full mt-3 text-gray-400 py-2 rounded-lg hover:text-white transition"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}