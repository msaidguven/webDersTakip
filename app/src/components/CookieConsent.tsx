'use client';

import { useState, useSyncExternalStore } from 'react';
import Link from "@/app/src/components/AppLink";

const STORAGE_KEY = 'cookie_consent_v1';

const emptySubscribe = () => () => {};

export function CookieConsent() {
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  const [dismissed, setDismissed] = useState(false);

  const hasSavedChoice = (() => {
    if (!isClient) return true;
    try {
      return Boolean(localStorage.getItem(STORAGE_KEY));
    } catch {
      return true;
    }
  })();

  const handleChoice = (choice: 'accepted' | 'essential') => {
    try {
      localStorage.setItem(STORAGE_KEY, choice);
    } catch {
      // ignore
    }
    setDismissed(true);
  };

  if (!isClient || dismissed || hasSavedChoice) return null;

  return (
    <div
      role="dialog"
      aria-label="Çerez Tercihleri"
      className="fixed bottom-[calc(4.5rem+env(safe-area-inset-bottom))] lg:bottom-4 inset-x-3 sm:inset-x-4 sm:left-auto sm:right-4 sm:max-w-md z-50 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md p-3.5 sm:p-4 shadow-xl text-xs sm:text-sm text-slate-700 dark:text-slate-200"
    >
      <p className="leading-relaxed">
        Deneyiminizi iyileştirmek, trafiği analiz etmek ve ücretsiz eğitim içerikleri sunmak için çerezler
        kullanıyoruz. Detaylar için{' '}
        <Link
          href="/gizlilik-politikasi"
          className="font-medium text-indigo-600 dark:text-indigo-400 underline underline-offset-2"
        >
          Gizlilik Politikası
        </Link>
        &apos;nı inceleyebilirsiniz.
      </p>
      <div className="mt-3 flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={() => handleChoice('essential')}
          className="rounded-xl border border-slate-300 dark:border-slate-600 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          Yalnızca Zorunlu
        </button>
        <button
          type="button"
          onClick={() => handleChoice('accepted')}
          className="rounded-xl bg-indigo-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700 transition-colors"
        >
          Kabul Et
        </button>
      </div>
    </div>
  );
}
