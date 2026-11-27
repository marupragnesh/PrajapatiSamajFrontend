import { useId } from 'react';

/**
 * LogoIcon — Custom Matrimonial Union Brand Mark for PrajapatiSamaj.
 *
 * Gradient stops bind to CSS theme variables (--brand-grad-*, --brand-glow)
 * so the emblem adapts automatically between Nude Light and Dark themes.
 */
const LogoIcon = ({ className = 'w-7 h-7' }) => {
  const uid = useId().replace(/:/g, '');
  const gradId = `matrimonialGrad-${uid}`;
  const glowId = `matrimonialGlow-${uid}`;

  return (
    <svg
      className={`inline-block shrink-0 ${className}`}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="PrajapatiSamaj Matrimonial Mark"
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{ stopColor: 'var(--brand-grad-start, #D97706)' }} />
          <stop offset="50%" style={{ stopColor: 'var(--brand-grad-mid, #B5451B)' }} />
          <stop offset="100%" style={{ stopColor: 'var(--brand-grad-end, #92400E)' }} />
        </linearGradient>
        <linearGradient id={glowId} x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" style={{ stopColor: 'var(--brand-glow, #F59E0B)' }} />
          <stop offset="100%" style={{ stopColor: 'var(--brand-grad-start, #D97706)' }} />
        </linearGradient>
      </defs>

      {/* Left Union Ring */}
      <circle
        cx="12"
        cy="16"
        r="7.5"
        stroke={`url(#${gradId})`}
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      {/* Right Union Ring */}
      <circle
        cx="20"
        cy="16"
        r="7.5"
        stroke={`url(#${gradId})`}
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      {/* Interlocking Bond Overlay Arc */}
      <path
        d="M16 11.5 A7.5 7.5 0 0 1 18.5 16 A7.5 7.5 0 0 1 16 20.5"
        stroke={`url(#${glowId})`}
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      {/* Center Auspicious Diamond Bond */}
      <path
        d="M16 13.2L17.8 16L16 18.8L14.2 16Z"
        fill={`url(#${gradId})`}
      />
    </svg>
  );
};

export default LogoIcon;
