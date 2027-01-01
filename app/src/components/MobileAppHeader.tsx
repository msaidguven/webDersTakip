'use client';

import React from 'react';
import Link from '@/app/src/components/AppLink';
import { ArrowLeft, Menu } from 'lucide-react';
import { roboticFontVars } from './robotic/fonts';
import r from './robotic/robotic.module.css';

interface MobileDrawerContextValue {
  canOpen: boolean;
  isOpen: boolean;
  toggle: () => void;
}

const MobileDrawerContext = React.createContext<MobileDrawerContextValue>({
  canOpen: false,
  isOpen: false,
  toggle: () => {},
});

export function MobileDrawerProvider({
  value,
  children,
}: {
  value: MobileDrawerContextValue;
  children: React.ReactNode;
}) {
  return (
    <MobileDrawerContext.Provider value={value}>
      {children}
    </MobileDrawerContext.Provider>
  );
}

interface MobileAppHeaderProps {
  title: string;
  subtitle?: string;
  backHref: string;
  backLabel?: string;
  rightSlot?: React.ReactNode;
  className?: string;
}

/**
 * Mobilde (< lg) sınıf, ders ve soru bankası alt sayfalarında global üst header'ın yerini alan
 * kompakt, uygulama tarzı sabit üst çubuk: ← Geri + Başlık + sağ kontrol / ☰ menü.
 */
export function MobileAppHeader({
  title,
  subtitle,
  backHref,
  backLabel = 'Geri dön',
  rightSlot,
  className = '',
}: MobileAppHeaderProps) {
  const drawer = React.useContext(MobileDrawerContext);

  return (
    <header
      className={`sticky top-0 z-40 h-14 w-full lg:hidden ${roboticFontVars} ${r.siteBar} ${className}`}
    >
      <div className="flex h-full items-center justify-between gap-2 px-2.5">
        <div className="flex min-w-0 flex-1 items-center gap-2">
          <Link
            href={backHref}
            aria-label={backLabel}
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl active:scale-95 ${r.iconBtn}`}
          >
            <ArrowLeft className="h-[18px] w-[18px]" aria-hidden="true" />
          </Link>
          <div className="min-w-0 flex-1">
            <div className={`truncate text-[14px] sm:text-[15px] font-extrabold leading-tight ${r.ink}`}>
              {title}
            </div>
            {subtitle && (
              <div className={`truncate text-[11px] font-semibold leading-tight ${r.muted}`}>
                {subtitle}
              </div>
            )}
          </div>
        </div>
        {(rightSlot || drawer.canOpen) && (
          <div className="flex shrink-0 items-center gap-1.5">
            {rightSlot}
            {drawer.canOpen && (
              <button
                type="button"
                onClick={drawer.toggle}
                aria-expanded={drawer.isOpen}
                aria-controls="mobile-sidebar-drawer"
                aria-label="Yan menüyü aç"
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl active:scale-95 ${r.iconBtn}`}
              >
                <Menu className="h-[18px] w-[18px]" aria-hidden="true" />
              </button>
            )}
          </div>
        )}
      </div>
    </header>
  );
}
