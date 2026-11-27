import { BadgeCheck, Crown } from 'lucide-react';

/**
 * VerifiedBadge — Shown when a profile owner has completed a paid plan (LEVEL_1/2/3).
 * Gives other members a clear trust/verified indicator across cards and profile detail.
 */
const VerifiedBadge = ({ isVerified, membershipTier, compact = false, className = '' }) => {
  const paid = Boolean(isVerified || (membershipTier && membershipTier !== 'FREE'));
  if (!paid) return null;

  const isVip = membershipTier === 'LEVEL_3';
  const label = isVip ? 'VIP Verified' : 'Verified';

  if (compact) {
    return (
      <span
        title={isVip ? 'VIP Verified Paid Member' : 'Verified Paid Member'}
        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold shadow-sm border ${
          isVip
            ? 'bg-amber-500 text-white border-amber-300/60'
            : 'bg-emerald-600 text-white border-emerald-400/50'
        } ${className}`}
      >
        {isVip ? <Crown className="w-3 h-3 fill-white shrink-0" /> : <BadgeCheck className="w-3 h-3 shrink-0" />}
        <span>{label}</span>
      </span>
    );
  }

  return (
    <span
      title={isVip ? 'VIP Verified Paid Member' : 'Verified Paid Member'}
      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold border ${
        isVip
          ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/35'
          : 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/35'
      } ${className}`}
    >
      {isVip ? <Crown className="w-3.5 h-3.5 text-amber-500 shrink-0" /> : <BadgeCheck className="w-3.5 h-3.5 text-emerald-500 shrink-0" />}
      <span>{label}</span>
    </span>
  );
};

export default VerifiedBadge;
