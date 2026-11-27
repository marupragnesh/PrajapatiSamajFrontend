import { createContext, useState, useEffect, useCallback } from 'react';
import { saveToken, saveUser, clearAuth, getToken, getUser } from '../utils/tokenHelper';
import { deleteAccount as deleteAccountApi } from '../api/accountApi';
import { getMyProfile } from '../api/profileApi';
import logger from '../utils/logger';

export const AuthContext = createContext(null);

/**
 * Provides global auth state: token, user, isLoggedIn, hasProfile.
 * Tracks whether the logged-in user has completed their profile setup
 * so incomplete Google/OTP accounts are routed to /profile/setup automatically.
 */
export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => getToken());
  const [user, setUser] = useState(() => getUser());
  // null = checking, true = profile exists, false = 404 (incomplete registration)
  const [hasProfile, setHasProfile] = useState(null);

  const refreshProfileStatus = useCallback(async () => {
    if (!getToken()) {
      setHasProfile(null);
      return null;
    }
    try {
      await getMyProfile();
      setHasProfile(true);
      return true;
    } catch (err) {
      if (err?.response?.status === 404) {
        setHasProfile(false);
        return false;
      }
      // Network/cold-start error: leave undetermined rather than misrouting
      return null;
    }
  }, []);

  /** Restore auth session & verify profile existence on load */
  useEffect(() => {
    const storedToken = getToken();
    const storedUser = getUser();
    if (storedToken && storedUser) {
      setToken(storedToken);
      setUser(storedUser);
      logger.info('Auth session restored from localStorage', { email: storedUser.email });
      refreshProfileStatus();
    } else {
      setHasProfile(null);
    }
  }, [refreshProfileStatus]);

  /** Save token + user to state and localStorage */
  const login = (newToken, newUser, initialHasProfile = null) => {
    saveToken(newToken);
    saveUser(newUser);
    setToken(newToken);
    setUser(newUser);
    setHasProfile(initialHasProfile);
    if (initialHasProfile === null) {
      refreshProfileStatus();
    }
    logger.info('User logged in', { email: newUser.email });
  };

  const markProfileCompleted = useCallback((completed = true) => {
    setHasProfile(completed);
  }, []);

  /** Clear all auth data and redirect to /login */
  const logout = () => {
    clearAuth();
    setToken(null);
    setUser(null);
    setHasProfile(null);
    logger.info('User logged out — redirecting to /login');
    window.location.href = '/login';
  };

  /**
   * Permanently delete the account via API, then clear auth state.
   */
  const deleteAccount = async (otpCode) => {
    logger.info('User requested account deletion with OTP');
    await deleteAccountApi(otpCode);
    clearAuth();
    setToken(null);
    setUser(null);
    setHasProfile(null);
    logger.info('Account deleted — redirecting to /account-deleted');
    window.location.href = '/account-deleted';
  };

  const isLoggedIn = !!token;

  return (
    <AuthContext.Provider
      value={{
        token,
        user,
        isLoggedIn,
        hasProfile,
        refreshProfileStatus,
        markProfileCompleted,
        login,
        logout,
        deleteAccount,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
