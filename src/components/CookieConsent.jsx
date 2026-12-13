import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import { FiX, FiCheck, FiSliders } from 'react-icons/fi';
import './CookieConsent.css';

const CONSENT_STORAGE_KEY = 'panji_tea_consent_v1';
const OPEN_CONSENT_EVENT = 'panji-open-consent';

const readStoredConsent = () => {
  try {
    const raw = localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === 'object' && parsed.status) {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
};

const CookieConsent = () => {
  const [savedConsent, setSavedConsent] = useState(() => readStoredConsent());
  const [isVisible, setIsVisible] = useState(true);
  const [showPreferences, setShowPreferences] = useState(false);

  const [analyticsEnabled, setAnalyticsEnabled] = useState(() => {
    const existing = readStoredConsent();
    return existing ? Boolean(existing.analytics) : true;
  });

  const [policyAccepted, setPolicyAccepted] = useState(() => {
    const existing = readStoredConsent();
    return existing ? Boolean(existing.policyAck) : true;
  });

  useEffect(() => {
    const handleOpenPreferences = () => {
      setShowPreferences(true);
      setIsVisible(true);
    };

    window.addEventListener(OPEN_CONSENT_EVENT, handleOpenPreferences);
    return () => {
      window.removeEventListener(OPEN_CONSENT_EVENT, handleOpenPreferences);
    };
  }, []);

  const persistConsent = (payload) => {
    const nextState = {
      essential: true,
      updatedAt: new Date().toISOString(),
      ...payload,
    };

    try {
      localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(nextState));
    } catch {
      // Ignore storage quota / private mode restrictions
    }

    setSavedConsent(nextState);
    setAnalyticsEnabled(Boolean(nextState.analytics));
    setPolicyAccepted(Boolean(nextState.policyAck));
    setShowPreferences(false);
    setIsVisible(false);
  };

  const handleAcceptAll = () => {
    persistConsent({
      status: 'accepted',
      analytics: true,
      policyAck: true,
    });
  };

  const handleRejectNonEssential = () => {
    persistConsent({
      status: 'rejected',
      analytics: false,
      policyAck: true,
    });
  };

  const handleSavePreferences = () => {
    persistConsent({
      status: 'custom',
      analytics: analyticsEnabled,
      policyAck: policyAccepted,
    });
  };

  const handleDismiss = () => {
    if (!savedConsent) {
      persistConsent({
        status: 'essential-only',
        analytics: false,
        policyAck: true,
      });
      return;
    }
    setShowPreferences(false);
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <Motion.aside
          className="cc-box"
          role="dialog"
          aria-label="Privacy and cookie consent"
          aria-live="polite"
          initial={{ opacity: 0, y: 28, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.97 }}
          transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="cc-header">
            <h3 className="cc-title">We value your privacy</h3>
            <button
              type="button"
              className="cc-close"
              onClick={handleDismiss}
              aria-label="Close privacy notice"
            >
              <FiX />
            </button>
          </div>

          <p className="cc-desc">
            We use cookies to improve your browsing experience, remember items in
            your bag &amp; wishlist, and analyze site traffic. By clicking
            &ldquo;Accept All&rdquo;, you agree to our{' '}
            <Link to="/privacy-policy" className="cc-inline-link">
              Privacy Policy
            </Link>
            ,{' '}
            <Link to="/cookie-policy" className="cc-inline-link">
              Cookie Policy
            </Link>
            , and strict{' '}
            <Link to="/return-policy" className="cc-inline-link">
              Return Policy
            </Link>
            .
          </p>

          <AnimatePresence initial={false}>
            {showPreferences && (
              <Motion.div
                className="cc-prefs-wrap"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="cc-prefs-panel">
                  <div className="cc-pref-row">
                    <div className="cc-pref-info">
                      <strong>Essential Storage</strong>
                      <span>Keeps your Bag &amp; Wishlist saved locally.</span>
                    </div>
                    <span className="cc-always-badge">Always Active</span>
                  </div>

                  <label className="cc-pref-row cc-pref-clickable">
                    <div className="cc-pref-info">
                      <strong>Experience &amp; Analytics</strong>
                      <span>Improves blend filtering and site speed.</span>
                    </div>
                    <input
                      type="checkbox"
                      className="cc-switch-input"
                      checked={analyticsEnabled}
                      onChange={(e) => setAnalyticsEnabled(e.target.checked)}
                    />
                    <span className="cc-switch-track" aria-hidden="true" />
                  </label>

                  <label className="cc-pref-row cc-pref-clickable">
                    <div className="cc-pref-info">
                      <strong>Store &amp; Strict Return Policy</strong>
                      <span>
                        No returns except expired or damaged products within 48h.
                      </span>
                    </div>
                    <input
                      type="checkbox"
                      className="cc-switch-input"
                      checked={policyAccepted}
                      onChange={(e) => setPolicyAccepted(e.target.checked)}
                    />
                    <span className="cc-switch-track" aria-hidden="true" />
                  </label>
                </div>
              </Motion.div>
            )}
          </AnimatePresence>

          {!showPreferences ? (
            <div className="cc-actions">
              <button
                type="button"
                className="cc-btn cc-btn-primary"
                onClick={handleAcceptAll}
              >
                Accept All
              </button>
              <button
                type="button"
                className="cc-btn cc-btn-outline"
                onClick={handleRejectNonEssential}
              >
                Reject Non-Essential
              </button>
              <button
                type="button"
                className="cc-btn-text"
                onClick={() => setShowPreferences(true)}
              >
                <FiSliders className="cc-btn-ico" />
                <span>Manage Preferences</span>
              </button>
            </div>
          ) : (
            <div className="cc-actions">
              <button
                type="button"
                className="cc-btn cc-btn-primary"
                onClick={handleSavePreferences}
              >
                <FiCheck className="cc-btn-ico" />
                <span>Save Preferences</span>
              </button>
              <button
                type="button"
                className="cc-btn cc-btn-outline"
                onClick={handleAcceptAll}
              >
                Accept All
              </button>
              <button
                type="button"
                className="cc-btn-text"
                onClick={() => setShowPreferences(false)}
              >
                Back
              </button>
            </div>
          )}
        </Motion.aside>
      )}
    </AnimatePresence>
  );
};

export default CookieConsent;
