'use client';

// Site geneli gezinme (2026-09-28): eskiden header'da hiç menü yoktu, öğrenci anasayfa dışında
// bir sayfadayken derslere/soru bankasına tek tıkla dönemiyordu. Masaüstünde header'da yazı
// linkleri, mobilde altta sabit sekme çubuğu. Her hedefin HER YERDE tek adı var
// (bilgi mimarisi kuralı): Anasayfa, Dersler, Soru Bankası, Yazılı Soruları, İlerlemem.
import Link from "@/app/src/components/AppLink";
import { BookOpen, ChartNoAxesColumn, ClipboardList, Home, Menu, PencilLine, Table2, UserRound, type LucideIcon } from 'lucide-react';
import { roboticFontVars } from './robotic/fonts';
import r from './robotic/robotic.module.css';

export interface NavItem {
  id: 'home' | 'lessons' | 'questions' | 'exams' | 'progress' | 'chart' | 'profile';
  label: string;
  /** Alt sekme çubuğunda yer dar: kısa etiket (erişilebilir ad yine tam etiket). */
  shortLabel?: string;
  href: string;
  icon: LucideIcon;
  active: boolean;
}

const GRADE_SEGMENT = /^\d+-sinif$/;

export function buildNavItems({
  pathname,
  isAuthenticated,
  isTeacher,
  gradeSlug,
}: {
  pathname: string;
  isAuthenticated: boolean;
  /** Öğretmen (2026-10-25): soru çözmüyor — Soru Bankası ve İlerlemem gösterilmez. */
  isTeacher: boolean;
  gradeSlug: string | null;
}): NavItem[] {
  const first = pathname.split('/').filter(Boolean)[0] ?? '';
  const items: NavItem[] = [
    { id: 'home', label: 'Anasayfa', href: '/', icon: Home, active: pathname === '/' },
    {
      id: 'lessons',
      label: 'Dersler',
      // Sınıf sayfası tüm dersleri ve konu anlatımlarını listeliyor (üstte sınıf sekmeleri var);
      // öğretmen tek bir sınıfa bağlı olmadığı için (ve ViewAs modunda adminin kendi sınıfına
      // savrulmaması için) anasayfadaki sınıf/ders seçiciye (/#dersler) gider.
      // Girişli öğrencide kendi sınıfına, sınıfı bilinmiyorsa /5-sinif, misafirde /#dersler.
      href: isTeacher ? '/#dersler' : gradeSlug ? `/${gradeSlug}` : isAuthenticated ? '/5-sinif' : '/#dersler',
      icon: BookOpen,
      active: GRADE_SEGMENT.test(first) || first === 'ders',
    },
    {
      id: 'questions',
      label: 'Soru Bankası',
      href: gradeSlug ? `/soru-bankasi/${gradeSlug}` : '/soru-bankasi',
      icon: PencilLine,
      active: first === 'soru-bankasi',
    },
    // Yazılı soruları (2026-10-21): sınıf bilinse de dizin — yazılılar sınıf/ders kırılımıyla orada.
    { id: 'exams', label: 'Yazılı Soruları', shortLabel: 'Yazılı', href: '/yazili-sorulari', icon: ClipboardList, active: first === 'yazili-sorulari' },
  ];
  // Ders takip çizelgesi: girişli kullanıcıda sağ tarafta İlerlemem + seri + bildirim + profil/rol
  // yer aldığı için masaüstü barını taşırıp sağdaki profil ikonunu ekran dışına itmesin diye yalnız
  // misafir görünümünde 2xl genişlikte gösterilir (girişlide zaten sağdaki hesap/araçlar menüsündedir).
  if (!isAuthenticated) {
    items.push({
      id: 'chart',
      label: 'Ders Takip Çizelgesi',
      href: '/ders-takip-cizelgesi',
      icon: Table2,
      active: pathname.startsWith('/ders-takip-cizelgesi'),
    });
  }
  if (isAuthenticated && !isTeacher) {
    items.push({ id: 'progress', label: 'İlerlemem', href: '/ilerlemem', icon: ChartNoAxesColumn, active: first === 'ilerlemem' });
  }
  if (isAuthenticated) {
    items.push({ id: 'profile', label: 'Profil', href: '/profil', icon: UserRound, active: first === 'profil' });
  }
  // Öğretmen ve girişli öğrenci (2026-12-27): girişli öğrenci konuya da teste de Dersler
  // üzerinden tek kapıdan girer; mobilde/menüde Dersler + Soru Bankası ikilemi kaldırıldı.
  return isTeacher || isAuthenticated ? items.filter((item) => item.id !== 'questions') : items;
}

export function DesktopNav({ items }: { items: NavItem[] }) {
  return (
    <ul className="hidden items-center gap-1 lg:flex">
      {items.filter((item) => item.id !== 'profile').map((item) => (
        // Uzun etiket (çizelge) header'ı sıkıştırmasın diye yalnız çok geniş ekranda (Yazılı Soruları
        // eklenince 1280px'te girişli header taşıyordu, 2026-10-21).
        <li key={item.id} className={item.id === 'chart' ? 'hidden 2xl:block' : undefined}>
          <Link
            href={item.href}
            aria-current={item.active ? 'page' : undefined}
            className={`${r.navLink} ${item.active ? r.navActive : ''}`}
          >
            {item.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function MobileTabBar({
  items,
  onOpenMenu,
  menuOpen = false,
}: {
  items: NavItem[];
  onOpenMenu?: () => void;
  menuOpen?: boolean;
}) {
  return (
    <nav
      aria-label="Ana menü"
      className={`fixed inset-x-0 bottom-0 z-40 pb-[env(safe-area-inset-bottom)] lg:hidden ${roboticFontVars} ${r.tabBar}`}
    >
      <ul className="mx-auto flex max-w-lg px-1">
        {items.filter((item) => item.id !== 'chart').map(({ id, label, shortLabel, href, icon: Icon, active }) => (
          <li key={id} className="flex-1 min-w-0">
            <Link
              href={href}
              aria-current={active ? 'page' : undefined}
              aria-label={shortLabel ? label : undefined}
              className={`flex h-[60px] flex-col items-center justify-center gap-1 text-[11px] font-bold transition-all active:scale-95 select-none ${r.tabItem} ${active ? r.tabItemActive : ''}`}
            >
              <span className={`flex h-7 w-11 items-center justify-center ${r.tabPill}`}>
                <Icon className="h-[19px] w-[19px]" aria-hidden="true" strokeWidth={active ? 2.4 : 1.9} />
              </span>
              <span className="truncate max-w-full px-0.5 leading-none">{shortLabel ?? label}</span>
            </Link>
          </li>
        ))}
        {onOpenMenu && (
          <li className="flex-1 min-w-0">
            <button
              type="button"
              onClick={onOpenMenu}
              aria-expanded={menuOpen}
              aria-controls="mobile-sidebar-drawer"
              aria-label="Yan menüyü aç"
              className={`flex h-[60px] w-full flex-col items-center justify-center gap-1 text-[11px] font-bold transition-all active:scale-95 select-none ${r.tabItem} ${menuOpen ? r.tabItemActive : ''}`}
            >
              <span className={`flex h-7 w-11 items-center justify-center ${r.tabPill}`}>
                <Menu className="h-[19px] w-[19px]" aria-hidden="true" strokeWidth={menuOpen ? 2.4 : 1.9} />
              </span>
              <span className="truncate max-w-full px-0.5 leading-none">Menü</span>
            </button>
          </li>
        )}
      </ul>
    </nav>
  );
}
