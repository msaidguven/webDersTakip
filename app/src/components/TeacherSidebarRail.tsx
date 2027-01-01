'use client';

// Giriş yapmış öğretmenin masaüstü sol kontrol paneli (DersTakip.net robotik tema).
// Öğrenci sol paneli (StudentSidebarRail) ile aynı ölçü ve görsel token'ları paylaşır.
// Yalnız desktop (lg+) ve öğretmen görünümünde gösterilir; mobilde MobileTabBar korunur.
import React from 'react';
import Link from '@/app/src/components/AppLink';
import { usePathname } from 'next/navigation';
import useSWR from 'swr';
import {
  BookOpen,
  CalendarDays,
  FilePenLine,
  FlaskConical,
  Home,
  ListChecks,
  MessageSquare,
  School,
  Search,
  Settings,
  Table2,
  Users,
} from 'lucide-react';
import { useAuth } from '@/app/src/context/AuthContext';
import { useRealProfileRole } from '@/app/src/hooks/useIsAdmin';
import { useDisplayName } from '@/app/src/hooks/useDisplayName';
import { useMyProfileBasics } from '@/app/src/hooks/useMyGradeSlug';
import { TeacherVerifiedBadge } from '@/app/src/components/teacher/TeacherVerifiedBadge';
import type { TeacherDashboardSummary } from '@/app/api/ogretmen/ozet/route';
import { MobileSidebarDrawer } from './MobileSidebarDrawer';
import { roboticFontVars } from './robotic/fonts';
import r from './robotic/robotic.module.css';

const GRADE_SEGMENT = /^\d+-sinif$/;

const fetchTeacherSummary = async (): Promise<TeacherDashboardSummary> => {
  const res = await fetch('/api/ogretmen/ozet');
  if (!res.ok) throw new Error('Öğretmen özeti yüklenemedi');
  return (await res.json()) as TeacherDashboardSummary;
};

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'Ö';
  return parts.slice(0, 2).map((p) => p[0].toLocaleUpperCase('tr-TR')).join('');
}

export function shouldShowTeacherRail(pathname: string | null): boolean {
  if (!pathname) return false;
  const parts = pathname.split('/').filter(Boolean);
  if (parts.length === 0) return true; // Anasayfa
  const first = parts[0];
  if (
    first === 'dersler' ||
    first === 'ogretmen' ||
    first === 'profil' ||
    first === 'yillik-plan' ||
    first === 'ders-takip-cizelgesi' ||
    first === 'simulasyonlar' ||
    first === 'geri-bildirimlerim' ||
    first === 'soru-cevap' ||
    first === 'uye'
  ) {
    return true;
  }
  if (first === 'soru-bankasi' && parts.length <= 4) {
    return true;
  }
  if (first === 'yazili-sorulari' && parts.length <= 3) {
    return true;
  }
  if (GRADE_SEGMENT.test(first) && parts.length <= 2) {
    return true;
  }
  return false;
}

function TeacherSidebarContent({
  isVerified = false,
  onNavigate,
  onOpenSearch,
}: {
  isVerified?: boolean;
  onNavigate?: () => void;
  onOpenSearch?: () => void;
}) {
  const pathname = usePathname() ?? '/';
  const { user } = useAuth();
  const realRole = useRealProfileRole();
  const isRealAdmin = realRole === 'admin';
  const displayName = useDisplayName();
  const profile = useMyProfileBasics();
  const { data: summary } = useSWR<TeacherDashboardSummary>(
    user ? 'teacher-home-summary' : null,
    fetchTeacherSummary,
    { revalidateOnFocus: false, dedupingInterval: 60_000 }
  );

  const name = displayName || profile?.fullName || user?.email?.split('@')[0] || 'Öğretmen';
  const avatarUrl = profile?.avatarUrl?.trim() || null;
  const [failedAvatarUrl, setFailedAvatarUrl] = React.useState<string | null>(null);
  const showAvatarImg = !!avatarUrl && failedAvatarUrl !== avatarUrl;
  const schoolName = summary?.schoolName ?? null;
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
      href: '/dersler',
      label: 'Dersler',
      Icon: BookOpen,
      active: first === 'dersler' || (GRADE_SEGMENT.test(first) && parts.length <= 2),
    },
    {
      href: '/yazili-sorulari',
      label: 'Yazılı Hazırla',
      Icon: FilePenLine,
      active: first === 'yazili-sorulari',
      badge: summary && summary.stats.draftCount > 0 ? summary.stats.draftCount : null,
    },
    ...(isRealAdmin
      ? [{
          href: '/ogretmen/siniflarim',
          label: 'Sınıflarım',
          Icon: Users,
          active: pathname.startsWith('/ogretmen/siniflarim'),
          badge: null,
        }]
      : []),
    {
      href: '/yillik-plan',
      label: 'Yıllık Plan',
      Icon: CalendarDays,
      active: first === 'yillik-plan',
    },
    {
      href: '/ders-takip-cizelgesi',
      label: 'Takip Çizelgesi',
      Icon: Table2,
      active: first === 'ders-takip-cizelgesi',
    },
    {
      href: '/simulasyonlar',
      label: 'Simülasyonlar',
      Icon: FlaskConical,
      active: first === 'simulasyonlar',
    },
    {
      href: '/soru-bankasi',
      label: 'Soru Bankası',
      Icon: ListChecks,
      active: first === 'soru-bankasi',
    },
    {
      href: '/soru-cevap',
      label: 'Soru & Cevap',
      Icon: MessageSquare,
      active: first === 'soru-cevap',
    },
  ];

  return (
    <>
      {/* Profil + Metrik Özeti */}
      <div
        className="p-3.5 border-b flex flex-col items-center text-center gap-2.5"
        style={{ borderColor: 'var(--edge)' }}
      >
        <Link
          href="/profil"
          onClick={onNavigate}
          className="group relative flex flex-col items-center gap-2 focus:outline-none"
        >
          <div
            className="w-16 h-16 rounded-full p-[2.5px] transition-transform group-hover:scale-[1.03]"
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
            <div className="flex items-center justify-center gap-1">
              <p className={`text-sm font-bold truncate ${r.ink} group-hover:text-[var(--neon)] transition-colors`}>
                {name}
              </p>
              {isVerified && <TeacherVerifiedBadge verified />}
            </div>
            <p className={`mt-0.5 inline-flex max-w-full items-center justify-center gap-1 text-[11px] font-semibold ${r.muted}`}>
              <School className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="truncate">{schoolName ?? 'Okulunu seç'}</span>
            </p>
          </div>
        </Link>

        {/* 3 kompakt metrik */}
        <div
          className="grid w-full grid-cols-3 gap-1 rounded-xl border p-2"
          style={{
            borderColor: 'var(--edge)',
            background: 'color-mix(in srgb, var(--neon) 5%, var(--panel-solid))',
          }}
        >
          <div className="flex flex-col items-center">
            <span className={`text-sm font-extrabold tabular-nums ${r.statValue}`}>
              {summary ? summary.stats.lessonCount : '—'}
            </span>
            <span className={`text-[10px] font-medium ${r.muted}`}>Ders</span>
          </div>
          <div
            className="flex flex-col items-center border-x"
            style={{ borderColor: 'var(--edge)' }}
          >
            <span className={`text-sm font-extrabold tabular-nums ${r.statValue} ${r.accent}`}>
              {summary ? summary.stats.draftCount : '—'}
            </span>
            <span className={`text-[10px] font-medium ${r.muted}`}>Taslak</span>
          </div>
          <div className="flex flex-col items-center">
            <span className={`text-sm font-extrabold tabular-nums ${r.statValue}`}>
              {summary ? summary.stats.downloadCount : '—'}
            </span>
            <span className={`text-[10px] font-medium ${r.muted}`}>İndirme</span>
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
      <nav className="flex-1 overflow-y-auto px-2.5 py-2.5 space-y-0.5">
        {navItems.map(({ href, label, Icon, active, badge }) => (
          <Link
            key={href}
            href={href}
            onClick={onNavigate}
            aria-current={active ? 'page' : undefined}
            className={`!flex items-center gap-2.5 px-3 py-2 rounded-xl text-[13.5px] font-semibold transition-colors ${r.navLink} !normal-case !tracking-normal !whitespace-nowrap ${active ? r.navActive : ''}`}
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

      {/* Alt profil/ders ayar bağlantısı */}
      <div className="p-2.5 border-t" style={{ borderColor: 'var(--edge)' }}>
        <Link
          href="/profil"
          onClick={onNavigate}
          className={`flex items-center gap-2.5 rounded-xl px-3 py-2 text-[13px] font-semibold transition-colors ${r.item}`}
        >
          <Settings className="h-4 w-4 shrink-0" aria-hidden="true" style={{ color: 'var(--muted)' }} />
          <span className="truncate">Profil ve Derslerim</span>
        </Link>
      </div>
    </>
  );
}

export function TeacherSidebarRail({ isVerified = false }: { isVerified?: boolean }) {
  return (
    <aside
      aria-label="Öğretmen menüsü"
      className={`hidden lg:flex fixed left-0 top-[4.5rem] h-[calc(100vh-4.5rem)] w-[256px] flex-col border-r z-40 ${roboticFontVars} ${r.themeVars}`}
      style={{
        background: 'var(--panel-solid)',
        borderColor: 'var(--edge)',
        boxShadow: 'var(--shadow)',
        color: 'var(--ink)',
      }}
    >
      <TeacherSidebarContent isVerified={isVerified} />
    </aside>
  );
}

export function TeacherSidebarDrawer({
  open,
  onClose,
  isVerified = false,
  onOpenSearch,
}: {
  open: boolean;
  onClose: () => void;
  isVerified?: boolean;
  onOpenSearch?: () => void;
}) {
  return (
    <MobileSidebarDrawer open={open} onClose={onClose} ariaLabel="Öğretmen menüsü">
      <TeacherSidebarContent isVerified={isVerified} onNavigate={onClose} onOpenSearch={onOpenSearch} />
    </MobileSidebarDrawer>
  );
}
