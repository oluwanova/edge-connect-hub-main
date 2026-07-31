//C:\Users\Khenzho\Desktop\edge-connect-hub-main\edge-connect-hub-main\src\features\auth\ProtectedRoute.tsx
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from './AuthContext';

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

    // ✅ FIXED: Allow access to ALL onboarding routes (including root)
    if (location.pathname.startsWith('/onboarding')) {
        console.log('✅ Allowing access to onboarding route:', location.pathname);
        return children;
    }

    // Admin role check
    if (requiredRole === 'admin') {
        if (!hasRole('admin')) {
            console.warn('🚫 Non-admin user attempted to access admin dashboard');
            return <Navigate to="/dashboard/user" replace />;
        }
        return children;
    }

    // Check other required roles - but only for dashboard routes
    if (requiredRole && !hasRole(requiredRole)) {
        const primaryRole = userData?.primary_role || 'user';
        if (location.pathname.includes('/dashboard/')) {
            return <Navigate to={`/dashboard/${primaryRole}`} replace />;
        }
    }

    return children;
};