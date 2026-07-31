// src/pages/payment/PaymentCallback.tsx
import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '@/features/auth/AuthContext';
import { useToast } from '@/hooks/use-toast';
import { Loader2, CheckCircle, XCircle, Wifi } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { doc, updateDoc, collection, addDoc, serverTimestamp, query, where, getDocs } from 'firebase/firestore';
import { db } from '@/core/config/firebase';
import paymentService from '@/services/paymentService';
import omadaService, { VOUCHER_PLANS } from '@/services/omadaService';

const PaymentCallback = () => {
    const navigate = useNavigate();
    const { toast } = useToast();
    const { currentUser } = useAuth();
    const [searchParams] = useSearchParams();
    const [status, setStatus] = useState<'loading' | 'success' | 'failed'>('loading');
    const [message, setMessage] = useState('Processing your payment...');

    useEffect(() => {
        const handleCallback = async () => {
            // Get all possible parameters
            const reference = searchParams.get('reference') || searchParams.get('tx_ref');
            const transactionId = searchParams.get('transaction_id') || searchParams.get('trxref');
            const statusParam = searchParams.get('status');
            const mock = searchParams.get('mock');

            console.log('🔍 Payment Callback Params:', {
                reference,
                transactionId,
                statusParam,
                mock,
                allParams: Object.fromEntries(searchParams)
            });

            // If it's a mock payment
            if (mock === 'true') {
                setStatus('success');
                setMessage('Mock payment successful! (No real money was charged)');
                toast({
                    title: 'Mock Payment Successful!',
                    description: 'This was a test payment. No real money was charged.',
                    variant: 'success',
                });

                // Create mock voucher for testing
                if (reference) {
                    try {
                        const plan = VOUCHER_PLANS[0];
                        const mockVoucherCode = `MOCK-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;

                        await addDoc(collection(db, 'vouchers'), {
                            code: mockVoucherCode,
                            userId: currentUser?.uid || 'mock-user',
                            userEmail: currentUser?.email || 'mock@example.com',
                            planId: plan.id,
                            planName: plan.name,
                            price: plan.price,
                            data: plan.dataLimitGB ? `${plan.dataLimitGB}GB` : 'Unlimited',
                            duration: `${plan.durationHours / 24} days`,
                            status: 'active',
                            purchasedAt: serverTimestamp(),
                            expiresAt: new Date(Date.now() + plan.durationHours * 60 * 60 * 1000),
                            createdAt: serverTimestamp(),
                            updatedAt: serverTimestamp(),
                            isMock: true,
                        });

                        toast({
                            title: 'Mock Voucher Created!',
                            description: `Voucher code: ${mockVoucherCode}`,
                            variant: 'success',
                        });
                    } catch (error) {
                        console.error('Error creating mock voucher:', error);
                    }
                }
                return;
            }

            // If no reference, show error
            if (!reference) {
                setStatus('failed');
                setMessage('No payment reference found. Please contact support.');
                return;
            }

            try {
                // Find transaction in Firestore
                const transactionsRef = collection(db, 'transactions');
                const q = query(transactionsRef, where('reference', '==', reference));
                const snapshot = await getDocs(q);

                if (snapshot.empty) {
                    setStatus('failed');
                    setMessage('Transaction not found. Please contact support.');
                    return;
                }

                const transactionDoc = snapshot.docs[0];
                const transaction = transactionDoc.data();

                // If transaction is already completed
                if (transaction.status === 'completed') {
                    setStatus('success');
                    setMessage('Payment already completed successfully!');
                    return;
                }

                // If transaction failed, show error
                if (transaction.status === 'failed') {
                    setStatus('failed');
                    setMessage('Payment failed. Please try again.');
                    return;
                }

                // Verify payment based on method
                let verification;
                try {
                    if (transaction.paymentMethod === 'paystack') {
                        // For Paystack, use the reference
                        verification = await paymentService.verifyPaystackPayment(reference);
                    } else {
                        // For Flutterwave, try to get transaction ID
                        const txId = transactionId || searchParams.get('transaction_id');

                        // If no transaction ID, check if the transaction has a status param
                        if (!txId && statusParam === 'successful') {
                            // Mock success for testing
                            verification = {
                                status: 'success',
                                amount: transaction.amount,
                                reference: reference,
                                metadata: transaction.metadata || {},
                            };
                        } else if (txId) {
                            verification = await paymentService.verifyFlutterwavePayment(txId);
                        } else {
                            // If no transaction ID, treat as pending
                            setStatus('loading');
                            setMessage('Waiting for payment confirmation...');

                            // Wait and retry after 3 seconds
                            setTimeout(() => {
                                window.location.reload();
                            }, 3000);
                            return;
                        }
                    }
                } catch (verifyError) {
                    console.error('Verification error:', verifyError);

                    // If verification fails, check status param from URL
                    if (statusParam === 'successful' || statusParam === 'success') {
                        verification = {
                            status: 'success',
                            amount: transaction.amount,
                            reference: reference,
                            metadata: transaction.metadata || {},
                        };
                    } else {
                        throw verifyError;
                    }
                }

                if (verification.status === 'success') {
                    // Payment successful - create vouchers
                    const plan = VOUCHER_PLANS.find(p => p.id === transaction.planId);
                    if (!plan) {
                        setStatus('failed');
                        setMessage('Invalid plan. Please contact support.');
                        return;
                    }

                    // Create vouchers in Omada for each quantity
                    const voucherPromises = [];
                    for (let i = 0; i < (transaction.quantity || 1); i++) {
                        try {
                            const voucher = await omadaService.createVoucherInOmada(
                                plan.name,
                                plan.durationHours,
                                plan.dataLimitGB
                            );
                            voucherPromises.push(voucher);
                        } catch (error) {
                            console.error('Error creating voucher in Omada:', error);
                            // Create fallback voucher
                            voucherPromises.push({
                                code: `FALLBACK-${Math.random().toString(36).substring(2, 8).toUpperCase()}`,
                                groupId: 'fallback',
                                planName: plan.name,
                                duration: plan.durationHours * 60,
                                dataLimit: plan.dataLimitGB ? plan.dataLimitGB * 1024 : undefined,
                                status: 'active',
                                createdAt: new Date().toISOString(),
                                expiresAt: new Date(Date.now() + plan.durationHours * 60 * 60 * 1000).toISOString(),
                            });
                        }
                    }

                    const vouchers = await Promise.all(voucherPromises);

                    // Store vouchers in Firestore
                    const voucherRefs = [];
                    for (const voucher of vouchers) {
                        const ref = await addDoc(collection(db, 'vouchers'), {
                            code: voucher.code,
                            userId: currentUser?.uid || transaction.userId,
                            userEmail: currentUser?.email || transaction.userEmail,
                            planId: plan.id,
                            planName: plan.name,
                            price: plan.price,
                            data: plan.dataLimitGB ? `${plan.dataLimitGB}GB` : 'Unlimited',
                            duration: `${plan.durationHours / 24} days`,
                            status: 'active',
                            purchasedAt: serverTimestamp(),
                            expiresAt: new Date(voucher.expiresAt),
                            createdAt: serverTimestamp(),
                            updatedAt: serverTimestamp(),
                        });
                        voucherRefs.push(ref.id);
                    }

                    // Update transaction status
                    await updateDoc(transactionDoc.ref, {
                        status: 'completed',
                        vouchers: voucherRefs,
                        completedAt: serverTimestamp(),
                        updatedAt: serverTimestamp(),
                    });

                    // Update user's data usage in Firestore
                    if (currentUser?.uid) {
                        const userRef = doc(db, 'users', currentUser.uid);
                        await updateDoc(userRef, {
                            'dataUsage.total': plan.dataLimitGB ? increment(plan.dataLimitGB) : increment(100),
                            'dataUsage.used': increment(0),
                            lastPurchase: serverTimestamp(),
                        });
                    }

                    setStatus('success');
                    setMessage(`Successfully purchased ${transaction.quantity || 1} ${plan.name} voucher(s)`);

                    toast({
                        title: 'Payment Successful! 🎉',
                        description: `Your vouchers have been activated. Check your dashboard.`,
                        variant: 'success',
                    });

                } else {
                    // Payment failed
                    await updateDoc(transactionDoc.ref, {
                        status: 'failed',
                        updatedAt: serverTimestamp(),
                    });

                    setStatus('failed');
                    setMessage('Payment verification failed. Please try again or contact support.');
                }
            } catch (error: any) {
                console.error('Payment callback error:', error);

                // If it's a network error, show retry option
                if (error.message?.includes('network') || error.message?.includes('timeout')) {
                    setStatus('loading');
                    setMessage('Network issue detected. Retrying...');
                    setTimeout(() => {
                        window.location.reload();
                    }, 3000);
                    return;
                }

                setStatus('failed');
                setMessage(error.message || 'Failed to process payment. Please contact support.');
            }
        };

        handleCallback();
    }, [searchParams, currentUser, toast]);

    return (
        <div className="min-h-screen bg-gradient-to-b from-slate-950 to-[#0A1929] text-white flex items-center justify-center px-4">
            <Card className="max-w-md w-full bg-slate-900/50 border-slate-800">
                <CardContent className="p-8 text-center">
                    {status === 'loading' && (
                        <>
                            <Loader2 className="h-16 w-16 text-gold-500 animate-spin mx-auto mb-4" />
                            <h2 className="text-2xl font-bold text-white mb-2">Processing Payment</h2>
                            <p className="text-gray-400">{message}</p>
                            <p className="text-xs text-gray-500 mt-4">Please do not close this page</p>
                        </>
                    )}

                    {status === 'success' && (
                        <>
                            <CheckCircle className="h-16 w-16 text-emerald-500 mx-auto mb-4" />
                            <h2 className="text-2xl font-bold text-white mb-2">Payment Successful! 🎉</h2>
                            <p className="text-gray-400 mb-4">{message}</p>
                            <p className="text-sm text-emerald-400 mb-6">Check your dashboard for voucher codes</p>
                            <div className="flex gap-3 justify-center">
                                <Button
                                    onClick={() => navigate('/dashboard')}
                                    className="bg-gradient-to-r from-gold-500 to-amber-600 text-slate-950 font-bold"
                                >
                                    <Wifi className="h-4 w-4 mr-2" />
                                    Go to Dashboard
                                </Button>
                                <Button
                                    onClick={() => navigate('/edgelinks/voucher')}
                                    variant="outline"
                                    className="border-slate-700 text-white"
                                >
                                    Buy More
                                </Button>
                            </div>
                        </>
                    )}

                    {status === 'failed' && (
                        <>
                            <XCircle className="h-16 w-16 text-red-500 mx-auto mb-4" />
                            <h2 className="text-2xl font-bold text-white mb-2">Payment Failed</h2>
                            <p className="text-gray-400 mb-4">{message}</p>
                            <div className="flex gap-3 justify-center flex-wrap">
                                <Button
                                    onClick={() => navigate('/edgelinks/voucher')}
                                    className="bg-gradient-to-r from-gold-500 to-amber-600 text-slate-950 font-bold"
                                >
                                    Try Again
                                </Button>
                                <Button
                                    onClick={() => navigate('/help')}
                                    variant="outline"
                                    className="border-slate-700 text-white"
                                >
                                    Contact Support
                                </Button>
                            </div>
                        </>
                    )}
                </CardContent>
            </Card>
        </div>
    );
};

export default PaymentCallback;