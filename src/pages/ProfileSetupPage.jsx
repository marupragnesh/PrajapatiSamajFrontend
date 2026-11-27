import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ProfileWizard from '../components/profile/ProfileWizard';
import Spinner from '../components/common/Spinner';
import { createProfile, getMyProfile, updateProfile } from '../api/profileApi';
import useAuth from '../hooks/useAuth';
import logger from '../utils/logger';

/**
 * ProfileSetupPage — Step-by-step 5-card wizard shown after registration or incomplete Google login.
 * Automatically redirects to /discover if profile + photo are already complete,
 * and falls back from POST /api/profile to PUT /api/profile if a partial profile exists.
 */
const ProfileSetupPage = () => {
  const navigate = useNavigate();
  const { user, markProfileCompleted } = useAuth();
  const [checking, setChecking] = useState(true);
  const [existingProfile, setExistingProfile] = useState(null);
  const isUpdateModeRef = useRef(false);

  useEffect(() => {
    logger.info('ProfileSetupPage loaded — verifying profile status');
    let active = true;

    const checkExisting = async () => {
      try {
        const profile = await getMyProfile();
        if (!active) return;

        const hasPhotos = Boolean(
          profile?.primaryPhotoUrl || (Array.isArray(profile?.photos) && profile.photos.length > 0)
        );
        if (hasPhotos) {
          // Registration already completed — move user straight to Discover
          markProfileCompleted(true);
          navigate('/discover', { replace: true });
          return;
        }

        // Partial profile exists without photos (e.g. retry after failed upload)
        isUpdateModeRef.current = true;
        setExistingProfile(profile);
      } catch (err) {
        if (err?.response?.status === 404) {
          isUpdateModeRef.current = false;
        }
      } finally {
        if (active) setChecking(false);
      }
    };

    checkExisting();
    return () => {
      active = false;
    };
  }, [markProfileCompleted, navigate]);

  /** Creates profile on first attempt, or updates cleanly if profile already exists */
  const handleSaveProfile = async (profileData) => {
    if (isUpdateModeRef.current) {
      logger.api('PUT', '/api/profile', profileData);
      const updated = await updateProfile(profileData);
      logger.response('/api/profile', updated);
      return updated;
    }

    try {
      logger.api('POST', '/api/profile', profileData);
      const created = await createProfile(profileData);
      isUpdateModeRef.current = true;
      logger.response('/api/profile', created);
      return created;
    } catch (err) {
      const msg = err?.response?.data?.message || '';
      if (err?.response?.status === 400 && msg.toLowerCase().includes('already exists')) {
        logger.info('Profile already exists — switching automatically to PUT /api/profile update');
        isUpdateModeRef.current = true;
        const updated = await updateProfile(profileData);
        return updated;
      }
      throw err;
    }
  };

  /** Called by ProfileWizard only after photos and expectations finish */
  const handleWizardComplete = () => {
    logger.info('Profile, photos & expectations created — redirecting to /discover');
    markProfileCompleted(true);
    navigate('/discover', { replace: true });
  };

  if (checking) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Spinner size="lg" color="primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-ink px-4 py-8 sm:py-12 flex flex-col justify-center transition-colors duration-200">
      <div className="text-center max-w-xl mx-auto mb-6 sm:mb-8">
        <h1 className="text-3xl font-serif font-extrabold text-ink tracking-tight">
          Create Your Matrimonial Profile
        </h1>
        <p className="text-sm text-ink-muted mt-2">
          Fill in your details across 5 quick steps to find your ideal life partner in Prajapati Samaj.
        </p>
      </div>

      <ProfileWizard
        initialData={existingProfile || user || {}}
        onCreateProfile={handleSaveProfile}
        onComplete={handleWizardComplete}
      />
    </div>
  );
};

export default ProfileSetupPage;
