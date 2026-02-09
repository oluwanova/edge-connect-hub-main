import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Loader2, CheckCircle2, ChevronRight, ChevronLeft, ClipboardCheck } from 'lucide-react';
import { submitTenantQuestionnaire, QuestionnaireData } from '@/lib/questionnaire-service';
import { useToast } from '@/hooks/use-toast';
import { useAuthContext } from '@/hooks/use-auth';
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea";

// --- GLOBAL OPTIONS ---
const USAGE_OPTIONS = ["Browsing & Social Media", "Online classes / schoolwork", "Remote work / freelancing", "Streaming (Netflix, YouTube, etc.)", "Gaming", "Large downloads"];
const PROBLEM_OPTIONS = ["Too slow", "Too expensive", "Cuts off frequently", "Weak signal in my room", "Data runs out too fast"];

// --- ZOD SCHEMA ---
const schema = z.object({
    section1: z.object({
        firstName: z.string().min(2, "Required"),
        lastName: z.string().min(2, "Required"),
        room: z.string().min(1, "Required"),
        phone: z.string().min(10, "Required"),
        email: z.string().optional(),
    }),
    section2: z.object({
        hours: z.string().min(1, "Required"),
        usage: z.array(z.string()).min(1, "Required"),
        pain: z.string().min(1, "Required"),
    }),
    section3: z.object({
        type: z.string().min(1, "Required"),
        spend: z.string().min(1, "Required"),
        problems: z.array(z.string()).min(1, "Required"),
    }),
    section4: z.object({
        subscribe15k: z.string().min(1, "Required"),
    }),
    section5: z.object({
        priority: z.string().min(1, "Required"),
    }),
    section6: z.object({
        payDeposit: z.string().min(1, "Required"),
    }),
    section7: z.object({
        finalDecision: z.string().min(1, "Required"),
        comments: z.string().optional(),
    }),
});

interface Props {
    hostelId: string;
    onSuccess: () => void;
}

export default function TenantQuestionnaireForm({ hostelId, onSuccess }: Props) {
    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(false);
    const { profile } = useAuthContext();
    const { toast } = useToast(); // Defined here at top level

    const form = useForm<QuestionnaireData>({
        resolver: zodResolver(schema),
        mode: "onChange",
        defaultValues: {
            section1: { firstName: profile?.fullName?.split(' ')[0] || "", lastName: profile?.fullName?.split(' ').slice(1).join(' ') || "", room: "", phone: profile?.phoneNumber || "", email: profile?.email || "" },
            section2: { hours: "", usage: [], pain: "" },
            section3: { type: "", spend: "", problems: [] },
            section4: { understandsPricing: "Yes", subscribe15k: "", subscribe10k: "" },
            section5: { priority: "", peakHours: "", fairUse: "" },
            section6: { subscribeLaunch: "", commitment3Months: "", payDeposit: "", encourage: "" },
            section7: { finalDecision: "", comments: "" },
        }
    });

    // Watch values for button state
    const s1 = form.watch("section1");
    const s2 = form.watch("section2");
    const s3 = form.watch("section3");
    const s4 = form.watch("section4");
    const s5 = form.watch("section5");
    const s6 = form.watch("section6");
    const s7 = form.watch("section7");

    const canProceed = () => {
        switch (step) {
            case 1: return !!(s1.firstName && s1.lastName && s1.room && s1.phone);
            case 2: return !!(s2.hours && s2.pain && s2.usage && s2.usage.length > 0);
            case 3: return !!(s3.type && s3.spend && s3.problems && s3.problems.length > 0);
            case 4: return !!(s4.subscribe15k);
            case 5: return !!(s5.priority);
            case 6: return !!(s6.payDeposit);
            case 7: return !!(s7.finalDecision);
            default: return false;
        }
    };

    const onSubmit = async (data: QuestionnaireData) => {
        setLoading(true);
        try {
            const result = await submitTenantQuestionnaire(hostelId, data);
            if (result === "exists") {
                toast({ title: "Already Verified", description: "You have already completed this form.", variant: "default" });
            } else {
                toast({ title: "Commitment Verified", description: "Readiness score updated! Redirecting...", variant: "success" });
            }
            onSuccess(); // Close modal
        } catch (error: any) {
            toast({ title: "Submission Error", description: error.message, variant: "destructive" });
        } finally {
            setLoading(false);
        }
    };

    const onInvalid = (errors: any) => {
        console.log("Errors:", errors);
        toast({ title: "Missing Fields", description: "Please complete the current section.", variant: "destructive" });
    };

    const renderStep = () => {
        switch (step) {
            case 1: return (
                <div className="space-y-4 animate-in fade-in slide-in-from-right-2">
                    <h3 className="text-gold-500 font-bold border-b border-blue-900 pb-2 uppercase text-base tracking-widest">Step 1: Identity</h3>
                    <div className='grid grid-cols-2 gap-4'>
                        <FormField control={form.control} name="section1.firstName" render={({ field }) => (
                            <FormItem><FormLabel>First Name</FormLabel><FormControl><Input {...field} className="bg-blue-900 border-gray-700 uppercase" /></FormControl></FormItem>
                        )} />
                        <FormField control={form.control} name="section1.lastName" render={({ field }) => (
                            <FormItem><FormLabel>Last Name</FormLabel><FormControl><Input {...field} className="bg-blue-900 border-gray-700 uppercase" /></FormControl></FormItem>
                        )} />
                    </div>
                    <FormField control={form.control} name="section1.room" render={({ field }) => (
                        <FormItem><FormLabel>Room Number</FormLabel><FormControl><Input {...field} className="bg-blue-900 border-gray-700 uppercase" /></FormControl></FormItem>
                    )} />
                    <FormField control={form.control} name="section1.phone" render={({ field }) => (
                        <FormItem><FormLabel>Phone</FormLabel><FormControl><Input {...field} className="bg-blue-900 border-gray-700" /></FormControl></FormItem>
                    )} />
                </div>
            );
            case 2: return (
                <div className="space-y-6 animate-in fade-in slide-in-from-right-2">
                    <h3 className="text-gold-500 font-bold border-b border-blue-900 pb-2 uppercase text-base tracking-widest">Step 2: Needs</h3>
                    <FormField control={form.control} name="section2.hours" render={({ field }) => (
                        <FormItem><FormLabel>Avg. Daily Usage</FormLabel>
                            <RadioGroup onValueChange={field.onChange} value={field.value} className="flex flex-col space-y-2">
                                {["Less than 2 hours", "2 – 5 hours", "6 – 10 hours", "More than 10 hours"].map(o => (
                                    <div key={o} className="flex items-center space-x-2"><RadioGroupItem value={o} id={o} /><FormLabel htmlFor={o} className="font-normal text-gray-300">{o}</FormLabel></div>
                                ))}
                            </RadioGroup>
                        </FormItem>
                    )} />
                    <FormField control={form.control} name="section2.usage" render={() => (
                        <FormItem><FormLabel>Main Usage (Select multiple)</FormLabel>
                            <div className='flex flex-col space-y-2'>
                                {USAGE_OPTIONS.map((o) => (
                                    <FormField key={o} control={form.control} name="section2.usage" render={({ field }) => (
                                        <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                                            <FormControl>
                                                <Checkbox checked={field.value?.includes(o)} onCheckedChange={(checked) => {
                                                    return checked ? field.onChange([...field.value, o]) : field.onChange(field.value?.filter((value) => value !== o));
                                                }} />
                                            </FormControl>
                                            <FormLabel className="font-normal text-gray-300">{o}</FormLabel>
                                        </FormItem>
                                    )} />
                                ))}
                            </div>
                        </FormItem>
                    )} />
                    <FormField control={form.control} name="section2.pain" render={({ field }) => (
                        <FormItem><FormLabel>Current Frustration Level</FormLabel>
                            <RadioGroup onValueChange={field.onChange} value={field.value} className="flex flex-col space-y-2">
                                {["Not a problem", "Slight inconvenience", "Major problem", "Critical"].map(o => (
                                    <div key={o} className="flex items-center space-x-2"><RadioGroupItem value={o} id={o} /><FormLabel htmlFor={o} className="font-normal text-gray-300">{o}</FormLabel></div>
                                ))}
                            </RadioGroup>
                        </FormItem>
                    )} />
                </div>
            );
            case 3: return (
                <div className="space-y-6 animate-in fade-in slide-in-from-right-2">
                    <h3 className="text-gold-500 font-bold border-b border-blue-900 pb-2 uppercase text-base tracking-widest">Step 3: Current Setup</h3>
                    <FormField control={form.control} name="section3.type" render={({ field }) => (
                        <FormItem><FormLabel>Current Connection</FormLabel>
                            <RadioGroup onValueChange={field.onChange} value={field.value} className="flex flex-col space-y-2">
                                {["Mobile Data", "MiFi / Router", "Building Wi-Fi", "None"].map(o => (
                                    <div key={o} className="flex items-center space-x-2"><RadioGroupItem value={o} id={o} /><FormLabel htmlFor={o} className="font-normal text-gray-300">{o}</FormLabel></div>
                                ))}
                            </RadioGroup>
                        </FormItem>
                    )} />
                    <FormField control={form.control} name="section3.spend" render={({ field }) => (
                        <FormItem><FormLabel>Monthly Spend</FormLabel>
                            <RadioGroup onValueChange={field.onChange} value={field.value} className="flex flex-col space-y-2">
                                {["Under ₦5k", "₦5k – ₦10k", "₦10k – ₦20k", "₦20k – ₦30k", "Above ₦30k"].map(o => (
                                    <div key={o} className="flex items-center space-x-2"><RadioGroupItem value={o} id={o} /><FormLabel htmlFor={o} className="font-normal text-gray-300">{o}</FormLabel></div>
                                ))}
                            </RadioGroup>
                        </FormItem>
                    )} />
                    <FormField control={form.control} name="section3.problems" render={() => (
                        <FormItem><FormLabel>Current Issues (Select multiple)</FormLabel>
                            <div className='flex flex-col space-y-2'>
                                {PROBLEM_OPTIONS.map((o) => (
                                    <FormField key={o} control={form.control} name="section3.problems" render={({ field }) => (
                                        <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                                            <FormControl>
                                                <Checkbox checked={field.value?.includes(o)} onCheckedChange={(checked) => {
                                                    return checked ? field.onChange([...field.value, o]) : field.onChange(field.value?.filter((value) => value !== o));
                                                }} />
                                            </FormControl>
                                            <FormLabel className="font-normal text-gray-300">{o}</FormLabel>
                                        </FormItem>
                                    )} />
                                ))}
                            </div>
                        </FormItem>
                    )} />
                </div>
            );
            case 4: return (
                <div className="space-y-4 animate-in fade-in slide-in-from-right-2">
                    <h3 className="text-gold-500 font-bold border-b border-blue-900 pb-2 uppercase text-base tracking-widest">Step 4: Pricing</h3>
                    <FormField control={form.control} name="section4.subscribe15k" render={({ field }) => (
                        <FormItem><FormLabel>Subscribe at ₦15,000/month?</FormLabel>
                            <RadioGroup onValueChange={field.onChange} value={field.value} className="flex flex-col space-y-2">
                                {["Yes, definitely", "Probably", "Need more info", "No"].map(o => (
                                    <div key={o} className="flex items-center space-x-2"><RadioGroupItem value={o} id={o} /><FormLabel htmlFor={o} className="font-normal text-gray-300">{o}</FormLabel></div>
                                ))}
                            </RadioGroup>
                        </FormItem>
                    )} />
                </div>
            );
            case 5: return (
                <div className="space-y-4 animate-in fade-in slide-in-from-right-2">
                    <h3 className="text-gold-500 font-bold border-b border-blue-900 pb-2 uppercase text-base tracking-widest">Step 5: Quality</h3>
                    <FormField control={form.control} name="section5.priority" render={({ field }) => (
                        <FormItem><FormLabel>Priority?</FormLabel>
                            <RadioGroup onValueChange={field.onChange} value={field.value} className="flex flex-col space-y-2">
                                {["Maximum Speed", "Stability/Reliability"].map(o => (
                                    <div key={o} className="flex items-center space-x-2"><RadioGroupItem value={o} id={o} /><FormLabel htmlFor={o} className="font-normal text-gray-300">{o}</FormLabel></div>
                                ))}
                            </RadioGroup>
                        </FormItem>
                    )} />
                </div>
            );
            case 6: return (
                <div className="space-y-4 animate-in fade-in slide-in-from-right-2">
                    <h3 className="text-gold-500 font-bold border-b border-blue-900 pb-2 uppercase text-base tracking-widest">Step 6: Deposit</h3>
                    <FormField control={form.control} name="section6.payDeposit" render={({ field }) => (
                        <FormItem><FormLabel>Refundable Deposit (₦2k)?</FormLabel>
                            <RadioGroup onValueChange={field.onChange} value={field.value} className="flex flex-col space-y-2">
                                {["Yes", "Maybe", "No"].map(o => (
                                    <div key={o} className="flex items-center space-x-2"><RadioGroupItem value={o} id={o} /><FormLabel htmlFor={o} className="font-normal text-gray-300">{o}</FormLabel></div>
                                ))}
                            </RadioGroup>
                        </FormItem>
                    )} />
                </div>
            );
            case 7: return (
                <div className="space-y-4 animate-in fade-in slide-in-from-right-2">
                    <h3 className="text-gold-500 font-bold border-b border-blue-900 pb-2 uppercase text-base tracking-widest">Step 7: Final</h3>
                    <FormField control={form.control} name="section7.finalDecision" render={({ field }) => (
                        <FormItem><FormLabel>Decision?</FormLabel>
                            <RadioGroup onValueChange={field.onChange} value={field.value} className="flex flex-col space-y-2">
                                {["Ready to commit", "Interested", "Undecided", "Not interested"].map(o => (
                                    <div key={o} className="flex items-center space-x-2"><RadioGroupItem value={o} id={o} /><FormLabel htmlFor={o} className="font-normal text-gray-300">{o}</FormLabel></div>
                                ))}
                            </RadioGroup>
                        </FormItem>
                    )} />
                    <FormField control={form.control} name="section7.comments" render={({ field }) => (
                        <FormItem><FormLabel>Comments</FormLabel><FormControl><Textarea {...field} className="bg-blue-900 border-gray-700" /></FormControl></FormItem>
                    )} />
                </div>
            );
            default: return null;
        }
    };

    return (
        <div className="bg-blue-950 p-1 text-white">
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit, onInvalid)} className="space-y-6">
                    {renderStep()}
                    <div className="flex justify-between pt-6 border-t border-blue-900">
                        {step > 1 && (
                            <Button type="button" variant="outline" onClick={() => setStep(s => s - 1)} className="border-gray-700 text-gray-400">
                                <ChevronLeft className="w-4 h-4 mr-1" /> Back
                            </Button>
                        )}
                        <div className="ml-auto">
                            {step < 7 ? (
                                <Button
                                    type="button"
                                    disabled={!canProceed()}
                                    onClick={() => setStep(s => s + 1)}
                                    className={`bg-gold-500 text-black font-black uppercase text-xs ${!canProceed() ? 'opacity-50 cursor-not-allowed' : 'hover:bg-gold-600'}`}
                                >
                                    Next <ChevronRight className="w-4 h-4 ml-1" />
                                </Button>
                            ) : (
                                <Button type="submit" disabled={loading || !canProceed()} className="bg-green-600 hover:bg-green-700 text-white font-black uppercase text-xs px-8">
                                    {loading ? <Loader2 className="animate-spin mr-2 w-4 h-4" /> : <ClipboardCheck className="mr-2 w-4 h-4" />} Complete
                                </Button>
                            )}
                        </div>
                    </div>
                </form>
            </Form>
        </div>
    );
}