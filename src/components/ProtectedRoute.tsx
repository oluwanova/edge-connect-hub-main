// src/components/ProtectedRoute.tsx
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/features/auth/AuthContext';

interface ProtectedRouteProps {
    children: JSX.Element;
    requiredRole?: string;
    redirectTo?: string;
}

export const ProtectedRoute = ({
    children,
    requiredRole,
    redirectTo = '/login'
}: ProtectedRouteProps) => {
    const { currentUser, userData, loading, hasRole } = useAuth();
    const location = useLocation();

    if (loading) {
        return (
            <div className="min-h-screen bg-[#0A1929] flex items-center justify-center">
                <div className="text-center">
                    <div className="w-16 h-16 border-4 border-gold-500/30 border-t-gold-500 rounded-full animate-spin mx-auto mb-4" />
                    <p className="text-gold-500 font-mono text-sm">AUTHENTICATING...</p>
                </div>
            </div>
        );
    }

    if (!currentUser) {
        return <Navigate to={redirectTo} state={{ from: location }} replace />;
    }

    // ✅ CRITICAL FIX: Allow access to ALL onboarding routes without role checks
    // Users need to complete onboarding to get their roles
    if (location.pathname.startsWith('/onboarding/')) {
        console.log('✅ Allowing access to onboarding route:', location.pathname);
        return children;
    }

    // ✅ ADMIN ROLE CHECK
    if (requiredRole === 'admin') {
        if (!hasRole('admin')) {
            console.warn('🚫 Non-admin user attempted to access admin dashboard');
            return <Navigate to="/dashboard/user" replace />;
        }
        return children;
    }

    // ✅ INVESTOR ROLE CHECK
    if (requiredRole === 'investor') {
        if (!hasRole('investor') && !hasRole('admin')) {
            console.warn('🚫 Non-investor user attempted to access investor dashboard');
            return <Navigate to="/dashboard/user" replace />;
        }
        return children;
    }

    // Check other required roles - but only for dashboard routes, not onboarding
    if (requiredRole && !hasRole(requiredRole)) {
        const primaryRole = userData?.primary_role || 'user';
        // Only redirect if trying to access a dashboard they shouldn't
        if (location.pathname.includes('/dashboard/')) {
            return <Navigate to={`/dashboard/${primaryRole}`} replace />;
        }
    }

    return children;
};