import React from 'react';
import { AuthForm } from '../components/ui/AuthForm';
import { useAuthContext } from '../hooks/use-auth'; // We will create this hook next

/**
 * Renders the primary Login/Signup form. 
 * This page is hit when clicking "Login" or "Start Campaign" (if not logged in).
 */
const AuthPage: React.FC = () => {
    // If the user is already logged in, redirect them immediately
    // const { user, isLoading } = useAuthContext();
    // if (!isLoading && user) {
    //   // TODO: Use React Router to navigate to the /dashboard or /search page
    //   return <Navigate to="/dashboard" />;
    // }

    return (
        <div className="min-h-screen flex items-center justify-center p-4 bg-navy-900/95">
            <div className="absolute inset-0 bg-cover bg-center opacity-10" style={{ backgroundImage: "url('/assets/hero-bg.jpg')" }} />
            <div className="z-10 w-full max-w-md">
                {/* The AuthForm component handles the logic for Login and Register */}
                <AuthForm />
            </div>
        </div>
    );
};

export default AuthPage;