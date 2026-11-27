import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Heart } from 'lucide-react';
import LoginForm from '../components/auth/LoginForm';
import GoogleLoginButton from '../components/auth/GoogleLoginButton';
import { loginUser } from '../api/authApi';
import { getMyProfile } from '../api/profileApi';
import useAuth from '../hooks/useAuth';
import { useLanguage } from '../context/LanguageContext';
import logger from '../utils/logger';
import LogoIcon from '../components/common/LogoIcon';
import ClearCacheButton from '../components/common/ClearCacheButton';
import ThemeToggle from '../components/common/ThemeToggle';
import LanguageToggle from '../components/common/LanguageToggle';

/**
 * LoginPage — Supports Google OAuth sign-in and email/password login.
 */
const LoginPage = () => {
  const navigate = useNavigate();
  const { isLoggedIn, hasProfile, markProfileCompleted, login } = useAuth();
  const { g } = useLanguage();
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState('');

  useEffect(() => {
    logger.info('LoginPage loaded');
    if (isLoggedIn && hasProfile === true) {
      navigate('/discover', { replace: true });
    } else if (isLoggedIn && hasProfile === false) {
      navigate('/profile/setup', { replace: true });
    }
  }, [isLoggedIn, hasProfile, navigate]);

  const handleLogin = async (email, password) => {
    setLoading(true);
    setServerError('');
    try {
      const data = await loginUser(email, password);
      login(data.token, { userId: data.userId, email: data.email });
      logger.info('Login successful', { userId: data.userId, email: data.email });

      try {
        await getMyProfile();
        markProfileCompleted(true);
        navigate('/discover', { replace: true });
      } catch (profileError) {
        if (profileError.response?.status === 404) {
          markProfileCompleted(false);
          navigate('/profile/setup', { replace: true });
        } else {
          throw profileError;
        }
      }
    } catch (error) {
      logger.error('Login failed', error.response?.data);
      const msg = error.response?.data?.message || 'Invalid email or password.';
      setServerError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-4 py-8 relative transition-colors duration-200">
      {/* Top-right Global Language & Nude/Dark Theme Controls */}
      <div className="fixed top-4 right-4 z-30 flex items-center gap-2">
        <LanguageToggle />
        <ThemeToggle />
      </div>

      <div className="w-full max-w-md bg-card rounded-3xl shadow-xl p-6 sm:p-8 border border-border overflow-hidden transition-colors duration-200 animate-glide-in">
        <Link to="/" className="text-2xl font-bold mb-1 inline-flex items-center gap-2 hover:opacity-90 transition">
          <LogoIcon className="w-8 h-8" />
          <span className="font-serif font-extrabold tracking-wide text-primary dark:text-accent">
            PrajapatiSamaj
          </span>
        </Link>
        <p className="text-ink-muted text-sm mb-6">{g.auth.welcomeBack}</p>

        {/* 1-Click Google Sign-In */}
        <GoogleLoginButton mode="login" onError={(err) => setServerError(err)} />

        {/* Divider */}
        <div className="relative my-5">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-border" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-card px-3 text-ink-muted font-medium">
              {g.auth.orContinueEmail}
            </span>
          </div>
        </div>

        {/* Standard Email/Password Form */}
        <LoginForm onSubmit={handleLogin} loading={loading} serverError={serverError} />
      </div>

      {/* Public Legal & Compliance Links */}
      <div className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs text-ink-muted">
        <Link to="/privacy-policy" className="hover:text-primary transition-colors">{g.footer.privacyPolicy}</Link>
        <span>•</span>
        <Link to="/terms-conditions" className="hover:text-primary transition-colors">{g.footer.termsConditions}</Link>
        <span>•</span>
        <Link to="/contact" className="hover:text-primary transition-colors">{g.footer.contactSupport}</Link>
        <span>•</span>
        <ClearCacheButton variant="link" />
      </div>

      {/* Developer credit */}
      <p className="mt-3 text-xs text-ink-muted flex items-center justify-center gap-1">
        <span>{g.footer.craftedWith}</span>
        <Heart className="w-3.5 h-3.5 text-primary fill-primary" />
        <span>{g.footer.forCommunityBy}</span>
        <Link to="/about" className="text-primary dark:text-accent hover:underline font-semibold ml-0.5">
          Pragnesh Maru
        </Link>
      </p>
    </div>
  );
};

export default LoginPage;
