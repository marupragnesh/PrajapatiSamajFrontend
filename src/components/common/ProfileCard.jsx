import { useNavigate } from 'react-router-dom';
import { User, MapPin, Briefcase, GraduationCap, ArrowRight } from 'lucide-react';
import { resolveImageUrl } from '../../utils/imageHelper';
import { getProfileCompletion } from '../../utils/profileCompletion';
import VerifiedBadge from './VerifiedBadge';
import logger from '../../utils/logger';

/**
 * Reusable profile card for Discover, Likes, and Matches pages.
 * Clear photo & key details with smooth hover lift, color transition, and revealed CTA.
 */
const ProfileCard = ({ profile }) => {
  const navigate = useNavigate();
  const {
    profileId,
    fullName,
    age,
    city,
    state,
    profession,
    education,
    maritalStatus,
    primaryPhotoUrl,
    lastActiveText,
    isVerified,
    membershipTier,
  } = profile;

  const { percentage: completionPct } = getProfileCompletion(profile);

  const handleClick = () => {
    logger.info('User clicked profile card', { profileId });
    navigate(`/profiles/${profileId}`);
  };

  return (
    <div
      onClick={handleClick}
      className="group cursor-pointer rounded-2xl border border-border bg-card overflow-hidden shadow-sm hover-glide flex flex-col h-full animate-glide-in"
    >
      {/* Profile photo — object-contain preserves full uploaded framing/face */}
      <div className="relative h-56 sm:h-64 bg-surface overflow-hidden flex items-center justify-center">
        {primaryPhotoUrl ? (
          <img
            src={resolveImageUrl(primaryPhotoUrl)}
            alt={fullName}
            loading="lazy"
            className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500 ease-out"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-ink-muted">
            <User className="w-12 h-12 text-accent/50 stroke-1 group-hover:scale-110 transition-transform duration-300" />
          </div>
        )}

        {/* Day-wise Last Active Badge */}
        {lastActiveText && (
          <div className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-black/60 text-white backdrop-blur-md flex items-center gap-1 border border-white/10 shadow-sm">
            <span className={`w-1.5 h-1.5 rounded-full ${lastActiveText.includes('today') ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'}`} />
            <span>{lastActiveText}</span>
          </div>
        )}

        {/* Verified Paid Tag or Marital status badge on top-right */}
        <div className="absolute top-2.5 right-2.5 flex items-center gap-1">
          <VerifiedBadge isVerified={isVerified} membershipTier={membershipTier} compact />
          {!isVerified && maritalStatus && (
            <div className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-card/90 text-ink border border-border/80 backdrop-blur-sm opacity-90 group-hover:opacity-100 group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-all duration-300">
              {maritalStatus}
            </div>
          )}
        </div>

        {/* Subtle revealed CTA strip at bottom of image on hover */}
        <div className="hidden sm:flex absolute inset-x-0 bottom-0 p-2.5 bg-gradient-to-t from-black/75 via-black/40 to-transparent opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 items-center justify-between text-white text-[11px] font-semibold">
          <span>View Full Profile</span>
          <ArrowRight className="w-3.5 h-3.5 translate-x-0 group-hover:translate-x-0.5 transition-transform" />
        </div>
      </div>

      {/* Clear Profile Details */}
      <div className="p-3.5 sm:p-4 flex-1 flex flex-col justify-between space-y-2">
        <div>
          <div className="flex items-center justify-between gap-1.5">
            <h3 className="font-bold text-sm sm:text-base text-ink group-hover:text-primary transition-colors truncate flex items-center gap-1">
              <span className="truncate">{fullName}</span>
            </h3>
            <span className="text-[10px] font-bold text-ink-muted bg-surface px-1.5 py-0.5 rounded-full border border-border/60 shrink-0">
              {completionPct}%
            </span>
          </div>

          <p className="text-xs text-ink-muted mt-1 flex items-center gap-1 truncate">
            <MapPin className="w-3.5 h-3.5 text-accent shrink-0" />
            <span className="truncate">
              {age ? `${age} yrs` : ''}{age && (city || state) ? ' · ' : ''}
              {[city, state].filter(Boolean).join(', ')}
            </span>
          </p>
        </div>

        <div className="pt-1.5 border-t border-border/60 space-y-1 text-xs">
          {profession && (
            <p className="text-primary font-semibold flex items-center gap-1.5 truncate">
              <Briefcase className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">{profession}</span>
            </p>
          )}
          {education && (
            <p className="text-ink-muted flex items-center gap-1.5 truncate">
              <GraduationCap className="w-3.5 h-3.5 text-accent shrink-0" />
              <span className="truncate">{education}</span>
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProfileCard;
