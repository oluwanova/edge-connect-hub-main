// src/App.tsx
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AuthProvider } from './features/auth/AuthContext';
import { ProtectedRoute } from './components/ProtectedRoute';
import { Footer } from './components/Footer';
import { useEffect } from 'react';

// ========================================
// AUTH PAGES
// ========================================
import LoginPage from './pages/auth/Login';
import SignupPage from './pages/auth/Signup';
import ForgotPasswordPage from './pages/auth/ForgotPassword';

// ========================================
// UNIFIED FORMS
// ========================================
import { UnifiedRegistrationForm } from './features/tenants/components/UnifiedRegistrationForm';

// ========================================
// DASHBOARDS - ONLY 3
// ========================================
import UnifiedDashboard from './dashboards/UnifiedDashboard';
import { AdminDashboard } from './dashboards/admin/AdminDashboard';

// ========================================
// PAYMENT CALLBACK
// ========================================
import PaymentCallback from './pages/payment/PaymentCallback';

// ========================================
// PARENT BRAND - SHOWBALL'S EDGE
// ========================================
import ShowballsEdgeHome from './pages/parent/Home';
import AboutPage from './pages/parent/About';
import StoryPage from './pages/parent/Story';
import ImpactPage from './pages/parent/Impact';
import TeamPage from './pages/parent/Team';
import ContactPage from './pages/parent/Contact';
import BlogPage from './pages/parent/Blog';

// ========================================
// EDGE LINKS - SUB-BRAND
// ========================================
import EdgeLinksHome from './pages/edgelinks/EdgeLinksHome';
import ForResidentsPage from './pages/edgelinks/ForResidents';
import ForLandlordsPage from './pages/edgelinks/ForLandlords';
import PricingPage from './pages/edgelinks/Pricing';
import PartnerNetworkPage from './pages/edgelinks/PartnerNetwork';
import VoucherPurchase from './pages/edgelinks/VoucherPurchase';

// ========================================
// EDGE LAB - SUB-BRAND
// ========================================
import EdgeLabHome from './pages/edgelab/EdgeLabHome';
import CoursesPage from './pages/edgelab/Courses';
import BootcampsPage from './pages/edgelab/Bootcamps';
import ProjectsPage from './pages/edgelab/Projects';
import MentorshipPage from './pages/edgelab/Mentorship';

// ========================================
// EDGE WORKS - SUB-BRAND
// ========================================
import EdgeWorksHome from './pages/edgeworks/EdgeWorksHome';
import SolarSolutionsPage from './pages/edgeworks/SolarSolutions';
import InvertersPage from './pages/edgeworks/Inverters';
import ManufacturingPage from './pages/edgeworks/Manufacturing';
import InstallationsPage from './pages/edgeworks/Installations';
import MaintenancePage from './pages/edgeworks/Maintenance';

// ========================================
// EDGE FUNDS - SUB-BRAND
// ========================================
import EdgeFundsHome from './pages/edgefunds/EdgeFundsHome';
import InvestmentPlansPage from './pages/edgefunds/InvestmentPlans';
import InvestmentCalculatorPage from './pages/edgefunds/InvestmentCalculator';
import PortfolioPage from './pages/edgefunds/Portfolio';
import WithdrawPage from './pages/edgefunds/Withdraw';

// ========================================
// EDGE GIGS - SUB-BRAND
// ========================================
import EdgeGigsHome from './pages/edgegigs/EdgeGigsHome';
import FindGigsPage from './pages/edgegigs/FindGigs';
import FreelancersPage from './pages/edgegigs/Freelancers';
import EmployersPage from './pages/edgegigs/Employers';
import PostGigPage from './pages/edgegigs/PostGig';
import EarningsPage from './pages/edgegigs/Earnings';

// ========================================
// LEGACY/EXISTING PAGES
// ========================================
import { HostelProfile } from './features/hostels/components/HostelProfile';
import HelpCenterPage from './pages/HelpCenterPage';
import ForChampionsPage from './pages/marketing/ForChampions';
import ForCaretakersPage from './pages/marketing/ForCaretakers';
import ForEveryonePage from './pages/marketing/ForEveryone';
import HowItWorksPage from './pages/marketing/HowItWorks';
import ManifestoPage from './pages/marketing/Manifesto';
import CommunityPage from './pages/marketing/Community';
import Leaderboard from './pages/Leaderboard';
import SettingsPage from './pages/SettingsPage';
import RoleSelectionPage from './pages/onboarding/RoleSelectionPage';
import MockPayment from './pages/payment/MockPayment';

// ScrollToTop Component
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

function App() {
  return (
    <Router
      future={{
        v7_startTransition: true,
        v7_relativeSplatPath: true,
      }}
    >
      <AuthProvider>
        <ScrollToTop />
        <div className="flex flex-col min-h-screen">
          <div className="flex-grow">
            <Routes>
              {/* ======================================== */}
              {/* PARENT BRAND - SHOWBALL'S EDGE */}
              {/* ======================================== */}
              <Route path="/" element={<ShowballsEdgeHome />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/story" element={<StoryPage />} />
              <Route path="/impact" element={<ImpactPage />} />
              <Route path="/team" element={<TeamPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/blog" element={<BlogPage />} />

              {/* ======================================== */}
              {/* EDGE LINKS - WiFi & Internet */}
              {/* ======================================== */}
              <Route path="/edgelinks">
                <Route index element={<EdgeLinksHome />} />
                <Route path="for-residents" element={<ForResidentsPage />} />
                <Route path="for-landlords" element={<ForLandlordsPage />} />
                <Route path="pricing" element={<PricingPage />} />
                <Route path="partner-network" element={<PartnerNetworkPage />} />
                <Route path="voucher" element={<VoucherPurchase />} />
              </Route>

              {/* ======================================== */}
              {/* EDGE LAB - Tech Academy */}
              {/* ======================================== */}
              <Route path="/edgelab">
                <Route index element={<EdgeLabHome />} />
                <Route path="courses" element={<CoursesPage />} />
                <Route path="bootcamps" element={<BootcampsPage />} />
                <Route path="projects" element={<ProjectsPage />} />
                <Route path="community" element={<CommunityPage />} />
                <Route path="mentorship" element={<MentorshipPage />} />
              </Route>

              {/* ======================================== */}
              {/* EDGE WORKS - Green Energy */}
              {/* ======================================== */}
              <Route path="/edgeworks">
                <Route index element={<EdgeWorksHome />} />
                <Route path="solar" element={<SolarSolutionsPage />} />
                <Route path="inverters" element={<InvertersPage />} />
                <Route path="manufacturing" element={<ManufacturingPage />} />
                <Route path="installations" element={<InstallationsPage />} />
                <Route path="maintenance" element={<MaintenancePage />} />
              </Route>

              {/* ======================================== */}
              {/* EDGE FUNDS - Investments */}
              {/* ======================================== */}
              <Route path="/edgefunds">
                <Route index element={<EdgeFundsHome />} />
                <Route path="plans" element={<InvestmentPlansPage />} />
                <Route path="calculator" element={<InvestmentCalculatorPage />} />
                <Route path="partner-network" element={<PartnerNetworkPage />} />
                <Route path="portfolio" element={
                  <ProtectedRoute requiredRole="investor">
                    <PortfolioPage />
                  </ProtectedRoute>
                } />
                <Route path="withdraw" element={
                  <ProtectedRoute requiredRole="investor">
                    <WithdrawPage />
                  </ProtectedRoute>
                } />
              </Route>

              {/* ======================================== */}
              {/* EDGE GIGS - Freelance */}
              {/* ======================================== */}
              <Route path="/edgegigs">
                <Route index element={<EdgeGigsHome />} />
                <Route path="find" element={<FindGigsPage />} />
                <Route path="freelancers" element={<FreelancersPage />} />
                <Route path="employers" element={<EmployersPage />} />
                <Route path="post" element={
                  <ProtectedRoute>
                    <PostGigPage />
                  </ProtectedRoute>
                } />
                <Route path="earnings" element={
                  <ProtectedRoute>
                    <EarningsPage />
                  </ProtectedRoute>
                } />
              </Route>

              {/* ======================================== */}
              {/* PAYMENT CALLBACK */}
              {/* ======================================== */}
              <Route path="/payment/callback" element={<PaymentCallback />} />
              <Route path="/payment/mock" element={<MockPayment />} />

              {/* ======================================== */}
              {/* LEGACY MARKETING PAGES (Redirects) */}
              {/* ======================================== */}
              <Route path="/for-residents" element={<Navigate to="/edgelinks/for-residents" replace />} />
              <Route path="/for-landlords" element={<Navigate to="/edgelinks/for-landlords" replace />} />
              <Route path="/for-champions" element={<ForChampionsPage />} />
              <Route path="/for-caretakers" element={<ForCaretakersPage />} />
              <Route path="/for-investors" element={<Navigate to="/edgefunds" replace />} />
              <Route path="/for-everyone" element={<ForEveryonePage />} />
              <Route path="/pricing" element={<Navigate to="/edgelinks/pricing" replace />} />
              <Route path="/partner-network" element={<Navigate to="/edgefunds/partner-network" replace />} />
              <Route path="/how-it-works" element={<HowItWorksPage />} />
              <Route path="/manifesto" element={<ManifestoPage />} />
              <Route path="/community" element={<Navigate to="/edgelab/community" replace />} />
              <Route path="/leaderboard" element={<Leaderboard />} />
              <Route path="/help" element={<HelpCenterPage />} />
              <Route path="/hostel/:id" element={<HostelProfile />} />

              {/* Legal Pages */}
              <Route path="/privacy" element={<div className="pt-32 text-white text-center">Privacy Policy (Coming Soon)</div>} />
              <Route path="/terms" element={<div className="pt-32 text-white text-center">Terms of Service (Coming Soon)</div>} />
              <Route path="/cookies" element={<div className="pt-32 text-white text-center">Cookie Policy (Coming Soon)</div>} />
              <Route path="/faq" element={<Navigate to="/help" replace />} />
              <Route path="/careers" element={<Navigate to="/about" replace />} />

              {/* ======================================== */}
              {/* AUTH PAGES */}
              {/* ======================================== */}
              <Route path="/login" element={<LoginPage />} />
              <Route path="/signup" element={<SignupPage />} />
              <Route path="/forgot-password" element={<ForgotPasswordPage />} />

              {/* ======================================== */}
              {/* ONBOARDING & REGISTRATION */}
              {/* ======================================== */}
              <Route path="/onboarding" element={
                <ProtectedRoute>
                  <RoleSelectionPage />
                </ProtectedRoute>
              } />

              <Route path="/onboarding/tenant" element={
                <Navigate to="/onboarding/resident" replace />
              } />

              <Route path="/onboarding/champion" element={
                <Navigate to="/onboarding/property-owner" replace />
              } />

              <Route path="/onboarding/landlord" element={
                <Navigate to="/onboarding/property-owner" replace />
              } />

              <Route path="/onboarding/caretaker" element={
                <Navigate to="/onboarding/property-owner" replace />
              } />

              <Route path="/onboarding/resident" element={
                <ProtectedRoute>
                  <UnifiedRegistrationForm role="tenant" />
                </ProtectedRoute>
              } />

              <Route path="/onboarding/property-owner" element={
                <ProtectedRoute>
                  <UnifiedRegistrationForm role="landlord" />
                </ProtectedRoute>
              } />

              <Route path="/onboarding/investor" element={
                <ProtectedRoute>
                  <UnifiedRegistrationForm role="investor" />
                </ProtectedRoute>
              } />

              <Route path="/questionnaire" element={<Navigate to="/onboarding/tenant" replace />} />

              {/* ======================================== */}
              {/* DASHBOARDS - ONLY 3 */}
              {/* ======================================== */}

              {/* UNIFIED DASHBOARD - Main dashboard for all users */}
              <Route path="/dashboard" element={
                <ProtectedRoute>
                  <UnifiedDashboard />
                </ProtectedRoute>
              } />

              <Route path="/dashboard/investor" element={<Navigate to="/dashboard" replace />} />
              <Route path="/dashboard/user" element={<Navigate to="/dashboard" replace />} />
              <Route path="/dashboard/resident" element={<Navigate to="/dashboard" replace />} />
              <Route path="/dashboard/property_owner" element={<Navigate to="/dashboard" replace />} />

              {/* ADMIN DASHBOARD - Hidden, only accessible by URL + backend verification */}
              <Route path="/dashboard/admin" element={
                <ProtectedRoute requiredRole="admin">
                  <AdminDashboard />
                </ProtectedRoute>
              } />

              {/* Settings */}
              <Route path="/settings" element={
                <ProtectedRoute>
                  <SettingsPage />
                </ProtectedRoute>
              } />

              {/* 404 Redirect */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </div>

          <Footer />
        </div>
      </AuthProvider>
    </Router>
  );
}

export default App;
