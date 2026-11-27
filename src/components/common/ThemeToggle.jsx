import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useLanguage } from '../../context/LanguageContext';
import logger from '../../utils/logger';

/**
 * ThemeToggle — Global Nude Light / Dark mode switcher with theme-matched icons.
 */
const ThemeToggle = ({ className = '', showLabel = false }) => {
  const { isDark, toggleTheme } = useTheme();
  const { g } = useLanguage();

  const handleToggle = () => {
    toggleTheme();
    logger.info('Theme toggled', { darkMode: !isDark });
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      title={isDark ? g.nav.themeToLight : g.nav.themeToDark}
      aria-label={isDark ? g.nav.themeToLight : g.nav.themeToDark}
      className={`inline-flex items-center justify-center gap-1.5 h-8 px-2.5 rounded-xl border border-border bg-card hover:bg-surface text-ink transition-all shadow-sm cursor-pointer ${className}`}
    >
      {isDark ? (
        <Sun className="w-4 h-4 text-accent shrink-0" />
      ) : (
        <Moon className="w-4 h-4 text-primary shrink-0" />
      )}
      {showLabel && (
        <span className="text-[11px] font-semibold text-ink">
          {isDark ? 'Nude' : 'Dark'}
        </span>
      )}
    </button>
  );
};

export default ThemeToggle;
