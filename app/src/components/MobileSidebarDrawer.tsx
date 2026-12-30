'use client';

// Mobilde alt bardaki "Menü" sekmesiyle soldan açılan ortak sidebar çekmecesi.
// Öğrenci ve öğretmen sol panelleri aynı kabuğu ve erişilebilirlik davranışını paylaşır.
import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { roboticFontVars } from './robotic/fonts';
import r from './robotic/robotic.module.css';

export function MobileSidebarDrawer({
  open,
  onClose,
  ariaLabel,
  children,
}: {
  open: boolean;
  onClose: () => void;
  ariaLabel: string;
  children: React.ReactNode;
}) {
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[60] lg:hidden" role="dialog" aria-modal="true" aria-label={ariaLabel}>
      {/* Karartılmış arka plan */}
      <button
        type="button"
        aria-label="Menüyü kapat"
        onClick={onClose}
        className="absolute inset-0 bg-slate-950/45 backdrop-blur-[2px] cursor-default"
      />

      {/* Soldan açılan panel */}
      <aside
        id="mobile-sidebar-drawer"
        className={`relative z-10 flex h-full w-[min(280px,84vw)] flex-col border-r pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)] ${roboticFontVars} ${r.themeVars} ${r.menuEnter}`}
        style={{
          background: 'var(--panel-solid)',
          borderColor: 'var(--edge)',
          boxShadow: '12px 0 36px -12px rgba(15, 23, 42, 0.45)',
          color: 'var(--ink)',
        }}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Menüyü kapat"
          className={`absolute right-2.5 top-[calc(0.625rem+env(safe-area-inset-top))] z-10 inline-flex h-8 w-8 items-center justify-center active:scale-95 ${r.iconBtn}`}
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        {children}
      </aside>
    </div>
  );
}
