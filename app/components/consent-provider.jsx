"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import {
  CONSENT_CATEGORIES,
  CONSENT_DURATION_MS,
  CONSENT_PENDING_KEY,
  CONSENT_STORAGE_KEY,
  CONSENT_SUBJECT_KEY,
  CONSENT_SUBJECT_DURATION_MS,
  CONSENT_VERSION,
  DEFAULT_CONSENT,
} from "../../lib/consent/config";
import { syncConsentScripts } from "../../lib/consent/script-registry";

const ConsentContext = createContext(null);

function safeGet(key) {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeSet(key, value) {
  try {
    window.localStorage.setItem(key, value);
    return true;
  } catch {
    return false;
  }
}

function getSubjectToken() {
  try {
    const existing = JSON.parse(safeGet(CONSENT_SUBJECT_KEY) || "null");
    if (existing?.token && new Date(existing.expiresAt).getTime() > Date.now()) return existing.token;
  } catch {
    // Replace invalid or legacy values with a time-limited token.
  }
  const token = crypto.randomUUID();
  safeSet(CONSENT_SUBJECT_KEY, JSON.stringify({
    token,
    expiresAt: new Date(Date.now() + CONSENT_SUBJECT_DURATION_MS).toISOString(),
  }));
  return token;
}

function getPendingReceipts() {
  try {
    const parsed = JSON.parse(safeGet(CONSENT_PENDING_KEY) || "[]");
    return Array.isArray(parsed) ? parsed.slice(-20) : [];
  } catch {
    return [];
  }
}

function savePendingReceipts(receipts) {
  safeSet(CONSENT_PENDING_KEY, JSON.stringify(receipts.slice(-20)));
}

async function sendReceipt(receipt) {
  const response = await fetch("/api/consent", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(receipt),
    keepalive: true,
  });
  if (!response.ok) throw new Error("Consent receipt was not stored");
}

async function flushPendingReceipts() {
  const pending = getPendingReceipts();
  if (!pending.length) return;

  const failed = [];
  for (const receipt of pending) {
    try {
      await sendReceipt(receipt);
    } catch {
      failed.push(receipt);
    }
  }
  savePendingReceipts(failed);
}

export function ConsentProvider({ children }) {
  const [choices, setChoices] = useState(DEFAULT_CONSENT);
  const [ready, setReady] = useState(false);
  const [showBanner, setShowBanner] = useState(false);
  const [showPreferences, setShowPreferences] = useState(false);
  const [hasSavedConsent, setHasSavedConsent] = useState(false);

  useEffect(() => {
    let stored = null;
    try {
      stored = JSON.parse(safeGet(CONSENT_STORAGE_KEY) || "null");
    } catch {
      stored = null;
    }

    const valid =
      stored?.version === CONSENT_VERSION &&
      typeof stored.expiresAt === "string" &&
      new Date(stored.expiresAt).getTime() > Date.now() &&
      CONSENT_CATEGORIES.every((category) => typeof stored.choices?.[category] === "boolean");

    const initialChoices = valid ? stored.choices : DEFAULT_CONSENT;
    setChoices(initialChoices);
    setHasSavedConsent(valid);
    setShowBanner(!valid);
    setReady(true);
    syncConsentScripts(initialChoices);
    flushPendingReceipts();

    const retry = () => flushPendingReceipts();
    window.addEventListener("online", retry);
    return () => window.removeEventListener("online", retry);
  }, []);

  const saveConsent = useCallback(async (nextChoices, action) => {
    const normalized = Object.fromEntries(
      CONSENT_CATEGORIES.map((category) => [category, Boolean(nextChoices[category])]),
    );
    const savedAt = new Date();
    const record = {
      version: CONSENT_VERSION,
      savedAt: savedAt.toISOString(),
      expiresAt: new Date(savedAt.getTime() + CONSENT_DURATION_MS).toISOString(),
      choices: normalized,
    };

    safeSet(CONSENT_STORAGE_KEY, JSON.stringify(record));
    setChoices(normalized);
    setHasSavedConsent(true);
    setShowBanner(false);
    setShowPreferences(false);
    await syncConsentScripts(normalized);

    const receipt = {
      eventId: crypto.randomUUID(),
      subjectToken: getSubjectToken(),
      consentVersion: CONSENT_VERSION,
      action,
      choices: normalized,
    };

    const pending = [...getPendingReceipts(), receipt];
    savePendingReceipts(pending);
    try {
      await sendReceipt(receipt);
      savePendingReceipts(getPendingReceipts().filter((item) => item.eventId !== receipt.eventId));
    } catch {
      // The local choice remains authoritative; the receipt is retried later.
    }
  }, []);

  const openPreferences = useCallback(() => setShowPreferences(true), []);
  const closePreferences = useCallback(() => {
    setShowPreferences(false);
    if (!hasSavedConsent) setShowBanner(true);
  }, [hasSavedConsent]);

  const saveDraft = useCallback((nextChoices) => {
    const action = hasSavedConsent
      ? "updated"
      : Object.values(nextChoices).some(Boolean)
        ? "accepted"
        : "rejected";
    return saveConsent(nextChoices, action);
  }, [hasSavedConsent, saveConsent]);

  const value = useMemo(
    () => ({ choices, openPreferences, saveConsent }),
    [choices, openPreferences, saveConsent],
  );

  return (
    <ConsentContext.Provider value={value}>
      {children}
      {ready && showBanner && !showPreferences && (
        <ConsentBanner
          onAccept={() => saveConsent({ analytics: true, marketing: true, functional: true }, "accepted")}
          onReject={() => saveConsent(DEFAULT_CONSENT, "rejected")}
          onManage={() => {
            setShowBanner(false);
            setShowPreferences(true);
          }}
        />
      )}
      {ready && showPreferences && (
        <PreferencesDialog
          initialChoices={choices}
          hasSavedConsent={hasSavedConsent}
          onClose={closePreferences}
          onSave={saveDraft}
          onAccept={() => saveConsent({ analytics: true, marketing: true, functional: true }, hasSavedConsent ? "updated" : "accepted")}
          onReject={() => saveConsent(DEFAULT_CONSENT, hasSavedConsent ? "updated" : "rejected")}
        />
      )}
    </ConsentContext.Provider>
  );
}

export function useConsent() {
  const context = useContext(ConsentContext);
  if (!context) throw new Error("useConsent must be used inside ConsentProvider");
  return context;
}

function ConsentBanner({ onAccept, onReject, onManage }) {
  return (
    <section className="consent-banner" aria-label="Süti hozzájárulás" aria-live="polite">
      <div className="consent-banner__copy">
        <p className="eyebrow text-sage">Adatvédelmi beállítások</p>
        <h2 className="display-title mt-2 text-2xl font-semibold">Te döntöd el, mit engedélyezel.</h2>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-charcoal/70">
          Az oldal működéséhez szükséges helyi tárolást mindig használjuk. Az analitikai, marketing és kényelmi célú technológiák csak a hozzájárulásod után indulhatnak el. Jelenleg nem használunk analitikai vagy marketing követőkódot.
        </p>
        <a className="mt-2 inline-block text-sm font-semibold underline underline-offset-4" href="/cookie-policy">
          Süti tájékoztató
        </a>
      </div>
      <div className="consent-banner__actions">
        <button type="button" className="consent-choice-button" onClick={onAccept}>Összes elfogadása</button>
        <button type="button" className="consent-choice-button" onClick={onReject}>Összes elutasítása</button>
        <button type="button" className="consent-choice-button" onClick={onManage}>Beállítások kezelése</button>
      </div>
    </section>
  );
}

function PreferencesDialog({ initialChoices, hasSavedConsent, onClose, onSave, onAccept, onReject }) {
  const [draft, setDraft] = useState(initialChoices);
  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);

  useEffect(() => {
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    function handleKeyDown(event) {
      if (event.key === "Escape") onClose();
      if (event.key !== "Tab") return;

      const focusable = dialogRef.current?.querySelectorAll(
        'button:not([disabled]), input:not([disabled]), a[href]'
      );
      if (!focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus?.();
    };
  }, [onClose]);

  return (
    <div className="consent-dialog-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section ref={dialogRef} className="consent-dialog" role="dialog" aria-modal="true" aria-labelledby="consent-dialog-title">
        <div className="flex items-start justify-between gap-5">
          <div>
            <p className="eyebrow text-sage">Süti beállítások</p>
            <h2 id="consent-dialog-title" className="display-title mt-2 text-3xl font-semibold">Válaszd ki a célokat.</h2>
          </div>
          <button ref={closeButtonRef} type="button" className="icon-button" onClick={onClose} aria-label="Beállítások bezárása">
            <span aria-hidden="true">×</span>
          </button>
        </div>

        <p className="mt-4 text-sm leading-6 text-charcoal/70">
          A hozzájárulás önkéntes, bármikor módosítható, és az oldal elutasítás esetén is teljesen használható.
        </p>

        <div className="mt-6 divide-y divide-line border-y border-line">
          <ConsentToggle label="Szükséges" description="A hozzájárulási döntés és az oldal alapműködése. Mindig aktív." checked disabled />
          <ConsentToggle label="Analitika" description="Az oldal használatának összesített mérése. Jelenleg nincs bekötött szolgáltató." checked={draft.analytics} onChange={(checked) => setDraft((current) => ({ ...current, analytics: checked }))} />
          <ConsentToggle label="Marketing" description="Hirdetési és kampánymérési technológiák. Jelenleg nincs bekötött szolgáltató." checked={draft.marketing} onChange={(checked) => setDraft((current) => ({ ...current, marketing: checked }))} />
          <ConsentToggle label="Funkcionális" description="Nem alapvető kényelmi beállítások megjegyzése. Jelenleg nincs ilyen funkció." checked={draft.functional} onChange={(checked) => setDraft((current) => ({ ...current, functional: checked }))} />
        </div>

        <div className="mt-6 grid gap-2 sm:grid-cols-3">
          <button type="button" className="consent-choice-button" onClick={onAccept}>Összes elfogadása</button>
          <button type="button" className="consent-choice-button" onClick={onReject}>Összes elutasítása</button>
          <button type="button" className="consent-choice-button" onClick={() => onSave(draft)}>Beállítások mentése</button>
        </div>
        <p className="mt-4 text-xs leading-5 text-charcoal/55">
          Részletek a <a className="font-semibold underline underline-offset-4" href="/cookie-policy">süti tájékoztatóban</a> és az <a className="font-semibold underline underline-offset-4" href="/privacy-policy">adatkezelési tájékoztatóban</a>.
        </p>
        {!hasSavedConsent && <p className="sr-only">A bezárás nem számít hozzájárulásnak.</p>}
      </section>
    </div>
  );
}

function ConsentToggle({ label, description, checked, disabled = false, onChange }) {
  const id = `consent-${label.toLowerCase().replaceAll(" ", "-")}`;
  return (
    <div className="flex items-start justify-between gap-5 py-4">
      <label htmlFor={id} className="min-w-0 cursor-pointer pr-2">
        <span className="block text-sm font-bold">{label}</span>
        <span className="mt-1 block text-xs leading-5 text-charcoal/60">{description}</span>
      </label>
      <input
        id={id}
        type="checkbox"
        className="consent-toggle"
        checked={checked}
        disabled={disabled}
        onChange={(event) => onChange?.(event.target.checked)}
      />
    </div>
  );
}
