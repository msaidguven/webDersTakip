'use client';

import React from 'react';
import Link from "@/app/src/components/AppLink";
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu } from 'lucide-react';
import logoIcon from '@/public/icons/icon-192.png';
import { useAuth } from '../context/AuthContext';
import { useProfileRole, useRealProfileRole } from '../hooks/useIsAdmin';
import { ViewAsMenu } from './ViewAsMenu';
import { useDisplayName } from '../hooks/useDisplayName';
import { getCurrentStreak } from '../lib/dashboardStreak';
import { NotificationBell } from './NotificationBell';
import { GlobalSearch } from './GlobalSearch';
import ThemeToggle from './ThemeToggle';
import { HeaderMenu } from './HeaderMenu';
import { LegalFooter } from './LegalFooter';
import { ProfilePromptBanner } from './ProfilePromptBanner';
import { AndroidUpdateBanner } from './AndroidUpdateBanner';
import { MemberPromptModal } from './MemberPromptModal';
import { DesktopNav, MobileTabBar, buildNavItems } from './SiteNav';
import { MobileDrawerProvider } from './MobileAppHeader';
import { StudentSidebarDrawer, StudentSidebarRail, shouldShowStudentRail } from './StudentSidebarRail';
import { TeacherSidebarDrawer, TeacherSidebarRail, shouldShowTeacherRail } from './TeacherSidebarRail';
import { roboticFontVars } from './robotic/fonts';
import r from './robotic/robotic.module.css';
import { useMyGradeSlug } from '../hooks/useMyGradeSlug';

interface MainLayoutProps {
  children: React.ReactNode;
}

const GRADE_SEGMENT = /^\d+-sinif$/;

const LEGAL_INFO_ROUTES = new Set([
  '/gizlilik-politikasi',
  '/kullanim-sartlari',
  '/hakkimizda',
  '/iletisim',
  '/farkli-konular',
]);

const FOOTER_EXCLUDED_ROUTES = new Set([
  '/login',
  '/register',
  '/sifremi-unuttum',
  '/sifre-yenile',
  '/hesap-silme',
  '/banned',
  '/ders/alt-baslik-test',
]);

export function MainLayout({ children }: MainLayoutProps) {
  const { isAuthenticated, user, realUser, viewAs, supabase, signOut } = useAuth();
  const role = useProfileRole();
  // Rol menüsü gerçek role göre: admin misafir/öğrenci görünümündeyken de menüye ulaşabilsin.
  const realRole = useRealProfileRole();
  const isAdmin = role === 'admin';
  const isTeacher = role === 'teacher';
  const displayName = useDisplayName();
  const pathname = usePathname();
  const gradeSlug = useMyGradeSlug();
  const [streakState, setStreakState] = React.useState<{ userId: string; value: number } | null>(null);
  const [mobileDrawerOpenOn, setMobileDrawerOpenOn] = React.useState<string | null>(null);
  const [searchOpenOn, setSearchOpenOn] = React.useState<string | null>(null);

  React.useEffect(() => {
    const userId = user?.id;
    if (!userId) return;
    let active = true;
    getCurrentStreak(supabase, userId).then((value) => {
      if (active) setStreakState({ userId, value });
    });
    return () => {
      active = false;
    };
  }, [user?.id, supabase]);

  const streak = user?.id && streakState?.userId === user.id ? streakState.value : null;

  // Konu okuma sayfası (DersClient) kendi header'ını göstermiyor; global nav burada kalıyor.
  // Admin paneli ise hâlâ kendi sabit header/footer çerçevesini yönetir.
  // 4 segmentli diğer rotalar (/soru-bankasi/[sinif]/[ders]/[unite], /yazili-sorulari/[sinif]/[ders]/[yazili])
  // konu okuma sayfası olmadığı için ilk segmentin sınıf slug'ı (\d+-sinif) olması şart.
  const pathSegments = pathname?.split('/').filter(Boolean) ?? [];
  const isTopicContentRoute = pathSegments.length === 4 && GRADE_SEGMENT.test(pathSegments[0]);
  const isGradeLessonsRoute = pathSegments.length === 1 && GRADE_SEGMENT.test(pathSegments[0]);
  const isLessonOverviewRoute = pathSegments.length === 2 && GRADE_SEGMENT.test(pathSegments[0]);
  const isUnitOverviewRoute = pathSegments.length === 3 && GRADE_SEGMENT.test(pathSegments[0]);
  const isSoruBankasiSubRoute = pathSegments[0] === 'soru-bankasi' && pathSegments.length >= 3;
  const isYaziliSubRoute = pathSegments[0] === 'yazili-sorulari' && pathSegments.length >= 3;
  const hideMobileGlobalHeader =
    isGradeLessonsRoute || isLessonOverviewRoute || isUnitOverviewRoute || isSoruBankasiSubRoute || isYaziliSubRoute;
  const isDersRoute = isTopicContentRoute;
  const isAdminRoute = pathname === '/admin' || pathname?.startsWith('/admin/');
  const isProgressRoute = pathname === '/ilerlemem' || pathname?.startsWith('/ilerlemem/');
  const isPersonalAppRoute =
    isProgressRoute ||
    pathname === '/profil' ||
    pathname?.startsWith('/profil/') ||
    pathname === '/ogretmen' ||
    pathname?.startsWith('/ogretmen/') ||
    pathname === '/tekrar' ||
    pathname?.startsWith('/sirali-test/') ||
    pathname?.startsWith('/uye/');
  const isLegalInfoRoute = pathname != null && LEGAL_INFO_ROUTES.has(pathname);
  const isFooterExcludedRoute = pathname != null && FOOTER_EXCLUDED_ROUTES.has(pathname);
  const hideHeader = pathname?.endsWith('/icerik') || isAdminRoute;
  // LegalFooter:
  // - Admin, kişisel uygulama ve auth/sistem sayfalarında herkese gizli.
  // - Giriş yapmış kullanıcılarda yasal/bilgi sayfaları dışında gizli (uygulama deneyimi).
  // - Misafir ve arama motorları için konu anlatımları dâhil tüm herkese açık SEO/içerik
  //   sayfalarında görünür kalır (AdSense ve yasal şeffaflık gereği).
  const hideFooter =
    hideHeader ||
    isPersonalAppRoute ||
    isFooterExcludedRoute ||
    (isAuthenticated && !isLegalInfoRoute);
  // Mobil alt sekme çubuğu: yalnızca header gizli veya konu okuma sayfasındayken gizlenir
  // (/ilerlemem'de footer gizli olsa da alt sekme çubuğu görünmeye devam eder).
  const showTabBar = !hideHeader && !isDersRoute;
  // Konu okuma sayfasında mobilde kendi sabit .readerBar alt çubuğu olduğu için footer ve son
  // içerik bu çubuğun arkasında kalmasın diye aynı alt boşluk uygulanır.
  const bottomInsetClass = showTabBar
    ? 'pb-[calc(4.25rem+env(safe-area-inset-bottom))] lg:pb-0'
    : isDersRoute
      ? 'pb-[calc(4.75rem+env(safe-area-inset-bottom))] lg:pb-0'
      : '';
  const navItems = buildNavItems({ pathname: pathname ?? '/', isAuthenticated, isTeacher, gradeSlug });
  const showStudentRail = !hideHeader && isAuthenticated && role !== null && !isTeacher && shouldShowStudentRail(pathname);
  const showTeacherRail = !hideHeader && isAuthenticated && isTeacher && shouldShowTeacherRail(pathname);
  const showSideRail = showStudentRail || showTeacherRail;
  const canOpenMobileDrawer = !hideHeader && isAuthenticated && role !== null;
  const mobileDrawerOpen = canOpenMobileDrawer && mobileDrawerOpenOn === pathname;
  const closeMobileDrawer = React.useCallback(() => setMobileDrawerOpenOn(null), []);
  const toggleMobileDrawer = React.useCallback(
    () => setMobileDrawerOpenOn((prev) => (prev === pathname ? null : pathname)),
    [pathname]
  );
  const mobileDrawerValue = React.useMemo(
    () => ({ canOpen: canOpenMobileDrawer, isOpen: mobileDrawerOpen, toggle: toggleMobileDrawer }),
    [canOpenMobileDrawer, mobileDrawerOpen, toggleMobileDrawer]
  );
  const openSearch = React.useCallback(() => setSearchOpenOn(pathname), [pathname]);
  const handleSearchOpenChange = React.useCallback(
    (next: boolean) => setSearchOpenOn(next ? pathname : null),
    [pathname]
  );

  return (
    <div className={`flex min-h-screen flex-col bg-default ${bottomInsetClass}`}>
      {/* Header — her zaman sabit, scroll yönüne göre gizlenmez */}
      {!hideHeader && (
      <nav
        // Robotik tema (2026-10-19): metal cam çubuk + alt neon çizgi (bkz. robotic.module.css .siteBar).
        // Sınıf ve ders sayfalarında mobilde (< lg) kendi kompakt ← Geri + Başlık barı gösterilir.
        className={`fixed top-0 left-0 right-0 z-50 h-14 sm:h-[4.5rem] ${hideMobileGlobalHeader ? 'hidden lg:block' : ''} ${roboticFontVars} ${r.siteBar}`}
      >
        <div className="max-w-7xl mx-auto h-full flex items-center justify-between gap-2 px-2.5 sm:px-6 lg:px-5 xl:px-8">
          
          {/* Sol: Mobilde yan menü butonu + Logo ve Site Adı + masaüstü menü */}
          <div className="flex min-w-0 items-center gap-1.5 sm:gap-3 lg:gap-3 xl:gap-5">
            {canOpenMobileDrawer && (
              <button
                type="button"
                onClick={() => setMobileDrawerOpenOn((prev) => (prev === pathname ? null : pathname))}
                aria-expanded={mobileDrawerOpen}
                aria-controls="mobile-sidebar-drawer"
                aria-label="Yan menüyü aç"
                className={`flex lg:!hidden w-9 h-9 shrink-0 active:scale-95 ${r.iconBtn}`}
              >
                <Menu className="h-[18px] w-[18px]" aria-hidden="true" />
              </button>
            )}
            <Link href="/" className="flex shrink-0 items-center gap-2 sm:gap-2.5 group active:scale-[0.98] transition-transform">
              {/* Logo */}
              {/* Gerçek Ders Takip logosu (favicon/PWA ikonuyla aynı), neon çerçeveli yuvarlak çipte. */}
              <div className={`w-9 h-9 sm:w-11 sm:h-11 !rounded-full p-0.5 ${r.brandChip}`} aria-label="Ders Takip anasayfa">
                <Image src={logoIcon} alt="" width={40} height={40} priority className="h-full w-full rounded-full" />
              </div>
              
              {/* Site Adı */}
              {/* 2026-10-21: giriş/tema/araçlar menüye taşındı, mobilde de site adı görünür (yalnız <340px gizli). */}
              <div className={`flex items-baseline gap-0.5 whitespace-nowrap ${r.brandText}`}>
                <span className={`text-[15px] sm:text-xl ${r.brandName}`}>
                  Ders Takip
                </span>
                <span className={`hidden sm:inline text-xs sm:text-sm ${r.brandTld}`}>
                  .net
                </span>
              </div>
            </Link>
            {!showSideRail && <DesktopNav items={navItems} />}
          </div>

          {/* Sağ Menü — shrink-0 ile hiçbir ekran genişliğinde sağdan kırpılmaz */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5 lg:gap-2 xl:gap-2.5">
            {/* 1024–1279px'te ve mobilde seri gizli (mobilde sol menü çekmecesinde, masaüstünde sol panelde/İlerlemem'de görünüyor). */}
            {/* Öğretmen soru çözmüyor: seri sayacı yalnız öğrenci/admin'de (rol yüklenmeden öğretmene flash etmesin). */}
            {isAuthenticated && streak != null && role !== null && !isTeacher && (
              <div className={`${showStudentRail ? 'hidden' : 'hidden xl:flex'} items-center gap-1.5 px-2.5 sm:px-3 h-9 sm:h-10 whitespace-nowrap ${r.metalChip}`} title={`${streak} günlük seri`}>
                <span className="text-base leading-none">🔥</span>
                <div className="leading-none">
                  <span className={`text-orange-500 text-sm sm:text-[15px] ${r.statValue}`}>{streak}</span>
                  <span className="hidden sm:inline text-muted-foreground text-xs ml-1">gün</span>
                </div>
              </div>
            )}

            {realRole === 'admin' && realUser && <ViewAsMenu userId={realUser.id} viewAs={viewAs} />}

            <GlobalSearch
              gradeSlug={gradeSlug}
              triggerClassName={canOpenMobileDrawer ? 'hidden lg:flex' : undefined}
              open={searchOpenOn === pathname}
              onOpenChange={handleSearchOpenChange}
            />

            <NotificationBell />

            {/* Mobilde tema menünün içinde (yer dar); masaüstünde ayrı düğme. */}
            <ThemeToggle className="hidden lg:flex" />

            {!isAuthenticated && (
              <>
                <Link
                  href="/login"
                  className={`inline-flex items-center justify-center h-9 sm:h-auto px-2.5 sm:px-3.5 sm:py-2 rounded-xl text-[11px] sm:text-sm font-bold whitespace-nowrap active:scale-[0.98] ${r.btnGhost} ${r.btnText}`}
                >
                  <span className="sm:hidden">Giriş</span>
                  <span className="hidden sm:inline">Giriş Yap</span>
                </Link>
                <Link
                  href="/register"
                  className={`inline-flex items-center justify-center h-9 sm:h-auto px-2.5 sm:px-4 sm:py-2 rounded-xl text-[11px] sm:text-sm font-bold whitespace-nowrap active:scale-[0.98] ${r.btnNeon} ${r.btnText}`}
                >
                  <span className="sm:hidden">Kayıt</span>
                  <span className="hidden sm:inline">Kayıt Ol</span>
                </Link>
              </>
            )}

            <HeaderMenu
              isAuthenticated={isAuthenticated}
              displayName={displayName || user?.email?.split('@')[0] || null}
              isAdmin={isAdmin}
              isTeacher={isTeacher}
              onSignOut={signOut}
            />
          </div>
        </div>
      </nav>
      )}

      {/* Masaüstü öğrenci / öğretmen sol paneli */}
      {showStudentRail && <StudentSidebarRail />}
      {showTeacherRail && <TeacherSidebarRail />}

      {/* Ana İçerik */}
      <main className={`flex flex-1 flex-col [&>*]:w-full ${hideHeader ? '' : hideMobileGlobalHeader ? 'pt-0 lg:pt-[4.5rem]' : 'pt-14 sm:pt-[4.5rem]'} ${showSideRail ? 'lg:pl-[256px]' : ''}`}>
        {!hideHeader && <AndroidUpdateBanner />}
        {!hideHeader && <ProfilePromptBanner />}
        {!hideHeader && <MemberPromptModal />}
        <MobileDrawerProvider value={mobileDrawerValue}>
          {children}
        </MobileDrawerProvider>
      </main>

      {!hideFooter && (
        <div className={showSideRail ? 'lg:pl-[256px]' : ''}>
          <LegalFooter />
        </div>
      )}
      {showTabBar && <MobileTabBar items={navItems} />}
      {canOpenMobileDrawer && !isTeacher && (
        <StudentSidebarDrawer open={mobileDrawerOpen} onClose={closeMobileDrawer} onOpenSearch={openSearch} />
      )}
      {canOpenMobileDrawer && isTeacher && (
        <TeacherSidebarDrawer open={mobileDrawerOpen} onClose={closeMobileDrawer} onOpenSearch={openSearch} />
      )}
    </div>
  );
}
