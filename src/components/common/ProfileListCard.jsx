import { useNavigate } from 'react-router-dom';
import {
  User,
  MapPin,
  Briefcase,
  GraduationCap,
  ArrowRight
} from 'lucide-react';
import { resolveImageUrl } from '../../utils/imageHelper';
import { getProfileCompletion } from '../../utils/profileCompletion';
import VerifiedBadge from './VerifiedBadge';
import logger from '../../utils/logger';

/**
 * ProfileListCard — Horizontal full-width list card for Discover & Browse views.
 * Corresponds to Section 2 (wide horizontal row) in the layout design.
 * Features consistent Lucide outline line icons.
 */
const ProfileListCard = ({ profile }) => {
  const navigate = useNavigate();
  const {
    profileId,
    fullName,
    username,
    age,
    gender,
    maritalStatus,
    city,
    state,
    profession,
    education,
    primaryPhotoUrl,
    lastActiveText,
    gotra,
    diet,
    isVerified,
    membershipTier,
  } = profile;

  const { percentage: completionPct } = getProfileCompletion(profile);

  const handleClick = () => {
    logger.info('User clicked profile list card', { profileId });
    navigate(`/profiles/${profileId}`);
  };

  return (
    <div
      onClick={handleClick}
      className="group cursor-pointer w-full rounded-2xl border border-border bg-card p-3.5 sm:p-4 shadow-sm hover-glide animate-glide-in flex flex-col sm:flex-row items-stretch sm:items-center gap-4"
    >
      {/* Photo Column — object-contain preserves full uploaded framing/face */}
      <div className="relative w-full sm:w-40 md:w-44 h-56 sm:h-40 rounded-xl bg-surface overflow-hidden shrink-0 flex items-center justify-center">
        {primaryPhotoUrl ? (
          <img
            src={resolveImageUrl(primaryPhotoUrl)}
            alt={fullName}
            loading="lazy"
            className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500 ease-out"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-ink-muted">
            <User className="w-10 h-10 text-accent/50 stroke-1" />
          </div>
        )}

        {/* Day-wise Last Active Badge */}
        {lastActiveText && (
          <div className="absolute top-2 left-2 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-black/60 text-white backdrop-blur-md flex items-center gap-1 border border-white/10 shadow-sm">
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                lastActiveText.includes('today') ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'
              }`}
            />
            <span>{lastActiveText}</span>
          </div>
        )}
      </div>

      {/* Info Column */}
      <div className="flex-1 min-w-0 space-y-1.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center flex-wrap gap-2 min-w-0">
            <h3 className="font-bold text-base sm:text-lg text-ink truncate group-hover:text-primary transition-colors">
              {fullName}
            </h3>
            <VerifiedBadge isVerified={isVerified} membershipTier={membershipTier} />
            {username && (
              <span className="text-[11px] font-bold text-primary bg-primary/10 px-2 py-0.5 rounded-full shrink-0">
                @{username}
              </span>
            )}
          </div>
          <span
            title="Profile Completion"
            className={`px-2 py-0.5 rounded-full text-[11px] font-bold border shrink-0 ${
              completionPct === 100
                ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/30'
                : 'bg-surface text-ink-muted border-border/70'
            }`}
          >
            {completionPct}% Complete
          </span>
        </div>

        {/* Basic Stats: Age, Gender, Location */}
        <div className="text-xs sm:text-sm text-ink-muted flex items-center flex-wrap gap-x-2 gap-y-1">
          <span>{age ? `${age} Yrs` : ''}</span>
          {gender && <span>• {gender}</span>}
          {maritalStatus && <span>• {maritalStatus}</span>}
          {(city || state) && (
            <span className="inline-flex items-center text-ink-muted">
              • <MapPin className="w-3 h-3 text-accent mx-1 shrink-0 inline" />
              {[city, state].filter(Boolean).join(', ')}
            </span>
          )}
        </div>

        {/* Career & Education */}
        <div className="text-xs sm:text-sm space-y-0.5">
          {profession && (
            <p className="font-medium text-primary truncate flex items-center gap-1.5">
              <Briefcase className="w-3.5 h-3.5 text-primary shrink-0" />
              <span className="truncate">{profession}</span>
            </p>
          )}
          {education && (
            <p className="text-ink-muted truncate flex items-center gap-1.5">
              <GraduationCap className="w-3.5 h-3.5 text-accent shrink-0" />
              <span className="truncate">{education}</span>
            </p>
          )}
        </div>

        {/* Detail Chips */}
        <div className="flex flex-wrap items-center gap-1.5 pt-1">
          {gotra && (
            <span className="px-2.5 py-0.5 rounded-lg bg-surface text-[11px] text-ink-muted font-medium border border-border/60">
              Gotra: {gotra}
            </span>
          )}
          {diet && (
            <span className="px-2.5 py-0.5 rounded-lg bg-surface text-[11px] text-ink-muted font-medium border border-border/60">
              Diet: {diet}
            </span>
          )}
        </div>
      </div>

      {/* Action / View Profile button */}
      <div className="sm:pl-4 sm:border-l border-border/60 shrink-0 flex sm:flex-col justify-end items-center sm:items-end gap-2 pt-2 sm:pt-0">
        <button
          onClick={(e) => {
            e.stopPropagation();
            handleClick();
          }}
          className="w-full sm:w-auto px-4 py-2 rounded-xl bg-primary/10 group-hover:bg-primary text-primary group-hover:text-white font-semibold text-xs transition-all duration-300 flex items-center justify-center gap-1.5 cursor-pointer shadow-sm"
        >
          <span>View Profile</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
        </button>
      </div>
    </div>
  );
};

export default ProfileListCard;
