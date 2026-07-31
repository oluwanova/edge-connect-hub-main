// src/features/investors/components/InvestorForm.tsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/features/auth/AuthContext';
import { investorService } from '../services/investorService';
import {
    INVESTMENT_MODELS,
    INVESTMENT_TIMELINES,
    NGN_BUDGET_RANGES
} from '../types/investor.types';
import {
    Loader2,
    Building2,
    User,
    Mail,
    Phone,
    Wallet,
    Calendar,
    MessageSquare,
    Send,
    CheckCircle,
    TrendingUp,
    Shield,
    Briefcase,
    AlertCircle,
    ArrowLeft
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';

interface InvestorFormProps {
    onSuccess?: () => void;
    onCancel?: () => void;
}

export const InvestorForm: React.FC<InvestorFormProps> = ({ onSuccess, onCancel }) => {
    const navigate = useNavigate();
    const { toast } = useToast();
    const { userData } = useAuth();

    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        firmName: '',
        fullName: userData?.full_name || '',
        email: userData?.email || '',
        phone: userData?.phone || '',
        budgetRange: '',
        investmentModel: '',
        timeline: '',
        message: ''
    });

    // ============================================================
    // HANDLERS
    // ============================================================
    const handleInputChange = (field: string, value: string) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        // Validation
        if (!formData.firmName || !formData.fullName || !formData.email || !formData.phone ||
            !formData.budgetRange || !formData.investmentModel || !formData.timeline) {
            toast({
                title: 'Missing Fields',
                description: 'Please fill in all required fields',
                variant: 'destructive'
            });
            return;
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) {
            toast({
                title: 'Invalid Email',
                description: 'Please enter a valid email address',
                variant: 'destructive'
            });
            return;
        }

        // Phone validation (basic Nigerian format)
        const phoneRegex = /^(\+234|0)[789]\d{9}$/;
        if (!phoneRegex.test(formData.phone.replace(/\s/g, ''))) {
            toast({
                title: 'Invalid Phone Number',
                description: 'Please enter a valid Nigerian phone number',
                variant: 'destructive'
            });
            return;
        }

        setLoading(true);

        try {
            // Submit to email (not database)
            await investorService.submitLead(formData);

            toast({
                title: 'Inquiry Submitted!',
                description: 'Our investment team will contact you within 24 hours.',
                variant: 'success'
            });

            // Reset form
            setFormData({
                firmName: '',
                fullName: userData?.full_name || '',
                email: userData?.email || '',
                phone: userData?.phone || '',
                budgetRange: '',
                investmentModel: '',
                timeline: '',
                message: ''
            });

            // ✅ FIX: Call onSuccess FIRST, do NOT navigate
            if (onSuccess) {
                onSuccess(); // This will close the modal via the parent
            } else {
                // Only navigate if onSuccess is not provided (standalone mode)
                setTimeout(() => {
                    navigate('/dashboard/investor');
                }, 2000);
            }

        } catch (error) {
            console.error('Error submitting investor form:', error);
            toast({
                title: 'Submission Failed',
                description: error instanceof Error ? error.message : 'An error occurred',
                variant: 'destructive'
            });
        } finally {
            setLoading(false);
        }
    };

    // ============================================================
    // RENDER
    // ============================================================
    return (
        <Card className="bg-gradient-to-br from-slate-900/50 to-slate-950/50 border-slate-800">
            <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                    {onCancel && (
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={onCancel}
                            className="text-gray-400 hover:text-white"
                        >
                            <ArrowLeft className="h-5 w-5" />
                        </Button>
                    )}
                    <div className="p-2 rounded-lg bg-gradient-to-r from-gold-500/20 to-gold-600/20">
                        <Briefcase className="h-6 w-6 text-gold-500" />
                    </div>
                    <div>
                        <CardTitle className="text-white text-2xl">Investor Inquiry</CardTitle>
                        <CardDescription className="text-gray-400">
                            Tell us about your investment interests
                        </CardDescription>
                    </div>
                </div>
            </CardHeader>

            <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Firm Information */}
                    <div className="space-y-4">
                        <h3 className="text-sm font-bold text-gold-500 uppercase tracking-wider flex items-center gap-2">
                            <Building2 className="h-4 w-4" /> Firm Information
                        </h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label className="text-white font-medium">
                                    Firm/Company Name <span className="text-red-400">*</span>
                                </Label>
                                <div className="relative">
                                    <Building2 className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-500" />
                                    <Input
                                        value={formData.firmName}
                                        onChange={(e) => handleInputChange('firmName', e.target.value)}
                                        className="bg-slate-800 border-slate-700 text-white pl-10"
                                        placeholder="Enter firm name"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label className="text-white font-medium">
                                    Contact Person <span className="text-red-400">*</span>
                                </Label>
                                <div className="relative">
                                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-500" />
                                    <Input
                                        value={formData.fullName}
                                        onChange={(e) => handleInputChange('fullName', e.target.value)}
                                        className="bg-slate-800 border-slate-700 text-white pl-10"
                                        placeholder="Your full name"
                                        required
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Contact Information */}
                    <div className="space-y-4 pt-4 border-t border-slate-800">
                        <h3 className="text-sm font-bold text-gold-500 uppercase tracking-wider flex items-center gap-2">
                            <Mail className="h-4 w-4" /> Contact Information
                        </h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label className="text-white font-medium">
                                    Email Address <span className="text-red-400">*</span>
                                </Label>
                                <div className="relative">
                                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-500" />
                                    <Input
                                        type="email"
                                        value={formData.email}
                                        onChange={(e) => handleInputChange('email', e.target.value.toLowerCase())}
                                        className="bg-slate-800 border-slate-700 text-white pl-10"
                                        placeholder="you@example.com"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label className="text-white font-medium">
                                    Phone Number <span className="text-red-400">*</span>
                                </Label>
                                <div className="relative">
                                    <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-500" />
                                    <Input
                                        type="tel"
                                        value={formData.phone}
                                        onChange={(e) => handleInputChange('phone', e.target.value)}
                                        className="bg-slate-800 border-slate-700 text-white pl-10"
                                        placeholder="+234 801 234 5678"
                                        required
                                    />
                                </div>
                                <p className="text-xs text-gray-600 mt-1">
                                    Format: +234 801 234 5678 or 08012345678
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Investment Details */}
                    <div className="space-y-4 pt-4 border-t border-slate-800">
                        <h3 className="text-sm font-bold text-gold-500 uppercase tracking-wider flex items-center gap-2">
                            <TrendingUp className="h-4 w-4" /> Investment Details
                        </h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Budget Range */}
                            <div className="space-y-2">
                                <Label className="text-white font-medium">
                                    Budget Range <span className="text-red-400">*</span>
                                </Label>
                                <Select
                                    value={formData.budgetRange}
                                    onValueChange={(value) => handleInputChange('budgetRange', value)}
                                >
                                    <SelectTrigger className="bg-slate-800 border-slate-700 text-white">
                                        <SelectValue placeholder="Select budget range" />
                                    </SelectTrigger>
                                    <SelectContent className="bg-slate-800 border-slate-700 text-white">
                                        {NGN_BUDGET_RANGES.map((range) => (
                                            <SelectItem key={range.value} value={range.value}>
                                                {range.label}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>

                            {/* Investment Model */}
                            <div className="space-y-2">
                                <Label className="text-white font-medium">
                                    Investment Model <span className="text-red-400">*</span>
                                </Label>
                                <Select
                                    value={formData.investmentModel}
                                    onValueChange={(value) => handleInputChange('investmentModel', value)}
                                >
                                    <SelectTrigger className="bg-slate-800 border-slate-700 text-white">
                                        <SelectValue placeholder="Select model" />
                                    </SelectTrigger>
                                    <SelectContent className="bg-slate-800 border-slate-700 text-white">
                                        {INVESTMENT_MODELS.map((model) => (
                                            <SelectItem key={model.value} value={model.value}>
                                                {model.label}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>

                        {/* Timeline */}
                        <div className="space-y-2">
                            <Label className="text-white font-medium">
                                Investment Timeline <span className="text-red-400">*</span>
                            </Label>
                            <RadioGroup
                                value={formData.timeline}
                                onValueChange={(value) => handleInputChange('timeline', value)}
                                className="grid grid-cols-2 md:grid-cols-4 gap-3"
                            >
                                {INVESTMENT_TIMELINES.map((timeline) => (
                                    <div
                                        key={timeline.value}
                                        className={`flex items-center justify-center p-3 rounded-lg border cursor-pointer transition-all ${formData.timeline === timeline.value
                                                ? 'bg-gradient-to-r from-gold-500/20 to-gold-600/20 border-gold-500/30'
                                                : 'bg-slate-800 border-slate-700 hover:bg-slate-700'
                                            }`}
                                        onClick={() => handleInputChange('timeline', timeline.value)}
                                    >
                                        <RadioGroupItem
                                            value={timeline.value}
                                            id={`timeline-${timeline.value}`}
                                            className="sr-only"
                                        />
                                        <Label
                                            htmlFor={`timeline-${timeline.value}`}
                                            className="cursor-pointer text-sm text-gray-300"
                                        >
                                            {timeline.label}
                                        </Label>
                                    </div>
                                ))}
                            </RadioGroup>
                        </div>
                    </div>

                    {/* Message */}
                    <div className="space-y-2 pt-4 border-t border-slate-800">
                        <Label className="text-white font-medium">
                            Additional Information (Optional)
                        </Label>
                        <Textarea
                            value={formData.message}
                            onChange={(e) => handleInputChange('message', e.target.value)}
                            className="bg-slate-800 border-slate-700 text-white min-h-[120px]"
                            placeholder="Tell us more about your investment interests, specific requirements, or questions..."
                        />
                    </div>

                    {/* Disclaimer */}
                    <div className="p-4 bg-amber-500/10 border border-amber-500/30 rounded-lg">
                        <div className="flex items-start gap-3">
                            <AlertCircle className="h-5 w-5 text-amber-500 mt-0.5 flex-shrink-0" />
                            <div>
                                <p className="text-sm text-amber-400 font-medium">Investment Disclaimer</p>
                                <p className="text-xs text-amber-500/80 mt-1">
                                    All return projections shown in our calculator are estimates based on assumptions.
                                    Actual returns may vary significantly. Past performance does not guarantee future results.
                                    This is not an offer to sell securities.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Submit Button */}
                    <div className="pt-4">
                        <Button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-slate-900 font-bold h-12"
                        >
                            {loading ? (
                                <>
                                    <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                                    SUBMITTING...
                                </>
                            ) : (
                                <>
                                    <Send className="h-5 w-5 mr-2" />
                                    SUBMIT INQUIRY
                                </>
                            )}
                        </Button>
                    </div>

                    {/* Trust Badge */}
                    <div className="flex items-center justify-center gap-2 text-xs text-gray-500 pt-2">
                        <Shield className="h-3 w-3 text-gold-500" />
                        <span>All inquiries are confidential and reviewed by our investment team</span>
                    </div>
                </form>
            </CardContent>
        </Card>
    );
};