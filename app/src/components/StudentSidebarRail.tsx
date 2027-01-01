'use client';

// Giriş yapmış öğrencinin masaüstü sol kontrol paneli (DersTakip.net robotik tema).
// Yalnız desktop (lg+) ve öğrenci görünümünde gösterilir; mobilde MobileTabBar korunur.
// Sepet/Pro/Aktivasyon gibi gereksiz öğeler yok — sade, özgün ve odaklanmış.
import React from 'react';
import Link from '@/app/src/components/AppLink';
import { usePathname } from 'next/navigation';
import {
  BookMarked,
  BookOpen,
  CalendarDays,
  ChartNoAxesColumn,
  ClipboardList,
  GraduationCap,
  Home,
  ListChecks,
  MessageSquare,
  RotateCcw,
  Search,
  Settings,
  Trophy,
} from 'lucide-react';
import { useAuth } from '@/app/src/context/AuthContext';
import { useDisplayName } from '@/app/src/hooks/useDisplayName';
import { useMyProfileBasics } from '@/app/src/hooks/useMyGradeSlug';
import { useStudentToday } from '@/app/src/hooks/useStudentToday';
import { useTopicMastery } from '@/app/src/hooks/useTopicMastery';
import { MobileSidebarDrawer } from './MobileSidebarDrawer';
import { roboticFontVars } from './robotic/fonts';
import r from './robotic/robotic.module.css';

const GRADE_SEGMENT = /^\d+-sinif$/;

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'Ö';
  return parts.slice(0, 2).map((p) => p[0].toLocaleUpperCase('tr-TR')).join('');
}

export function shouldShowStudentRail(pathname: string | null): boolean {
  if (!pathname) return false;
  const parts = pathname.split('/').filter(Boolean);
  if (parts.length === 0) return true; // Anasayfa
  const first = parts[0];
  if (
    first === 'ilerlemem' ||
    first === 'profil' ||
    first === 'ders-takip-cizelgesi' ||
    first === 'tekrar' ||
    first === 'geri-bildirimlerim' ||
    first === 'takdir-tesekkur-hesaplama' ||
    first === 'yillik-plan' ||
    first === 'simulasyonlar' ||
    first === 'uye' ||
    first === 'soru-cevap'
  ) {
    return true;
  }
  // Soru bankası dizin, sınıf, ders ve ünite sayfaları (konu test ekranı tam genişlik kalsın).
  if (first === 'soru-bankasi' && parts.length <= 4) {
    return true;
  }
  // Yazılı soruları dizin, sınıf ve ders listeleme sayfaları (sınav çözüm/kağıt sayfası tam genişlik kalsın).
  if (first === 'yazili-sorulari' && parts.length <= 3) {
    return true;
  }
  // Sınıf (/6-sinif) ve ders özeti (/6-sinif/fen-bilimleri); konu okuma (/6-sinif/fen/unite/konu) hariç.
  if (GRADE_SEGMENT.test(first) && parts.length <= 2) {
    return true;
  }
  return false;
}

function StudentSidebarContent({
  onNavigate,
  onOpenSearch,
}: {
  onNavigate?: () => void;
  onOpenSearch?: () => void;
}) {
  const pathname = usePathname() ?? '/';
  const { user } = useAuth();
  const displayName = useDisplayName();
  const profile = useMyProfileBasics();
  const { data: today } = useStudentToday();
  const { data: mastery } = useTopicMastery();

  const name = displayName || profile?.fullName || user?.email?.split('@')[0] || 'Öğrenci';
  const avatarUrl = profile?.avatarUrl?.trim() || null;
  const [failedAvatarUrl, setFailedAvatarUrl] = React.useState<string | null>(null);
  const showAvatarImg = !!avatarUrl && failedAvatarUrl !== avatarUrl;
  const gradeSlug = profile?.gradeSlug ?? null;
  const gradeLabel = profile?.gradeName ?? today?.gradeName ?? null;

  const totalSolved = React.useMemo(() => {
    if (!mastery) return null;
    return mastery.lessons.reduce(
      (sum, lesson) => sum + lesson.topics.reduce((acc, t) => acc + t.solved, 0),
      0
    );
  }, [mastery]);

  const parts = pathname.split('/').filter(Boolean);
  const first = parts[0] ?? '';

  const navItems = [
    {
      href: '/',
      label: 'Anasayfa',
      Icon: Home,
      active: pathname === '/',
    },
    {
      href: gradeSlug ? `/${gradeSlug}` : '/5-sinif',
      label: 'Dersler',
      Icon: BookOpen,
      active: GRADE_SEGMENT.test(first) && parts.length <= 2,
    },
    {
      href: gradeSlug ? `/soru-bankasi/${gradeSlug}` : '/soru-bankasi',
      label: 'Soru Bankası',
      Icon: ListChecks,
      active: first === 'soru-bankasi',
    },
    {
      href: '/ilerlemem',
      label: 'İlerlemem',
      Icon: ChartNoAxesColumn,
      active: pathname === '/ilerlemem' || (first === 'ilerlemem' && parts[1] !== 'defterim' && parts[1] !== 'siralama'),
    },
    {
      href: '/tekrar',
      label: 'Tekrar',
      Icon: RotateCcw,
      active: first === 'tekrar',
      badge: today && today.dueSrs > 0 ? today.dueSrs : null,
    },
    {
      href: '/ilerlemem/defterim',
      label: 'Soru Defterim',
      Icon: BookMarked,
      active: pathname.startsWith('/ilerlemem/defterim'),
    },
    {
      href: '/soru-cevap',
      label: 'Soru & Cevap',
      Icon: MessageSquare,
      active: first === 'soru-cevap',
    },
    {
      href: '/ilerlemem/siralama',
      label: 'Haftalık Sıralama',
      Icon: Trophy,
      active: pathname.startsWith('/ilerlemem/siralama'),
    },
    {
      href: '/yazili-sorulari',
      label: 'Yazılı Soruları',
      Icon: ClipboardList,
      active: first === 'yazili-sorulari',
    },
    {
      href: '/ders-takip-cizelgesi',
      label: 'Takip Çizelgesi',
      Icon: CalendarDays,
      active: first === 'ders-takip-cizelgesi',
    },
  ];

  return (
    <>
      {/* Profil + Metrik Özeti */}
      <div
        className="p-2.5 border-b flex flex-col items-center text-center gap-2"
        style={{ borderColor: 'var(--edge)' }}
      >
        <Link
          href="/profil"
          onClick={onNavigate}
          className="group relative flex flex-col items-center gap-1.5 focus:outline-none"
        >
          <div
            className="w-12 h-12 rounded-full p-[2px] transition-transform group-hover:scale-[1.03]"
            style={{
              background: 'linear-gradient(135deg, var(--neon-2), var(--neon))',
              boxShadow: '0 0 16px -4px var(--glow)',
            }}
          >
            <div
              className="w-full h-full rounded-full overflow-hidden flex items-center justify-center text-lg font-extrabold tracking-wide"
              style={{
                background: 'var(--panel-solid)',
                color: 'var(--neon)',
              }}
            >
              {showAvatarImg ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={avatarUrl}
                  alt={name}
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={() => setFailedAvatarUrl(avatarUrl)}
                  className="w-full h-full object-cover"
                />
              ) : (
                getInitials(name)
              )}
            </div>
          </div>
          <div className="min-w-0 max-w-[216px]">
            <p className={`text-sm font-bold truncate ${r.ink} group-hover:text-[var(--neon)] transition-colors`}>
              {name}
            </p>
            <p className={`mt-0.5 inline-flex items-center gap-1 text-[11px] font-semibold ${r.muted}`}>
              <GraduationCap className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{gradeLabel ?? 'Sınıfını seç'}</span>
            </p>
          </div>
        </Link>

        {/* 3 kompakt metrik */}
        <div
          className="grid w-full grid-cols-3 gap-1 rounded-xl border p-1.5"
          style={{
            borderColor: 'var(--edge)',
            background: 'color-mix(in srgb, var(--neon) 5%, var(--panel-solid))',
          }}
        >
          <div className="flex flex-col items-center">
            <span className={`text-sm font-extrabold tabular-nums ${r.statValue}`}>
              {totalSolved ?? '—'}
            </span>
            <span className={`text-[10px] font-medium ${r.muted}`}>Çözülen</span>
          </div>
          <div
            className="flex flex-col items-center border-x"
            style={{ borderColor: 'var(--edge)' }}
          >
            <span className={`text-sm font-extrabold tabular-nums ${r.statValue} ${r.accent}`}>
              {today?.rank ? `#${today.rank.position}` : '—'}
            </span>
            <span className={`text-[10px] font-medium ${r.muted}`}>Sıra</span>
          </div>
          <div className="flex flex-col items-center">
            <span className={`text-sm font-extrabold tabular-nums text-orange-500 ${r.statValue}`}>
              {today ? today.streak : '—'}
            </span>
            <span className={`text-[10px] font-medium ${r.muted}`}>Seri</span>
          </div>
        </div>
      </div>

      {/* Mobilde header'dan taşınan arama butonu */}
      {onOpenSearch && (
        <div className="px-2.5 pt-2.5 pb-0.5">
          <button
            type="button"
            onClick={() => {
              onNavigate?.();
              onOpenSearch();
            }}
            className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-[13px] font-medium transition-colors active:scale-[0.99] ${r.item}`}
          >
            <Search className={`h-4 w-4 shrink-0 ${r.accent}`} aria-hidden="true" />
            <span className={`flex-1 truncate ${r.muted}`}>Konu, ders, yazılı ara…</span>
          </button>
        </div>
      )}

      {/* Gezinme */}
      <nav className="flex-1 overflow-y-auto px-2.5 py-1.5 space-y-0">
        {navItems.map(({ href, label, Icon, active, badge }) => (
          <Link
            key={href}
            href={href}
            onClick={onNavigate}
            aria-current={active ? 'page' : undefined}
            className={`!flex items-center gap-2.5 px-3 py-1.5 rounded-xl text-[13px] font-semibold transition-colors ${r.navLink} !normal-case !tracking-normal !whitespace-nowrap ${active ? r.navActive : ''}`}
            style={active ? undefined : { color: 'var(--ink)' }}
          >
            <Icon
              className="h-[18px] w-[18px] shrink-0"
              aria-hidden="true"
              strokeWidth={active ? 2.3 : 1.9}
              style={{ color: active ? 'var(--neon)' : 'var(--muted)' }}
            />
            <span className="flex-1 truncate">{label}</span>
            {badge != null && (
              <span
                className="inline-flex min-w-5 h-5 items-center justify-center rounded-full px-1.5 text-[10px] font-extrabold tabular-nums"
                style={{
                  background: 'color-mix(in srgb, var(--neon) 14%, transparent)',
                  color: 'var(--neon)',
                }}
              >
                {badge}
              </span>
            )}
          </Link>
        ))}
      </nav>

      {/* Alt profil/ayar bağlantısı */}
      <div className="p-2 border-t" style={{ borderColor: 'var(--edge)' }}>
        <Link
          href="/profil"
          onClick={onNavigate}
          className={`flex items-center gap-2.5 rounded-xl px-3 py-2 text-[13px] font-semibold transition-colors ${r.item}`}
        >
          <Settings className="h-4 w-4 shrink-0" aria-hidden="true" style={{ color: 'var(--muted)' }} />
          <span className="truncate">{gradeLabel ? 'Profil ve Ayarlar' : 'Sınıf / Okul Seç'}</span>
        </Link>
      </div>
    </>
  );
}

export function StudentSidebarRail() {
  return (
    <aside
      aria-label="Öğrenci menüsü"
      className={`hidden lg:flex fixed left-0 top-[4.5rem] h-[calc(100vh-4.5rem)] w-[256px] flex-col border-r z-40 ${roboticFontVars} ${r.themeVars}`}
      style={{
        background: 'var(--panel-solid)',
        borderColor: 'var(--edge)',
        boxShadow: 'var(--shadow)',
        color: 'var(--ink)',
      }}
    >
      <StudentSidebarContent />
    </aside>
  );
}

export function StudentSidebarDrawer({
  open,
  onClose,
  onOpenSearch,
}: {
  open: boolean;
  onClose: () => void;
  onOpenSearch?: () => void;
}) {
  return (
    <MobileSidebarDrawer open={open} onClose={onClose} ariaLabel="Öğrenci menüsü">
      <StudentSidebarContent onNavigate={onClose} onOpenSearch={onOpenSearch} />
    </MobileSidebarDrawer>
  );
}
