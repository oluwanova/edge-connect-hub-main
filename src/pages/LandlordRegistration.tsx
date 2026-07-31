//edge - connect - hub - main\src\pages\LandlordRegistration.tsx
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { ShieldCheck, Building2, Loader2, CheckCircle, FileText } from 'lucide-react';
import { doc, updateDoc, collection, setDoc, Timestamp } from 'firebase/firestore';
import { db } from '@/core/config/firebase';  // ✅ NEW PATH
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge'; // FIXED: Added missing import

const schema = z.object({
    fullName: z.string().min(3, "Full name required"),
    phoneNumber: z.string().min(10, "Valid phone number required"),
    propertyRole: z.enum(['landlord', 'caretaker', 'agent']),
    propertyName: z.string().min(3, "Property name required"),
    propertyAddress: z.string().min(10, "Full address required"),
    bankName: z.string().min(2, "Required for commissions"),
    accountNumber: z.string().min(10, "10 digits required"),
});

type FormValues = z.infer<typeof schema>;

export default function LandlordRegistration() {
    const { profile, user } = useAuthContext();
    const { toast } = useToast();
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);

    const form = useForm<FormValues>({
        resolver: zodResolver(schema),
        defaultValues: {
            fullName: profile?.fullName || "",
            phoneNumber: profile?.phoneNumber || "",
            propertyRole: 'caretaker',
            propertyName: "",
            propertyAddress: "",
            bankName: "",
            accountNumber: ""
        }
    });

    const onSubmit = async (data: FormValues) => {
        if (!user) return;
        setLoading(true);
        try {
            const landlordRef = doc(collection(db, "landlord_applications"));
            await setDoc(landlordRef, {
                ...data,
                user_uid: user.uid,
                status: 'PENDING_VERIFICATION',
                submitted_at: Timestamp.fromDate(new Date()),
            });

            await updateDoc(doc(db, "users", user.uid), {
                role: data.propertyRole,
            });

            setSuccess(true);
            toast({ title: "Application Submitted", description: "Verification pending." });
        } catch (error: any) {
            toast({ title: "Submission Error", description: error.message, variant: "destructive" });
        } finally {
            setLoading(false);
        }
    };

    if (success) {
        return (
            <div className="min-h-screen bg-blue-950 flex items-center justify-center p-4">
                <Card className="max-w-md bg-blue-900/20 border-gold-500 text-center p-8">
                    <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                    <h2 className="text-2xl font-black text-white uppercase tracking-tighter">Verification Pending</h2>
                    <p className="text-gray-400 mt-2">Your property claim has been received. Our team will verify your data and schedule a site inspection within 48 hours.</p>
                </Card>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-blue-950 text-white pt-24 pb-12 px-4">
            <div className="max-w-2xl mx-auto space-y-6">
                <div className="text-center space-y-2">
                    <Badge className="bg-gold-500 text-black font-bold">REVENUE PARTNER</Badge>
                    <h1 className="text-4xl font-black uppercase tracking-tighter">Property Management</h1>
                    <p className="text-gray-400">Register your property to earn 2-5% monthly commission.</p>
                </div>

                <Card className="bg-blue-900/20 border-blue-800 shadow-2xl">
                    <CardHeader className="border-b border-blue-800">
                        <CardTitle className="text-gold-500 flex items-center gap-2">
                            <ShieldCheck className="w-5 h-5" /> Ownership Verification
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="pt-6">
                        <Form {...form}>
                            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <FormField control={form.control} name="fullName" render={({ field }) => (
                                        <FormItem><FormLabel>Legal Name</FormLabel><FormControl><Input {...field} className="bg-blue-900 border-gray-700" /></FormControl><FormMessage /></FormItem>
                                    )} />
                                    <FormField control={form.control} name="phoneNumber" render={({ field }) => (
                                        <FormItem><FormLabel>Official Phone</FormLabel><FormControl><Input {...field} className="bg-blue-900 border-gray-700" /></FormControl><FormMessage /></FormItem>
                                    )} />
                                </div>

                                <FormField control={form.control} name="propertyRole" render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Relation to Property</FormLabel>
                                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                                            <FormControl><SelectTrigger className="bg-blue-900 border-gray-700"><SelectValue /></SelectTrigger></FormControl>
                                            <SelectContent className="bg-blue-900 text-white">
                                                <SelectItem value="landlord">Property Owner (Landlord)</SelectItem>
                                                <SelectItem value="caretaker">Authorized Caretaker</SelectItem>
                                                <SelectItem value="agent">Managing Agent</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </FormItem>
                                )} />

                                <FormField control={form.control} name="propertyName" render={({ field }) => (
                                    <FormItem><FormLabel>Hostel/Building Name</FormLabel><FormControl><Input {...field} className="bg-blue-900 border-gray-700 uppercase" placeholder="E.G. SILVER VILLA" /></FormControl></FormItem>
                                )} />

                                <FormField control={form.control} name="propertyAddress" render={({ field }) => (
                                    <FormItem><FormLabel>Full Street Address</FormLabel><FormControl><Input {...field} className="bg-blue-900 border-gray-700 uppercase" /></FormControl></FormItem>
                                )} />

                                <div className="p-4 bg-gold-500/5 rounded-lg border border-gold-500/20">
                                    <h4 className="text-gold-500 font-bold text-xs uppercase mb-3 flex items-center gap-2"><FileText className="w-4 h-4" /> Commission Payout Info</h4>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <FormField control={form.control} name="bankName" render={({ field }) => (
                                            <FormItem><FormLabel className="text-[10px]">Bank Name</FormLabel><FormControl><Input {...field} className="bg-blue-900 border-gray-700" /></FormControl></FormItem>
                                        )} />
                                        <FormField control={form.control} name="accountNumber" render={({ field }) => (
                                            <FormItem><FormLabel className="text-[10px]">Account Number</FormLabel><FormControl><Input {...field} className="bg-blue-900 border-gray-700" maxLength={10} /></FormControl></FormItem>
                                        )} />
                                    </div>
                                </div>

                                <Button type="submit" className="w-full bg-gold-500 hover:bg-gold-600 text-black font-black h-14" disabled={loading}>
                                    {loading ? <Loader2 className="animate-spin mr-2" /> : "COMPLETE PROPERTY CLAIM"}
                                </Button>
                            </form>
                        </Form>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}