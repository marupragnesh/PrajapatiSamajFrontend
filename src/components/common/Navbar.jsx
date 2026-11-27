import { NavLink, useNavigate, Link } from 'react-router-dom';
import { useEffect, useState, useRef } from 'react';
import {
  Compass,
  FileText,
  Heart,
  Send,
  Sparkles,
  CreditCard,
  User,
  Camera,
  Settings,
  LogOut,
  LogIn
} from 'lucide-react';
import useAuth from '../../hooks/useAuth';
import { useLanguage } from '../../context/LanguageContext';
import { getMyProfile } from '../../api/profileApi';
import { resolveImageUrl } from '../../utils/imageHelper';
import LogoIcon from './LogoIcon';
import ThemeToggle from './ThemeToggle';
import LanguageToggle from './LanguageToggle';
import logger from '../../utils/logger';

/**
 * Navbar — sticky top bar and mobile bottom navigation tab bar.
 * Includes global LanguageToggle (EN/ગુજ), ThemeToggle (Nude/Dark), and theme-aware icons.
 */
const Navbar = () => {
  const { isLoggedIn, logout } = useAuth();
  const { g } = useLanguage();
  const navigate = useNavigate();

  const [primaryPhotoUrl, setPrimaryPhotoUrl] = useState(null);
  const [showExclamation, setShowExclamation] = useState(false);

  /** Load profile once on mount if logged in for avatar & expectation reminder badge */
  useEffect(() => {
    if (!isLoggedIn) return;

    const loadProfileForNavbar = async () => {
      try {
        const profile = await getMyProfile();
        setPrimaryPhotoUrl(profile.primaryPhotoUrl || null);

        const exp = profile.expectations;
        const hasAnyExpectation = exp && Object.values(exp).some(
          (v) => v !== null && v !== undefined && v !== ''
        );
        setShowExclamation(!hasAnyExpectation);
      } catch {
        // Profile may not exist yet — silently skip
      }
    };

    loadProfileForNavbar();
  }, [isLoggedIn]);

  const [showMenu, setShowMenu] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setShowMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    setShowMenu(false);
    logger.info('User clicked Logout');
    logout();
  };

  const linkClass = ({ isActive }) =>
    `flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-xl transition ${
      isActive
        ? 'bg-primary text-white shadow-sm'
        : 'text-ink-muted hover:text-ink hover:bg-surface'
    }`;

  const mobileTabClass = ({ isActive }) =>
    `flex flex-col items-center justify-center py-1 px-2 rounded-xl transition text-[10px] font-semibold ${
      isActive
        ? 'text-primary bg-primary/10'
        : 'text-ink-muted hover:text-ink'
    }`;

  return (
    <>
      {/* Top Navbar */}
      <nav className="sticky top-0 z-40 bg-card/90 backdrop-blur-md border-b border-border shadow-sm transition-colors duration-200">
        <div className="max-w-6xl mx-auto px-3 sm:px-4 py-2.5 flex items-center justify-between gap-2">

          {/* Brand Link — Theme-Aware Matrimonial Union Mark */}
          <NavLink
            to={isLoggedIn ? '/discover' : '/'}
            className="flex items-center gap-2 font-bold text-base sm:text-lg hover:opacity-95 transition cursor-pointer shrink-0"
          >
            <LogoIcon className="w-7 h-7 sm:w-8 sm:h-8" />
            <span className="font-serif font-extrabold tracking-wide text-primary dark:text-accent">
              PrajapatiSamaj
            </span>
          </NavLink>

          {/* Desktop Nav links (Logged In only, hidden on mobile) */}
          {isLoggedIn && (
            <div className="hidden md:flex items-center gap-1">
              <NavLink to="/discover" className={linkClass}>
                <Compass className="w-3.5 h-3.5" />
                <span>{g.nav.discover}</span>
              </NavLink>
              <NavLink to="/biodata" className={linkClass}>
                <FileText className="w-3.5 h-3.5" />
                <span>{g.nav.biodata}</span>
              </NavLink>
              <NavLink to="/likes" className={linkClass}>
                <Heart className="w-3.5 h-3.5" />
                <span>{g.nav.likes}</span>
              </NavLink>
              <NavLink to="/interests" className={linkClass}>
                <Send className="w-3.5 h-3.5" />
                <span>{g.nav.interests}</span>
              </NavLink>
              <NavLink to="/matches" className={linkClass}>
                <Sparkles className="w-3.5 h-3.5" />
                <span>{g.nav.matches}</span>
              </NavLink>
              <NavLink to="/payment" className={linkClass}>
                <CreditCard className="w-3.5 h-3.5" />
                <span>{g.nav.premium}</span>
              </NavLink>
            </div>
          )}

          {/* Right Controls: Global Language + Theme + Auth / Profile Avatar */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <LanguageToggle />
            <ThemeToggle />

            {isLoggedIn ? (
              <div className="relative group" ref={menuRef}>
                <button
                  onClick={() => setShowMenu((prev) => !prev)}
                  title={showExclamation ? g.nav.addExpectation : g.nav.myProfileSettings}
                  className="relative flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-full
                             border-2 border-primary overflow-visible focus:outline-none
                             hover:ring-2 hover:ring-primary-light transition cursor-pointer shadow-sm bg-surface"
                >
                  {primaryPhotoUrl ? (
                    <img
                      src={resolveImageUrl(primaryPhotoUrl)}
                      alt="My profile"
                      className="w-full h-full rounded-full object-cover"
                    />
                  ) : (
                    <User className="w-4 h-4 text-primary" />
                  )}

                  {showExclamation && (
                    <span
                      title={g.nav.addExpectation}
                      className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-red-500
                                 flex items-center justify-center text-white text-[10px] font-bold
                                 shadow pointer-events-none select-none z-10"
                    >
                      !
                    </span>
                  )}
                </button>

                {showExclamation && !showMenu && (
                  <div className="absolute top-full right-0 mt-2 pointer-events-none opacity-0 group-hover:opacity-100 transition-all duration-200 transform scale-95 group-hover:scale-100 z-50 whitespace-nowrap">
                    <div className="bg-primary text-white text-[11px] font-bold px-3 py-1.5 rounded-xl shadow-xl flex items-center gap-1.5 border border-primary-light/40">
                      <span>💍</span>
                      <span>{g.nav.addExpectation}</span>
                    </div>
                  </div>
                )}

                {showMenu && (
                  <div className="absolute right-0 mt-2 w-60 bg-card rounded-2xl shadow-2xl border border-border py-2 z-50 animate-fade-in space-y-1">
                    <button
                      onClick={() => { setShowMenu(false); navigate('/profile/edit'); }}
                      className="w-full px-4 py-2.5 text-left text-xs font-semibold text-ink hover:bg-surface flex items-center gap-2.5 transition cursor-pointer"
                    >
                      <User className="w-4 h-4 text-accent shrink-0" />
                      <span>{g.nav.myProfileSettings}</span>
                    </button>
                    <button
                      onClick={() => { setShowMenu(false); navigate('/profile/edit#photos-upload-section'); }}
                      className="w-full px-4 py-2.5 text-left text-xs font-semibold text-ink hover:bg-surface flex items-center gap-2.5 transition cursor-pointer"
                    >
                      <Camera className="w-4 h-4 text-primary shrink-0" />
                      <span>{g.nav.uploadPhotos}</span>
                    </button>
                    <button
                      onClick={() => { setShowMenu(false); navigate('/biodata'); }}
                      className="w-full px-4 py-2.5 text-left text-xs font-semibold text-ink hover:bg-surface flex items-center gap-2.5 transition cursor-pointer"
                    >
                      <FileText className="w-4 h-4 text-accent shrink-0" />
                      <span>{g.nav.biodataStudio}</span>
                    </button>
                    <button
                      onClick={() => { setShowMenu(false); navigate('/profile/expectations'); }}
                      className="w-full px-4 py-2.5 text-left text-xs font-semibold text-ink hover:bg-surface flex items-center gap-2.5 transition cursor-pointer"
                    >
                      <Settings className="w-4 h-4 text-primary shrink-0" />
                      <span>{showExclamation ? g.nav.addExpectation : g.nav.editExpectation}</span>
                    </button>
                    <div className="border-t border-border my-1"></div>
                    <button
                      onClick={handleLogout}
                      className="w-full px-4 py-2.5 text-left text-xs font-bold text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 flex items-center gap-2.5 transition cursor-pointer"
                    >
                      <LogOut className="w-4 h-4 text-red-500 shrink-0" />
                      <span>{g.nav.logout}</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-1.5 sm:gap-2">
                <Link
                  to="/login"
                  className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold text-ink-muted hover:text-primary transition py-1.5 px-2.5 rounded-lg"
                >
                  <LogIn className="w-3.5 h-3.5 text-primary" />
                  <span>{g.nav.login}</span>
                </Link>
                <Link
                  to="/register"
                  className="px-3 py-1.5 rounded-xl bg-primary hover:bg-primary-light text-white font-semibold text-xs transition shadow-sm whitespace-nowrap"
                >
                  {g.nav.registerFree}
                </Link>
              </div>
            )}
          </div>
        </div>
      </nav>

      {/* Mobile Sticky Bottom Navigation Tab Bar (visible on screens < md when logged in) */}
      {isLoggedIn && (
        <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-card/95 backdrop-blur-md border-t border-border px-1 py-1.5 flex items-center justify-around shadow-2xl">
          <NavLink to="/discover" className={mobileTabClass}>
            <Compass className="w-4 h-4 shrink-0" />
            <span className="mt-0.5">{g.nav.discover}</span>
          </NavLink>
          <NavLink to="/biodata" className={mobileTabClass}>
            <FileText className="w-4 h-4 shrink-0" />
            <span className="mt-0.5">{g.nav.biodata}</span>
          </NavLink>
          <NavLink to="/likes" className={mobileTabClass}>
            <Heart className="w-4 h-4 shrink-0" />
            <span className="mt-0.5">{g.nav.likes}</span>
          </NavLink>
          <NavLink to="/interests" className={mobileTabClass}>
            <Send className="w-4 h-4 shrink-0" />
            <span className="mt-0.5">{g.nav.interests}</span>
          </NavLink>
          <NavLink to="/matches" className={mobileTabClass}>
            <Sparkles className="w-4 h-4 shrink-0" />
            <span className="mt-0.5">{g.nav.matches}</span>
          </NavLink>
          <NavLink to="/payment" className={mobileTabClass}>
            <CreditCard className="w-4 h-4 shrink-0" />
            <span className="mt-0.5">{g.nav.premium}</span>
          </NavLink>
        </div>
      )}
    </>
  );
};

export default Navbar;
