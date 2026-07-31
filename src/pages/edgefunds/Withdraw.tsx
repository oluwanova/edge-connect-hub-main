// src/pages/edgefunds/Withdraw.tsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Wallet, ArrowRight, CheckCircle, AlertCircle,
  DollarSign, Clock, Shield, Banknote,
  Calendar, AlertTriangle, Loader2
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/features/auth/AuthContext';
import { ProtectedRoute } from '@/features/auth/ProtectedRoute';

const WithdrawContent = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { userData } = useAuth();
  const [amount, setAmount] = useState('');
  const [bankName, setBankName] = useState('');
  const [accountNumber, setAccountNumber] = useState('');
  const [accountName, setAccountName] = useState('');
  const [loading, setLoading] = useState(false);

  const availableBalance = 12500; // Mock balance
  const pendingReturns = 5000; // Mock pending returns

  const handleWithdraw = () => {
    const numAmount = parseFloat(amount);
    if (!amount || numAmount <= 0) {
      toast({
        title: 'Invalid Amount',
        description: 'Please enter a valid amount to withdraw.',
        variant: 'destructive'
      });
      return;
    }

    if (numAmount > availableBalance) {
      toast({
        title: 'Insufficient Balance',
        description: 'You do not have enough available balance for this withdrawal.',
        variant: 'destructive'
      });
      return;
    }

    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      toast({
        title: 'Withdrawal Request Submitted!',
        description: 'Your withdrawal request has been processed. Funds will be sent to your account within 1-3 business days.',
        variant: 'success'
      });
      navigate('/edgefunds/portfolio');
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-[#0A1929] to-slate-950 text-white">
      <Navbar />
      
      <div className="pt-32 pb-12 px-4">
        <div className="container mx-auto max-w-3xl">
          {/* Header */}
          <div className="text-center mb-8">
            <Badge className="mb-4 px-4 py-1 bg-gradient-to-r from-gold-500/20 to-amber-600/20 border-gold-500/30 text-gold-300">
              <Wallet className="h-3 w-3 mr-2" />
              Withdraw Funds
            </Badge>
            <h1 className="font-oswald-black text-3xl md:text-4xl font-black text-white uppercase tracking-tight">
              Withdraw{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-amber-500">
                Earnings
              </span>
            </h1>
            <p className="text-slate-300/90 mt-2">
              Withdraw your investment returns to your bank account.
            </p>
          </div>

          {/* Balance Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            <Card className="bg-slate-900/30 border-slate-800">
              <CardContent className="p-4 text-center">
                <p className="text-xs text-gray-400 uppercase tracking-wider">Available Balance</p>
                <p className="text-3xl font-oswald-black text-gold-500">₦{availableBalance.toLocaleString()}</p>
                <p className="text-xs text-gray-500 mt-1">Ready for withdrawal</p>
              </CardContent>
            </Card>
            <Card className="bg-slate-900/30 border-slate-800">
              <CardContent className="p-4 text-center">
                <p className="text-xs text-gray-400 uppercase tracking-wider">Pending Returns</p>
                <p className="text-3xl font-oswald-black text-emerald-500">₦{pendingReturns.toLocaleString()}</p>
                <p className="text-xs text-gray-500 mt-1">Unlocked soon</p>
              </CardContent>
            </Card>
          </div>

          {/* Withdrawal Form */}
          <Card className="bg-slate-900/30 border-slate-800">
            <CardContent className="p-6">
              <div className="space-y-6">
                <div>
                  <Label className="text-white font-oswald-bold uppercase text-sm">Amount (₦)</Label>
                  <div className="relative mt-1">
                    <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
                    <Input
                      type="number"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      placeholder="Enter amount to withdraw"
                      className="pl-10 bg-slate-800/50 border-slate-700 text-white"
                      min={1000}
                      step={500}
                    />
                  </div>
                  <p className="text-xs text-gray-500 mt-1">Minimum withdrawal: ₦1,000</p>
                </div>

                <div>
                  <Label className="text-white font-oswald-bold uppercase text-sm">Bank Name</Label>
                  <Input
                    type="text"
                    value={bankName}
                    onChange={(e) => setBankName(e.target.value)}
                    placeholder="Enter your bank name"
                    className="mt-1 bg-slate-800/50 border-slate-700 text-white"
                  />
                </div>

                <div>
                  <Label className="text-white font-oswald-bold uppercase text-sm">Account Number</Label>
                  <Input
                    type="text"
                    value={accountNumber}
                    onChange={(e) => setAccountNumber(e.target.value)}
                    placeholder="Enter your account number"
                    className="mt-1 bg-slate-800/50 border-slate-700 text-white"
                    maxLength={10}
                  />
                </div>

                <div>
                  <Label className="text-white font-oswald-bold uppercase text-sm">Account Name</Label>
                  <Input
                    type="text"
                    value={accountName}
                    onChange={(e) => setAccountName(e.target.value)}
                    placeholder="Enter the account name"
                    className="mt-1 bg-slate-800/50 border-slate-700 text-white"
                  />
                </div>

                {/* Warning */}
                <div className="p-4 bg-amber-500/10 border border-amber-500/30 rounded-lg">
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="h-5 w-5 text-amber-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-sm text-amber-400 font-bold">Important</p>
                      <ul className="text-xs text-amber-400/80 space-y-1 mt-1">
                        <li>• Withdrawals are processed within 1-3 business days</li>
                        <li>• A processing fee of 1.5% applies to all withdrawals</li>
                        <li>• Please ensure your bank details are correct</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <Button
                  onClick={handleWithdraw}
                  disabled={loading || !amount || !bankName || !accountNumber || !accountName}
                  className="w-full bg-gradient-to-r from-gold-500 to-amber-600 hover:from-gold-400 hover:to-amber-500 text-slate-950 font-oswald-black h-12 text-lg uppercase"
                >
                  {loading ? (
                    <>
                      <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      Withdraw Funds
                      <ArrowRight className="h-5 w-5 ml-2" />
                    </>
                  )}
                </Button>

                <div className="text-center">
                  <Button
                    variant="ghost"
                    onClick={() => navigate('/edgefunds/portfolio')}
                    className="text-gray-400 hover:text-white"
                  >
                    Back to Portfolio
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

const Withdraw = () => {
  return (
    <ProtectedRoute requiredRole="investor">
      <WithdrawContent />
    </ProtectedRoute>
  );
};

export default Withdraw;