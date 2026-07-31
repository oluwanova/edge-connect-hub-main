// src/pages/auth/Signup.tsx
import React, { useState, useEffect } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { useAuth } from '@/features/auth/AuthContext';
import { referralCodeGenerator } from '@/features/referrals/utils/referralCodeGenerator';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { AlertCircle, Loader2, Mail, Lock, User, Phone, ArrowRight, Chrome, Zap, Gift } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function SignupPage() {
    const navigate = useNavigate();
    const location = useLocation();
    const { toast } = useToast();
    const { signup, loginWithGoogle, userData } = useAuth();

    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        phoneNumber: '',
        password: '',
        confirmPassword: '',
        role: 'tenant',
        referralCode: ''
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    // Extract referral code from URL on mount
    useEffect(() => {
        const { code } = referralCodeGenerator.extractFromUrl();
        if (code) {
            setFormData(prev => ({ ...prev, referralCode: code }));
            toast({
                title: 'Referral Code Detected!',
                description: `You were referred by code: ${code}`,
                variant: 'success'
            });
        }
    }, [toast]);

    // Redirect if already logged in
    useEffect(() => {
        if (userData) {
            navigate(`/dashboard/user`, { replace: true });
        }
    }, [userData, navigate]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        // Validation
        if (!formData.fullName || !formData.email || !formData.password || !formData.phoneNumber) {
            setError('All fields are required');
            return;
        }

        if (formData.password.length < 6) {
            setError('Password must be at least 6 characters');
            return;
        }

        if (formData.password !== formData.confirmPassword) {
            setError('Passwords do not match');
            return;
        }

        setLoading(true);

        try {
            await signup(
                formData.email,
                formData.password,
                {
                    fullName: formData.fullName,
                    phoneNumber: formData.phoneNumber,
                    role: formData.role
                },
                formData.referralCode || undefined
            );

            toast({
                title: 'Account Created!',
                description: 'Welcome to EdgeLinks',
                variant: 'success'
            });

            navigate('/dashboard/user', { replace: true });

        } catch (err: any) {
            console.error('Signup error:', err);
            setError(err.message || 'Failed to create account');
            toast({
                title: 'Signup Failed',
                description: err.message || 'An error occurred',
                variant: 'destructive'
            });
        } finally {
            setLoading(false);
        }
    };

    const handleGoogleSignup = async () => {
        setError('');
        setLoading(true);

        try {
            await loginWithGoogle();
            toast({
                title: 'Account Created!',
                description: 'Successfully signed up with Google',
                variant: 'success'
            });
        } catch (err: any) {
            console.error('Google signup error:', err);
            setError(err.message || 'Failed to sign up with Google');
            toast({
                title: 'Signup Failed',
                description: err.message || 'Google sign-up failed',
                variant: 'destructive'
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen pt-16 sm:pt-20 bg-gradient-to-b from-slate-950 to-[#0A1929] flex items-start md:items-center justify-center px-4 py-8 sm:py-12 md:py-16 lg:py-24">
            <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:50px_50px]" />

            <Card className="w-full max-w-md bg-slate-900/50 border-slate-800 backdrop-blur-xl relative z-10">
                <CardHeader className="space-y-1 text-center">
                    <div className="flex justify-center mb-4">
                        <div className="p-3 rounded-2xl bg-gradient-to-r from-gold-500/20 to-gold-600/20">
                            <Zap className="h-8 w-8 text-gold-500" />
                        </div>
                    </div>
                    <CardTitle className="text-2xl font-bold text-white">Create Account</CardTitle>
                    <CardDescription className="text-gray-500">
                        Join the EdgeLinks community
                    </CardDescription>
                    {formData.referralCode && (
                        <div className="mt-2 p-2 bg-gold-500/10 border border-gold-500/30 rounded-lg flex items-center justify-center gap-2">
                            <Gift className="h-4 w-4 text-gold-500" />
                            <span className="text-xs text-gold-500">Referral Code Applied: {formData.referralCode}</span>
                        </div>
                    )}
                </CardHeader>

                <CardContent className="space-y-6">
                    {/* Google Sign Up */}
                    <Button
                        onClick={handleGoogleSignup}
                        disabled={loading}
                        variant="outline"
                        className="w-full h-12 border-slate-700 bg-slate-800/50 hover:bg-slate-800 text-white relative"
                    >
                        {loading ? (
                            <Loader2 className="h-5 w-5 animate-spin mr-2" />
                        ) : (
                            <Chrome className="h-5 w-5 mr-2" />
                        )}
                        Continue with Google
                    </Button>

                    <div className="relative">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-slate-800"></div>
                        </div>
                        <div className="relative flex justify-center text-xs uppercase">
                            <span className="bg-slate-900 px-2 text-gray-500">Or sign up with email</span>
                        </div>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        {error && (
                            <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-lg flex items-start gap-2">
                                <AlertCircle className="h-5 w-5 text-red-500 shrink-0 mt-0.5" />
                                <p className="text-sm text-red-500">{error}</p>
                            </div>
                        )}

                        <div className="space-y-2">
                            <Label htmlFor="fullName" className="text-white">Full Name</Label>
                            <div className="relative">
                                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-500" />
                                <Input
                                    id="fullName"
                                    name="fullName"
                                    placeholder="John Doe"
                                    value={formData.fullName}
                                    onChange={handleChange}
                                    className="pl-10 bg-slate-800 border-slate-700 text-white placeholder:text-gray-600 uppercase"
                                    required
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="email" className="text-white">Email</Label>
                            <div className="relative">
                                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-500" />
                                <Input
                                    id="email"
                                    name="email"
                                    type="email"
                                    placeholder="you@example.com"
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="pl-10 bg-slate-800 border-slate-700 text-white placeholder:text-gray-600"
                                    required
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="phoneNumber" className="text-white">Phone Number</Label>
                            <div className="relative">
                                <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-500" />
                                <Input
                                    id="phoneNumber"
                                    name="phoneNumber"
                                    type="tel"
                                    placeholder="+234 123 456 7890"
                                    value={formData.phoneNumber}
                                    onChange={handleChange}
                                    className="pl-10 bg-slate-800 border-slate-700 text-white placeholder:text-gray-600"
                                    required
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="role" className="text-white">I want to join as</Label>
                            <select
                                id="role"
                                name="role"
                                value={formData.role}
                                onChange={handleChange}
                                className="w-full bg-slate-800 border border-slate-700 text-white rounded-lg px-3 py-2"
                                required
                            >
                                <option value="tenant">Tenant / Resident</option>
                                <option value="landlord">Landlord / Property Owner</option>
                                <option value="champion">Champion / Campaigner</option>
                                <option value="caretaker">Caretaker / Manager</option>
                                <option value="investor">Investor</option>
                            </select>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="referralCode" className="text-white">Referral Code (Optional)</Label>
                            <Input
                                id="referralCode"
                                name="referralCode"
                                placeholder="Enter referral code"
                                value={formData.referralCode}
                                onChange={handleChange}
                                className="bg-slate-800 border-slate-700 text-white placeholder:text-gray-600 uppercase"
                            />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="password" className="text-white">Password</Label>
                                <div className="relative">
                                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-500" />
                                    <Input
                                        id="password"
                                        name="password"
                                        type="password"
                                        placeholder="••••••••"
                                        value={formData.password}
                                        onChange={handleChange}
                                        className="pl-10 bg-slate-800 border-slate-700 text-white placeholder:text-gray-600"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="confirmPassword" className="text-white">Confirm Password</Label>
                                <div className="relative">
                                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-500" />
                                    <Input
                                        id="confirmPassword"
                                        name="confirmPassword"
                                        type="password"
                                        placeholder="••••••••"
                                        value={formData.confirmPassword}
                                        onChange={handleChange}
                                        className="pl-10 bg-slate-800 border-slate-700 text-white placeholder:text-gray-600"
                                        required
                                    />
                                </div>
                            </div>
                        </div>

                        <Button
                            type="submit"
                            disabled={loading}
                            className="w-full h-12 bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-slate-900 font-bold"
                        >
                            {loading ? (
                                <Loader2 className="h-5 w-5 animate-spin mr-2" />
                            ) : (
                                <ArrowRight className="h-5 w-5 mr-2" />
                            )}
                            Create Account
                        </Button>
                    </form>

                    <div className="text-center text-sm">
                        <span className="text-gray-500">Already have an account?</span>{' '}
                        <Link
                            to="/login"
                            className="text-gold-500 hover:text-gold-400 font-medium transition-colors"
                        >
                            Sign in
                        </Link>
                    </div>

                    <p className="text-xs text-center text-gray-600">
                        By creating an account, you agree to our{' '}
                        <Link to="/terms" className="text-gold-500/80 hover:text-gold-500">Terms</Link>
                        {' '}and{' '}
                        <Link to="/privacy" className="text-gold-500/80 hover:text-gold-500">Privacy Policy</Link>
                    </p>
                </CardContent>
            </Card>
        </div>
    );
}