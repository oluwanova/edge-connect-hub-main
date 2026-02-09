import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthContext } from '@/hooks/use-auth';
import { doc, updateDoc } from 'firebase/firestore';
import { db, UserRole } from '@/lib/firebase';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, Users, Home, ClipboardCheck } from 'lucide-react';

const IdentifyUserPage: React.FC = () => {
    const { profile, user, isLoading, isAuthenticated } = useAuthContext();
    const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);
    const [isUpdating, setIsUpdating] = useState(false);
    const { toast } = useToast();
    const navigate = useNavigate();

    // Check if user is logged in and if role is already defined
    if (isLoading || !isAuthenticated || !user) {
        return <div className="min-h-screen pt-20 flex items-center justify-center text-gold-500">Loading User Data...</div>;
    }

    // Check if the user already has a determined role (e.g., they filled the form before)
    if (profile?.role !== 'tenant' && profile?.hostel_id) {
        // Already identified and started a campaign, send to dashboard
        navigate(`/hostel/${profile.hostel_id}/dashboard`, { replace: true });
        return null;
    }

    const roles: { role: UserRole, label: string, icon: React.ReactNode, description: string }[] = [
        { role: 'tenant', label: 'Student / Tenant', icon: <Users className="w-5 h-5" />, description: 'Looking to join a campaign for better internet in my room/hostel.' },
        { role: 'caretaker', label: 'Caretaker / Agent', icon: <ClipboardCheck className="w-5 h-5" />, description: 'Manages the property and coordinates tenant payments offline.' },
        { role: 'landlord', label: 'Property Owner', icon: <Home className="w-5 h-5" />, description: 'Owns the building and is interested in increasing property value and earning commissions.' },
    ];

    const handleRoleSelection = async () => {
        if (!selectedRole || !user) return;
        setIsUpdating(true);

        try {
            // Update the user's role in Firestore
            const userRef = doc(db, "users", user.uid);
            await updateDoc(userRef, {
                role: selectedRole,
            });

            // Redirect based on the selected role
            let targetPath = '/';
            if (selectedRole === 'tenant') {
                // Tenant goes directly to the main Hostel Search/Registration form
                targetPath = '/campaign/register';
            } else {
                // Landlord/Caretaker goes to their respective simple registration page
                targetPath = '/landlords/register';
            }

            toast({ title: "Role Set", description: `Welcome, ${selectedRole}! Redirecting...`, variant: "default" });
            navigate(targetPath, { replace: true });

        } catch (error) {
            toast({ title: "Error", description: (error as Error).message, variant: "destructive" });
        } finally {
            setIsUpdating(false);
        }
    };

    return (
        <div className="min-h-screen pt-20 p-4 flex items-center justify-center bg-blue-950 text-white">
            <Card className="w-full max-w-2xl bg-blue-950/90 border-gold-500 shadow-xl">
                <CardHeader>
                    <CardTitle className="text-3xl text-gold-500">Identify Your Role</CardTitle>
                    <p className="text-gray-400">This helps us serve you the right forms and data.</p>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                        {roles.map((roleOption) => (
                            <div
                                key={roleOption.role}
                                className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${selectedRole === roleOption.role
                                        ? 'border-gold-500 bg-blue-900/50'
                                        : 'border-gray-700 hover:border-gray-500'
                                    }`}
                                onClick={() => setSelectedRole(roleOption.role)}
                            >
                                <div className="flex items-center gap-2 mb-2 text-gold-500 font-semibold">
                                    {roleOption.icon}
                                    {roleOption.label}
                                </div>
                                <p className="text-xs text-gray-400">{roleOption.description}</p>
                            </div>
                        ))}
                    </div>

                    <Button
                        onClick={handleRoleSelection}
                        className="w-full bg-gold-500 hover:bg-gold-600 text-black font-bold text-lg"
                        disabled={!selectedRole || isUpdating}
                    >
                        {isUpdating ? (
                            <>
                                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                                Setting Role...
                            </>
                        ) : (
                            "Confirm Role & Continue"
                        )}
                    </Button>
                </CardContent>
            </Card>
        </div>
    );
};

export default IdentifyUserPage;