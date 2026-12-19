'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

// Reklam betiğinin (adsbygoogle.js) YÜKLENMEYECEĞİ rota önekleri:
// Google AdSense'in "yayıncı içeriği olmayan ekranlarda reklam" (auth, sistem, yönetim,
// kişisel profil/ilerleme, yasal metinler, oyun) politikasına uyum için bu sayfalarda
// betik hiç enjekte edilmez. Site sahipliği doğrulaması root layout <head>'deki
// <meta name="google-adsense-account"> ve /ads.txt ile korunur.
const ADSENSE_EXCLUDED_PREFIXES = [
  '/admin',
  '/auth',
  '/banned',
  '/dashboard',
  '/ders',
  '/ders-takip-cizelgesi',
  '/geri-bildirimlerim',
  '/gizlilik-politikasi',
  '/hakkimizda',
  '/hesap-silme',
  '/ilerlemem',
  '/iletisim',
  '/kavram-avi',
  '/kullanim-sartlari',
  '/login',
  '/ogretmen',
  '/panel',
  '/profil',
  '/progress',
  '/register',
  '/sifre-yenile',
  '/sifremi-unuttum',
  '/simulasyonlar',
  '/sinif',
  '/sirali-test',
  '/takdir-tesekkur-hesaplama',
  '/tekrar',
  '/uye',
];

export function isAdSenseAllowedPath(pathname: string | null): boolean {
  if (!pathname) return false;
  if (pathname.endsWith('/icerik')) return false;
  return !ADSENSE_EXCLUDED_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
}

const CHILD_DIRECTED_PREFIXES = ['/5-sinif', '/6-sinif', '/7-sinif', '/8-sinif'];

function isChildDirectedPath(pathname: string | null): boolean {
  if (!pathname) return false;
  return CHILD_DIRECTED_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
}

export function AdSenseLoader({ clientId }: { clientId: string }) {
  const pathname = usePathname();
  const allowed = isAdSenseAllowedPath(pathname);

  useEffect(() => {
    const win = window as Window & {
      adsbygoogle?: unknown[] & { requestNonPersonalizedAds?: number };
    };
    win.adsbygoogle = win.adsbygoogle || [];
    win.adsbygoogle.requestNonPersonalizedAds = isChildDirectedPath(pathname) ? 1 : 0;

    if (!allowed || !clientId) return;
    if (document.querySelector('[data-no-ads="true"]')) return;
    const robotsMeta = document.querySelector('meta[name="robots"]')?.getAttribute('content') ?? '';
    if (robotsMeta.toLowerCase().includes('noindex')) return;
    if (document.querySelector('script[data-adsense-loader="true"]')) return;

    const script = document.createElement('script');
    script.async = true;
    script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(clientId)}`;
    script.crossOrigin = 'anonymous';
    script.dataset.adsenseLoader = 'true';
    document.head.appendChild(script);
  }, [allowed, clientId, pathname]);

  return null;
}
