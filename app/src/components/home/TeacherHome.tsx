'use client';

// Öğretmen anasayfası: sade, tekrarsız ve ilk ekrana sığan 2 sütunlu çalışma masası.
// Sol sütun: Tek sınıf sekmesiyle birleşik Derslerim & Bu Haftaki Konularım.
// Sağ sütun: Yazılı Kağıtlarım, varsa Yaklaşan Yazılılar ve Son İndirilenler.
import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import Link from '@/app/src/components/AppLink';
import useSWR from 'swr';
import {
  BookOpen,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Clock,
  Download,
  FilePenLine,
  MessageSquareHeart,
  Plus,
} from 'lucide-react';
import { useAuth } from '@/app/src/context/AuthContext';
import { TeacherVerifiedBadge } from '@/app/src/components/teacher/TeacherVerifiedBadge';
import { FeedbackSheet } from '@/app/src/components/feedback/FeedbackSheet';
import { GradeTabs } from '@/app/src/components/home/HomeHighlightPrimitives';
import { SubjectIcon } from '@/app/src/components/home/SubjectIcon';
import { subjectStyle } from '@/app/src/lib/subjectStyle';
import { istanbulToday } from '@/app/src/lib/progressActivity';
import { getTopicsForWeekRangeByGrade } from '@/app/src/lib/weekTopics';
import type { Grade } from '@/app/src/models/homeTypes';
import type { HomeGradeSection, HomeLessonCard } from '@/app/src/lib/homeStats';
import type { ThisWeekTopicItem } from '@/app/src/lib/homeHighlights';
import type { TeacherDashboardSummary } from '@/app/api/ogretmen/ozet/route';
import r from '@/app/src/components/robotic/robotic.module.css';

const MIN_WEEK = 1;
const MAX_WEEK = 38;
const WEEK_PREFETCH_RADIUS = 5;

const card = r.panel;
const noopSubscribe = () => () => {};

const fetchTeacherSummary = async (): Promise<TeacherDashboardSummary> => {
  const res = await fetch('/api/ogretmen/ozet');
  if (!res.ok) throw new Error('Öğretmen özeti yüklenemedi');
  return (await res.json()) as TeacherDashboardSummary;
};

function formatTodayTr(isoDate: string): string {
  return new Date(`${isoDate}T12:00:00+03:00`).toLocaleDateString('tr-TR', {
    day: 'numeric',
    month: 'long',
    weekday: 'long',
    timeZone: 'Europe/Istanbul',
  });
}

function formatExamDateTr(isoDate: string): string {
  return new Date(`${isoDate}T12:00:00+03:00`).toLocaleDateString('tr-TR', {
    day: 'numeric',
    month: 'short',
    timeZone: 'Europe/Istanbul',
  });
}

function daysUntil(examDate: string, todayIso: string | null): number | null {
  if (!todayIso) return null;
  const target = Date.parse(`${examDate.slice(0, 10)}T12:00:00+03:00`);
  const today = Date.parse(`${todayIso}T12:00:00+03:00`);
  if (Number.isNaN(target) || Number.isNaN(today)) return null;
  return Math.round((target - today) / 86_400_000);
}

function relativeTimeTr(iso: string): string {
  const diffMin = Math.floor((Date.now() - Date.parse(iso)) / 60_000);
  if (diffMin < 1) return 'az önce';
  if (diffMin < 60) return `${diffMin} dk önce`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr} sa önce`;
  const diffDay = Math.floor(diffHr / 24);
  if (diffDay === 1) return 'dün';
  if (diffDay < 30) return `${diffDay} gün önce`;
  return new Date(iso).toLocaleDateString('tr-TR', { day: 'numeric', month: 'short' });
}

type MatchedLessonCard = HomeLessonCard & {
  gradeId: string;
  gradeName: string;
  gradeSlug: string;
};

function UpcomingExamsCard({
  exams,
  today,
}: {
  exams: TeacherDashboardSummary['upcomingExams'];
  today: string | null;
}) {
  if (exams.length === 0) return null;
  return (
    <section className={`${card} flex flex-col gap-2.5 p-4`}>
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Clock className={`h-4 w-4 shrink-0 ${r.accent}`} aria-hidden="true" />
          <h2 className={`text-sm font-extrabold ${r.ink}`}>Yaklaşan Yazılılar</h2>
        </div>
        <Link href="/yazili-sorulari" className={`text-[11px] font-bold hover:underline ${r.accent}`}>
          Tümü →
        </Link>
      </div>
      <ul className="space-y-2">
        {exams.slice(0, 4).map((exam) => {
          const left = daysUntil(exam.examDate, today);
          return (
            <li key={exam.id}>
              <Link
                href={exam.href}
                className={`group flex items-center justify-between gap-2 rounded-xl px-3 py-2 transition-colors ${r.item} ${r.itemHover}`}
              >
                <div className="min-w-0">
                  <div className={`truncate text-xs font-bold ${r.ink} ${r.groupHoverAccent}`}>
                    {exam.gradeName} {exam.lessonName}
                  </div>
                  <div className="truncate text-[11px] text-muted-foreground">{exam.label}</div>
                </div>
                <span className={`shrink-0 rounded-full px-2 py-0.5 text-[10.5px] font-bold tabular-nums ${r.badge}`}>
                  {left != null && left >= 0 ? (left === 0 ? 'Bugün' : `${left} gün`) : formatExamDateTr(exam.examDate)}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function RecentDownloadsCard({ activities }: { activities: TeacherDashboardSummary['activities'] }) {
  const downloads = useMemo(
    () => activities.filter((act) => act.kind === 'download').slice(0, 4),
    [activities]
  );
  if (downloads.length === 0) return null;
  return (
    <section className={`${card} flex flex-col gap-2.5 p-4`}>
      <div className="flex items-center gap-2">
        <Download className={`h-4 w-4 shrink-0 ${r.accent}`} aria-hidden="true" />
        <h2 className={`text-sm font-extrabold ${r.ink}`}>Son İndirilenler</h2>
      </div>
      <ul className="space-y-1.5">
        {downloads.map((act) => (
          <li key={act.id}>
            <Link
              href={act.href}
              className={`group flex items-start gap-2.5 rounded-xl px-2.5 py-2 transition-colors ${r.item} ${r.itemHover}`}
            >
              <span className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${r.chipBox}`}>
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <div className={`truncate text-xs font-bold ${r.ink} ${r.groupHoverAccent}`}>{act.title}</div>
                <div className="mt-0.5 flex items-center justify-between gap-2 text-[11px] text-muted-foreground">
                  <span className="truncate">{act.subtitle}</span>
                  <span className="shrink-0">{relativeTimeTr(act.at)}</span>
                </div>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

function ExamPapersCard({
  drafts,
  loading,
  selectedGrade,
  onSelectGrade,
}: {
  drafts: TeacherDashboardSummary['drafts'];
  loading: boolean;
  selectedGrade: string;
  onSelectGrade: (grade: string) => void;
}) {
  const gradeOptions = useMemo(() => {
    const counts = new Map<string, number>();
    for (const d of drafts) {
      counts.set(d.gradeName, (counts.get(d.gradeName) ?? 0) + 1);
    }
    return [...counts.entries()]
      .sort(([a], [b]) => a.localeCompare(b, 'tr', { numeric: true }))
      .map(([name, count]) => ({ name, count }));
  }, [drafts]);

  const effectiveGrade =
    selectedGrade === 'all' || gradeOptions.some((g) => g.name === selectedGrade)
      ? selectedGrade
      : 'all';

  const visibleDrafts = useMemo(
    () => (effectiveGrade === 'all' ? drafts : drafts.filter((d) => d.gradeName === effectiveGrade)),
    [drafts, effectiveGrade]
  );

  const shown = visibleDrafts.slice(0, 6);

  return (
    <section className={`${card} flex flex-col gap-3 p-4`} aria-label="Yazılı Kağıtlarım">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2">
          <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${r.chipBox}`} aria-hidden="true">
            <FilePenLine className="h-3.5 w-3.5" />
          </span>
          <h2 className={`text-sm font-extrabold ${r.ink}`}>Yazılı Kağıtlarım</h2>
          {drafts.length > 0 && (
            <span className={`rounded-full px-2 py-0.5 text-[10.5px] font-bold tabular-nums ${r.tint}`}>
              {drafts.length}
            </span>
          )}
        </div>
        <Link href="/yazili-sorulari" className={`shrink-0 text-[11px] font-bold hover:underline ${r.accent}`}>
          {drafts.length > 0 ? 'Yeni yazılı →' : 'Yazılı hazırla →'}
        </Link>
      </div>

      {loading && drafts.length === 0 ? (
        <div className={`rounded-2xl px-4 py-3 text-xs text-muted-foreground ${r.item}`}>
          Yazılı kağıtlarınız yükleniyor...
        </div>
      ) : drafts.length === 0 ? (
        <div className={`flex flex-col gap-2.5 rounded-2xl px-3.5 py-3.5 ${r.item}`}>
          <div className="min-w-0">
            <div className={`text-[13px] font-extrabold ${r.ink}`}>Henüz yazılı taslağınız yok</div>
            <p className="mt-0.5 text-xs text-muted-foreground">
              Hazır havuzdan soru seçerek PDF veya Word yazılı kağıdı oluşturabilirsiniz.
            </p>
          </div>
          <Link
            href="/yazili-sorulari"
            className={`inline-flex min-h-8 w-fit items-center gap-1 rounded-xl px-3 text-xs font-bold text-white transition active:scale-[0.98] ${r.btnNeon}`}
          >
            Yazılı hazırla
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      ) : (
        <>
          {gradeOptions.length >= 2 && (
            <div
              role="tablist"
              aria-label="Yazılı kağıtları için sınıf filtresi"
              className={`w-fit max-w-full overflow-x-auto ${r.tabs}`}
            >
              <button
                type="button"
                role="tab"
                aria-selected={effectiveGrade === 'all'}
                onClick={() => onSelectGrade('all')}
                className={`${r.tab} whitespace-nowrap ${effectiveGrade === 'all' ? r.tabActive : ''}`}
              >
                Tümü ({drafts.length})
              </button>
              {gradeOptions.map((g) => (
                <button
                  key={g.name}
                  type="button"
                  role="tab"
                  aria-selected={effectiveGrade === g.name}
                  onClick={() => onSelectGrade(g.name)}
                  className={`${r.tab} whitespace-nowrap ${effectiveGrade === g.name ? r.tabActive : ''}`}
                >
                  {g.name} ({g.count})
                </button>
              ))}
            </div>
          )}

          <div
            className={
              shown.length === 1
                ? 'flex flex-col gap-2'
                : 'grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1'
            }
          >
            {shown.map((d, idx) => {
              const isOrphanLast =
                shown.length > 2 && shown.length % 2 === 1 && idx === shown.length - 1;
              return (
                <Link
                  key={d.examId}
                  href={d.href}
                  className={`group flex items-center gap-3 rounded-2xl p-3 transition duration-200 hover:-translate-y-0.5 ${r.item} ${r.itemHover} ${
                    isOrphanLast ? 'sm:col-span-2 lg:col-span-1' : ''
                  }`}
                >
                  <SubjectIcon lessonName={d.lessonName} variant="solid" size="sm" />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <span className={`truncate text-[13px] font-extrabold leading-tight ${r.ink} ${r.groupHoverAccent}`}>
                        {d.lessonName}
                      </span>
                      <span
                        className="shrink-0 rounded-md border px-1.5 py-0.5 text-[10px] font-bold leading-none text-muted-foreground"
                        style={{ borderColor: 'var(--edge)' }}
                      >
                        {d.gradeName}
                      </span>
                    </div>
                    <div className="mt-1 truncate text-xs font-medium text-default/80">
                      {d.label}
                    </div>
                    <div className="mt-1 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[11px] text-muted-foreground">
                      <span className="font-semibold tabular-nums">{d.itemCount} soru</span>
                      {d.totalPoints > 0 && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">{d.totalPoints} puan</span>
                        </>
                      )}
                      <span aria-hidden="true">·</span>
                      <span>{relativeTimeTr(d.updatedAt)}</span>
                    </div>
                  </div>
                  <ChevronRight
                    className={`h-4 w-4 shrink-0 opacity-40 transition-transform group-hover:translate-x-0.5 group-hover:opacity-100 ${r.accent}`}
                    aria-hidden="true"
                  />
                </Link>
              );
            })}
          </div>
        </>
      )}
    </section>
  );
}

export function TeacherHome({
  firstName,
  isVerified,
  week,
  grades = [],
  gradeSections = {},
  thisWeek,
}: {
  firstName: string | null;
  isVerified: boolean;
  week: number;
  grades?: Grade[];
  gradeSections?: Record<string, HomeGradeSection>;
  thisWeek?: { week: number; byGradeId: Record<string, ThisWeekTopicItem[]> };
}) {
  const { user, supabase } = useAuth();
  const { data: summary, isLoading: summaryLoading } = useSWR<TeacherDashboardSummary>(
    user ? 'teacher-home-summary' : null,
    fetchTeacherSummary,
    { revalidateOnFocus: false }
  );

  const [teacherLessons, setTeacherLessons] = useState<{ lessonId: number; gradeIds: number[] | null }[] | null>(null);
  const [selectedGradeId, setSelectedGradeId] = useState<string | null>(grades[0]?.id ?? null);
  const [selectedDraftGrade, setSelectedDraftGrade] = useState<string>('all');
  const [selectedWeek, setSelectedWeek] = useState<number>(thisWeek?.week ?? week);
  const [weekTopicsCache, setWeekTopicsCache] = useState<Record<number, Record<string, ThisWeekTopicItem[]>>>(() =>
    thisWeek ? { [thisWeek.week]: thisWeek.byGradeId } : {}
  );
  const [weekLoading, setWeekLoading] = useState(false);
  const [weekError, setWeekError] = useState<string | null>(null);
  const publishedKeysRef = useRef<Set<string> | null>(null);
  const [feedbackOpen, setFeedbackOpen] = useState(false);
  const isClient = useSyncExternalStore(noopSubscribe, () => true, () => false);
  const today = isClient ? istanbulToday() : null;
  const currentWeek = thisWeek?.week ?? week;

  const handleWeekChange = useCallback(
    async (nextWeek: number) => {
      const clamped = Math.max(MIN_WEEK, Math.min(MAX_WEEK, nextWeek));
      setSelectedWeek(clamped);
      setWeekError(null);
      if (weekTopicsCache[clamped]) return;
      const rangeStart = Math.max(MIN_WEEK, clamped - WEEK_PREFETCH_RADIUS);
      const rangeEnd = Math.min(MAX_WEEK, clamped + WEEK_PREFETCH_RADIUS);
      setWeekLoading(true);
      try {
        const { byWeek, publishedKeys } = await getTopicsForWeekRangeByGrade(
          supabase,
          rangeStart,
          rangeEnd,
          publishedKeysRef.current
        );
        publishedKeysRef.current = publishedKeys;
        setWeekTopicsCache((prev) => ({ ...prev, ...byWeek }));
      } catch {
        setWeekError('Bu haftanın konuları yüklenemedi. Lütfen tekrar deneyin.');
      } finally {
        setWeekLoading(false);
      }
    },
    [supabase, weekTopicsCache]
  );

  useEffect(() => {
    if (!user) return;
    let cancelled = false;
    supabase
      .from('teacher_lessons')
      .select('lesson_id, grade_ids')
      .eq('teacher_id', user.id)
      .then(({ data }) => {
        if (cancelled) return;
        const rows = (data as { lesson_id: number; grade_ids: number[] | null }[] | null) ?? [];
        setTeacherLessons(
          rows.map((row) => ({
            lessonId: Number(row.lesson_id),
            gradeIds: Array.isArray(row.grade_ids) && row.grade_ids.length > 0 ? row.grade_ids.map(Number) : null,
          }))
        );
      });
    return () => {
      cancelled = true;
    };
  }, [supabase, user]);

  const activeGrade = useMemo(
    () => grades.find((g) => g.id === selectedGradeId) ?? grades[0] ?? null,
    [grades, selectedGradeId]
  );

  const matchedLessons = useMemo<MatchedLessonCard[]>(() => {
    if (!teacherLessons || teacherLessons.length === 0) return [];
    const allowedByLesson = new Map<string, Set<string> | null>();
    for (const row of teacherLessons) {
      allowedByLesson.set(
        String(row.lessonId),
        row.gradeIds ? new Set(row.gradeIds.map(String)) : null
      );
    }
    const out: MatchedLessonCard[] = [];
    for (const grade of grades) {
      const section = gradeSections[grade.id];
      if (!section) continue;
      const gradeSlug = grade.slug || `${grade.level}-sinif`;
      for (const lesson of section.lessons) {
        const lid = String(lesson.id);
        if (!allowedByLesson.has(lid)) continue;
        const allowedGrades = allowedByLesson.get(lid);
        if (allowedGrades && !allowedGrades.has(String(grade.id))) continue;
        out.push({ ...lesson, gradeId: grade.id, gradeName: grade.name, gradeSlug });
      }
    }
    return out;
  }, [grades, gradeSections, teacherLessons]);

  const weekTabGrades = useMemo<Grade[]>(() => {
    if (matchedLessons.length > 0) {
      const gradeIds = new Set(matchedLessons.map((l) => l.gradeId));
      return grades.filter((g) => gradeIds.has(g.id));
    }
    return grades;
  }, [grades, matchedLessons]);

  const activeWeekGrade = useMemo(
    () => weekTabGrades.find((g) => g.id === selectedGradeId) ?? weekTabGrades[0] ?? null,
    [weekTabGrades, selectedGradeId]
  );

  const displayedLessons = useMemo<MatchedLessonCard[]>(() => {
    if (matchedLessons.length > 0) {
      if (!activeWeekGrade) return matchedLessons.slice(0, 6);
      return matchedLessons.filter((l) => l.gradeId === activeWeekGrade.id).slice(0, 6);
    }
    if (!activeGrade) return [];
    const gradeSlug = activeGrade.slug || `${activeGrade.level}-sinif`;
    const fallback = gradeSections[activeGrade.id]?.lessons ?? [];
    return fallback.slice(0, 6).map((l) => ({
      ...l,
      gradeId: activeGrade.id,
      gradeName: activeGrade.name,
      gradeSlug,
    }));
  }, [activeGrade, activeWeekGrade, gradeSections, matchedLessons]);

  const teacherWeekTopics = useMemo<ThisWeekTopicItem[]>(() => {
    if (!activeWeekGrade) return [];
    const list = weekTopicsCache[selectedWeek]?.[activeWeekGrade.id] ?? [];
    if (matchedLessons.length === 0) return list;
    const allowedLessonIds = new Set(
      matchedLessons
        .filter((l) => l.gradeId === activeWeekGrade.id)
        .map((l) => String(l.id))
    );
    return list.filter((t) => allowedLessonIds.has(String(t.lessonId)));
  }, [activeWeekGrade, matchedLessons, selectedWeek, weekTopicsCache]);
  const isCurrentWeekSelected = selectedWeek === currentWeek;
  const drafts = summary?.drafts ?? [];
  const primaryDraft = drafts[0] ?? null;

  const primaryCtaHref = primaryDraft ? primaryDraft.href : '/yazili-sorulari';
  const primaryCtaLabel = primaryDraft ? 'Taslağa Devam Et' : 'Yazılı Hazırla';

  const lessonsAndWeekSection = (matchedLessons.length > 0 || activeGrade) ? (
    <section
      aria-label="Derslerim ve haftalık konularım"
      className={`flex flex-col gap-4 p-4 sm:p-5 ${r.panel}`}
    >
      {/* Üst başlık + tek sınıf sekmesi */}
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2">
            <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${r.chipBox}`} aria-hidden="true">
              <BookOpen className="h-3.5 w-3.5" />
            </span>
            <h2 className={`text-sm font-extrabold ${r.ink}`}>
              {matchedLessons.length > 0 ? 'Derslerim' : 'Müfredat Dersleri'}
            </h2>
          </div>
          <Link
            href="/profil"
            className={`inline-flex items-center gap-1 text-[11px] font-bold hover:underline ${r.accent}`}
          >
            <Plus className="h-3 w-3" aria-hidden="true" />
            {matchedLessons.length > 0 ? 'Dersleri düzenle' : 'Derslerimi seç'}
          </Link>
        </div>

        {activeWeekGrade && weekTabGrades.length >= 2 && (
          <GradeTabs
            grades={weekTabGrades}
            activeId={activeWeekGrade.id}
            onSelect={setSelectedGradeId}
            label="Dersleriniz ve haftalık konular için sınıf seçimi"
            compact
          />
        )}

        {displayedLessons.length > 0 && (
          <div
            className={`grid gap-2.5 ${
              displayedLessons.length === 1 ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2'
            }`}
          >
            {displayedLessons.map((lesson) => {
              const href = lesson.slug ? `/${lesson.gradeSlug}/${lesson.slug}` : `/${lesson.gradeSlug}`;
              return (
                <Link
                  key={`${lesson.gradeId}-${lesson.id}`}
                  href={href}
                  className={`group flex min-h-[68px] items-center gap-3 rounded-2xl p-3 transition duration-200 hover:-translate-y-0.5 ${r.item} ${r.itemHover}`}
                >
                  <SubjectIcon lessonName={lesson.name} variant="solid" size="sm" />
                  <div className="min-w-0 flex-1">
                    <div className={`truncate text-[14px] font-extrabold leading-tight ${r.ink} ${r.groupHoverAccent}`}>
                      {lesson.name}
                    </div>
                    <div className="mt-0.5 truncate text-xs font-medium text-muted-foreground">
                      {lesson.unitCount} ünite
                      {lesson.questionCount > 0 ? ` · ${lesson.questionCount.toLocaleString('tr-TR')} soru` : ''}
                    </div>
                  </div>
                  <ChevronRight
                    className={`h-4 w-4 shrink-0 opacity-40 transition-transform group-hover:translate-x-0.5 group-hover:opacity-100 ${r.accent}`}
                    aria-hidden="true"
                  />
                </Link>
              );
            })}
          </div>
        )}
      </div>

      {/* Ayırıcı + Bu Haftaki Konularım */}
      <div className="border-t pt-4" style={{ borderColor: 'var(--edge)' }}>
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${r.chipBox}`} aria-hidden="true">
              <CalendarDays className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className={`text-sm font-extrabold ${r.ink}`}>
                  {isCurrentWeekSelected
                    ? matchedLessons.length > 0
                      ? 'Bu haftaki konularım'
                      : 'Okulda bu hafta'
                    : `${selectedWeek}. hafta konuları`}
                </h3>
                {!isCurrentWeekSelected && (
                  <button
                    type="button"
                    onClick={() => handleWeekChange(currentWeek)}
                    className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold leading-tight whitespace-nowrap transition-colors ${r.btnGhost}`}
                  >
                    Bu hafta
                  </button>
                )}
              </div>
              <p className="text-[11.5px] text-muted-foreground">
                {activeWeekGrade ? `${activeWeekGrade.name} · müfredat takvimi` : 'Müfredat takvimi'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={selectedWeek <= MIN_WEEK || weekLoading}
              onClick={() => handleWeekChange(selectedWeek - 1)}
              aria-label="Önceki hafta"
              className={`inline-flex h-8 w-8 items-center justify-center rounded-lg disabled:opacity-40 ${r.iconBtn}`}
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <span className={`shrink-0 tabular-nums ${r.badge}`}>{selectedWeek}. hafta</span>
            <button
              type="button"
              disabled={selectedWeek >= MAX_WEEK || weekLoading}
              onClick={() => handleWeekChange(selectedWeek + 1)}
              aria-label="Sonraki hafta"
              className={`inline-flex h-8 w-8 items-center justify-center rounded-lg disabled:opacity-40 ${r.iconBtn}`}
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className={`mt-3 transition-opacity duration-200 ${weekLoading ? 'opacity-60' : 'opacity-100'}`}>
          {weekError ? (
            <p className="rounded-xl border border-rose-500/25 bg-rose-500/10 px-3.5 py-3 text-xs font-medium text-rose-700 dark:text-rose-300">
              {weekError}
            </p>
          ) : teacherWeekTopics.length === 0 ? (
            <div className={`rounded-xl px-4 py-3.5 text-center text-xs text-muted-foreground ${r.item}`}>
              {weekLoading
                ? 'Konular yükleniyor...'
                : matchedLessons.length > 0
                  ? `Bu hafta ${activeWeekGrade?.name ?? ''} için seçili derslerinizde kayıtlı konu bulunmuyor.`
                  : 'Bu hafta için kayıtlı konu bulunmuyor.'}
            </div>
          ) : (
            <ul className="flex flex-col gap-2">
              {teacherWeekTopics.map((t) => {
                const body = (
                  <>
                    {t.imageUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={t.imageUrl}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        className="h-11 w-14 shrink-0 rounded-lg bg-surface-elevated object-cover"
                      />
                    ) : (
                      <span
                        className={`flex h-11 w-14 shrink-0 items-center justify-center rounded-lg border ${subjectStyle(t.lessonName).tint}`}
                        aria-hidden="true"
                      >
                        <SubjectIcon lessonName={t.lessonName} size="sm" variant="solid" />
                      </span>
                    )}
                    <span className="min-w-0 flex-1">
                      <span className="block text-[14px] font-bold leading-snug text-default">{t.lessonName}</span>
                      <span className="mt-0.5 block text-xs text-muted-foreground">{t.title}</span>
                    </span>
                    {t.href && (
                      <ChevronRight
                        className={`h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 ${r.accent}`}
                        aria-hidden="true"
                      />
                    )}
                  </>
                );
                const cls = `group flex items-center gap-3 rounded-xl px-3 py-2.5 active:scale-[0.99] ${r.item} ${r.itemHover}`;
                return (
                  <li key={t.id}>
                    {t.href ? (
                      <Link href={t.href} className={cls}>
                        {body}
                      </Link>
                    ) : (
                      <div className={cls}>{body}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </section>
  ) : null;

  return (
    <section aria-labelledby="ogretmen-baslik" className="flex flex-col gap-4">
      {/* İnce Karşılama Şeridi (Mobil + Masaüstü ortak) */}
      <header className={`flex flex-col gap-3 rounded-[20px] px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-5 ${r.panel}`}>
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h1 id="ogretmen-baslik" className={`text-lg leading-tight sm:text-xl ${r.chrome}`}>
              {firstName ? `Hoş geldiniz, ${firstName} Hocam` : 'Hoş geldiniz Hocam'}
            </h1>
            {isVerified && <TeacherVerifiedBadge verified />}
          </div>
          <p className="mt-0.5 text-xs text-muted-foreground">
            <span className="font-semibold text-default">{week}. Hafta</span>
            {today ? ` · ${formatTodayTr(today)}` : ''}
            {summary?.schoolName ? ` · ${summary.schoolName}` : ''}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:shrink-0">
          <button
            type="button"
            onClick={() => setFeedbackOpen(true)}
            className={`inline-flex min-h-9 items-center gap-1.5 rounded-xl px-3 text-xs font-semibold ${r.btnGhost}`}
          >
            <MessageSquareHeart className="h-3.5 w-3.5" aria-hidden="true" />
            Görüş / Öneri
          </button>
          <Link
            href={primaryCtaHref}
            className={`inline-flex min-h-9 items-center gap-1.5 rounded-xl px-4 text-xs font-bold text-white transition duration-200 active:scale-[0.98] ${r.btnNeon} ${r.btnText}`}
          >
            {primaryCtaLabel}
            <ChevronRight className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
          </Link>
        </div>
      </header>

      {/* Ana Çalışma Masası: Masaüstünde 2 sütun, mobilde aynı kartlar alt alta */}
      <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="flex min-w-0 flex-col gap-4">
          {lessonsAndWeekSection}
        </div>

        <aside className="flex flex-col gap-4" aria-label="Yazılı işlerim">
          <ExamPapersCard
            drafts={drafts}
            loading={summaryLoading}
            selectedGrade={selectedDraftGrade}
            onSelectGrade={setSelectedDraftGrade}
          />
          {summary && <UpcomingExamsCard exams={summary.upcomingExams} today={today} />}
          {summary && <RecentDownloadsCard activities={summary.activities} />}
        </aside>
      </div>

      <FeedbackSheet
        open={feedbackOpen}
        onClose={() => setFeedbackOpen(false)}
        variant="teacher"
        source="teacher_home"
        isAuthenticated
      />
    </section>
  );
}
