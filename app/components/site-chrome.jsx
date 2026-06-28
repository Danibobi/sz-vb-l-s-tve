"use client";

import { useConsent } from "./consent-provider";

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <rect x="4" y="4" width="16" height="16" rx="4" />
      <circle cx="12" cy="12" r="3.5" />
      <circle cx="17.3" cy="6.8" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
      <path d="M14.5 8H17V4.5h-2.5C11.6 4.5 10 6.2 10 9v2H7v3.5h3V21h3.7v-6.5h3L17.2 11h-3.5V9c0-.7.3-1 0.8-1Z" />
    </svg>
  );
}

export function BrandMark({ inverse = false }) {
  return (
    <a href="/" className="inline-flex items-center gap-3 rounded-sm" aria-label="Szívből sütve, vissza a főoldalra">
      <svg viewBox="0 0 42 42" className="h-9 w-9" aria-hidden="true">
        <rect x="2.5" y="2.5" width="37" height="37" rx="7" fill={inverse ? "#FAF7F2" : "#1C1C1A"} />
        <path d="M21 30.2s-10-5.8-10-13.3c0-3.3 2.2-5.6 5.2-5.6 2 0 3.7 1.1 4.8 2.8 1.1-1.7 2.8-2.8 4.8-2.8 3 0 5.2 2.3 5.2 5.6 0 7.5-10 13.3-10 13.3Z" fill={inverse ? "#1C1C1A" : "#E8A598"} />
      </svg>
      <span className={`display-title text-lg font-semibold sm:text-xl ${inverse ? "text-parchment" : "text-charcoal"}`}>
        Szívből sütve
      </span>
    </a>
  );
}

export function PolicyHeader() {
  return (
    <header className="border-b border-line bg-parchment">
      <div className="container-page flex min-h-20 items-center justify-between gap-5">
        <BrandMark />
        <a className="text-sm font-semibold hover:text-sage" href="/">Vissza a főoldalra</a>
      </div>
    </header>
  );
}

export function Footer() {
  const { openPreferences } = useConsent();
  return (
    <footer className="bg-charcoal py-14 text-parchment">
      <div className="container-page">
        <div className="grid gap-12 border-b border-parchment/20 pb-12 md:grid-cols-[1fr_auto] md:items-start">
          <div>
            <BrandMark inverse />
            <p className="mt-5 max-w-sm text-sm leading-6 text-parchment/60">
              El nem adott süteményekből méltó születésnapi pillanatok, pékségi partnerekkel közösen.
            </p>
          </div>
          <nav className="grid grid-cols-2 gap-x-10 gap-y-4 text-sm sm:grid-cols-3" aria-label="Lábléc navigáció">
            <a className="hover:text-rose" href="/#how-it-works">Hogyan működünk</a>
            <a className="hover:text-rose" href="/#impact">Partnereknek</a>
            <a className="hover:text-rose" href="/#partner-form">Kapcsolat</a>
            <a className="hover:text-rose" href="/privacy-policy">Adatkezelés</a>
            <a className="hover:text-rose" href="/cookie-policy">Süti tájékoztató</a>
            <button type="button" className="text-left hover:text-rose" onClick={openPreferences}>Süti beállítások</button>
          </nav>
        </div>

        <div className="flex flex-col gap-5 pt-7 text-xs text-parchment/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Szívből sütve. Minden jog fenntartva.</p>
          <div className="flex gap-3">
            <a className="grid h-10 w-10 place-items-center border border-parchment/25 transition-colors hover:border-rose hover:text-rose" href="#" aria-label="Instagram"><InstagramIcon /></a>
            <a className="grid h-10 w-10 place-items-center border border-parchment/25 transition-colors hover:border-rose hover:text-rose" href="#" aria-label="Facebook"><FacebookIcon /></a>
          </div>
        </div>
      </div>
    </footer>
  );
}

