// src/pages/payment/MockPayment.tsx
import React, { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';

const MockPayment = () => {
    const navigate = useNavigate();
    const { toast } = useToast();
    const [searchParams] = useSearchParams();
    const reference = searchParams.get('reference');

    useEffect(() => {
        // Simulate payment processing
        const timer = setTimeout(() => {
            toast({
                title: 'Mock Payment Successful!',
                description: 'This is a mock payment. In production, this would be a real payment gateway.',
                variant: 'success',
            });
            navigate(`/payment/callback?reference=${reference}&mock=true`);
        }, 2000);

        return () => clearTimeout(timer);
    }, [reference, navigate, toast]);

    return (
        <div className="min-h-screen bg-gradient-to-b from-slate-950 to-[#0A1929] text-white flex items-center justify-center">
            <div className="text-center">
                <Loader2 className="h-16 w-16 text-gold-500 animate-spin mx-auto mb-4" />
                <h2 className="text-2xl font-bold text-white mb-2">Processing Mock Payment</h2>
                <p className="text-gray-400">This is a test payment flow. No real money will be charged.</p>
                <p className="text-xs text-gray-500 mt-4">Reference: {reference}</p>
            </div>
        </div>
    );
};

export default MockPayment;