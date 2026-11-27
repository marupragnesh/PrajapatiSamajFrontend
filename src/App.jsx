import { lazy, Suspense, useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import useAuth from './hooks/useAuth';
import Spinner from './components/common/Spinner';
import { pingBackend } from './api/healthApi';
import Seo from './seo/Seo';

/**
 * Retries a failed dynamic chunk import once by reloading the page (stale hash after deploy).
 * Guarded by a 15-second sessionStorage timestamp so it never loops infinitely.
 */
const lazyWithRetry = (importer) =>
  lazy(async () => {
    const retryKey = 'chunk_lazy_retry';
    try {
      const mod = await importer();
      if (typeof window !== 'undefined') sessionStorage.removeItem(retryKey);
      return mod;
    } catch (error) {
      if (typeof window !== 'undefined') {
        const lastRetry = sessionStorage.getItem(retryKey);
        const now = Date.now();
        if (!lastRetry || now - parseInt(lastRetry, 10) > 15000) {
          sessionStorage.setItem(retryKey, now.toString());
          window.location.reload();
          // Keep promise pending while browser reloads so ErrorBoundary does not flash
          return new Promise(() => {});
        }
      }
      throw error;
    }
  });

/**
 * Lazy load all page-level components — only downloaded when first visited.
 */
const HomePage              = lazyWithRetry(() => import('./pages/HomePage'));
const FaqPage               = lazyWithRetry(() => import('./pages/FaqPage'));
const RegisterPage          = lazyWithRetry(() => import('./pages/RegisterPage'));
const LoginPage             = lazyWithRetry(() => import('./pages/LoginPage'));
const ForgotPasswordPage    = lazyWithRetry(() => import('./pages/ForgotPasswordPage'));
const VerifyOtpPage         = lazyWithRetry(() => import('./pages/VerifyOtpPage'));
const ResetPasswordPage     = lazyWithRetry(() => import('./pages/ResetPasswordPage'));
const AccountDeletedPage    = lazyWithRetry(() => import('./pages/AccountDeletedPage'));
const ProfileSetupPage      = lazyWithRetry(() => import('./pages/ProfileSetupPage'));
const EditProfilePage       = lazyWithRetry(() => import('./pages/EditProfilePage'));
const ExpectationsPage      = lazyWithRetry(() => import('./pages/ExpectationsPage'));
const DiscoverPage          = lazyWithRetry(() => import('./pages/DiscoverPage'));
const ProfileDetailPage     = lazyWithRetry(() => import('./pages/ProfileDetailPage'));
const LikesReceivedPage     = lazyWithRetry(() => import('./pages/LikesReceivedPage'));
const InterestsReceivedPage = lazyWithRetry(() => import('./pages/InterestsReceivedPage'));
const MatchesPage           = lazyWithRetry(() => import('./pages/MatchesPage'));
const PaymentPage           = lazyWithRetry(() => import('./pages/PaymentPage'));
const BiodataPage           = lazyWithRetry(() => import('./pages/BiodataPage'));
const AboutDeveloperPage    = lazyWithRetry(() => import('./pages/AboutDeveloperPage'));
const ContactUsPage         = lazyWithRetry(() => import('./pages/ContactUsPage'));

// Legal pages
const PrivacyPolicyPage      = lazyWithRetry(() => import('./pages/legal/PrivacyPolicyPage'));
const TermsConditionsPage    = lazyWithRetry(() => import('./pages/legal/TermsConditionsPage'));
const DisclaimerPage         = lazyWithRetry(() => import('./pages/legal/DisclaimerPage'));
const CancellationRefundPage = lazyWithRetry(() => import('./pages/legal/CancellationRefundPage'));
const ShippingPolicyPage     = lazyWithRetry(() => import('./pages/legal/ShippingPolicyPage'));

/** Marks non-indexable auth/utility routes as noindex. */
const NoIndexRoute = ({ children }) => {
  const { pathname } = useLocation();
  return (
    <>
      <Seo noindex path={pathname} />
      {children}
    </>
  );
};

/** Redirects to /login if unauthenticated; forces incomplete profiles to /profile/setup. */
const ProtectedRoute = ({ children }) => {
  const { isLoggedIn, hasProfile } = useAuth();
  const { pathname } = useLocation();
  if (!isLoggedIn) return <Navigate to="/login" replace />;
  if (hasProfile === false && pathname !== '/profile/setup') {
    return <Navigate to="/profile/setup" replace />;
  }
  return (
    <>
      <Seo noindex path={pathname} />
      {children}
    </>
  );
};

/** Full-page spinner shown while a lazy page chunk is loading. */
const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center bg-background-light dark:bg-background-dark">
    <Spinner size="lg" />
  </div>
);

/**
 * App — defines all routes.
 * Public:    register, login, forgot-password, verify-otp, reset-password, account-deleted, legal pages
 * Protected: everything else (requires valid JWT in AuthContext)
 */
const App = () => {
  // Keep-alive: Ping backend on startup and every 10 minutes to prevent Render free instance sleep
  useEffect(() => {
    pingBackend();
    const intervalId = setInterval(() => {
      pingBackend();
    }, 10 * 60 * 1000); // 10 minutes = 600,000ms

    return () => clearInterval(intervalId);
  }, []);

  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        {/* Root — HomePage for logged-out visitors, /discover for logged-in users */}
        <Route path="/" element={<RootRoute />} />
        <Route path="/faq" element={<FaqPage />} />

        {/* ── Auth & Account Public Routes (noindex) ── */}
        <Route path="/register"         element={<NoIndexRoute><RegisterPage /></NoIndexRoute>} />
        <Route path="/login"            element={<NoIndexRoute><LoginPage /></NoIndexRoute>} />
        <Route path="/forgot-password"  element={<NoIndexRoute><ForgotPasswordPage /></NoIndexRoute>} />
        <Route path="/verify-otp"       element={<NoIndexRoute><VerifyOtpPage /></NoIndexRoute>} />
        <Route path="/reset-password"   element={<NoIndexRoute><ResetPasswordPage /></NoIndexRoute>} />
        <Route path="/account-deleted"  element={<NoIndexRoute><AccountDeletedPage /></NoIndexRoute>} />

        {/* ── Legal & About Public Routes ── */}
        <Route path="/about"                            element={<NoIndexRoute><AboutDeveloperPage /></NoIndexRoute>} />
        <Route path="/about-developer"                  element={<NoIndexRoute><AboutDeveloperPage /></NoIndexRoute>} />
        <Route path="/contact"                          element={<ContactUsPage />} />
        <Route path="/contact-us"                       element={<ContactUsPage />} />
        <Route path="/legal/contact-us"                 element={<ContactUsPage />} />
        <Route path="/privacy-policy font"              element={<PrivacyPolicyPage />} />
        <Route path="/privacy-policy"                   element={<PrivacyPolicyPage />} />
        <Route path="/legal/privacy-policy font"        element={<PrivacyPolicyPage />} />
        <Route path="/legal/privacy-policy"             element={<PrivacyPolicyPage />} />
        <Route path="/terms-conditions"                 element={<TermsConditionsPage />} />
        <Route path="/terms-and-conditions"             element={<TermsConditionsPage />} />
        <Route path="/legal/terms-conditions"           element={<TermsConditionsPage />} />
        <Route path="/legal/terms-and-conditions"       element={<TermsConditionsPage />} />
        <Route path="/disclaimer"                       element={<NoIndexRoute><DisclaimerPage /></NoIndexRoute>} />
        <Route path="/legal/disclaimer"                 element={<NoIndexRoute><DisclaimerPage /></NoIndexRoute>} />
        <Route path="/cancellation-refund"              element={<NoIndexRoute><CancellationRefundPage /></NoIndexRoute>} />
        <Route path="/legal/cancellation-refund-policy" element={<NoIndexRoute><CancellationRefundPage /></NoIndexRoute>} />
        <Route path="/shipping-policy"                  element={<NoIndexRoute><ShippingPolicyPage /></NoIndexRoute>} />
        <Route path="/legal/shipping-policy font"       element={<NoIndexRoute><ShippingPolicyPage /></NoIndexRoute>} />
        <Route path="/legal/shipping-policy"            element={<NoIndexRoute><ShippingPolicyPage /></NoIndexRoute>} />

        {/* ── Protected routes ── */}
        <Route path="/profile/setup"        element={<ProtectedRoute><ProfileSetupPage /></ProtectedRoute>} />
        <Route path="/profile/edit"         element={<ProtectedRoute><EditProfilePage /></ProtectedRoute>} />
        <Route path="/profile/expectations" element={<ProtectedRoute><ExpectationsPage /></ProtectedRoute>} />
        <Route path="/discover"             element={<ProtectedRoute><DiscoverPage /></ProtectedRoute>} />
        <Route path="/profiles/:profileId"  element={<ProtectedRoute><ProfileDetailPage /></ProtectedRoute>} />
        <Route path="/likes"                element={<ProtectedRoute><LikesReceivedPage /></ProtectedRoute>} />
        <Route path="/interests"            element={<ProtectedRoute><InterestsReceivedPage /></ProtectedRoute>} />
        <Route path="/matches"              element={<ProtectedRoute><MatchesPage /></ProtectedRoute>} />
        <Route path="/payment"              element={<ProtectedRoute><PaymentPage /></ProtectedRoute>} />
        <Route path="/biodata"              element={<ProtectedRoute><BiodataPage /></ProtectedRoute>} />

        {/* Catch-all */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  );
};

/** Logged-out → HomePage; logged-in incomplete → /profile/setup; complete → /discover */
const RootRoute = () => {
  const { isLoggedIn, hasProfile } = useAuth();
  if (!isLoggedIn) return <HomePage />;
  if (hasProfile === null) return <PageLoader />;
  if (hasProfile === false) return <Navigate to="/profile/setup" replace />;
  return <Navigate to="/discover" replace />;
};

export default App;
