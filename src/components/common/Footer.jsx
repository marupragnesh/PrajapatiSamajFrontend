import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Compass,
  FileText,
  CreditCard,
  UserCheck,
  Headphones,
  ShieldCheck,
  Scale,
  RotateCcw,
  PackageCheck,
  Users,
  Heart,
  Mail,
  MapPin,
  Clock,
  HelpCircle
} from 'lucide-react';
import LogoIcon from './LogoIcon';
import ClearCacheButton from './ClearCacheButton';
import { useLanguage } from '../../context/LanguageContext';
import { getTodayRegistrationsCount } from '../../api/profileApi';
import logger from '../../utils/logger';

/**
 * Footer — Global platform footer adapting seamlessly between Nude Light and Dark themes.
 */
const Footer = () => {
  const [stats, setStats] = useState({ total: null, today: null });
  const { g } = useLanguage();

  useEffect(() => {
    let isMounted = true;
    const loadStats = async () => {
      try {
        const res = await getTodayRegistrationsCount();
        if (isMounted) {
          setStats({
            total: res?.totalUsersCount ?? res?.data?.totalUsersCount ?? 0,
            today: res?.todayRegistrationsCount ?? res?.data?.todayRegistrationsCount ?? 0,
          });
        }
      } catch (err) {
        logger.error('Footer stats fetch error', err);
      }
    };
    loadStats();
    return () => {
      isMounted = false;
    };
  }, []);

  const footerLinkClass = 'flex items-center gap-2 text-ink-muted hover:text-primary dark:hover:text-accent transition-colors py-0.5';

  return (
    <footer className="w-full bg-surface text-ink-muted border-t border-border pt-10 pb-24 md:pb-10 mt-auto transition-colors duration-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">

          {/* Column 1: Brand & Live Stats */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <LogoIcon className="w-8 h-8 shrink-0" />
              <span className="text-lg font-bold text-primary dark:text-accent tracking-wide font-serif">
                PrajapatiSamaj
              </span>
            </div>
            <p className="text-xs text-ink-muted leading-relaxed">
              {g.footer.tagline}
            </p>

            {/* Live Community Counters */}
            <div className="p-3.5 bg-card rounded-xl border border-border space-y-2 text-xs shadow-sm">
              <div className="font-semibold flex items-center gap-2 text-[11px] uppercase tracking-wider text-primary dark:text-accent">
                <Users className="w-4 h-4 text-accent shrink-0" />
                <span>{g.footer.liveStats}</span>
              </div>
              <div className="flex items-center justify-between text-ink-muted pt-1 border-t border-border/70">
                <span>{g.footer.totalRegistered}</span>
                <span className="font-bold text-ink">
                  {stats.total !== null ? `${stats.total} ${g.footer.profilesSuffix}` : '...'}
                </span>
              </div>
              <div className="flex items-center justify-between text-ink-muted">
                <span>{g.footer.joinedToday}</span>
                <span className="font-bold text-emerald-600 dark:text-emerald-400">
                  {stats.today !== null ? `+${stats.today} ${g.footer.newSuffix}` : '...'}
                </span>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-ink uppercase tracking-wider">
              {g.footer.quickLinks}
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link to="/discover" className={footerLinkClass}>
                  <Compass className="w-4 h-4 text-accent shrink-0" />
                  <span>{g.footer.discoverProfiles}</span>
                </Link>
              </li>
              <li>
                <Link to="/biodata" className={footerLinkClass}>
                  <FileText className="w-4 h-4 text-accent shrink-0" />
                  <span>{g.footer.biodataStudio}</span>
                </Link>
              </li>
              <li>
                <Link to="/payment" className={footerLinkClass}>
                  <CreditCard className="w-4 h-4 text-accent shrink-0" />
                  <span>{g.footer.membershipPlans}</span>
                </Link>
              </li>
              <li>
                <Link to="/about" className={footerLinkClass}>
                  <UserCheck className="w-4 h-4 text-accent shrink-0" />
                  <span>{g.footer.aboutPlatform}</span>
                </Link>
              </li>
              <li>
                <Link to="/faq" className={footerLinkClass}>
                  <HelpCircle className="w-4 h-4 text-accent shrink-0" />
                  <span>{g.footer.faq}</span>
                </Link>
              </li>
              <li>
                <Link to="/contact" className={footerLinkClass}>
                  <Headphones className="w-4 h-4 text-accent shrink-0" />
                  <span>{g.footer.contactSupport}</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Legal & Compliance */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-ink uppercase tracking-wider">
              {g.footer.legalCompliance}
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link to="/privacy-policy" className={footerLinkClass}>
                  <ShieldCheck className="w-4 h-4 text-accent shrink-0" />
                  <span>{g.footer.privacyPolicy}</span>
                </Link>
              </li>
              <li>
                <Link to="/terms-conditions" className={footerLinkClass}>
                  <FileText className="w-4 h-4 text-accent shrink-0" />
                  <span>{g.footer.termsConditions}</span>
                </Link>
              </li>
              <li>
                <Link to="/disclaimer" className={footerLinkClass}>
                  <Scale className="w-4 h-4 text-accent shrink-0" />
                  <span>{g.footer.legalDisclaimer}</span>
                </Link>
              </li>
              <li>
                <Link to="/cancellation-refund" className={footerLinkClass}>
                  <RotateCcw className="w-4 h-4 text-accent shrink-0" />
                  <span>{g.footer.cancellationRefund}</span>
                </Link>
              </li>
              <li>
                <Link to="/shipping-policy" className={footerLinkClass}>
                  <PackageCheck className="w-4 h-4 text-accent shrink-0" />
                  <span>{g.footer.shippingPolicy}</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Help */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-ink uppercase tracking-wider">
              {g.footer.getInTouch}
            </h4>
            <p className="text-xs text-ink-muted">
              {g.footer.supportNote}
            </p>
            <div className="space-y-2.5 text-xs text-ink-muted">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-primary dark:text-accent shrink-0" />
                <a
                  href="mailto:pragneshmaru12112001@gmail.com"
                  className="hover:text-primary dark:hover:text-accent transition-colors truncate"
                >
                  pragneshmaru12112001@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-primary dark:text-accent shrink-0" />
                <span>Gujarat, India</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-primary dark:text-accent shrink-0" />
                <span>{g.footer.hours}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section: Copyright */}
        <div className="pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-ink-muted text-center sm:text-left">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3">
            <p>
              &copy; {new Date().getFullYear()} PrajapatiSamaj. {g.footer.rights}
            </p>
            <span className="hidden sm:inline text-border">•</span>
            <ClearCacheButton variant="link" />
          </div>
          <p className="flex items-center gap-1.5 text-ink-muted">
            <span>{g.footer.craftedWith}</span>
            <Heart className="w-3.5 h-3.5 text-primary fill-primary inline-block" />
            <span>{g.footer.forCommunityBy}</span>
            <Link to="/about" className="text-primary dark:text-accent hover:underline font-semibold ml-0.5">
              Pragnesh Maru
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
