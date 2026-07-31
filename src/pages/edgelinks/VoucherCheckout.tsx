// src/pages/edgelinks/VoucherSuccess.tsx

import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../features/auth/AuthContext';
import { getUserVouchers } from '../../features/edgelinks/services/voucherService';
import { UserVoucher } from '../../features/edgelinks/types/voucher.types';
import { VoucherStatusBadge } from '../../features/edgelinks/components/VoucherStatusBadge';
import { Navbar } from '../../components/Navbar';
import { Footer } from '../../components/Footer';

export default function VoucherSuccess() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [recentVoucher, setRecentVoucher] = useState<UserVoucher | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadRecentVoucher = async () => {
      if (!user) {
        navigate('/login');
        return;
      }

      try {
        const vouchers = await getUserVouchers(user.uid);
        if (vouchers.length > 0) {
          setRecentVoucher(vouchers[0]);
        }
      } catch (error) {
        console.error('Error loading recent voucher:', error);
      } finally {
        setLoading(false);
      }
    };

    loadRecentVoucher();
  }, [user, navigate]);

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-NG', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
  };

  const isExpired = (expiresAt: Date) => {
    return new Date() > expiresAt;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-950 to-[#0A1929] text-white">
        <Navbar />
        <div className="pt-32 flex items-center justify-center">
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-gold-500 border-t-transparent mb-4"></div>
            <p className="text-white text-lg">Loading your voucher...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 to-[#0A1929] text-white">
      <Navbar />
      <div className="pt-24 pb-12 px-4">
        <div className="max-w-2xl mx-auto">
          {/* Success Header */}
          <div className="text-center mb-8">
            <div className="text-6xl mb-4">🎉</div>
            <h1 className="text-3xl font-bold text-white mb-2">Payment Successful!</h1>
            <p className="text-gray-300">
              Your EdgeLinks Unlimited voucher has been activated and added to your dashboard.
            </p>
          </div>

          {/* Voucher Card */}
          {recentVoucher && (
            <div className="bg-slate-900 rounded-2xl overflow-hidden mb-6 border border-slate-800">
              <div className={`p-6 ${isExpired(recentVoucher.expiresAt) ? 'opacity-60' : ''}`}>
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <p className="text-gray-400 text-sm">Your Voucher Code</p>
                    <p className="text-3xl font-mono font-bold text-gold-500 tracking-wider">
                      {recentVoucher.voucherCode}
                    </p>
                  </div>
                  <VoucherStatusBadge 
                    status={isExpired(recentVoucher.expiresAt) ? 'expired' : 'active'} 
                    size="lg"
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div>
                    <p className="text-gray-400 text-sm">Plan</p>
                    <p className="text-white font-semibold">{recentVoucher.planName}</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Amount Paid</p>
                    <p className="text-white font-semibold">₦{recentVoucher.price.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Purchased On</p>
                    <p className="text-white font-semibold">{formatDate(recentVoucher.purchasedAt)}</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Expires On</p>
                    <p className="text-white font-semibold">{formatDate(recentVoucher.expiresAt)}</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Instructions */}
          <div className="bg-gold-500/10 border border-gold-500/30 rounded-xl p-6 mb-6">
            <h3 className="text-white font-semibold mb-3">How to Use Your Voucher</h3>
            <ol className="space-y-3 text-gray-300">
              <li className="flex gap-3">
                <span className="text-gold-500 font-bold">1.</span>
                Connect to the <span className="text-white font-semibold">EdgeLinks Unlimited</span> WiFi network on your device.
              </li>
              <li className="flex gap-3">
                <span className="text-gold-500 font-bold">2.</span>
                Open your browser. You will be redirected to the login portal.
              </li>
              <li className="flex gap-3">
                <span className="text-gold-500 font-bold">3.</span>
                Enter your voucher code and click <span className="text-white font-semibold">Connect</span>.
              </li>
              <li className="flex gap-3">
                <span className="text-gold-500 font-bold">4.</span>
                Start browsing with unlimited data!
              </li>
            </ol>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={() => navigate('/dashboard/user')}
              className="flex-1 bg-gradient-to-r from-gold-500 to-gold-600 text-slate-900 py-3 rounded-lg font-semibold hover:from-gold-400 hover:to-gold-500 transition"
            >
              Go to My Dashboard
            </button>
            <button
              onClick={() => {
                if (recentVoucher) {
                  navigator.clipboard.writeText(recentVoucher.voucherCode);
                  alert('Voucher code copied to clipboard!');
                }
              }}
              className="px-6 py-3 bg-slate-800 text-white rounded-lg hover:bg-slate-700 transition border border-slate-700"
            >
              Copy Code
            </button>
            <button
              onClick={() => navigate('/edgelinks/voucher')}
              className="px-6 py-3 bg-slate-800 text-white rounded-lg hover:bg-slate-700 transition border border-slate-700"
            >
              Buy Another
            </button>
          </div>

          {/* Support Link */}
          <p className="text-center text-gray-500 text-sm mt-8">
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
  );
}