// src/features/tenants/components/UnifiedRegistrationForm.tsx
import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/features/auth/AuthContext';
import { tenantService } from '../services/tenantService';
import { hostelService } from '@/features/hostels/services/hostelService';
import { userService } from '@/features/users/services/userService';
import { doc, setDoc, serverTimestamp, collection, addDoc } from 'firebase/firestore';
import { db } from '@/core/config/firebase';
import {
    Loader2,
    User,
    Clock,
    AlertCircle,
    DollarSign,
    CheckCircle,
    BookOpen,
    Video,
    Gamepad2,
    Users as UsersIcon,
    Smartphone,
    Download,
    Wifi,
    Router,
    Zap,
    Shield,
    Building2,
    Crown,
    Home,
    Key,
    ClipboardCheck,
    ChevronRight,
    ChevronLeft,
    Phone,
    Mail,
    Target,
    Megaphone,
    TrendingUp,
    Calendar,
    Infinity,
    Users,
    MapPin,
    Wallet
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { useToast } from '@/hooks/use-toast';
import { LocationSelector } from '@/features/locations/components/LocationSelector';

// ============================================================
// QUESTION OPTIONS - FOR TENANTS ONLY
// ============================================================
const QUESTION_OPTIONS = {
    dailyUsage: [
        { value: 'LESS THAN 2 HOURS', label: 'LESS THAN 2 HOURS', icon: Clock },
        { value: '2-5 HOURS', label: '2-5 HOURS', icon: Clock },
        { value: '6-10 HOURS', label: '6-10 HOURS', icon: Clock },
        { value: '10+ HOURS', label: '10+ HOURS', icon: Clock }
    ],
    primaryActivities: [
        { value: 'CLASSES', label: 'ONLINE CLASSES/RESEARCH', icon: BookOpen },
        { value: 'STREAMING', label: 'STREAMING (NETFLIX, YOUTUBE)', icon: Video },
        { value: 'GAMING', label: 'GAMING', icon: Gamepad2 },
        { value: 'REMOTE WORK', label: 'REMOTE WORK', icon: UsersIcon },
        { value: 'SOCIAL MEDIA', label: 'SOCIAL MEDIA', icon: Smartphone },
        { value: 'DOWNLOADS', label: 'LARGE FILE DOWNLOADS', icon: Download }
    ],
    currentFrustration: [
        { value: 'NOT A PROBLEM', label: 'NOT A PROBLEM', severity: 'low' },
        { value: 'SLIGHT INCONVENIENCE', label: 'SLIGHT INCONVENIENCE', severity: 'medium' },
        { value: 'MAJOR PROBLEM', label: 'MAJOR PROBLEM', severity: 'high' },
        { value: 'CRITICAL', label: 'CRITICAL - AFFECTS MY STUDIES/WORK', severity: 'critical' }
    ],
    currentProvider: [
        { value: 'MOBILE DATA', label: 'MOBILE DATA (MTN, AIRTEL, ETC.)', icon: Smartphone },
        { value: 'MIFI/ROUTER', label: 'MIFI / PERSONAL ROUTER', icon: Router },
        { value: 'BUILDING WIFI', label: 'BUILDING WIFI', icon: Wifi },
        { value: 'NONE', label: 'NO INTERNET ACCESS', icon: AlertCircle }
    ],
    monthlySpend: [
        { value: 'UNDER 5K', label: 'UNDER ₦5,000', amount: 'low' },
        { value: '5K-15K', label: '₦5,000 - ₦15,000', amount: 'medium' },
        { value: '15K-30K', label: '₦15,000 - ₦30,000', amount: 'high' },
        { value: 'ABOVE 30K', label: 'ABOVE ₦30,000', amount: 'premium' }
    ],
    currentProblems: [
        { value: 'SLOW', label: 'TOO SLOW', icon: Clock },
        { value: 'EXPENSIVE', label: 'TOO EXPENSIVE', icon: DollarSign },
        { value: 'UNRELIABLE', label: 'CUTS OFF FREQUENTLY', icon: AlertCircle },
        { value: 'WEAK SIGNAL', label: 'WEAK SIGNAL IN MY ROOM', icon: Zap },
        { value: 'DATA LIMITS', label: 'DATA RUNS OUT TOO FAST', icon: Download },
        { value: 'NO COVERAGE', label: 'NO COVERAGE IN SOME AREAS', icon: Shield }
    ],
    subscribeAt15k: [
        { value: 'YES DEFINITELY', label: 'YES, DEFINITELY', confidence: 'high' },
        { value: 'PROBABLY', label: 'PROBABLY', confidence: 'medium' },
        { value: 'UNDECIDED', label: 'UNDECIDED', confidence: 'low' },
        { value: 'NO', label: 'NO', confidence: 'none' }
    ],
    priorityFocus: [
        { value: 'STABLE SPEED', label: 'STABLE SPEED (CONSISTENCY)', icon: Zap },
        { value: 'CHEAPEST PRICE', label: 'CHEAPEST PRICE', icon: DollarSign },
        { value: '24/7 UPTIME', label: '24/7 UPTIME (NO DOWNTIME)', icon: Clock },
        { value: 'CUSTOMER SUPPORT', label: 'EXCELLENT CUSTOMER SUPPORT', icon: UsersIcon }
    ],
    finalDecision: [
        { value: 'READY TO JOIN', label: 'READY TO JOIN / LAUNCH - Will commit to first subscription after verification', commitment: 'high' },
        { value: 'INTERESTED FOR LATER', label: 'INTERESTED FOR LATER', commitment: 'medium' },
        { value: 'JUST LOOKING', label: 'JUST LOOKING / INFORMATION', commitment: 'low' }
    ]
};

// ============================================================
// MARKETING STRATEGY OPTIONS - FOR CHAMPIONS
// ============================================================
const MARKETING_OPTIONS = [
    { value: 'WHATSAPP_GROUPS', label: 'WHATSAPP GROUPS', icon: Users },
    { value: 'PHYSICAL_POSTERS', label: 'PHYSICAL POSTERS', icon: Megaphone },
    { value: 'ROOM_TO_ROOM', label: 'ROOM TO ROOM VISITS', icon: Users },
    { value: 'LANDLORD_SUPPORT', label: 'LANDLORD SUPPORT', icon: Building2 },
    { value: 'SOCIAL_MEDIA', label: 'SOCIAL MEDIA CAMPAIGN', icon: TrendingUp },
    { value: 'REFERRAL_PROGRAM', label: 'REFERRAL PROGRAM', icon: Crown }
];

// ============================================================
// TIMELINE OPTIONS - FOR CHAMPIONS
// ============================================================
const TIMELINE_OPTIONS = [
    { value: 'WITHIN_1_MONTH', label: 'WITHIN 1 MONTH', timeframe: 'urgent' },
    { value: '1_3_MONTHS', label: '1-3 MONTHS', timeframe: 'medium' },
    { value: '3_6_MONTHS', label: '3-6 MONTHS', timeframe: 'normal' },
    { value: '6+_MONTHS', label: '6+ MONTHS', timeframe: 'long' }
];

// ============================================================
// INVESTMENT RANGE OPTIONS - FOR INVESTORS
// ============================================================
const INVESTMENT_RANGE_OPTIONS = [
    { value: 'UNDER_50K', label: 'UNDER ₦50,000', icon: DollarSign },
    { value: '50K_200K', label: '₦50,000 - ₦200,000', icon: DollarSign },
    { value: '200K_500K', label: '₦200,000 - ₦500,000', icon: DollarSign },
    { value: '500K_1M', label: '₦500,000 - ₦1,000,000', icon: DollarSign },
    { value: 'OVER_1M', label: 'OVER ₦1,000,000', icon: DollarSign }
];

// ============================================================
// INVESTMENT MODEL OPTIONS - FOR INVESTORS
// ============================================================
const INVESTMENT_MODEL_OPTIONS = [
    { value: 'REVENUE_SHARE', label: 'REVENUE SHARE', icon: TrendingUp },
    { value: 'FIXED_RETURN', label: 'FIXED RETURN', icon: Target },
    { value: 'EQUITY', label: 'EQUITY', icon: Building2 },
    { value: 'DEBT_FINANCING', label: 'DEBT FINANCING', icon: Wallet }
];

// ============================================================
// COMMITMENT OPTIONS - FOR CHAMPIONS
// ============================================================
const COMMITMENT_OPTIONS = [
    { value: 'YES_COMMIT', label: 'YES - I WILL COMMIT TO FIRST SUBSCRIPTION', icon: CheckCircle },
    { value: 'NEED_MORE_INFO', label: 'NEED MORE INFORMATION', icon: Clock },
    { value: 'NOT_READY', label: 'NOT READY YET', icon: AlertCircle }
];

// ============================================================
// SECTIONS - DYNAMIC BASED ON ROLE
// ============================================================
const getSectionsForRole = (role: string) => {
    const baseSections = [
        {
            title: 'PERSONAL INFORMATION',
            icon: User,
            description: 'Tell us about yourself',
            fields: ['fullName', 'phoneNumber', 'email']
        }
    ];

    if (role === 'tenant') {
        return [
            ...baseSections,
            {
                title: 'ROOM INFORMATION',
                icon: Home,
                description: 'Tell us about your room',
                fields: ['roomNumber']
            },
            {
                title: 'INTERNET USAGE',
                icon: Clock,
                description: 'How much internet do you use daily?',
                fields: ['dailyUsage', 'primaryActivities']
            },
            {
                title: 'CURRENT EXPERIENCE',
                icon: AlertCircle,
                description: 'What\'s your current internet situation?',
                fields: ['currentFrustration', 'currentProvider', 'monthlySpend', 'currentProblems']
            },
            {
                title: 'INTEREST IN EDGELINKS',
                icon: DollarSign,
                description: 'Would you subscribe to our service?',
                fields: ['subscribeAt15k', 'priorityFocus']
            },
            {
                title: 'FINAL DECISION',
                icon: CheckCircle,
                description: 'Complete your registration',
                fields: ['finalDecision', 'additionalComments']
            }
        ];
    }

    if (role === 'champion') {
        return [
            ...baseSections,
            {
                title: 'CAMPAIGN GOALS',
                icon: Target,
                description: 'What do you want to achieve?',
                fields: ['targetSignups', 'timeline']
            },
            {
                title: 'MARKETING & COMMITMENT',
                icon: Megaphone,
                description: 'How will you promote and secure commitment?',
                fields: ['marketingStrategy', 'commitmentWillingness']
            },
            {
                title: 'FINAL COMMITMENT',
                icon: CheckCircle,
                description: 'Launch your campaign',
                fields: ['finalDecision', 'additionalComments']
            }
        ];
    }

    if (role === 'landlord') {
        return [
            ...baseSections,
            {
                title: 'HOSTEL DETAILS',
                icon: Building2,
                description: 'Your property information',
                fields: ['hostelName', 'hostelLocation']
            },
            {
                title: 'CONTACT PERSON',
                icon: Phone,
                description: 'Who manages the property day-to-day?',
                fields: ['caretakerName', 'caretakerPhone']
            },
            {
                title: 'FINAL DECISION',
                icon: CheckCircle,
                description: 'Complete your registration',
                fields: ['finalDecision', 'additionalComments']
            }
        ];
    }

    if (role === 'caretaker') {
        return [
            ...baseSections,
            {
                title: 'HOSTEL DETAILS',
                icon: Building2,
                description: 'The property you manage',
                fields: ['hostelName', 'hostelLocation']
            },
            {
                title: 'CONTACT INFORMATION',
                icon: Phone,
                description: 'How tenants can reach you',
                fields: ['caretakerPhone', 'caretakerEmail']
            },
            {
                title: 'FINAL DECISION',
                icon: CheckCircle,
                description: 'Complete your registration',
                fields: ['finalDecision', 'additionalComments']
            }
        ];
    }

    if (role === 'investor') {
        return [
            ...baseSections,
            {
                title: 'INVESTMENT DETAILS',
                icon: Target,
                description: 'Tell us about your investment interests',
                fields: ['investmentRange', 'investmentModel', 'investmentTimeline']
            },
            {
                title: 'FINAL DECISION',
                icon: CheckCircle,
                description: 'Complete your registration',
                fields: ['finalDecision', 'additionalComments']
            }
        ];
    }

    return baseSections;
};

interface UnifiedRegistrationFormProps {
    role: 'tenant' | 'champion' | 'landlord' | 'caretaker' | 'investor';
    onSuccess?: () => void;
    onBack?: () => void;
}

export const UnifiedRegistrationForm: React.FC<UnifiedRegistrationFormProps> = ({
    role,
    onSuccess,
    onBack
}) => {
    const navigate = useNavigate();
    const location = useLocation();
    const { toast } = useToast();
    const { userData } = useAuth();

    const { hostelId, isCreatingNew, totalRooms } = location.state || {};
    const targetSignups = totalRooms ? Math.floor(totalRooms * 0.75) : 25;

    const [currentSection, setCurrentSection] = useState(0);
    const [loading, setLoading] = useState(false);
    const [locationId, setLocationId] = useState<string>('');
    const [locationPath, setLocationPath] = useState<string[]>([]);

    // Form state - unified for all roles
    const [formData, setFormData] = useState<any>({
        // Personal Info (all roles)
        fullName: userData?.full_name || '',
        phoneNumber: userData?.phone || '',
        email: userData?.email || '',

        // Tenant specific
        roomNumber: '',
        dailyUsage: '',
        primaryActivities: [],
        currentFrustration: '',
        currentProvider: '',
        monthlySpend: '',
        currentProblems: [],
        subscribeAt15k: '',
        priorityFocus: '',

        // Champion specific
        targetSignups: targetSignups,
        timeline: '',
        marketingStrategy: [],
        commitmentWillingness: '',

        // Landlord/Caretaker specific
        hostelName: '',
        hostelLocation: '',
        caretakerName: '',
        caretakerPhone: '',
        caretakerEmail: '',

        // Investor specific
        investmentRange: '',
        investmentModel: '',
        investmentTimeline: '',

        // All roles
        finalDecision: '',
        additionalComments: '',

        // Hostel Info
        hostelId: hostelId || '',

        // New Hostel Creation
        isCreatingNew: isCreatingNew || false
    });

    const sections = getSectionsForRole(role);
    const currentSectionData = sections[currentSection];
    const SectionIcon = currentSectionData.icon;
    const progress = ((currentSection + 1) / sections.length) * 100;

    // Validate hostel selection - SKIP FOR INVESTORS
    useEffect(() => {
        // Skip hostel validation for investors
        if (role === 'investor') {
            return;
        }

        if (!location.state?.hostelId && !location.state?.isCreatingNew) {
            toast({
                title: 'Navigation Error',
                description: 'Please select a hostel first',
                variant: 'destructive'
            });
            navigate('/onboarding');
        }
    }, [location.state, role, navigate, toast]);

    // ============================================================
    // HANDLERS
    // ============================================================
    const handleInputChange = (field: string, value: any) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleActivityToggle = (activity: string) => {
        setFormData(prev => {
            const activities = prev.primaryActivities.includes(activity)
                ? prev.primaryActivities.filter((a: string) => a !== activity)
                : [...prev.primaryActivities, activity];
            return { ...prev, primaryActivities: activities };
        });
    };

    const handleProblemToggle = (problem: string) => {
        setFormData(prev => {
            const problems = prev.currentProblems.includes(problem)
                ? prev.currentProblems.filter((p: string) => p !== problem)
                : [...prev.currentProblems, problem];
            return { ...prev, currentProblems: problems };
        });
    };

    const handleStrategyToggle = (strategy: string) => {
        setFormData(prev => {
            const strategies = prev.marketingStrategy.includes(strategy)
                ? prev.marketingStrategy.filter((s: string) => s !== strategy)
                : [...prev.marketingStrategy, strategy];
            return { ...prev, marketingStrategy: strategies };
        });
    };

    const handleLocationChange = (locId: string, path: string[]) => {
        setLocationId(locId);
        setLocationPath(path);
        const locationName = path[path.length - 1] || '';
        handleInputChange('hostelLocation', locationName);
    };

    const handleNext = () => {
        if (currentSection < sections.length - 1) {
            setCurrentSection(prev => prev + 1);
        }
    };

    const handlePrevious = () => {
        if (currentSection > 0) {
            setCurrentSection(prev => prev - 1);
        } else if (onBack) {
            onBack();
        } else {
            navigate('/onboarding');
        }
    };

    const handleSubmit = async () => {
        if (!userData?.uid) {
            toast({
                title: 'Authentication Required',
                description: 'Please log in to continue',
                variant: 'destructive'
            });
            return;
        }

        if (role !== 'investor' && !hostelId && !isCreatingNew) {
            toast({
                title: 'No Hostel Selected',
                description: 'Please select a hostel first',
                variant: 'destructive'
            });
            return;
        }

        setLoading(true);

        try {
            let finalHostelId = hostelId;
            let finalHostelName = formData.hostelName;

            // STEP 1: CREATE NEW HOSTEL (if creating new and not investor)
            if (isCreatingNew && formData.hostelName && role !== 'investor') {
                const newHostelData = {
                    name: formData.hostelName.toUpperCase(),
                    address: {
                        community: formData.hostelLocation || 'NOT SPECIFIED',
                        houseName: formData.hostelName.toUpperCase(),
                        state: 'LAGOS',
                        country: 'NIGERIA'
                    },
                    location_ids: {
                        lga_id: locationId
                    },
                    total_rooms: totalRooms || 0,
                    max_capacity: (totalRooms || 0) * 2,
                    target_signups: targetSignups,
                    current_signups_count: 0,
                    status: 'AWARENESS',
                    readiness_score: 0,
                    planType: 'BASIC',
                    created_by: userData.uid,
                    created_at: serverTimestamp(),
                    updated_at: serverTimestamp()
                };

                const hostelRef = await addDoc(collection(db, 'hostels'), newHostelData);
                finalHostelId = hostelRef.id;
                finalHostelName = formData.hostelName.toUpperCase();
            }

            // STEP 2: REGISTER BASED ON ROLE
            switch (role) {
                case 'tenant':
                    await handleTenantRegistration(finalHostelId, finalHostelName);
                    break;
                case 'champion':
                    await handleChampionRegistration(finalHostelId, finalHostelName);
                    break;
                case 'landlord':
                    await handleLandlordRegistration(finalHostelId, finalHostelName);
                    break;
                case 'caretaker':
                    await handleCaretakerRegistration(finalHostelId, finalHostelName);
                    break;
                case 'investor':
                    await handleInvestorRegistration();
                    break;
            }

            // STEP 3: COMMON ACTIONS - ADD ROLE AND COMPLETE QUESTIONNAIRE
            await userService.addRole(userData.uid, role);

            if (!userData.questionnaire_completed) {
                await userService.completeQuestionnaire(userData.uid);
            }

            if (finalHostelId && role !== 'investor') {
                await userService.updateHostelAssociation(userData.uid, finalHostelId, finalHostelName || '');
            }

            toast({
                title: 'REGISTRATION COMPLETE!',
                description: role === 'investor'
                    ? 'Welcome to EdgeLinks Investment Network!'
                    : getSuccessMessage(role, isCreatingNew, finalHostelName),
                variant: 'success'
            });

            if (onSuccess) {
                onSuccess();
            } else {
                navigate('/dashboard');
            }

        } catch (error) {
            console.error('Error submitting form:', error);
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
    // ROLE-SPECIFIC REGISTRATION HANDLERS
    // ============================================================
    const handleTenantRegistration = async (hostelId: string, hostelName: string) => {
        if (!hostelId) {
            throw new Error('Hostel ID is required for tenant registration');
        }

        const submitData = {
            ...formData,
            hostelId: hostelId,
            hostelName: hostelName || ''
        };

        const tenantData = tenantService.transformFormData(submitData, userData!.uid);
        await tenantService.createTenant(tenantData);

        if (hostelId) {
            await hostelService.incrementSignups(hostelId);
        }
    };

    const handleChampionRegistration = async (hostelId: string, hostelName: string) => {
        const championData = {
            fullName: formData.fullName,
            phoneNumber: formData.phoneNumber,
            email: formData.email,
            targetSignups: formData.targetSignups,
            timeline: formData.timeline,
            marketingStrategy: formData.marketingStrategy,
            commitmentWillingness: formData.commitmentWillingness,
            finalDecision: formData.finalDecision,
            additionalComments: formData.additionalComments,
            hostelId,
            hostelName,
            isCreatingNew
        };

        // Save champion to Firestore
        const championRef = doc(db, 'champions', userData!.uid);
        await setDoc(championRef, {
            ...championData,
            uid: userData!.uid,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp()
        });

        if (hostelId) {
            const hostelRef = doc(db, 'hostels', hostelId);
            await setDoc(hostelRef, { champion_uid: userData!.uid }, { merge: true });
        }
    };

    const handleLandlordRegistration = async (hostelId: string, hostelName: string) => {
        const landlordData = {
            fullName: formData.fullName,
            phoneNumber: formData.phoneNumber,
            email: formData.email,
            isCreatingNewProperty: isCreatingNew,
            locationId: locationId,
            totalRooms: totalRooms || 0,
            caretakerName: formData.caretakerName,
            caretakerPhone: formData.caretakerPhone,
            finalDecision: formData.finalDecision,
            additionalComments: formData.additionalComments,
            hostelId,
            hostelName
        };

        const landlordRef = doc(db, 'landlords', userData!.uid);
        await setDoc(landlordRef, {
            ...landlordData,
            uid: userData!.uid,
            properties: hostelId ? [{
                hostel_id: hostelId,
                hostel_name: hostelName,
                location_id: locationId,
                total_rooms: totalRooms || 0,
                caretaker_name: formData.caretakerName,
                caretaker_phone: formData.caretakerPhone
            }] : [],
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp()
        });

        if (hostelId) {
            const hostelRef = doc(db, 'hostels', hostelId);
            await setDoc(hostelRef, {
                landlord_id: userData!.uid,
                caretaker_name: formData.caretakerName?.toUpperCase(),
                caretaker_phone: formData.caretakerPhone
            }, { merge: true });
        }
    };

    const handleCaretakerRegistration = async (hostelId: string, hostelName: string) => {
        const caretakerData = {
            fullName: formData.fullName,
            phoneNumber: formData.phoneNumber,
            email: formData.email,
            caretakerName: formData.caretakerName || formData.fullName,
            caretakerPhone: formData.caretakerPhone || formData.phoneNumber,
            caretakerEmail: formData.caretakerEmail || formData.email,
            hostelId,
            hostelName,
            isCreatingNewHostel: isCreatingNew,
            newHostelName: formData.hostelName,
            newHostelLocation: formData.hostelLocation,
            finalDecision: formData.finalDecision,
            additionalComments: formData.additionalComments
        };

        const caretakerRef = doc(db, 'caretakers', userData!.uid);
        await setDoc(caretakerRef, {
            ...caretakerData,
            uid: userData!.uid,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp()
        });

        if (hostelId) {
            const hostelRef = doc(db, 'hostels', hostelId);
            await setDoc(hostelRef, {
                caretaker_name: formData.caretakerName?.toUpperCase() || formData.fullName.toUpperCase(),
                caretaker_phone: formData.caretakerPhone || formData.phoneNumber
            }, { merge: true });
        }
    };

    const handleInvestorRegistration = async () => {
        const investorData = {
            fullName: formData.fullName,
            email: formData.email,
            phone: formData.phoneNumber,
            investmentRange: formData.investmentRange,
            investmentModel: formData.investmentModel,
            timeline: formData.investmentTimeline,
            finalDecision: formData.finalDecision,
            additionalComments: formData.additionalComments,
            uid: userData!.uid,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp()
        };

        const investorRef = doc(db, 'investors', userData!.uid);
        await setDoc(investorRef, investorData);
    };

    const getSuccessMessage = (role: string, isNew: boolean, hostelName: string) => {
        switch (role) {
            case 'tenant':
                return `You have successfully joined ${hostelName || 'the hostel'}!`;
            case 'champion':
                return isNew
                    ? `You've created a new hostel and are now the champion!`
                    : `You've joined as a champion for ${hostelName || 'your hostel'}!`;
            case 'landlord':
                return isNew
                    ? `You've registered ${hostelName || 'your property'} as a landlord!`
                    : `You've registered as a landlord for ${hostelName || 'the property'}!`;
            case 'caretaker':
                return isNew
                    ? `You've created a new hostel and are now the caretaker!`
                    : `You've joined as a caretaker for ${hostelName || 'the property'}!`;
            case 'investor':
                return 'Welcome to the EdgeLinks Investment Network! Our team will contact you shortly.';
            default:
                return 'Registration successful!';
        }
    };

    // ============================================================
    // RENDER HELPERS
    // ============================================================
    const renderTextField = (field: string, label: string, placeholder: string, type: string = 'text', required: boolean = true) => {
        return (
            <div className="space-y-2">
                <Label className="text-white font-medium">
                    {label} {required && <span className="text-red-400">*</span>}
                </Label>
                <Input
                    type={type}
                    value={formData[field] || ''}
                    onChange={(e) => handleInputChange(field, type === 'email' ? e.target.value.toLowerCase() : e.target.value.toUpperCase())}
                    className="bg-slate-800 border-slate-700 text-white uppercase"
                    placeholder={placeholder}
                    required={required}
                />
            </div>
        );
    };

    const renderNumberField = (field: string, label: string, placeholder: string, min: number = 1, max: number = 1000) => {
        return (
            <div className="space-y-2">
                <Label className="text-white font-medium">
                    {label} <span className="text-red-400">*</span>
                </Label>
                <Input
                    type="number"
                    value={formData[field] || ''}
                    onChange={(e) => handleInputChange(field, parseInt(e.target.value) || 0)}
                    className="bg-slate-800 border-slate-700 text-white"
                    placeholder={placeholder}
                    min={min}
                    max={max}
                    required
                />
            </div>
        );
    };

    const renderRadioGroup = (field: string, options: any[], label: string) => {
        const value = formData[field] || '';
        return (
            <div className="space-y-4">
                <Label className="text-white font-medium">{label} <span className="text-red-400">*</span></Label>
                <RadioGroup value={value} onValueChange={(v) => handleInputChange(field, v)} className="space-y-3">
                    {options.map((option) => {
                        const Icon = option.icon;
                        return (
                            <div key={option.value} className={`flex items-center space-x-3 p-3 rounded-lg transition-all ${value === option.value
                                ? 'bg-gradient-to-r from-gold-500/20 to-gold-600/20 border border-gold-500/30'
                                : 'bg-slate-800 border border-slate-700 hover:bg-slate-700'
                                }`}>
                                <RadioGroupItem value={option.value} id={`${field}-${option.value}`} className="text-gold-500" />
                                <div className="flex items-center gap-3 flex-1">
                                    {Icon && <Icon className="h-4 w-4 text-gray-400" />}
                                    <Label htmlFor={`${field}-${option.value}`} className="cursor-pointer flex-1 text-gray-300">
                                        {option.label}
                                    </Label>
                                </div>
                            </div>
                        );
                    })}
                </RadioGroup>
            </div>
        );
    };

    const renderCheckboxGroup = (field: string, options: any[], label: string) => {
        const values = formData[field] || [];
        return (
            <div className="space-y-4">
                <Label className="text-white font-medium">{label} <span className="text-red-400">*</span></Label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {options.map((option) => {
                        const Icon = option.icon;
                        const isChecked = values.includes(option.value);
                        return (
                            <div
                                key={option.value}
                                className={`flex items-center space-x-2 p-3 rounded-lg transition-all cursor-pointer ${isChecked
                                    ? 'bg-gradient-to-r from-gold-500/20 to-gold-600/20 border border-gold-500/30'
                                    : 'bg-slate-800 border border-slate-700 hover:bg-slate-700'
                                    }`}
                                onClick={() => {
                                    if (field === 'primaryActivities') handleActivityToggle(option.value);
                                    else if (field === 'currentProblems') handleProblemToggle(option.value);
                                    else if (field === 'marketingStrategy') handleStrategyToggle(option.value);
                                }}
                            >
                                <Checkbox
                                    id={`${field}-${option.value}`}
                                    checked={isChecked}
                                    className="text-gold-500 border-slate-600"
                                />
                                <div className="flex items-center gap-2 flex-1">
                                    {Icon && <Icon className="h-4 w-4 text-gray-400" />}
                                    <Label htmlFor={`${field}-${option.value}`} className="cursor-pointer text-gray-300 w-full">
                                        {option.label}
                                    </Label>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        );
    };

    const renderSelect = (field: string, options: any[], label: string) => {
        const value = formData[field] || '';
        return (
            <div className="space-y-2">
                <Label className="text-white font-medium">
                    {label} <span className="text-red-400">*</span>
                </Label>
                <select
                    value={value}
                    onChange={(e) => handleInputChange(field, e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 text-white rounded-lg px-4 py-3"
                    required
                >
                    <option value="">SELECT {label.toUpperCase()}</option>
                    {options.map(option => (
                        <option key={option.value} value={option.value}>{option.label}</option>
                    ))}
                </select>
            </div>
        );
    };

    // ============================================================
    // RENDER
    // ============================================================
    return (
        <div className="space-y-6">
            {/* Role Badge */}
            <div className="flex justify-center">
                <Badge className="bg-gradient-to-r from-gold-500 to-gold-600 text-black px-4 py-2 text-sm uppercase">
                    REGISTERING AS: {role.toUpperCase()}
                </Badge>
            </div>

            {/* Hostel Info Banner - Joining Existing */}
            {hostelId && !isCreatingNew && role !== 'landlord' && role !== 'caretaker' && role !== 'investor' && (
                <Card className="bg-gradient-to-r from-blue-900/20 to-blue-800/20 border-blue-700/30">
                    <CardContent className="p-4">
                        <div className="flex items-center gap-3">
                            <div className="p-2 rounded-lg bg-blue-500/20">
                                <Building2 className="h-5 w-5 text-blue-400" />
                            </div>
                            <div>
                                <p className="text-sm text-blue-300 font-medium">JOINING EXISTING HOSTEL</p>
                                <p className="text-xs text-blue-400/80">Hostel ID: {hostelId.slice(0, 8)}...</p>
                            </div>
                            <Badge className="bg-blue-500/20 text-blue-400 ml-auto">
                                {role.toUpperCase()} REGISTRATION
                            </Badge>
                        </div>
                    </CardContent>
                </Card>
            )}

            {/* New Hostel Banner - Creating New */}
            {isCreatingNew && role !== 'investor' && (
                <Card className="bg-gradient-to-r from-gold-900/20 to-amber-800/20 border-gold-700/30">
                    <CardContent className="p-4">
                        <div className="flex items-center gap-3">
                            <div className="p-2 rounded-lg bg-gold-500/20">
                                <Building2 className="h-5 w-5 text-gold-500" />
                            </div>
                            <div>
                                <p className="text-sm text-gold-300 font-medium">CREATING NEW HOSTEL</p>
                                <p className="text-xs text-gold-400/80">
                                    {role === 'landlord' ? 'You\'ll be registered as the landlord' :
                                        role === 'caretaker' ? 'You\'ll be registered as the caretaker' :
                                            role === 'champion' ? 'You\'ll be the first champion' :
                                                'You\'ll be the first tenant'}
                                </p>
                            </div>
                            <Badge className="bg-gold-500/20 text-gold-400 ml-auto">
                                NEW HOSTEL
                            </Badge>
                        </div>
                    </CardContent>
                </Card>
            )}

            {/* Total Rooms Input - For Landlords/Caretakers creating new hostel */}
            {isCreatingNew && (role === 'landlord' || role === 'caretaker') && (
                <Card className="bg-gradient-to-r from-purple-900/20 to-purple-800/20 border-purple-700/30">
                    <CardContent className="p-4">
                        <div className="space-y-4">
                            <div className="flex items-center gap-3">
                                <div className="p-2 rounded-lg bg-purple-500/20">
                                    <Building2 className="h-5 w-5 text-purple-400" />
                                </div>
                                <div>
                                    <p className="text-sm text-purple-300 font-medium">HOSTEL CAPACITY</p>
                                    <p className="text-xs text-purple-400/80">Enter total rooms to calculate target signups</p>
                                </div>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <Label className="text-white font-medium">TOTAL ROOMS</Label>
                                    <Input
                                        type="number"
                                        value={totalRooms || ''}
                                        onChange={(e) => {
                                            const rooms = parseInt(e.target.value) || 0;
                                            handleInputChange('targetSignups', Math.floor(rooms * 0.75));
                                        }}
                                        className="bg-slate-800 border-slate-700 text-white mt-2"
                                        placeholder="e.g., 40"
                                        min="1"
                                        required
                                    />
                                </div>
                                <div>
                                    <Label className="text-white font-medium">TARGET SIGNUPS</Label>
                                    <Input
                                        type="number"
                                        value={formData.targetSignups || targetSignups}
                                        className="bg-slate-800 border-slate-700 text-white mt-2"
                                        disabled
                                    />
                                    <p className="text-xs text-gray-500 mt-1">
                                        Auto-calculated (75% of rooms)
                                    </p>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            )}

            {/* Progress */}
            <div className="space-y-2">
                <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-400 uppercase tracking-wider">
                        SECTION {currentSection + 1} OF {sections.length}
                    </span>
                    <span className="text-sm font-bold text-gold-500">{Math.round(progress)}% COMPLETE</span>
                </div>
                <Progress value={progress} className="h-2 bg-slate-800" />
            </div>

            {/* Current Section */}
            <Card className="bg-slate-900/50 border-slate-800">
                <CardHeader>
                    <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-gradient-to-br from-gold-500/20 to-gold-600/20">
                            <SectionIcon className="h-5 w-5 text-gold-500" />
                        </div>
                        <div>
                            <CardTitle className="text-white text-xl">{currentSectionData.title}</CardTitle>
                            <p className="text-gray-400 text-sm">{currentSectionData.description}</p>
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="space-y-6">
                        {currentSectionData.fields.map((field: string) => {
                            switch (field) {
                                // Personal Info (all roles)
                                case 'fullName':
                                    return renderTextField('fullName', 'FULL NAME', 'ENTER YOUR FULL NAME');
                                case 'phoneNumber':
                                    return renderTextField('phoneNumber', 'PHONE NUMBER', 'ENTER YOUR PHONE NUMBER', 'tel');
                                case 'email':
                                    return renderTextField('email', 'EMAIL ADDRESS', 'ENTER YOUR EMAIL', 'email');

                                // Tenant specific
                                case 'roomNumber':
                                    return role === 'tenant' ? renderTextField('roomNumber', 'ROOM NUMBER', 'ENTER YOUR ROOM NUMBER', 'text', false) : null;
                                case 'dailyUsage':
                                    return role === 'tenant' ? renderRadioGroup('dailyUsage', QUESTION_OPTIONS.dailyUsage, 'AVERAGE DAILY INTERNET USAGE') : null;
                                case 'primaryActivities':
                                    return role === 'tenant' ? renderCheckboxGroup('primaryActivities', QUESTION_OPTIONS.primaryActivities, 'WHAT DO YOU USE INTERNET FOR?') : null;
                                case 'currentFrustration':
                                    return role === 'tenant' ? renderRadioGroup('currentFrustration', QUESTION_OPTIONS.currentFrustration, 'CURRENT FRUSTRATION LEVEL') : null;
                                case 'currentProvider':
                                    return role === 'tenant' ? renderRadioGroup('currentProvider', QUESTION_OPTIONS.currentProvider, 'CURRENT INTERNET CONNECTION') : null;
                                case 'monthlySpend':
                                    return role === 'tenant' ? renderRadioGroup('monthlySpend', QUESTION_OPTIONS.monthlySpend, 'MONTHLY INTERNET SPEND') : null;
                                case 'currentProblems':
                                    return role === 'tenant' ? renderCheckboxGroup('currentProblems', QUESTION_OPTIONS.currentProblems, 'CURRENT INTERNET PROBLEMS, SELECT ALL THAT APPLY') : null;
                                case 'subscribeAt15k':
                                    return role === 'tenant' ? renderRadioGroup('subscribeAt15k', QUESTION_OPTIONS.subscribeAt15k, 'WOULD YOU SUBSCRIBE AT IF PRICE IS AROUND ₦5,000 - ₦15,000/MONTH?') : null;
                                case 'priorityFocus':
                                    return role === 'tenant' ? renderRadioGroup('priorityFocus', QUESTION_OPTIONS.priorityFocus, 'WHAT IS MOST IMPORTANT TO YOU?') : null;

                                // Champion specific
                                case 'targetSignups':
                                    return role === 'champion' ? renderNumberField('targetSignups', 'TARGET SIGNUPS', 'ENTER TARGET NUMBER', 10, 100) : null;
                                case 'timeline':
                                    return role === 'champion' ? renderSelect('timeline', TIMELINE_OPTIONS, 'TARGET TIMELINE') : null;
                                case 'marketingStrategy':
                                    return role === 'champion' ? renderCheckboxGroup('marketingStrategy', MARKETING_OPTIONS, 'MARKETING STRATEGIES') : null;
                                case 'commitmentWillingness':
                                    return role === 'champion' ? renderRadioGroup('commitmentWillingness', COMMITMENT_OPTIONS, 'FIRST SUBSCRIPTION COMMITMENT') : null;

                                // Landlord/Caretaker specific
                                case 'hostelName':
                                    return (role === 'landlord' || role === 'caretaker') && isCreatingNew ?
                                        renderTextField('hostelName', 'HOSTEL NAME', 'ENTER HOSTEL NAME') : null;
                                case 'hostelLocation':
                                    return (role === 'landlord' || role === 'caretaker') && isCreatingNew ? (
                                        <div className="space-y-4">
                                            <LocationSelector
                                                onChange={handleLocationChange}
                                                required={true}
                                                label="HOSTEL LOCATION"
                                            />
                                            {locationPath.length > 0 && (
                                                <div className="p-3 bg-slate-800/30 rounded-lg border border-slate-700">
                                                    <p className="text-xs text-gray-400 mb-1">Selected Location:</p>
                                                    <div className="flex items-center flex-wrap gap-2 text-xs">
                                                        {locationPath.map((step, i) => (
                                                            <React.Fragment key={`location-${i}-${step}`}>
                                                                {i > 0 && <span className="text-gray-600">→</span>}
                                                                <span className={i === locationPath.length - 1 ? 'text-gold-500' : 'text-gray-300'}>
                                                                    {step}
                                                                </span>
                                                            </React.Fragment>
                                                        ))}
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    ) : null;
                                case 'caretakerName':
                                    return role === 'landlord' ? renderTextField('caretakerName', 'CARETAKER NAME (OPTIONAL)', 'ENTER CARETAKER NAME', 'text', false) : null;
                                case 'caretakerPhone':
                                    return (role === 'landlord' || role === 'caretaker') ?
                                        renderTextField('caretakerPhone', 'CARETAKER PHONE (OPTIONAL)', 'ENTER CARETAKER PHONE', 'tel', false) : null;
                                case 'caretakerEmail':
                                    return role === 'caretaker' ? renderTextField('caretakerEmail', 'CARETAKER EMAIL (OPTIONAL)', 'ENTER CARETAKER EMAIL', 'email', false) : null;

                                // Investor specific
                                case 'investmentRange':
                                    return role === 'investor' ? renderRadioGroup('investmentRange', INVESTMENT_RANGE_OPTIONS, 'INVESTMENT RANGE') : null;
                                case 'investmentModel':
                                    return role === 'investor' ? renderRadioGroup('investmentModel', INVESTMENT_MODEL_OPTIONS, 'PREFERRED INVESTMENT MODEL') : null;
                                case 'investmentTimeline':
                                    return role === 'investor' ? renderSelect('investmentTimeline', TIMELINE_OPTIONS, 'INVESTMENT TIMELINE') : null;

                                // All roles
                                case 'finalDecision':
                                    return renderRadioGroup('finalDecision', QUESTION_OPTIONS.finalDecision, 'FINAL DECISION');
                                case 'additionalComments':
                                    return renderTextField('additionalComments', 'ADDITIONAL COMMENTS (OPTIONAL)', 'ANY ADDITIONAL INFORMATION...', 'text', false);

                                default:
                                    return null;
                            }
                        })}
                    </div>

                    {/* Navigation */}
                    <div className="flex justify-between pt-8 border-t border-slate-800 mt-8">
                        <Button type="button" onClick={handlePrevious} variant="ghost" className="text-gray-400 hover:text-white hover:bg-slate-800/50">
                            <ChevronLeft className="h-4 w-4 mr-2" />
                            {currentSection === 0 ? 'BACK TO ROLE SELECTION' : 'PREVIOUS'}
                        </Button>
                        {currentSection < sections.length - 1 ? (
                            <Button type="button" onClick={handleNext} className="bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-black font-bold px-8">
                                NEXT SECTION
                                <ChevronRight className="h-4 w-4 ml-2" />
                            </Button>
                        ) : (
                            <Button
                                type="button"
                                onClick={handleSubmit}
                                disabled={loading || (role !== 'investor' && !hostelId && !isCreatingNew)}
                                className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 text-white font-bold px-8"
                            >
                                {loading ? (
                                    <><Loader2 className="h-4 w-4 mr-2 animate-spin" /> SUBMITTING...</>
                                ) : (
                                    'COMPLETE REGISTRATION'
                                )}
                            </Button>
                        )}
                    </div>
                </CardContent>
            </Card>

            {/* Section Indicators */}
            <div className="flex justify-center gap-2">
                {sections.map((_, index) => (
                    <button
                        key={`section-${index}-${role}`}
                        onClick={() => setCurrentSection(index)}
                        className={`w-10 h-2 rounded-full transition-all ${index === currentSection
                            ? 'bg-gradient-to-r from-gold-500 to-gold-600'
                            : 'bg-slate-700 hover:bg-slate-600'
                            }`}
                    />
                ))}
            </div>
        </div>
    );
};
