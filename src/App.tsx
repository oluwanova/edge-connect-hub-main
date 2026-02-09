import React from 'react';
// Shadcn/Tanstack Imports
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

// Auth & Hooks Imports
import { AuthProvider, useAuthContext } from './hooks/use-auth';

// Layout Imports
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

// Page Imports
import IndexPage from "./pages/Index";
import LeaderboardPage from "./pages/Leaderboard";
import ForLandlordsPage from "./pages/ForLandlords";
import InvestorsPage from "./pages/Investors";
import AboutPage from "./pages/About";
import NotFoundPage from "./pages/NotFound";
import AuthPage from "./pages/AuthPage";
import IdentifyUserPage from './pages/IdentifyUserPage';
import HostelRegistrationPage from './pages/HostelRegistrationPage';
import HostelDashboard from './pages/HostelDashboard';
import LandlordRegistration from './pages/LandlordRegistration';
import AdminDashboard from './pages/AdminDashboard';
import UnifiedDashboard from './pages/UnifiedDashboard';

// NEW IMPORTED PAGES
import SettingsPage from './pages/SettingsPage';
import QuestionnairePage from './pages/QuestionnairePage';
import NotificationsPage from './pages/NotificationsPage';
import HelpCenterPage from './pages/HelpCenterPage';
import SupportTicketPage from './pages/SupportTicketPage';
import DocumentsPage from './pages/DocumentsPage';
import SubscriptionsPage from './pages/SubscriptionsPage';
import UpgradePlanPage from './pages/UpgradePlanPage';

const queryClient = new QueryClient();

// --- ROUTE GUARDS ---

/**
 * ProtectedRoute: Ensures only authenticated users can access internal infrastructure.
 * Displays a gold spinner during the initial auth check.
 */
const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated, isLoading } = useAuthContext();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0A1929] flex items-center justify-center text-gold-500">
        <svg className="animate-spin h-10 w-10 text-gold-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/auth" replace />;
  }

  return <>{children}</>;
};

/**
 * AdminRoute: Ensures only admin users can access admin dashboard.
 */
const AdminRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated, profile, isLoading } = useAuthContext();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0A1929] flex items-center justify-center text-gold-500">
        <svg className="animate-spin h-10 w-10 text-gold-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/auth" replace />;
  }

  if (profile?.role !== 'admin') {
    return <Navigate to="/dashboard" replace />;
  }

  return <>{children}</>;
};

// --- MAIN ROUTING ENGINE ---

const AppRoutes: React.FC = () => {
  const { isAuthenticated, profile, isLoading } = useAuthContext();

  // 1. Determine where the "Start Campaign" button should lead based on Login status
  const startCampaignRoute = isAuthenticated ? "/campaign/register" : "/auth";

  /**
   * 2. Post-Login "Smart" Redirect Logic:
   * This determines where a user is sent immediately after logging in or when hitting /auth while logged in.
   */
  let defaultRedirect = '/';
  if (!isLoading && isAuthenticated) {
    if (profile?.role === 'admin') {
      defaultRedirect = '/admin';
    } else if (profile?.role === 'landlord' || profile?.role === 'caretaker' || profile?.role === 'agent') {
      // Property managers go to the Landlord portal
      defaultRedirect = '/landlords/register';
    } else if (profile?.hostel_id) {
      // Registered tenants go directly to their building's live hub
      defaultRedirect = `/hostel/${profile.hostel_id}`;
    } else {
      // New users who haven't defined a role or hostel yet go to unified dashboard
      defaultRedirect = '/dashboard';
    }
  }

  return (
    <div className="flex flex-col min-h-screen bg-[#0A1929]">
      {/* Global Navigation - Persistent across all routes */}
      <Navbar />

      <main className="flex-grow">
        <Routes>
          {/* --- PUBLIC MARKETING ROUTES --- */}
          <Route path="/" element={<IndexPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/leaderboard" element={<LeaderboardPage />} />
          <Route path="/for-landlords" element={<ForLandlordsPage />} />
          <Route path="/investors" element={<InvestorsPage />} />

          {/* --- AUTHENTICATION & ONBOARDING --- */}
          <Route path="/login" element={<Navigate to="/auth" replace />} />
          <Route
            path="/auth"
            element={isAuthenticated ? <Navigate to={defaultRedirect} replace /> : <AuthPage />}
          />

          {/* Role Selection (Only triggered once per account) */}
          <Route
            path="/onboarding"
            element={<ProtectedRoute><IdentifyUserPage /></ProtectedRoute>}
          />

          {/* Global entry point for users starting a new campaign */}
          <Route path="/start-campaign" element={<Navigate to={startCampaignRoute} replace />} />

          {/* --- USER PAGES --- */}
          <Route
            path="/dashboard"
            element={<ProtectedRoute><UnifiedDashboard /></ProtectedRoute>}
          />

          <Route
            path="/settings"
            element={<ProtectedRoute><SettingsPage /></ProtectedRoute>}
          />

          <Route
            path="/questionnaire"
            element={<ProtectedRoute><QuestionnairePage /></ProtectedRoute>}
          />

          <Route
            path="/notifications"
            element={<ProtectedRoute><NotificationsPage /></ProtectedRoute>}
          />

          {/* --- SUPPORT & HELP PAGES --- */}
          <Route path="/help" element={<HelpCenterPage />} />
          <Route path="/support" element={<HelpCenterPage />} />

          <Route
            path="/support/ticket"
            element={<ProtectedRoute><SupportTicketPage /></ProtectedRoute>}
          />

          {/* --- DOCUMENTS & RESOURCES --- */}
          <Route
            path="/documents"
            element={<ProtectedRoute><DocumentsPage /></ProtectedRoute>}
          />

          {/* --- SUBSCRIPTION PAGES --- */}
          <Route
            path="/subscriptions"
            element={<ProtectedRoute><SubscriptionsPage /></ProtectedRoute>}
          />

          <Route
            path="/subscription/upgrade"
            element={<ProtectedRoute><UpgradePlanPage /></ProtectedRoute>}
          />

          {/* --- TENANT INFRASTRUCTURE ROUTES --- */}

          {/* Page to search for or register a new building identity */}
          <Route
            path="/campaign/register"
            element={<ProtectedRoute><HostelRegistrationPage /></ProtectedRoute>}
          />

          {/* The Live Dashboard for signups, progress, and commitment forms */}
          <Route
            path="/hostel/:hostelId"
            element={<ProtectedRoute><HostelDashboard /></ProtectedRoute>}
          />

          {/* Alternative route for hostel dashboard */}
          <Route
            path="/hostel/:hostelId/dashboard"
            element={<Navigate to="/hostel/:hostelId" replace />}
          />

          {/* --- LANDLORD & AGENT ROUTES --- */}

          {/* Property verification and commission setup page */}
          <Route
            path="/landlords/register"
            element={<ProtectedRoute><LandlordRegistration /></ProtectedRoute>}
          />

          {/* --- ADMIN ROUTE (GOD MODE) --- */}
          <Route
            path="/admin"
            element={<AdminRoute><AdminDashboard /></AdminRoute>}
          />

          {/* --- ERROR HANDLING --- */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      {/* Global Footer */}
      <Footer />
    </div>
  );
};

/**
 * Root Application Component
 * Wraps everything in QueryClient for data fetching and AuthProvider for session management.
 */
const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      {/* Visual feedback systems */}
      <Toaster />
      <Sonner />

      <Router>
        <AuthProvider>
          <AppRoutes />
        </AuthProvider>
      </Router>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;