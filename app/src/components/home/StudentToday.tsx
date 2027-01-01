'use client';

// Girişli öğrencinin anasayfası "Bugün" (yol haritası 3a, 2026-09-27): "Şimdi ne yapmalıyım?"
// sorusunu tek bir görevle yanıtlar. Derin analiz (ustalık haritası, geçmiş, günlük hedef takvimi,
// konu ilerlemesi) BURADA DEĞİL, "İlerlemem" sayfasında.
// Düzen: karşılama kartı + hızlı erişim (Soru Bankası, Tekrar, Sıralama); altta Derslerim, Okulda bu
// hafta ve Günün sorusu (sol), sağda görev kartı ve yaklaşan yazılılar. Mobilde Derslerim yatay
// şerit olarak görev kartının hemen altında yer alır. Yarım soru bankası testi ("Kaldığın yerden devam et") sayfa değiştirmeden oynatıcıda açılır
// (useQuizTestLauncher); sıralı testler kendi sayfasına gider.
import { useEffect, useMemo, useRef, useState, type MouseEvent, type ReactNode } from 'react';
import Link from "@/app/src/components/AppLink";
import { useRouter } from 'next/navigation';
import useSWR, { useSWRConfig } from 'swr';
import { Award, CalendarDays, Check, CheckCircle2, ChevronDown, ChevronRight, Loader2, PieChart, RotateCcw, Shuffle, Sun, Trophy } from 'lucide-react';
import { useAuth } from '@/app/src/context/AuthContext';
import { useStudentToday, type StudentToday as StudentTodayData, type TodayTask } from '@/app/src/hooks/useStudentToday';
import { useQuizTestLauncher } from '@/app/src/hooks/useQuizTestLauncher';
import { RANDOM_MIX_LIMIT, useRandomMixLauncher, type RandomMixLesson } from '@/app/src/hooks/useRandomMixLauncher';
import { useMyGradeSlug } from '@/app/src/hooks/useMyGradeSlug';
import { useTopicMastery } from '@/app/src/hooks/useTopicMastery';
import { getMonthlyLeaderboard, getWeeklyLeaderboard, type LeaderboardEntry } from '@/app/src/lib/leaderboard';
import { Row as LeaderboardRow } from '@/app/src/components/LeaderboardCard';
import lbStyles from '@/app/src/components/Leaderboard.module.css';
import type { DailyQuestionSet, ThisWeekTopicItem } from '@/app/src/lib/homeHighlights';
import type { HomeLessonCard } from '@/app/src/lib/homeStats';
import { DailyQuestionFullScreen, useDailyQuestionStatus } from './DailyQuestionCard';
import { SchoolThisWeekCard } from './HomeHighlightCards';
import { SubjectIcon } from './SubjectIcon';
import { BottomSheet } from '../ui/BottomSheet';
import { PushReminderOptIn } from './PushReminderOptIn';
import { StudentFeedbackCard } from './StudentFeedbackCard';
import r from '../robotic/robotic.module.css';

// Bildirim izni kartı bu seriden itibaren gösterilir: ilk gün bir "izin ver" kartı kalabalık yapıyor.
const PUSH_OPT_IN_MIN_STREAK = 3;

const STUDY_QUOTES = [
  'Her gün çözdüğün birkaç soru, sınav haftasında sana büyük bir rahatlık kazandırır.',
  'Anlamadığın bir soru eksiklik değil, öğreneceğin yeni bir bilgidir.',
  'Küçük adımlar düzenli atıldığında en zor konular bile kolaylaşır.',
  'Bugünkü kısa tekrarın, yarınki başarının en sağlam temelidir.',
  'Hızdan önce anlamaya odaklan; doğru çözümler kendiliğinden gelir.',
];

const DONUT_COLORS = ['#0891B2', '#3B5BFD', '#10B981', '#F59E0B', '#EC4899', '#8B5CF6', '#F97316', '#14B8A6'];

function getDailyQuote(): string {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 0);
  const dayOfYear = Math.floor((now.getTime() - start.getTime()) / 86_400_000);
  return STUDY_QUOTES[dayOfYear % STUDY_QUOTES.length];
}

function SolvedDistributionDonut({ gradeSlug }: { gradeSlug: string | null }) {
  const { data: mastery, isLoading } = useTopicMastery();

  const segments = useMemo(() => {
    if (!mastery) return [];
    return mastery.lessons
      .map((l) => ({
        id: l.id,
        name: l.name,
        solved: l.topics.reduce((sum, t) => sum + t.solved, 0),
      }))
      .filter((s) => s.solved > 0)
      .sort((a, b) => b.solved - a.solved)
      .map((s, idx) => ({ ...s, color: DONUT_COLORS[idx % DONUT_COLORS.length] }));
  }, [mastery]);

  const totalSolved = useMemo(() => segments.reduce((sum, s) => sum + s.solved, 0), [segments]);
  const radius = 58;
  const strokeWidth = 20;
  const circumference = 2 * Math.PI * radius;

  const chartArcs = useMemo(() => {
    if (totalSolved <= 0) return [];
    const arcs: { id: number; color: string; segLength: number; dashOffset: number }[] = [];
    let offset = 0;
    for (const seg of segments) {
      const segLength = (seg.solved / totalSolved) * circumference;
      arcs.push({ id: seg.id, color: seg.color, segLength, dashOffset: -offset });
      offset += segLength;
    }
    return arcs;
  }, [segments, totalSolved, circumference]);

  return (
    <section className={`${card} flex flex-col gap-3 p-4`}>
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <PieChart className={`h-4 w-4 shrink-0 ${r.accent}`} aria-hidden="true" />
          <h2 className={`text-sm font-extrabold ${r.ink}`}>Ders Dağılımın</h2>
        </div>
        <span className="text-[11px] font-medium text-muted-foreground">Çözülen sorular</span>
      </div>

      {isLoading ? (
        <div className="flex flex-col items-center gap-4 py-4">
          <div className="h-36 w-36 animate-pulse rounded-full bg-surface-elevated" />
          <div className="h-4 w-32 animate-pulse rounded bg-surface-elevated" />
        </div>
      ) : totalSolved === 0 ? (
        <div className="flex flex-col items-center justify-center gap-3 py-6 text-center">
          <div className="relative flex h-36 w-36 items-center justify-center">
            <svg viewBox="0 0 156 156" className="h-full w-full" aria-hidden="true">
              <circle
                cx="78"
                cy="78"
                r={radius}
                fill="none"
                stroke="var(--track)"
                strokeWidth={strokeWidth}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className={`text-2xl font-extrabold tabular-nums ${r.statValue}`}>0</span>
              <span className="text-[11px] font-semibold text-muted-foreground">Soru</span>
            </div>
          </div>
          <p className="max-w-[20ch] text-xs text-muted-foreground">
            İlk testini çözdüğünde ders dağılımın burada görünür.
          </p>
          {gradeSlug && (
            <Link
              href={`/${gradeSlug}`}
              className={`inline-flex items-center gap-1 text-xs font-bold hover:underline ${r.accent}`}
            >
              Derslere git →
            </Link>
          )}
        </div>
      ) : (
        <>
          <div className="relative mx-auto flex h-40 w-40 items-center justify-center">
            <svg viewBox="0 0 156 156" className="h-full w-full -rotate-90" role="img" aria-label={`Toplam ${totalSolved} çözülen soru dağılımı`}>
              <circle
                cx="78"
                cy="78"
                r={radius}
                fill="none"
                stroke="var(--track)"
                strokeWidth={strokeWidth}
              />
              {chartArcs.map((arc) => (
                <circle
                  key={arc.id}
                  cx="78"
                  cy="78"
                  r={radius}
                  fill="none"
                  stroke={arc.color}
                  strokeWidth={strokeWidth}
                  strokeDasharray={`${Math.max(arc.segLength - (chartArcs.length > 1 ? 2 : 0), 1)} ${circumference}`}
                  strokeDashoffset={arc.dashOffset}
                />
              ))}
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="text-[11px] font-semibold text-muted-foreground">Toplam</span>
              <span className={`text-2xl font-extrabold leading-tight tabular-nums ${r.statValue} ${r.accent}`}>
                {totalSolved.toLocaleString('tr-TR')}
              </span>
              <span className="text-[11px] font-semibold text-muted-foreground">Soru</span>
            </div>
          </div>

          <ul className="space-y-1.5 border-t pt-3" style={{ borderColor: 'var(--edge)' }}>
            {segments.slice(0, 6).map((seg) => {
              const pct = Math.round((seg.solved / totalSolved) * 100);
              return (
                <li key={seg.id} className="flex items-center justify-between gap-2 text-xs">
                  <span className="flex min-w-0 items-center gap-2">
                    <span
                      className="h-2.5 w-2.5 shrink-0 rounded-full"
                      style={{ backgroundColor: seg.color }}
                      aria-hidden="true"
                    />
                    <span className={`truncate font-semibold ${r.ink}`}>{seg.name}</span>
                  </span>
                  <span className="shrink-0 tabular-nums font-bold text-muted-foreground">
                    {seg.solved} <span className="font-medium opacity-75">(%{pct})</span>
                  </span>
                </li>
              );
            })}
          </ul>
        </>
      )}
    </section>
  );
}

type TaskCopy = { title: string; detail: string; cta: string; href: string; endpoint?: string; progress?: { done: number; total: number }; done?: boolean };

// Yarım testi açan bağlantıların ortak durumu: hangi bağlantı tıklandı, yükleniyor mu, hata var mı.
type Resume = {
  onClick: (key: string, endpoint: string | undefined, href: string) => (e: MouseEvent<HTMLAnchorElement>) => void;
  busyKey: string | null;
  errorKey: string | null;
  error: string | null;
};

const RESUME_TASK_KEY = 'task';

function taskCopy(task: TodayTask, data: StudentTodayData): TaskCopy {
  switch (task.kind) {
    case 'resume':
      return { title: 'Yarım kalan testini bitir', detail: task.title, cta: 'Kaldığın yerden devam et', href: task.href, endpoint: task.endpoint, progress: { done: task.answered, total: task.total } };
    case 'srs':
      return { title: `${task.count} soruyu tekrar etme zamanı`, detail: 'Daha önce yanlış yaptığın ya da unutmaya başladığın sorular.', cta: 'Tekrara başla', href: task.href };
    case 'weak':
      return { title: 'Zorlandığın bir konu var', detail: `${task.topicTitle} · ${task.lessonName}`, cta: 'Bu konudan soru çöz', href: task.href };
    case 'goal':
      return {
        title: data.dailyProgress > 0 ? `Bugünkü hedefine ${task.remaining} soru kaldı` : `Bugün ${data.dailyGoal} soru çöz`,
        detail: 'Kısa bir test çöz, serini koru.',
        cta: data.dailyProgress > 0 ? 'Devam et' : 'Hadi başla',
        href: task.href,
        progress: { done: data.dailyProgress, total: data.dailyGoal },
      };
    case 'done':
      return {
        title: 'Bugünkü hedefini tamamladın',
        detail: 'Aferin! Yarın yine gel, serin büyüsün.',
        cta: 'Günün sorusunu çöz',
        href: '#gunun-sorusu-bolumu',
        progress: { done: data.dailyGoal, total: data.dailyGoal },
        done: true,
      };
  }
}

function streakLine(data: StudentTodayData): string {
  // Bugün en az 1 soru çözüldüyse seri zaten güvende (bkz. getCurrentStreak).
  if (data.streak === 0) return 'Bugün bir soru çöz, serin başlasın.';
  if (data.dailyProgress > 0) return `${data.streak} günlük serin sürüyor.`;
  return `${data.streak} günlük serin var. Bugün de çöz, bozulmasın.`;
}

function Skeleton() {
  return (
    <section aria-busy="true" aria-label="Bugünkü özetin yükleniyor" className="flex flex-col gap-6">
      <div className="h-32 animate-pulse rounded-[24px] bg-surface-elevated" />
      <div className="h-96 animate-pulse rounded-[24px] bg-surface-elevated" />
    </section>
  );
}

// Görünüm: "robotik kontrol paneli" teması (2026-10-19, misafir anasayfası ve ders raporuyla aynı; bkz.
// ../robotic). Kök tema sınıfı HomeClient'ta.
function MiniLeaderboards() {
  const { user, supabase } = useAuth();
  const { data: weekly } = useSWR<LeaderboardEntry[]>(
    user ? ['mini-weekly-lb', user.id] : null,
    () => getWeeklyLeaderboard(supabase),
    { revalidateOnFocus: false, dedupingInterval: 60_000 }
  );
  const { data: monthly } = useSWR<LeaderboardEntry[]>(
    user ? ['mini-monthly-lb', user.id] : null,
    () => getMonthlyLeaderboard(supabase),
    { revalidateOnFocus: false, dedupingInterval: 60_000 }
  );

  const weeklyTop = (weekly ?? []).slice(0, 5);
  const monthlyTop = (monthly ?? []).slice(0, 3);
  const weeklyMax = weeklyTop[0]?.totalQuestions ?? 0;
  const monthlyMax = monthlyTop[0]?.totalQuestions ?? 0;

  return (
    <>
      {weeklyTop.length > 0 && (
        <section className={`${card} flex flex-col gap-2.5 p-4`}>
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <Trophy className={`h-4 w-4 shrink-0 ${r.accent}`} aria-hidden="true" />
              <h2 className={`text-sm font-extrabold ${r.ink}`}>Haftanın Çalışkanları</h2>
            </div>
            <Link href="/ilerlemem/siralama" className={`text-[11px] font-bold hover:underline ${r.accent}`}>
              Tümü →
            </Link>
          </div>
          <ol className={lbStyles.rows} aria-label="Haftanın çalışkanları">
            {weeklyTop.map((entry) => (
              <LeaderboardRow key={`w-${entry.rank}-${entry.displayName}`} entry={entry} max={weeklyMax} showRealMark={false} showPrivateHint />
            ))}
          </ol>
        </section>
      )}

      {monthlyTop.length > 0 && (
        <section className={`${card} flex flex-col gap-2.5 p-4`}>
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <Award className="h-4 w-4 shrink-0 text-amber-500" aria-hidden="true" />
              <h2 className={`text-sm font-extrabold ${r.ink}`}>Geçen Ayın Şampiyonları</h2>
            </div>
          </div>
          <ol className={lbStyles.rows} aria-label="Geçen ayın şampiyonları">
            {monthlyTop.map((entry) => (
              <LeaderboardRow key={`m-${entry.rank}-${entry.displayName}`} entry={entry} max={monthlyMax} showRealMark={false} showPrivateHint />
            ))}
          </ol>
        </section>
      )}
    </>
  );
}

const card = `rounded-[22px] ${r.panel}`;

function ProgressBar({ done, total }: { done: number; total: number }) {
  const pct = total > 0 ? Math.min(100, Math.round((done / total) * 100)) : 0;
  return (
    <div className="flex items-center gap-3">
      <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-zinc-200 dark:bg-surface-elevated" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label="İlerleme">
        <div className={r.fill} style={{ width: `${Math.max(pct, 3)}%` }} />
      </div>
      <span className="shrink-0 text-sm font-semibold text-default">
        {done} / {total} soru
      </span>
    </div>
  );
}

export interface StudentThisWeekData {
  gradeName: string;
  week: number;
  topics: ThisWeekTopicItem[];
}

export function StudentToday({
  dailyQuestion,
  dailyQuestionSet,
  thisWeek,
  thisWeekData,
  lessons = [],
  selectedGradeSlug = null,
}: {
  // Bölüm kartları (masaüstü görünümde; verilmeyen bölüm gösterilmez).
  dailyQuestion?: ReactNode;
  dailyQuestionSet?: DailyQuestionSet | null;
  thisWeek?: ReactNode;
  thisWeekData?: StudentThisWeekData | null;
  lessons?: HomeLessonCard[];
  selectedGradeSlug?: string | null;
}) {
  const router = useRouter();
  const { user } = useAuth();
  const { mutate: swrMutate } = useSWRConfig();
  const { data, mutate } = useStudentToday();
  const gradeSlug = useMyGradeSlug();
  const effectiveGradeSlug = gradeSlug ?? selectedGradeSlug;
  const refreshStats = () => {
    void mutate();
    if (user) void swrMutate(['topic-mastery', user.id]);
  };
  const { open: openTest, loading, error, conflict, player } = useQuizTestLauncher(refreshStats);
  const {
    open: openRandomMix,
    loading: randomLoading,
    error: randomError,
    caughtUpLesson: randomCaughtUpLesson,
    player: randomPlayer,
  } = useRandomMixLauncher(refreshStats);
  const [selectedRandomLesson, setSelectedRandomLesson] = useState<RandomMixLesson | null>(null);
  const [randomMenuOpen, setRandomMenuOpen] = useState(false);
  const randomMenuRef = useRef<HTMLDivElement | null>(null);
  const [active, setActive] = useState<{ key: string; href: string } | null>(null);
  const [openSheet, setOpenSheet] = useState<'daily' | 'week' | 'random-lesson' | null>(null);
  const dailyStatus = useDailyQuestionStatus(dailyQuestionSet ?? null);

  useEffect(() => {
    if (!randomMenuOpen) return;
    const onPointerDown = (e: Event) => {
      if (randomMenuRef.current && !randomMenuRef.current.contains(e.target as Node)) {
        setRandomMenuOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setRandomMenuOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [randomMenuOpen]);

  // Oturum bu arada başka yerde bitmişse API devam yerine çakışma döner; seçimi soru bankası sayfası sunar.
  useEffect(() => {
    if (conflict && active) router.push(active.href);
  }, [conflict, active, router]);

  if (!data) return <Skeleton />;

  const resume: Resume = {
    onClick: (key, endpoint, href) => (e) => {
      // Uç noktası olmayan (sıralı test) ya da değiştirici tuşlu tıklar normal bağlantı gibi davranır.
      if (!endpoint || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      setActive({ key, href });
      void openTest(endpoint, href);
    },
    busyKey: loading ? active?.key ?? null : null,
    errorKey: error ? active?.key ?? null : null,
    error,
  };

  const copy = taskCopy(data.tasks[0], data);
  const pct = copy.progress && copy.progress.total > 0 ? Math.min(100, Math.round((copy.progress.done / copy.progress.total) * 100)) : null;
  const hasThisWeekData = !!(thisWeekData && thisWeekData.topics.length > 0);
  const remainingToday = Math.max(0, data.dailyGoal - data.dailyProgress);
  const goalDoneToday = remainingToday === 0;
  const randomLabel = selectedRandomLesson
    ? `${selectedRandomLesson.name} (${RANDOM_MIX_LIMIT})`
    : `Karışık ${RANDOM_MIX_LIMIT} Soru`;
  const caughtUpMessage =
    randomCaughtUpLesson === false
      ? null
      : randomCaughtUpLesson
        ? `${randomCaughtUpLesson} dersindeki tüm soruları bitirdin!`
        : 'Önceki haftalardaki ve bu haftaki tüm soruları bitirdin!';
  const pickRandomLesson = (lesson: RandomMixLesson | null) => {
    setSelectedRandomLesson(lesson);
    setRandomMenuOpen(false);
    setOpenSheet(null);
  };

  const taskCard = (isMobile: boolean) => (
    <section aria-label="Bugünkü görev" className={`${card} ${isMobile ? r.hero : ''} flex flex-col gap-2.5 p-3.5 sm:p-5`}>
      <span className={`inline-flex w-fit items-center gap-2 ${r.label}`}><i className={r.led} aria-hidden="true" />Bugünkü görevin</span>
      <div className="flex flex-col gap-0.5">
        <h2 className="text-base font-extrabold leading-tight text-default sm:text-lg">{copy.title}</h2>
        <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">{copy.detail}</p>
      </div>
      {copy.progress && pct != null && <ProgressBar done={copy.progress.done} total={copy.progress.total} />}
      <div className="flex flex-wrap items-center gap-2">
        {isMobile && copy.done && dailyQuestionSet ? (
          <button
            type="button"
            onClick={() => setOpenSheet('daily')}
            className="inline-flex h-9 w-full items-center justify-center gap-1 rounded-[10px] bg-emerald-700 px-3.5 text-xs font-bold text-white transition duration-200 hover:bg-emerald-800 active:scale-[0.98]"
          >
            {copy.cta}
            <ChevronRight className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
          </button>
        ) : (
          <Link
            href={copy.href}
            onClick={resume.onClick(RESUME_TASK_KEY, copy.endpoint, copy.href)}
            aria-busy={resume.busyKey === RESUME_TASK_KEY}
            className={`inline-flex ${isMobile ? 'h-9 w-full justify-center' : 'h-8'} items-center gap-1 rounded-[10px] px-3.5 text-xs font-bold text-white transition duration-200 active:scale-[0.98] ${copy.done ? 'bg-emerald-700 hover:bg-emerald-800' : `${r.btnNeon} ${r.btnText}`}`}
          >
            {copy.cta}
            {resume.busyKey === RESUME_TASK_KEY ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
            ) : (
              <ChevronRight className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
            )}
          </Link>
        )}
        {resume.errorKey === RESUME_TASK_KEY && <span role="alert" className="text-sm text-red-500">{resume.error}</span>}
        {isMobile && (
          <div className="mt-1 flex w-full items-center justify-between gap-2 border-t pt-2.5" style={{ borderColor: 'var(--edge)' }}>
            <span className="inline-flex shrink-0 items-center gap-1.5 text-[11px] font-semibold text-muted-foreground">
              <Shuffle className={`h-3.5 w-3.5 ${r.accent}`} aria-hidden="true" />
              Hızlı tur
            </span>
            <div className="inline-flex h-8 min-w-0 items-stretch overflow-hidden rounded-[8px] border bg-surface/60" style={{ borderColor: 'var(--edge)' }}>
              {lessons.length > 0 && (
                <button
                  type="button"
                  onClick={() => setOpenSheet('random-lesson')}
                  disabled={randomLoading}
                  aria-label="Rastgele soru için ders seç"
                  className="inline-flex min-w-0 items-center gap-1 border-r px-2.5 text-[11.5px] font-medium text-muted-foreground transition hover:text-default active:scale-95 disabled:opacity-60"
                  style={{ borderColor: 'var(--edge)' }}
                >
                  <span className="max-w-[120px] truncate">{selectedRandomLesson ? selectedRandomLesson.name : 'Tüm dersler'}</span>
                  <ChevronDown className="h-3 w-3 shrink-0 opacity-70" aria-hidden="true" />
                </button>
              )}
              <button
                type="button"
                onClick={() => void openRandomMix(selectedRandomLesson)}
                disabled={randomLoading}
                className="inline-flex shrink-0 items-center gap-1 px-2.5 text-[11.5px] font-bold text-default transition hover:bg-surface-elevated active:scale-[0.98] disabled:opacity-60"
              >
                {randomLoading && <Loader2 className="h-3 w-3 shrink-0 animate-spin" aria-hidden="true" />}
                <span>Başla ({RANDOM_MIX_LIMIT})</span>
              </button>
            </div>
          </div>
        )}
        {isMobile && randomError && <span role="alert" className="text-xs font-semibold text-rose-600 dark:text-rose-400">{randomError}</span>}
        {isMobile && caughtUpMessage && (
          <span role="status" className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
            {caughtUpMessage}
          </span>
        )}
      </div>
    </section>
  );

  const mobileTileCls = `group flex flex-col justify-between gap-2 rounded-2xl p-3 text-left select-none active:scale-[0.98] ${r.item}`;

  return (
    <section aria-labelledby="bugun-baslik" className="flex flex-col gap-3.5 lg:gap-5">
      {/* MOBİL GÖRÜNÜM (< lg): tek ekrana sığan zarif ve kompakt uygulama düzeni */}
      <div className="flex flex-col gap-3 lg:hidden">
        {/* Kompakt tek satırlık karşılama */}
        <div className="flex items-center gap-2.5 px-0.5 pt-0.5">
          <span className={`h-9 w-9 shrink-0 rounded-xl text-sm ${r.chipBox}`} aria-hidden="true">
            {data.firstName.charAt(0).toLocaleUpperCase('tr-TR')}
          </span>
          <div className="min-w-0 flex-1">
            <h1 id="bugun-baslik" className={`truncate text-lg font-extrabold leading-tight ${r.chrome}`}>
              Merhaba, {data.firstName}
            </h1>
            <p className="mt-0.5 truncate text-[11px] text-muted-foreground">
              {data.gradeName && <span className="font-semibold text-default">{data.gradeName} · </span>}
              {streakLine(data)}
            </p>
          </div>
          <div
            className={`shrink-0 rounded-lg px-2 py-1 text-right ${goalDoneToday ? 'border border-emerald-500/30 bg-emerald-500/12 text-emerald-700 dark:text-emerald-300' : r.metalChip}`}
            aria-label={`Bugün ${data.dailyProgress} / ${data.dailyGoal} soru çözüldü`}
          >
            <div className="text-[9.5px] font-bold uppercase tracking-wider opacity-75">Bugün</div>
            <div className="text-[11.5px] font-extrabold tabular-nums">
              {data.dailyProgress} / {data.dailyGoal}
            </div>
          </div>
        </div>

        {/* 1. Ana görev kartı */}
        {taskCard(true)}

        {/* 2. Yatay kaydırılabilir hızlı Derslerim şeridi */}
        {lessons.length > 0 && effectiveGradeSlug && (
          <div>
            <div className="mb-1.5 flex items-center justify-between px-0.5">
              <h2 className="text-xs font-extrabold uppercase tracking-wider text-muted-foreground">Derslerim</h2>
              <Link href={`/${effectiveGradeSlug}`} className={`text-[11.5px] font-bold ${r.accent}`}>
                Tümü →
              </Link>
            </div>
            <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 scrollbar-hide">
              {lessons.map((lesson) => {
                const href = lesson.slug ? `/${effectiveGradeSlug}/${lesson.slug}` : `/${effectiveGradeSlug}`;
                return (
                  <Link
                    key={lesson.id}
                    href={href}
                    className={`flex w-[108px] shrink-0 flex-col gap-2 rounded-xl p-2.5 active:scale-[0.97] transition-transform ${r.item}`}
                  >
                    <SubjectIcon lessonName={lesson.name} variant="solid" size="sm" />
                    <div className="min-w-0">
                      <div className="truncate text-xs font-bold leading-tight text-default">{lesson.name}</div>
                      <div className="mt-0.5 text-[10.5px] text-muted-foreground">{lesson.unitCount} ünite</div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        )}

        {/* 2. 2x2 canlı aksiyon ızgarası (Soru Bankası zaten alt menüde) */}
        <nav aria-label="Hızlı erişim" className="grid grid-cols-2 gap-2.5">
          {dailyQuestionSet && (
            <button
              type="button"
              onClick={() => setOpenSheet('daily')}
              className={mobileTileCls}
            >
              <div className="flex w-full items-center justify-between gap-2">
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-amber-500/30 bg-amber-500/12 text-amber-600 dark:text-amber-400">
                  <Sun className="h-4 w-4" aria-hidden="true" />
                </span>
                {dailyStatus?.answered ? (
                  <span className="inline-flex items-center gap-0.5 rounded-full bg-emerald-500/12 px-1.5 py-0.5 text-[10px] font-bold text-emerald-700 dark:text-emerald-400">
                    <CheckCircle2 className="h-2.5 w-2.5" aria-hidden="true" /> Çözüldü
                  </span>
                ) : (
                  <span className="rounded-full bg-amber-500/15 px-1.5 py-0.5 text-[10px] font-bold text-amber-700 dark:text-amber-300">
                    Çözülmedi
                  </span>
                )}
              </div>
              <div className="min-w-0">
                <div className="text-[13px] font-extrabold leading-tight text-default">Günün Sorusu</div>
                <div className="mt-0.5 truncate text-[11px] text-muted-foreground">
                  {dailyStatus?.lessonName ?? 'Her gün 1 soru'}
                </div>
              </div>
            </button>
          )}

          {hasThisWeekData && thisWeekData && (
            <button
              type="button"
              onClick={() => setOpenSheet('week')}
              className={mobileTileCls}
            >
              <div className="flex w-full items-center justify-between gap-2">
                <span className={`h-8 w-8 shrink-0 ${r.chipBox}`}>
                  <CalendarDays className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className={r.badge}>{thisWeekData.week}. hafta</span>
              </div>
              <div className="min-w-0">
                <div className="text-[13px] font-extrabold leading-tight text-default">Okulda Bu Hafta</div>
                <div className="mt-0.5 truncate text-[11px] text-muted-foreground">
                  {thisWeekData.topics.length} konu
                </div>
              </div>
            </button>
          )}

          <Link href="/tekrar" className={mobileTileCls}>
            <div className="flex w-full items-center justify-between gap-2">
              <span className={`h-8 w-8 shrink-0 ${r.chipBox}`}>
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
              </span>
              {data.dueSrs > 0 && (
                <span className="rounded-full bg-rose-500/12 px-1.5 py-0.5 text-[10px] font-bold text-rose-600 dark:text-rose-400">
                  {data.dueSrs} soru
                </span>
              )}
            </div>
            <div className="min-w-0">
              <div className="text-[13px] font-extrabold leading-tight text-default">Tekrar</div>
              <div className="mt-0.5 truncate text-[11px] text-muted-foreground">
                {data.dueSrs > 0 ? 'Tekrar zamanı' : 'Hatalı soruların'}
              </div>
            </div>
          </Link>

          <Link href="/ilerlemem/siralama" className={mobileTileCls}>
            <div className="flex w-full items-center justify-between gap-2">
              <span className={`h-8 w-8 shrink-0 ${r.chipBox}`}>
                <Trophy className="h-4 w-4" aria-hidden="true" />
              </span>
              {data.rank && (
                <span className={r.badge}>#{data.rank.position}</span>
              )}
            </div>
            <div className="min-w-0">
              <div className="text-[13px] font-extrabold leading-tight text-default">Sıralama</div>
              <div className="mt-0.5 truncate text-[11px] text-muted-foreground">
                {data.rank ? 'Bu haftaki sıran' : 'Haftalık tablo'}
              </div>
            </div>
          </Link>
        </nav>

        {/* Günün motivasyon notu */}
        <div className={`${card} px-3.5 py-2.5`}>
          <p className={`text-xs font-semibold italic leading-relaxed ${r.ink}`}>
            “{getDailyQuote()}”
          </p>
        </div>

        {/* Ders dağılımı ve sıralama kartları */}
        <SolvedDistributionDonut gradeSlug={effectiveGradeSlug} />
        <MiniLeaderboards />
      </div>

      {/* MASAÜSTÜ GÖRÜNÜM (lg ve üstü): zarif ve kompakt karşılama + ders kartları | dağılım & sıralamalar */}
      <div className="hidden flex-col gap-3.5 lg:flex">
        {/* Karşılama kartı */}
        <div className={`flex items-center justify-between gap-4 rounded-2xl p-3.5 ${r.panel} ${r.hero}`}>
          <span className={r.scan} aria-hidden="true" />
          <div className="flex min-w-0 items-center gap-3">
            <span
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-base font-extrabold"
              style={{
                background: 'linear-gradient(135deg, var(--neon-2), var(--neon))',
                color: '#fff',
                boxShadow: '0 0 14px -4px var(--glow)',
              }}
              aria-hidden="true"
            >
              {data.firstName.charAt(0).toLocaleUpperCase('tr-TR')}
            </span>
            <div className="min-w-0">
              <h1 className={`text-lg leading-tight sm:text-xl ${r.chrome}`}>
                Hoş geldin, {data.firstName}
              </h1>
              <p className="mt-0.5 text-xs text-muted-foreground">
                {data.gradeName && <span className="font-semibold text-default">{data.gradeName} · </span>}
                {streakLine(data)}
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                {copy.href.startsWith('#') ? (
                  <a
                    href={copy.href}
                    className={`inline-flex h-8 items-center gap-1 rounded-[8px] px-3 text-xs font-bold text-white transition duration-200 active:scale-[0.98] ${copy.done ? 'bg-emerald-700 hover:bg-emerald-800' : `${r.btnNeon} ${r.btnText}`}`}
                  >
                    {copy.cta}
                    <ChevronRight className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden="true" />
                  </a>
                ) : (
                  <Link
                    href={copy.href}
                    onClick={resume.onClick(RESUME_TASK_KEY, copy.endpoint, copy.href)}
                    className={`inline-flex h-8 items-center gap-1 rounded-[8px] px-3 text-xs font-bold text-white transition duration-200 active:scale-[0.98] ${copy.done ? 'bg-emerald-700 hover:bg-emerald-800' : `${r.btnNeon} ${r.btnText}`}`}
                  >
                    {copy.cta}
                    {resume.busyKey === RESUME_TASK_KEY ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                    ) : (
                      <ChevronRight className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden="true" />
                    )}
                  </Link>
                )}
                <div ref={randomMenuRef} className="relative inline-flex">
                  <div className="inline-flex h-8 items-stretch overflow-hidden rounded-[8px] border bg-surface/60" style={{ borderColor: 'var(--edge)' }}>
                    {lessons.length > 0 && (
                      <button
                        type="button"
                        onClick={() => setRandomMenuOpen((v) => !v)}
                        disabled={randomLoading}
                        aria-haspopup="menu"
                        aria-expanded={randomMenuOpen}
                        aria-label="Rastgele soru için ders seç"
                        className="inline-flex items-center gap-1 border-r px-2.5 text-xs font-medium text-muted-foreground transition hover:bg-surface-elevated hover:text-default disabled:opacity-60"
                        style={{ borderColor: 'var(--edge)' }}
                      >
                        <span className="max-w-[130px] truncate">{selectedRandomLesson ? selectedRandomLesson.name : 'Tüm dersler'}</span>
                        <ChevronDown className={`h-3 w-3 shrink-0 opacity-75 transition-transform ${randomMenuOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => void openRandomMix(selectedRandomLesson)}
                      disabled={randomLoading}
                      className="inline-flex items-center gap-1.5 px-2.5 text-xs font-bold text-default transition hover:bg-surface-elevated active:scale-[0.98] disabled:opacity-60"
                    >
                      {randomLoading ? (
                        <Loader2 className="h-3.5 w-3.5 shrink-0 animate-spin" aria-hidden="true" />
                      ) : (
                        <Shuffle className={`h-3 w-3 shrink-0 ${r.accent}`} aria-hidden="true" />
                      )}
                      <span>{selectedRandomLesson ? `Başla (${RANDOM_MIX_LIMIT})` : randomLabel}</span>
                    </button>
                  </div>
                  {randomMenuOpen && lessons.length > 0 && (
                    <div
                      role="menu"
                      aria-label="Rastgele soru dersi seç"
                      className={`absolute left-0 top-full z-30 mt-1.5 w-52 rounded-xl border py-1 shadow-lg ${r.panel}`}
                      style={{ background: 'var(--panel-solid)', borderColor: 'var(--edge)' }}
                    >
                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => pickRandomLesson(null)}
                        className="flex w-full items-center justify-between gap-2 px-3 py-1.5 text-left text-xs font-bold text-default hover:bg-surface-elevated"
                      >
                        <span>Tüm dersler</span>
                        {!selectedRandomLesson && <Check className={`h-3.5 w-3.5 shrink-0 ${r.accent}`} aria-hidden="true" />}
                      </button>
                      <div className="my-1 border-t" style={{ borderColor: 'var(--edge)' }} />
                      <div className="max-h-60 overflow-y-auto">
                        {lessons.map((lesson) => {
                          const lessonIdNum = Number(lesson.id);
                          const isSelected = selectedRandomLesson?.id === lessonIdNum;
                          return (
                            <button
                              key={lesson.id}
                              type="button"
                              role="menuitem"
                              onClick={() => pickRandomLesson({ id: lessonIdNum, name: lesson.name })}
                              className="flex w-full items-center justify-between gap-2 px-3 py-1.5 text-left text-xs font-medium text-default hover:bg-surface-elevated"
                            >
                              <span className="truncate">{lesson.name}</span>
                              {isSelected && <Check className={`h-3.5 w-3.5 shrink-0 ${r.accent}`} aria-hidden="true" />}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              </div>
              {randomError && <p role="alert" className="mt-1.5 text-xs font-semibold text-rose-600 dark:text-rose-400">{randomError}</p>}
              {caughtUpMessage && (
                <p role="status" className="mt-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                  {caughtUpMessage}
                </p>
              )}
            </div>
          </div>

          <div
            className={`flex shrink-0 flex-col items-end rounded-xl px-3 py-1.5 ${goalDoneToday ? 'border border-emerald-500/30 bg-emerald-500/12 text-emerald-700 dark:text-emerald-300' : r.metalChip}`}
            aria-label={`Bugün ${data.dailyProgress} / ${data.dailyGoal} soru çözüldü`}
          >
            <span className="text-[10px] font-bold uppercase tracking-wider opacity-75">
              Bugün çözdüğün
            </span>
            <span className="mt-0.5 text-base font-extrabold leading-tight tabular-nums text-default">
              {data.dailyProgress} <span className="text-xs font-semibold text-muted-foreground">/ {data.dailyGoal} soru</span>
            </span>
            <span className="mt-0.5 text-[10.5px] font-semibold">
              {goalDoneToday ? 'Günlük hedef tamam ✓' : `Hedefe ${remainingToday} soru kaldı`}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-[minmax(0,1fr)_304px] items-start gap-3.5">
          <div className="flex min-w-0 flex-col gap-3.5">
            {/* Günün motivasyon notu (özgün) */}
            <div className={`${card} px-3.5 py-2.5`}>
              <p className={`text-[13px] font-semibold italic leading-relaxed ${r.ink}`}>
                “{getDailyQuote()}”
              </p>
            </div>

            {/* 2 sütunlu zarif ders kartları */}
            {lessons.length > 0 && effectiveGradeSlug && (
              <section aria-labelledby="derslerim-web-baslik" className="grid grid-cols-2 gap-2.5">
                {lessons.map((lesson) => {
                  const href = lesson.slug ? `/${effectiveGradeSlug}/${lesson.slug}` : `/${effectiveGradeSlug}`;
                  return (
                    <Link
                      key={lesson.id}
                      href={href}
                      className={`group flex min-h-[64px] items-center gap-3 rounded-xl p-3 transition duration-200 hover:-translate-y-0.5 ${r.item} ${r.itemHover}`}
                    >
                      <SubjectIcon lessonName={lesson.name} variant="solid" size="sm" />
                      <div className="min-w-0 flex-1">
                        <div className={`truncate text-[14px] font-extrabold leading-tight ${r.ink} ${r.groupHoverAccent}`}>
                          {lesson.name}
                        </div>
                        <div className="mt-0.5 truncate text-[11.5px] font-medium text-muted-foreground">
                          {lesson.unitCount} ünite
                          {lesson.questionCount > 0 ? ` · ${lesson.questionCount.toLocaleString('tr-TR')} soru` : ''}
                        </div>
                      </div>
                      <ChevronRight
                        className={`h-3.5 w-3.5 shrink-0 opacity-40 transition-transform group-hover:translate-x-0.5 group-hover:opacity-100 ${r.accent}`}
                        aria-hidden="true"
                      />
                    </Link>
                  );
                })}
              </section>
            )}
            {thisWeek}
            {dailyQuestion}
          </div>

          <aside className="flex flex-col gap-4" aria-label="Ders dağılımı ve sıralama">
            <SolvedDistributionDonut gradeSlug={effectiveGradeSlug} />
            <MiniLeaderboards />
          </aside>
        </div>
      </div>

      {/* Günün Sorusu: tam ekran native quiz görünümü */}
      {dailyQuestionSet && (
        <DailyQuestionFullScreen
          open={openSheet === 'daily'}
          onClose={() => setOpenSheet(null)}
          set={dailyQuestionSet}
        />
      )}

      {hasThisWeekData && thisWeekData && (
        <BottomSheet
          open={openSheet === 'week'}
          onClose={() => setOpenSheet(null)}
          title="Okulda Bu Hafta"
          badge={`${thisWeekData.week}. hafta`}
          subtitle={`${thisWeekData.gradeName} · müfredat takvimine göre`}
        >
          <SchoolThisWeekCard
            gradeName={thisWeekData.gradeName}
            week={thisWeekData.week}
            topics={thisWeekData.topics}
            embedded
            onTopicClick={() => setOpenSheet(null)}
          />
        </BottomSheet>
      )}

      {lessons.length > 0 && (
        <BottomSheet
          open={openSheet === 'random-lesson'}
          onClose={() => setOpenSheet(null)}
          title="Rastgele Soru Dersi Seç"
          subtitle={`Seçtiğin dersten çözmediğin ${RANDOM_MIX_LIMIT} soru getirilir.`}
        >
          <div className="flex flex-col gap-2">
            <button
              type="button"
              onClick={() => pickRandomLesson(null)}
              className={`flex min-h-12 items-center justify-between gap-3 rounded-2xl px-4 py-3 text-left text-sm font-bold active:scale-[0.98] ${r.item}`}
            >
              <span className="flex items-center gap-3">
                <span className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${r.chipBox}`}>
                  <Shuffle className="h-4 w-4" aria-hidden="true" />
                </span>
                Tüm Dersler (Karışık)
              </span>
              {!selectedRandomLesson && <Check className={`h-4 w-4 shrink-0 ${r.accent}`} aria-hidden="true" />}
            </button>
            {lessons.map((lesson) => {
              const lessonIdNum = Number(lesson.id);
              const isSelected = selectedRandomLesson?.id === lessonIdNum;
              return (
                <button
                  key={lesson.id}
                  type="button"
                  onClick={() => pickRandomLesson({ id: lessonIdNum, name: lesson.name })}
                  className={`flex min-h-12 items-center justify-between gap-3 rounded-2xl px-4 py-3 text-left text-sm font-bold active:scale-[0.98] ${r.item}`}
                >
                  <span className="flex min-w-0 items-center gap-3">
                    <SubjectIcon lessonName={lesson.name} variant="solid" size="sm" />
                    <span className="truncate">{lesson.name}</span>
                  </span>
                  {isSelected && <Check className={`h-4 w-4 shrink-0 ${r.accent}`} aria-hidden="true" />}
                </button>
              );
            })}
          </div>
        </BottomSheet>
      )}

      {data.streak >= PUSH_OPT_IN_MIN_STREAK && <PushReminderOptIn />}
      {(data.dailyProgress > 0 || data.streak >= 1) && <StudentFeedbackCard streak={data.streak} />}
      {player}
      {randomPlayer}
    </section>
  );
}
