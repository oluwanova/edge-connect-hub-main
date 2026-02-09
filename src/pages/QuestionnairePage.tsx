import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FileText, CheckCircle, ArrowRight, Building2, Users, Wifi, Shield } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';

const questionnaireSteps = [
    {
        id: 1,
        title: 'Personal Information',
        description: 'Tell us about yourself',
        questions: [
            {
                id: 'q1',
                question: 'What is your primary reason for joining EdgeLinks?',
                type: 'radio',
                options: [
                    { id: 'a1', label: 'Need reliable high-speed internet for studies/work' },
                    { id: 'a2', label: 'Current internet provider is unreliable' },
                    { id: 'a3', label: 'Looking for better value for money' },
                    { id: 'a4', label: 'Interested in community-powered infrastructure' }
                ]
            },
            {
                id: 'q2',
                question: 'How many roommates do you currently have?',
                type: 'radio',
                options: [
                    { id: 'b1', label: '1-2 roommates' },
                    { id: 'b2', label: '3-4 roommates' },
                    { id: 'b3', label: '5+ roommates' },
                    { id: 'b4', label: 'Living alone' }
                ]
            }
        ]
    },
    {
        id: 2,
        title: 'Internet Usage',
        description: 'Your internet needs and habits',
        questions: [
            {
                id: 'q3',
                question: 'What activities do you primarily use the internet for?',
                type: 'checkbox',
                options: [
                    { id: 'c1', label: 'Online classes and research' },
                    { id: 'c2', label: 'Streaming videos/movies' },
                    { id: 'c3', label: 'Gaming' },
                    { id: 'c4', label: 'Work/remote work' },
                    { id: 'c5', label: 'Social media and browsing' }
                ]
            },
            {
                id: 'q4',
                question: 'How many devices do you typically connect to the internet?',
                type: 'radio',
                options: [
                    { id: 'd1', label: '1-2 devices' },
                    { id: 'd2', label: '3-4 devices' },
                    { id: 'd3', label: '5+ devices' }
                ]
            }
        ]
    },
    {
        id: 3,
        title: 'Commitment & Agreement',
        description: 'Final steps to complete verification',
        questions: [
            {
                id: 'q5',
                question: 'Do you commit to participating in the hostel campaign?',
                type: 'radio',
                options: [
                    { id: 'e1', label: 'Yes, I will actively participate' },
                    { id: 'e2', label: 'Yes, but limited participation' }
                ]
            }
        ]
    }
];

export default function QuestionnairePage() {
    const navigate = useNavigate();
    const [currentStep, setCurrentStep] = useState(0);
    const [answers, setAnswers] = useState<Record<string, string | string[]>>({});
    const [agreedToTerms, setAgreedToTerms] = useState(false);

    const currentStepData = questionnaireSteps[currentStep];
    const progress = ((currentStep + 1) / questionnaireSteps.length) * 100;

    const handleAnswerChange = (questionId: string, value: string | string[]) => {
        setAnswers(prev => ({
            ...prev,
            [questionId]: value
        }));
    };

    const handleNext = () => {
        if (currentStep < questionnaireSteps.length - 1) {
            setCurrentStep(prev => prev + 1);
        } else {
            // Submit questionnaire
            console.log('Submitting answers:', answers);
            navigate('/dashboard');
        }
    };

    const handleBack = () => {
        if (currentStep > 0) {
            setCurrentStep(prev => prev - 1);
        } else {
            navigate('/dashboard');
        }
    };

    const isStepComplete = () => {
        const currentQuestions = currentStepData.questions;
        return currentQuestions.every(q => {
            const answer = answers[q.id];
            return answer !== undefined &&
                (Array.isArray(answer) ? answer.length > 0 : answer !== '');
        });
    };

    return (
        <div className="min-h-screen bg-gradient-to-b from-slate-950 to-[#0A1929] text-white pt-24 pb-12 px-4">
            <div className="max-w-3xl mx-auto">
                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                            <div className="p-2 rounded-lg bg-gradient-to-r from-gold-500/20 to-gold-600/20">
                                <FileText className="h-6 w-6 text-gold-500" />
                            </div>
                            <div>
                                <h1 className="text-3xl md:text-4xl font-bold text-white">Verification Questionnaire</h1>
                                <p className="text-slate-300/90 mt-1">Complete this verification to join your hostel campaign</p>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <span className="text-sm text-gray-400">Step {currentStep + 1} of {questionnaireSteps.length}</span>
                        <Button
                            onClick={() => navigate('/dashboard')}
                            variant="outline"
                            className="border-slate-700 text-gray-400 hover:text-white hover:bg-slate-800/50"
                        >
                            Save & Exit
                        </Button>
                    </div>
                </div>

                {/* Progress Bar */}
                <div className="mb-8">
                    <div className="flex justify-between items-center mb-2">
                        <span className="text-sm text-gray-400">Progress</span>
                        <span className="text-sm font-bold text-gold-500">{Math.round(progress)}%</span>
                    </div>
                    <Progress value={progress} className="h-2 bg-slate-700" indicatorClassName="bg-gradient-to-r from-gold-500 to-gold-600" />
                    <div className="flex justify-between mt-2">
                        {questionnaireSteps.map((step, index) => (
                            <div key={step.id} className="text-center">
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center mx-auto mb-2 ${index <= currentStep
                                        ? 'bg-gradient-to-r from-gold-500 to-gold-600 text-slate-900'
                                        : 'bg-slate-800 text-gray-400'
                                    }`}>
                                    {index < currentStep ? <CheckCircle className="h-4 w-4" /> : index + 1}
                                </div>
                                <span className={`text-xs ${index === currentStep ? 'text-white font-bold' : 'text-gray-500'}`}>
                                    {step.title.split(' ')[0]}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Current Step Card */}
                <Card className="bg-gradient-to-br from-slate-900/50 to-slate-950/50 border border-slate-800 mb-6">
                    <CardHeader>
                        <CardTitle className="text-white flex items-center gap-2">
                            <Building2 className="h-5 w-5 text-gold-500" />
                            {currentStepData.title}
                        </CardTitle>
                        <CardDescription className="text-gray-500">{currentStepData.description}</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        {currentStepData.questions.map((question) => (
                            <div key={question.id} className="space-y-4">
                                <h3 className="text-lg font-bold text-white">{question.question}</h3>

                                {question.type === 'radio' ? (
                                    <RadioGroup
                                        value={answers[question.id] as string || ''}
                                        onValueChange={(value) => handleAnswerChange(question.id, value)}
                                        className="space-y-3"
                                    >
                                        {question.options.map((option) => (
                                            <div key={option.id} className="flex items-center space-x-3 p-3 bg-slate-800/30 rounded-lg hover:bg-slate-800/50 transition-colors">
                                                <RadioGroupItem value={option.id} id={option.id} className="text-gold-500 border-slate-600" />
                                                <Label htmlFor={option.id} className="flex-1 cursor-pointer text-gray-300 hover:text-white">
                                                    {option.label}
                                                </Label>
                                            </div>
                                        ))}
                                    </RadioGroup>
                                ) : (
                                    <div className="space-y-3">
                                        {question.options.map((option) => (
                                            <div key={option.id} className="flex items-center space-x-3 p-3 bg-slate-800/30 rounded-lg hover:bg-slate-800/50 transition-colors">
                                                <Checkbox
                                                    id={option.id}
                                                    checked={(answers[question.id] as string[] || []).includes(option.id)}
                                                    onCheckedChange={(checked) => {
                                                        const current = (answers[question.id] as string[] || []);
                                                        const updated = checked
                                                            ? [...current, option.id]
                                                            : current.filter(id => id !== option.id);
                                                        handleAnswerChange(question.id, updated);
                                                    }}
                                                    className="text-gold-500 border-slate-600"
                                                />
                                                <Label htmlFor={option.id} className="flex-1 cursor-pointer text-gray-300 hover:text-white">
                                                    {option.label}
                                                </Label>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ))}

                        {/* Terms Agreement (only on last step) */}
                        {currentStep === questionnaireSteps.length - 1 && (
                            <div className="pt-4 border-t border-slate-700">
                                <div className="flex items-start space-x-3">
                                    <Checkbox
                                        id="terms"
                                        checked={agreedToTerms}
                                        onCheckedChange={(checked) => setAgreedToTerms(checked as boolean)}
                                        className="text-gold-500 border-slate-600 mt-1"
                                    />
                                    <div className="space-y-2">
                                        <Label htmlFor="terms" className="text-white font-medium">
                                            I agree to the terms and conditions
                                        </Label>
                                        <p className="text-sm text-gray-400">
                                            By completing this verification, I confirm that I am a legitimate resident of the hostel and
                                            agree to participate in the community campaign. I understand that verification helps ensure
                                            the success of our collective effort to bring high-speed internet to our building.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        )}
                    </CardContent>
                </Card>

                {/* Navigation Buttons */}
                <div className="flex justify-between">
                    <Button
                        onClick={handleBack}
                        variant="outline"
                        className="border-slate-700 text-gray-400 hover:text-white hover:bg-slate-800/50"
                    >
                        {currentStep === 0 ? 'Cancel' : 'Back'}
                    </Button>

                    <Button
                        onClick={handleNext}
                        disabled={!isStepComplete() || (currentStep === questionnaireSteps.length - 1 && !agreedToTerms)}
                        className="bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-slate-900 font-bold"
                    >
                        {currentStep === questionnaireSteps.length - 1 ? (
                            <>
                                <Shield className="h-4 w-4 mr-2" />
                                Complete Verification
                            </>
                        ) : (
                            <>
                                Next Step
                                <ArrowRight className="h-4 w-4 ml-2" />
                            </>
                        )}
                    </Button>
                </div>
            </div>
        </div>
    );
}