import { Languages } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

/**
 * LanguageToggle — Compact global EN / ગુજ switcher synced across the entire platform.
 */
const LanguageToggle = ({ className = '' }) => {
  const { lang, setLang } = useLanguage();

  return (
    <div
      role="group"
      aria-label="Global Language Switcher"
      className={`inline-flex items-center h-8 p-0.5 rounded-xl border border-border bg-surface/80 shadow-sm ${className}`}
    >
      <Languages className="w-3.5 h-3.5 text-accent ml-1.5 mr-1 hidden sm:inline-block shrink-0" />
      <button
        type="button"
        onClick={() => setLang('en')}
        className={`px-2 py-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
          lang === 'en'
            ? 'bg-primary text-white shadow-sm'
            : 'text-ink-muted hover:text-ink'
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLang('gu')}
        className={`px-2 py-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
          lang === 'gu'
            ? 'bg-primary text-white shadow-sm'
            : 'text-ink-muted hover:text-ink'
        }`}
      >
        ગુજ
      </button>
    </div>
  );
};

export default LanguageToggle;
