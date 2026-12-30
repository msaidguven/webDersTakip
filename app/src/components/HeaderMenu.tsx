'use client';

// Header menüsü (2026-10-21; 2026-12-29: mobil + masaüstü tek kompakt açılır pencere).
// Misafirde "☰", üyede profil simgesi — sağ üstten açılan, tek bakışta sığan şık popover.
import { useEffect, useRef, useState } from 'react';
import Link from "@/app/src/components/AppLink";
import { usePathname } from 'next/navigation';
import { Calculator, CalendarRange, ChevronRight, LogOut, Menu, MessageSquareHeart, MessageSquarePlus, MonitorPlay, Moon, Settings, Sun, Table2, X, type LucideIcon } from 'lucide-react';
import { useThemeMode } from './ThemeToggle';
import { FeedbackSheet } from './feedback/FeedbackSheet';
import r from './robotic/robotic.module.css';

const TOOLS: { href: string; label: string; Icon: LucideIcon }[] = [
  { href: '/simulasyonlar', label: 'Etkileşimli Simülasyonlar', Icon: MonitorPlay },
  { href: '/ders-takip-cizelgesi', label: 'Ders Takip Çizelgesi', Icon: Table2 },
  { href: '/takdir-tesekkur-hesaplama', label: 'Takdir-Teşekkür Hesaplama', Icon: Calculator },
  { href: '/yillik-plan', label: 'Yıllık Plan', Icon: CalendarRange },
];

export function HeaderMenu({
  isAuthenticated,
  displayName,
  isAdmin,
  isTeacher,
  onSignOut,
}: {
  isAuthenticated: boolean;
  displayName: string | null;
  isAdmin: boolean;
  isTeacher: boolean;
  onSignOut: () => void;
}) {
  // Menü açıldığı sayfaya bağlı: sayfa değişince (geri tuşu dahil) kendiliğinden kapalı sayılır.
  const pathname = usePathname();
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const setOpen = (v: boolean | ((prev: boolean) => boolean)) =>
    setOpenOn((prev) => ((typeof v === 'function' ? v(prev === pathname) : v) ? pathname : null));
  const ref = useRef<HTMLDivElement>(null);
  const [isDark, toggleTheme] = useThemeMode();
  const [feedbackOpen, setFeedbackOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      const target = e.target as Element | null;
      if (ref.current && (!target || !ref.current.contains(target))) setOpenOn(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenOn(null);
    };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const close = () => setOpen(false);
  const TriggerIcon = open ? X : isAuthenticated ? Settings : Menu;

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="header-menu"
        aria-label={isAuthenticated ? 'Hesap ve ayarlar menüsü' : 'Menü'}
        className={`w-9 h-9 sm:w-10 sm:h-10 active:scale-95 ${r.iconBtn}`}
      >
        <TriggerIcon className="h-[18px] w-[18px]" aria-hidden="true" />
      </button>

      {open && (
        <>
          {/* Mobilde dışarı dokunmayı ve odağı kolaylaştıran hafif karartma (header altında) */}
          <div
            aria-hidden="true"
            onClick={close}
            className="fixed inset-x-0 bottom-0 top-14 z-40 bg-slate-950/25 backdrop-blur-[1.5px] sm:hidden"
          />

          <div
            id="header-menu"
            role="menu"
            className={`absolute right-0 z-50 mt-2 w-[min(17.75rem,calc(100vw-1.25rem))] max-h-[calc(100dvh-5rem)] overflow-y-auto overscroll-contain rounded-2xl border shadow-2xl ${r.menuEnter}`}
            style={{
              background: 'var(--panel-solid)',
              borderColor: 'var(--edge)',
              boxShadow: '0 20px 48px -12px rgba(15, 23, 42, 0.35), 0 0 0 1px rgba(255, 255, 255, 0.04) inset',
            }}
          >
            {/* İnce üst neon vurgu çizgisi */}
            <div
              aria-hidden="true"
              className="h-[2px] w-full"
              style={{ background: 'linear-gradient(90deg, transparent, var(--neon-2) 25%, var(--neon) 65%, transparent)' }}
            />

            {isAuthenticated ? (
              <div className={`border-b py-1 ${r.divider}`}>
                <div className={`flex items-center gap-2 border-b px-4 py-2.5 text-sm font-semibold ${r.divider}`}>
                  <span className="truncate text-default">{displayName || 'Hesabım'}</span>
                </div>
                {!isTeacher && (
                  <Link href="/ilerlemem" onClick={close} role="menuitem" className={`${r.menuItem} !flex items-center justify-between`}>
                    <span>İlerlemem</span>
                    <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
                  </Link>
                )}
                <Link href="/profil" onClick={close} role="menuitem" className={`${r.menuItem} !flex items-center justify-between`}>
                  <span>Profil</span>
                  <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
                </Link>
                <Link href="/profil/ayarlar" onClick={close} role="menuitem" className={`${r.menuItem} !flex items-center justify-between`}>
                  <span>Ayarlar</span>
                  <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
                </Link>
                <Link href="/profil/bildirdigim-sorular" onClick={close} role="menuitem" className={`${r.menuItem} !flex items-center justify-between`}>
                  <span>Bildirdiğim sorular</span>
                  <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
                </Link>
                {(isTeacher || isAdmin) && (
                  <Link href="/yazili-sorulari" onClick={close} role="menuitem" className={`${r.menuItem} !flex items-center justify-between`}>
                    <span>Yazılı Hazırla</span>
                    <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
                  </Link>
                )}
                {isAdmin && (
                  <Link href="/admin" onClick={close} role="menuitem" className={`${r.menuItem} !flex items-center justify-between`}>
                    <span>Admin</span>
                    <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
                  </Link>
                )}
              </div>
            ) : (
              <div className={`grid grid-cols-2 gap-2 border-b p-3 ${r.divider}`}>
                <Link href="/register" onClick={close} role="menuitem" className={`flex h-9 items-center justify-center rounded-xl px-3 text-center text-xs font-bold active:scale-[0.98] ${r.btnNeon} ${r.btnText}`}>
                  Kayıt Ol
                </Link>
                <Link href="/login" onClick={close} role="menuitem" className={`flex h-9 items-center justify-center rounded-xl px-3 text-center text-xs font-bold active:scale-[0.98] ${r.btnGhost} ${r.btnText}`}>
                  Giriş Yap
                </Link>
              </div>
            )}

            <button
              type="button"
              onClick={toggleTheme}
              role="switch"
              aria-checked={isDark === true}
              className={`${r.menuItem} !flex items-center justify-between gap-3 border-b ${r.divider}`}
            >
              <span className="flex items-center gap-2.5">
                {isDark ? <Moon className={`h-4 w-4 ${r.accent}`} aria-hidden="true" /> : <Sun className={`h-4 w-4 ${r.accent}`} aria-hidden="true" />}
                Koyu tema
              </span>
              <span
                aria-hidden="true"
                className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full border transition-colors ${isDark ? `${r.btnNeon} border-transparent` : 'border-[var(--edge)] bg-[var(--track)]'}`}
              >
                <span className={`inline-block h-3.5 w-3.5 rounded-full bg-white shadow transition-transform ${isDark ? 'translate-x-[18px]' : 'translate-x-0.5'}`} />
              </span>
            </button>

            <div className="py-1">
              <p className={`px-4 pb-1 pt-2 ${r.label}`}>Araçlar</p>
              {TOOLS.map(({ href, label, Icon }) => (
                <Link key={href} href={href} onClick={close} role="menuitem" className={`${r.menuItem} !flex items-center gap-2.5`}>
                  <Icon className={`h-4 w-4 shrink-0 ${r.accent}`} aria-hidden="true" />
                  <span className="flex-1 truncate">{label}</span>
                  <ChevronRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground" aria-hidden="true" />
                </Link>
              ))}
              <button
                type="button"
                onClick={() => {
                  close();
                  setFeedbackOpen(true);
                }}
                role="menuitem"
                className={`${r.menuItem} !flex items-center gap-2.5`}
              >
                <MessageSquarePlus className={`h-4 w-4 shrink-0 ${r.accent}`} aria-hidden="true" />
                <span className="flex-1 truncate">Görüş & Hata Bildir</span>
                <ChevronRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground" aria-hidden="true" />
              </button>
              {isAuthenticated && (
                <Link href="/geri-bildirimlerim" onClick={close} role="menuitem" className={`${r.menuItem} !flex items-center gap-2.5`}>
                  <MessageSquareHeart className={`h-4 w-4 shrink-0 ${r.accent}`} aria-hidden="true" />
                  <span className="flex-1 truncate">Geri Bildirimlerim</span>
                  <ChevronRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground" aria-hidden="true" />
                </Link>
              )}
            </div>

            {isAuthenticated && (
              <button
                type="button"
                onClick={() => {
                  close();
                  onSignOut();
                }}
                role="menuitem"
                className={`${r.menuItem} !flex items-center gap-2.5 border-t text-rose-600 hover:!text-rose-500 dark:text-rose-400 ${r.divider}`}
              >
                <LogOut className="h-4 w-4" aria-hidden="true" />
                Çıkış yap
              </button>
            )}
          </div>
        </>
      )}

      <FeedbackSheet
        open={feedbackOpen}
        onClose={() => setFeedbackOpen(false)}
        variant={isTeacher ? 'teacher' : 'general'}
        source="header_menu"
        isAuthenticated={isAuthenticated}
      />
    </div>
  );
}
