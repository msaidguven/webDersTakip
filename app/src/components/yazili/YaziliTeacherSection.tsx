'use client';

// Yazılı sayfasının "Öğretmenler için" bölümü (2026-10-25): MEB senaryo tablosu ve
// "Yazılı hazırla" öğrenciye değil öğretmene hitap ediyor — sayfanın sonunda kapalı durur, admin ya da
// öğretmen için kendiliğinden açılır. İçerik sunucuda çizilir (ISR), açık/kapalı yalnız istemcide.
import { useEffect, useRef, type ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';
import { useAuth } from '@/app/src/context/AuthContext';
import { useProfileRole } from '@/app/src/hooks/useIsAdmin';
import r from '@/app/src/components/robotic/robotic.module.css';

// Admin ya da öğretmen mi (viewAs önizlemesi dahil)?
export function useIsTeacherOrAdmin(): boolean {
  const role = useProfileRole();
  return role === 'admin' || role === 'teacher';
}

export function YaziliTeacherSection({ children }: { children: ReactNode }) {
  const role = useProfileRole();
  const isTeacher = role === 'admin' || role === 'teacher';
  const ref = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    if (isTeacher && ref.current) ref.current.open = true;
  }, [isTeacher]);
  // Yan menüdeki "Öğretmen misiniz?" bağlantısı (#ogretmenler-icin) bölümü açar.
  useEffect(() => {
    const openFromHash = () => {
      if (window.location.hash === '#ogretmenler-icin' && ref.current) ref.current.open = true;
    };
    openFromHash();
    window.addEventListener('hashchange', openFromHash);
    return () => window.removeEventListener('hashchange', openFromHash);
  }, []);

  if (role === 'student') return null;

  return (
    <details ref={ref} id="ogretmenler-icin" className={`group p-5 sm:p-6 ${r.panel}`}>
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 [&::-webkit-details-marker]:hidden">
        <span>
          <span className={`block ${r.label}`}>Öğretmenler için</span>
          <span className={`mt-1 block text-lg font-bold uppercase text-default ${r.display}`}>Kapsam, kağıtlar ve yazılı hazırlama</span>
        </span>
        <ChevronDown className={`h-5 w-5 shrink-0 transition-transform group-open:rotate-180 ${r.accent}`} aria-hidden="true" />
      </summary>
      <div className="mt-5 flex flex-col gap-6">{children}</div>
    </details>
  );
}

// Giriş yapmış öğretmen/admin'e ve giriş yapmış öğrenciye "Öğretmen misiniz?" promosyon kutusunu gizler.
export function HideForTeacher({ children }: { children: ReactNode }) {
  const role = useProfileRole();
  if (role === 'admin' || role === 'teacher' || role === 'student') return null;
  return <>{children}</>;
}

// Giriş yapmış öğrenciye öğretmen yönlendirme kartlarını gizler.
export function HideForStudent({ children }: { children: ReactNode }) {
  const role = useProfileRole();
  if (role === 'student') return null;
  return <>{children}</>;
}

// Giriş yapmış tüm kullanıcılara (öğrenci, öğretmen, admin) SEO/tanıtım bloklarını gizler; misafir ve arama motorları görür.
export function HideForAuthenticated({ children }: { children: ReactNode }) {
  const { isAuthenticated } = useAuth();
  if (isAuthenticated) return null;
  return <>{children}</>;
}

// Ders yazılıları sayfası (/yazili-sorulari/[sinif]/[ders]) başlığı:
// öğrenci/misafir için mevcut SEO metni korunur, öğretmen görünümünde öğretmen dili gösterilir.
export function YaziliLessonHeading({ id }: { id: string }) {
  const role = useProfileRole();
  const isTeacher = role === 'teacher';
  return (
    <h2 id={id} className="text-base font-bold text-default">
      {isTeacher ? 'Yazılı dönemleri' : 'Hangi yazılıya çalışacaksın?'}
    </h2>
  );
}

// Ders yazılıları sayfası iki sütunlu düzeni:
// - Öğretmende branş dışı "diğer dersler" sütunu hem masaüstünde hem mobilde tamamen gizlenir.
// - Öğrenci/misafirde "diğer dersler" yalnız masaüstü sidebar'ında görünür; mobilde sadece ilgili dersin yazılıları kalır.
export function YaziliLessonGrid({
  main,
  sidebar,
}: {
  main: ReactNode;
  sidebar: ReactNode | null;
}) {
  const role = useProfileRole();
  const showSidebar = Boolean(sidebar) && role !== 'teacher';
  return (
    <div
      className={`mt-5 grid grid-cols-1 items-start gap-6 sm:mt-8 lg:mt-10 lg:gap-x-8 ${showSidebar ? 'lg:grid-cols-[minmax(0,1fr)_350px]' : ''}`}
    >
      <div className="flex min-w-0 flex-col gap-6 sm:gap-8">{main}</div>
      {showSidebar && (
        <aside className="hidden flex-col gap-4 lg:sticky lg:top-24 lg:flex" aria-label="Diğer dersler">
          {sidebar}
        </aside>
      )}
    </div>
  );
}

// /yazili-sorulari dizin sayfasının üst başlığını öğretmen görünümünde öğretmen diline çevirir.
// Sunucu HTML'inde öğrenci/SEO içeriği (children) korunur.
export function YaziliIndexHeader({
  teacherHeader,
  children,
}: {
  teacherHeader: ReactNode;
  children: ReactNode;
}) {
  const role = useProfileRole();
  return <>{role === 'teacher' ? teacherHeader : children}</>;
}

// Yalnızca öğretmen görünümünde gizlenecek alanlar için (ör. branş dışı "sınıfın dersleri" sidebar kutusu).
export function HideForTeacherOnly({ children }: { children: ReactNode }) {
  const role = useProfileRole();
  if (role === 'teacher') return null;
  return <>{children}</>;
}

// Öğrenci/misafir için mevcut SEO metnini koruyup öğretmen görünümünde öğretmen metnini gösterir.
export function RoleAwareText({
  student,
  teacher,
}: {
  student: string;
  teacher: string;
}) {
  const role = useProfileRole();
  return <>{role === 'teacher' ? teacher : student}</>;
}
