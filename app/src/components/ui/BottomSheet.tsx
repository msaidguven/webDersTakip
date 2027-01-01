'use client';

// Mobilde native uygulama hissi veren alttan açılır çekmece (Bottom Sheet).
// Portal ile document.body'ye render edilir; hiçbir üst kapsayıcı tarafından kırpılmaz.
import { useEffect, useId, useRef, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { useDismissOnBack } from '@/app/src/hooks/useDismissOnBack';
import { roboticFontVars } from '../robotic/fonts';
import r from '../robotic/robotic.module.css';

export interface BottomSheetProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  badge?: string;
  icon?: ReactNode;
  footer?: ReactNode;
  scrollResetKey?: string | number;
  fullScreen?: boolean;
  children: ReactNode;
}

export function BottomSheet({ open, onClose, title, subtitle, badge, icon, footer, scrollResetKey, fullScreen = false, children }: BottomSheetProps) {
  const titleId = useId();
  const bodyRef = useRef<HTMLDivElement>(null);
  useDismissOnBack(open, onClose);

  useEffect(() => {
    if (open && bodyRef.current) bodyRef.current.scrollTop = 0;
  }, [open, scrollResetKey]);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open || typeof document === 'undefined') return null;

  return createPortal(
    <div
      data-bottom-sheet="true"
      className={`fixed inset-0 z-[85] flex ${
        fullScreen
          ? 'items-center justify-center pt-[max(0.5rem,env(safe-area-inset-top))] pr-[max(0.5rem,env(safe-area-inset-right))] pb-[max(0.5rem,env(safe-area-inset-bottom))] pl-[max(0.5rem,env(safe-area-inset-left))] sm:p-3'
          : 'items-end justify-center sm:items-center sm:p-4'
      } ${roboticFontVars} ${r.themeVars}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
    >
      {/* Karartma arka planı */}
      <button
        type="button"
        aria-label="Kapat"
        onClick={onClose}
        className={`fixed inset-0 transition-opacity ${
          fullScreen
            ? 'bg-slate-950/45 backdrop-blur-[2px]'
            : 'bg-slate-950/60 backdrop-blur-[3px]'
        }`}
      />

      {/* Çekmece / Kenar boşluklu zarif tam boy pencere gövdesi */}
      <div
        className={`relative z-10 flex w-full flex-col overflow-hidden ${r.sheetEnter} ${
          fullScreen
            ? 'h-full max-w-2xl rounded-[22px] border'
            : 'max-h-[88dvh] max-w-xl rounded-t-[28px] border border-b-0 sm:rounded-[24px] sm:border-b'
        }`}
        style={{
          background: 'var(--bg)',
          borderColor: 'var(--edge)',
          boxShadow: fullScreen
            ? '0 20px 50px -16px rgba(15, 23, 42, 0.35)'
            : '0 -16px 48px -12px rgba(15, 23, 42, 0.42)',
        }}
      >
        {/* İnce robotik üst vurgu çizgisi */}
        <div
          aria-hidden="true"
          className="h-[2px] w-full shrink-0"
          style={{ background: 'linear-gradient(90deg, transparent, var(--neon-2) 25%, var(--neon) 65%, transparent)' }}
        />

        {/* Mobil tutamaç + Üst başlık çubuğu */}
        <div
          className={`shrink-0 border-b ${
            fullScreen ? 'px-3.5 py-2.5 sm:px-5 sm:py-3' : 'px-4 pb-3.5 pt-2 sm:px-5 sm:pt-4'
          }`}
          style={{ background: 'var(--panel-solid)', borderColor: 'var(--edge)' }}
        >
          {!fullScreen && (
            <div className="mb-2.5 flex justify-center sm:hidden" aria-hidden="true">
              <span className="h-1 w-10 rounded-full bg-slate-300/90 dark:bg-slate-600" />
            </div>
          )}
          <div className="flex items-center justify-between gap-2.5 sm:gap-3">
            <div className="flex min-w-0 flex-1 items-center gap-2.5 sm:gap-3">
              {icon && (
                <span
                  className={`shrink-0 ${r.chipBox} ${
                    fullScreen ? 'h-9 w-9 rounded-xl' : 'h-10 w-10 rounded-2xl'
                  }`}
                  aria-hidden="true"
                >
                  {icon}
                </span>
              )}
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                  <h2
                    id={titleId}
                    className={`truncate font-extrabold leading-tight text-default ${
                      fullScreen ? 'text-[15px]' : 'text-[16px]'
                    }`}
                  >
                    {title}
                  </h2>
                  {badge && <span className={r.badge}>{badge}</span>}
                </div>
                {subtitle && <p className="mt-0.5 truncate text-xs font-medium text-muted-foreground">{subtitle}</p>}
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Kapat"
              className={`shrink-0 active:scale-95 ${r.iconBtn} ${
                fullScreen ? 'h-9 w-9' : 'h-10 w-10'
              }`}
            >
              <X className={fullScreen ? 'h-4 w-4' : 'h-[18px] w-[18px]'} aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Kaydırılabilir içerik */}
        <div
          ref={bodyRef}
          className={`min-h-0 flex-1 overflow-y-auto overscroll-contain ${
            fullScreen
              ? `px-3 pt-3 sm:px-5 sm:pt-4 ${footer ? 'pb-3.5' : 'pb-4 sm:pb-5'}`
              : `px-4 pt-4 sm:px-5 ${footer ? 'pb-4' : 'pb-[max(1.75rem,env(safe-area-inset-bottom))] sm:pb-5'}`
          }`}
        >
          {children}
        </div>

        {/* İsteğe bağlı sabit alt aksiyon çubuğu */}
        {footer && (
          <div
            className={`shrink-0 border-t ${
              fullScreen
                ? 'px-3.5 py-2.5 sm:px-5 sm:py-3'
                : 'px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-3 sm:px-5 sm:pb-4'
            }`}
            style={{ background: 'var(--panel-solid)', borderColor: 'var(--edge)' }}
          >
            {footer}
          </div>
        )}
      </div>
    </div>,
    document.body,
  );
}
