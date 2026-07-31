///edge-connect-hub-main\src\components\HostelLocatorPage.tsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthContext } from '@/hooks/use-auth';
import { useToast } from '@/hooks/use-toast';
import HostelSearch from '@/components/ui/HostelSearch'; // Correct path to the component we will build next
import { UserRole } from '@/lib/firebase'; // Import UserRole type

/**
 * This page is the primary destination for authenticated users who have selected the 'tenant' role 
 * but have not yet joined or created a hostel campaign.
 */
const HostelLocatorPage: React.FC = () => {
    const { profile, user, isLoading } = useAuthContext();
    const navigate = useNavigate();
    const { toast } = useToast();

    // --- Redirect Logic based on Profile State ---
    useEffect(() => {
        if (!isLoading && user && profile) {

            // 1. If user is NOT a tenant, redirect them to their correct path immediately.
            if (profile.role !== 'tenant') {
                if (profile.role === 'landlord' || profile.role === 'caretaker') {
                    navigate('/landlords/register', { replace: true });
                } else {
                    // Handle unexpected roles or unassigned roles
                    navigate('/onboarding', { replace: true });
                }
                return;
            }

            // 2. If user is a Tenant, check if they have a hostel assigned.
            if (profile.hostel_id) {
                // Tenant already has a hostel, send them to the dashboard
                navigate(`/hostel/${profile.hostel_id}/dashboard`, { replace: true });
                return;
            }

            // 3. If Tenant AND no hostel_id: Stay here to search/create the campaign.
        }
    }, [isLoading, user, profile, navigate]);


    // --- Render Based on State ---
    if (isLoading || !user) {
        return <div className="min-h-screen pt-20 flex items-center justify-center text-gold-500 bg-blue-950">Checking Login Status...</div>;
    }

    if (profile?.role !== 'tenant') {
        // Should be redirected above, but as a fallback:
        return <Navigate to="/onboarding" replace />;
    }

    // If Tenant and no hostel_id, they MUST use the search component below
    if (profile?.role === 'tenant' && !profile?.hostel_id) {
        return (
            <div className="min-h-screen pt-16 bg-blue-950">
                <HostelSearch />
            </div>
        );
    }

    // Fallback / Should not be reached
    return <Navigate to="/" replace />;
};

export default HostelLocatorPage;