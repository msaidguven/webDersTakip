'use client';

// İlerlemem (eski "Panel", yol haritası 4 — 2026-09-28 onaylı taslak:
// https://claude.ai/artifact/KY9tfyz86FfaSnktevr5d3). Anasayfa "Bugün"ü (şimdi ne yapayım)
// yanıtlar; burası "nasıl gidiyorum, nerede eksiğim". Anasayfadaki kutular (günlük hedef,
// bugünkü görev) burada TEKRAR ETMEZ.
//
// Sıra (2026-10-12, Sınav Hazırlık projesindeki tasarımdan — taslak https://claude.ai/artifact/BhprJ2kq1N4gouA6tRTmkH):
// Son 7 gün çizelgesi (2026-10-20, "bu hafta önceliğin"in yerine) |
// ders raporları (her ders /ilerlemem/[ders]: ünite başarı grafiği, zorlandığın konular, tüm konular) →
// rozetler → sıralama / çizelge; günlük hedef seçimi başlıkta. Son 7 gün özet kartı, yarım testler ve
// "Tüm testlerim" kısayolu 2026-11-17'de kaldırıldı (sayfa kalabalıktı; konu/ünite raporu yeterli). Her bölüm kendi verisini SWR ile çeker;
// aynı veriyi kullananlar önbelleği paylaşır (konu ustalığı: öncelikler + ders listesi + özet).
import { useEffect } from 'react';
import Link from "@/app/src/components/AppLink";
import { useSWRConfig } from 'swr';
import { ArrowRight, BookMarked, Trophy, CalendarDays } from 'lucide-react';
import { useAuth } from '../src/context/AuthContext';
import { useProfileRole } from '../src/hooks/useIsAdmin';
import { useMyProfileBasics } from '../src/hooks/useMyGradeSlug';
import { onQuizModalClosed } from '../src/lib/panelRefreshBridge';
import { AuthPrompt } from '../src/components/AuthPrompt';
import { WeeklyChart } from '../src/components/progress/WeeklyChart';
import { WeeklyStudyPlanCard } from '../src/components/progress/WeeklyStudyPlanCard';
import { LessonList } from '../src/components/progress/LessonList';
import { Badges } from '../src/components/progress/Badges';
import { DailyGoalPicker } from '../src/components/progress/DailyGoalPicker';
import { roboticFontVars } from '../src/components/robotic/fonts';
import r from '../src/components/robotic/robotic.module.css';

// Görünüm: "robotik kontrol paneli" teması (2026-10-19, ders raporu/anasayfa ile aynı; bkz. robotic).

// Test penceresi (bu rotadaki @modal) kapanınca tazelenecek bölüm verileri.
const PROGRESS_KEYS = new Set(['progress-daily-activity', 'topic-mastery', 'topic-content-progress', 'review-due', 'monthly-activity']);

const SHORTCUTS = [
  { href: '/ilerlemem/defterim', label: 'Soru Defterim', hint: 'Yapamadıkların ve favori soruların', Icon: BookMarked },
  { href: '/ilerlemem/siralama', label: 'Haftalık sıralama', hint: 'Bu hafta kim önde?', Icon: Trophy },
  { href: '/ders-takip-cizelgesi', label: 'Ders takip çizelgesi', hint: 'Ay ay doğru ve yanlışların', Icon: CalendarDays },
];

export default function IlerlememPage() {
  const { user, loading } = useAuth();
  const role = useProfileRole();
  const isTeacher = role === 'teacher';
  const roleLoading = !!user && role === null;
  const profile = useMyProfileBasics();
  const { mutate } = useSWRConfig();

  useEffect(
    () => onQuizModalClosed(() => void mutate((key) => Array.isArray(key) && PROGRESS_KEYS.has(key[0]))),
    [mutate]
  );

  const meta = profile?.gradeName ?? null;

  return (
    <div className={`${roboticFontVars} ${r.root}`}>
      <main className="mx-auto flex w-full max-w-7xl flex-col gap-5 px-4 pb-12 pt-4 sm:gap-8 sm:px-6 sm:pb-20 sm:pt-12 lg:px-8">
        <header className={`flex flex-col gap-4 p-4 sm:flex-row sm:items-end sm:justify-between sm:gap-5 sm:p-7 ${r.panel} ${r.hero}`}>
          <span className={r.scan} aria-hidden="true" />
          <div className="flex flex-col gap-1.5 sm:gap-2">
            {user && !isTeacher && meta && (
              <span className={`inline-flex w-fit items-center gap-2 ${r.label}`}>
                <i className={r.led} aria-hidden="true" />
                {meta}
              </span>
            )}
            <h1 className={`text-2xl font-extrabold leading-tight sm:text-4xl ${r.chrome}`}>
              İlerlemem
            </h1>
            {user && !isTeacher && <p className="text-sm text-muted-foreground sm:text-base">Nerede olduğunu gör, bir sonraki adımını seç.</p>}
          </div>
          {user && !roleLoading && !isTeacher && <DailyGoalPicker />}
        </header>

        {loading || roleLoading ? (
          <div className="h-64 animate-pulse rounded-2xl bg-surface-elevated" />
        ) : !user ? (
          <AuthPrompt message="Son 7 gününü, serini ve hangi konularda zorlandığını görmek için giriş yap." />
        ) : isTeacher ? (
          <section className={`flex flex-col items-start gap-4 p-6 sm:p-8 ${r.panel}`}>
            <p className="text-base font-bold text-default">İlerlemem sayfası öğrenciler içindir</p>
            <p className="max-w-[58ch] text-sm leading-relaxed text-muted-foreground">
              Öğretmen hesabınla yazılı kağıdı hazırlayabilir, açık uçlu soruları seçebilir ve ders içeriklerini inceleyebilirsin.
            </p>
            <Link
              href="/ogretmen/yazili"
              className={`inline-flex min-h-11 items-center gap-2 rounded-xl px-5 text-sm font-bold text-white ${r.btnNeon} ${r.btnText}`}
            >
              Öğretmen paneline git
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </section>
        ) : (
          <>
            <WeeklyStudyPlanCard />

            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-2">
              <WeeklyChart />
              <div id="derslerim" className="scroll-mt-24">
                <LessonList />
              </div>
            </div>

            <Badges />

            <nav aria-label="Diğer sayfalar" className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {SHORTCUTS.map(({ href, label, hint, Icon }) => (
                <Link
                  key={href}
                  href={href}
                  className={`group flex items-center gap-4 rounded-2xl p-4 hover:-translate-y-0.5 ${r.item}`}
                >
                  <span className={`h-10 w-10 shrink-0 ${r.chipBox}`}>
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="flex min-w-0 flex-1 flex-col">
                    <span className="font-semibold text-default">{label}</span>
                    <span className="text-sm text-muted-foreground">{hint}</span>
                  </span>
                  <ArrowRight className={`h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1 ${r.accent}`} aria-hidden="true" />
                </Link>
              ))}
            </nav>
          </>
        )}
      </main>
    </div>
  );
}
