export const CONSENT_VERSION = "2026-06-27";
export const CONSENT_STORAGE_KEY = "szivbol_consent_v1";
export const CONSENT_SUBJECT_KEY = "szivbol_consent_subject_v1";
export const CONSENT_PENDING_KEY = "szivbol_consent_pending_v1";
export const CONSENT_DURATION_MS = 183 * 24 * 60 * 60 * 1000;
export const CONSENT_SUBJECT_DURATION_MS = 3 * 365 * 24 * 60 * 60 * 1000;

export const DEFAULT_CONSENT = Object.freeze({
  analytics: false,
  marketing: false,
  functional: false,
});

export const CONSENT_CATEGORIES = ["analytics", "marketing", "functional"];
