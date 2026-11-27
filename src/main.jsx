import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { LanguageProvider } from './context/LanguageContext';
import ErrorBoundary from './components/common/ErrorBoundary';
import App from './App';
import './index.css';

// Automatically recover from stale chunk hashes after a new deployment
if (typeof window !== 'undefined') {
  window.addEventListener('vite:preloadError', (event) => {
    event.preventDefault();
    const retryKey = 'vite_preload_retry';
    const lastRetry = sessionStorage.getItem(retryKey);
    const now = Date.now();
    // Allow at most 1 auto-reload every 15 seconds to prevent loops
    if (!lastRetry || now - parseInt(lastRetry, 10) > 15000) {
      sessionStorage.setItem(retryKey, now.toString());
      window.location.reload();
    }
  });
}

/**
 * App entry point.
 * - HelmetProvider manages per-route SEO head tags
 * - ErrorBoundary catches runtime/chunk loading errors and provides 1-click cache reset
 * - BrowserRouter wraps all routing (react-router-dom v6)
 * - AuthProvider gives global auth state to every component
 * - Toaster shows toast notifications from any component
 */
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HelmetProvider>
      <ThemeProvider>
        <LanguageProvider>
          <ErrorBoundary>
            <BrowserRouter>
              <AuthProvider>
                <App />
                {/* Global toast container — positioned top-right */}
                <Toaster
                  position="top-right"
                  toastOptions={{
                    duration: 3000,
                    style: { fontSize: '14px' },
                  }}
                />
              </AuthProvider>
            </BrowserRouter>
          </ErrorBoundary>
        </LanguageProvider>
      </ThemeProvider>
    </HelmetProvider>
  </StrictMode>
);
