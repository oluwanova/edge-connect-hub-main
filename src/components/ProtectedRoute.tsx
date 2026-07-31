import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/features/auth/AuthContext';

interface ProtectedRouteProps {
    children: JSX.Element;
    requiredRole?: 'resident' | 'property_owner' | 'investor' | 'admin';
    redirectTo?: string;
}

export const ProtectedRoute = ({
    children,
    requiredRole,
    redirectTo = '/login'
}: ProtectedRouteProps) => {
    const { currentUser, loading, hasRole } = useAuth();
    const location = useLocation();

    if (loading) {
        return (
            <div className="min-h-screen bg-[#0A1929] flex items-center justify-center">
                <div className="text-center">
                    <div className="w-16 h-16 border-4 border-gold-500/30 border-t-gold-500 rounded-full animate-spin mx-auto mb-4" />
                    <p className="text-gold-500 text-sm">AUTHENTICATING...</p>
                </div>
            </div>
        );
    }

    if (!currentUser) {
        return <Navigate to={redirectTo} state={{ from: location }} replace />;
    }

    if (location.pathname.startsWith('/onboarding')) return children;

    if (requiredRole && !hasRole(requiredRole)) {
        return <Navigate to="/dashboard" replace />;
    }

    return children;
};
