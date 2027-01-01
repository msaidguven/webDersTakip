'use client';

// /soru-bankasi/[sinif] sayfasının 2 sütunlu merkez kabuğu:
// - Giriş yapmış öğrenciye özel kişisel üst panel (günlük hedef çubuğu, seri, yarım test / tekrar)
// - Sol ana sütun: Dersler (öğrenciye özel ilerleme çubuğu + yarım test / sıradaki 10 soru kısayolu) + Günün Sorusu
// - Sağ yan sütun: Bu haftanın kazanım testleri + Yeni sorular eklenen konular (yalnız bu sınıf)
// Tüm kişiselleştirme istemci tarafında (useStudentToday) çalışır; ISR/SEO önbelleği bozulmaz.
import { useMemo } from 'react';
import Link from "@/app/src/components/AppLink";
import { ArrowRight, ChevronRight, Flame, Play, RotateCcw, Sparkles } from 'lucide-react';
import { useAuth } from '@/app/src/context/AuthContext';
import { useProfileRole } from '@/app/src/hooks/useIsAdmin';
import { useMyProfileBasics } from '@/app/src/hooks/useMyGradeSlug';
import { useStudentToday } from '@/app/src/hooks/useStudentToday';
import { buildSoruBankasiLessonPath } from '@/app/src/lib/soruBankasiPaths';
import { sequentialTestHref } from '@/app/src/lib/sequentialTest';
import type { SoruBankasiGradeHighlights } from '@/app/src/lib/soruBankasiHubData';
import type { LessonProgress } from '@/app/src/models/types';
import { DailyQuestionOfTheDay } from '@/app/src/components/home/DailyQuestionCard';
import { TopicRow } from '@/app/src/components/home/HomeHighlightPrimitives';
import { NeonCount } from '@/app/src/components/robotic/NeonCount';
import { NeonSubjectIcon } from '@/app/src/components/robotic/NeonSubjectIcon';
import r from '@/app/src/components/robotic/robotic.module.css';

interface LessonCardItem {
  name: string;
  slug: string;
  questionCount: number;
}

export function SoruBankasiGradeHubClient({
  gradeSlug,
  gradeName,
  lessons,
  highlights,
}: {
  gradeSlug: string;
  gradeName: string;
  lessons: LessonCardItem[];
  highlights: SoruBankasiGradeHighlights;
}) {
  const { isAuthenticated } = useAuth();
  const role = useProfileRole();
  const basics = useMyProfileBasics();
  const isStudent = isAuthenticated && role === 'student';
  const { data: studentData } = useStudentToday();

  const isOwnGrade = Boolean(
    isStudent &&
      studentData &&
      (!basics?.gradeSlug || basics.gradeSlug === gradeSlug),
  );

  const lessonProgressBySlug = useMemo(() => {
    const map = new Map<string, LessonProgress>();
    if (!isOwnGrade || !studentData) return map;
    for (const item of lessons) {
      const targetHref = buildSoruBankasiLessonPath(gradeSlug, item.slug);
      const normName = item.name.toLocaleLowerCase('tr-TR');
      const found = studentData.lessons.find(
        (lp) =>
          lp.soruBankasiHref === targetHref ||
          lp.name.toLocaleLowerCase('tr-TR') === normName,
      );
      if (found) map.set(item.slug, found);
    }
    return map;
  }, [gradeSlug, isOwnGrade, lessons, studentData]);

  const { dailyQuestionSet, week, weekTopics, recentTopics } = highlights;
  const showRecentTopics = !isStudent && recentTopics.length > 0;
  const hasSidebar = weekTopics.length > 0 || showRecentTopics;

  const dailyProgress = studentData?.dailyProgress ?? 0;
  const dailyGoal = Math.max(1, studentData?.dailyGoal ?? 20);
  const remainingToday = Math.max(0, dailyGoal - dailyProgress);
  const dailyPct = Math.min(100, Math.round((dailyProgress / dailyGoal) * 100));
  const resumeTask = studentData?.tasks.find((t) => t.kind === 'resume') ?? null;

  return (
    <div className="mt-6 flex flex-col gap-5 sm:mt-8 sm:gap-6">
      {/* 1. Giriş yapmış öğrenciye özel kişisel üst panel */}
      {isStudent && studentData && (
        <section
          aria-label="Kişisel günlük özet"
          className={`flex flex-col gap-3.5 rounded-2xl p-4 sm:p-5 ${r.panel}`}
        >
          {/* Üst satır: Karşılama + Seri rozeti (mobilde sağa yaslı) + masaüstü aksiyonları */}
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
            <div className="flex min-w-0 items-center justify-between gap-2.5 sm:justify-start">
              <span className="truncate text-[15px] font-extrabold tracking-tight text-default sm:text-base">
                {studentData.firstName ? `Merhaba ${studentData.firstName}` : 'Bugünkü durumun'}
              </span>
              {studentData.streak > 0 && (
                <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 text-[11px] font-bold text-amber-600 dark:border-amber-400/25 dark:bg-amber-400/10 dark:text-amber-300 sm:text-xs">
                  <Flame className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{studentData.streak} gün seri</span>
                </span>
              )}
            </div>

            {(resumeTask?.kind === 'resume' || studentData.dueSrs > 0) && (
              <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center">
                {resumeTask && resumeTask.kind === 'resume' && (
                  <Link
                    href={resumeTask.href}
                    className={`group flex min-h-[44px] w-full items-center justify-between gap-2.5 rounded-xl px-3.5 py-2.5 text-[13px] font-semibold transition-[border-color,background-color,box-shadow,transform] active:scale-[0.99] sm:inline-flex sm:min-h-0 sm:w-auto sm:justify-center sm:gap-1.5 sm:px-3 sm:py-1.5 sm:text-xs sm:font-bold sm:uppercase sm:tracking-wider ${r.btnGhost}`}
                  >
                    <span className="flex min-w-0 items-center gap-2.5 sm:gap-1.5">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-cyan-500/15 sm:h-auto sm:w-auto sm:bg-transparent">
                        <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                      </span>
                      <span className="truncate">
                        <span className="sm:hidden">Kaldığın yerden devam et</span>
                        <span className="hidden sm:inline">
                          Devam et ({resumeTask.answered}/{resumeTask.total})
                        </span>
                      </span>
                    </span>
                    <span className="flex shrink-0 items-center gap-1.5 sm:hidden">
                      <span className="rounded-md bg-cyan-500/15 px-2 py-0.5 text-[11px] font-bold tabular-nums">
                        {resumeTask.answered}/{resumeTask.total}
                      </span>
                      <ChevronRight className="h-4 w-4 opacity-70" aria-hidden="true" />
                    </span>
                  </Link>
                )}

                {studentData.dueSrs > 0 && (
                  <Link
                    href="/tekrar"
                    className={`flex min-h-[44px] w-full items-center justify-between gap-2.5 rounded-xl px-3.5 py-2.5 text-[13px] font-semibold text-white transition-[box-shadow,transform,opacity] active:scale-[0.99] sm:inline-flex sm:min-h-0 sm:w-auto sm:justify-center sm:gap-1.5 sm:px-3 sm:py-1.5 sm:text-xs sm:font-bold sm:uppercase sm:tracking-wider ${r.btnNeon} max-sm:!shadow-sm`}
                  >
                    <span className="flex min-w-0 items-center gap-2.5 sm:gap-1.5">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/15 sm:h-auto sm:w-auto sm:bg-transparent">
                        <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <span className="truncate tabular-nums">
                        {studentData.dueSrs} tekrar sorusu
                      </span>
                    </span>
                    <ArrowRight className="h-4 w-4 shrink-0 opacity-90 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                  </Link>
                )}
              </div>
            )}
          </div>

          {/* Günlük hedef ilerleme çubuğu */}
          <div className="flex flex-col gap-1.5 border-t border-slate-200/70 pt-3 dark:border-slate-700/50 sm:border-t-0 sm:pt-0">
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-default sm:font-bold">
                Günlük hedef:{' '}
                <span className={`font-bold tabular-nums ${r.accent}`}>
                  {dailyProgress} / {dailyGoal}
                </span>{' '}
                <span className="text-muted-foreground sm:font-bold sm:text-default">soru</span>
              </span>
              <span className="shrink-0 text-[11px] font-medium tabular-nums text-muted-foreground sm:text-xs">
                {remainingToday === 0
                  ? 'Bugünkü hedefin tamam ✓'
                  : `${remainingToday} soru kaldı`}
              </span>
            </div>
            <div
              className="h-2 w-full overflow-hidden rounded-full bg-slate-200/80 dark:bg-slate-800"
              role="progressbar"
              aria-valuenow={dailyProgress}
              aria-valuemin={0}
              aria-valuemax={dailyGoal}
              aria-label="Günlük soru hedefi ilerlemesi"
            >
              <div
                className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-emerald-500 transition-[width] duration-300"
                style={{ width: `${dailyPct}%` }}
              />
            </div>
          </div>
        </section>
      )}

      <div className={`grid grid-cols-1 items-start gap-5 lg:gap-6 ${hasSidebar ? 'lg:grid-cols-[minmax(0,1fr)_350px]' : ''}`}>
        {/* Sol ana sütun: Dersler + Günün Sorusu */}
        <div className="flex min-w-0 flex-col gap-5 lg:gap-6">
          <section aria-labelledby="dersler" className={`${r.panel} flex min-w-0 flex-col gap-4 p-5 sm:p-6`}>
            <div>
              <h2 id="dersler" className={`text-lg font-black tracking-tight text-default uppercase sm:text-xl ${r.display}`}>
                {gradeName} Dersleri
              </h2>
              <p className="mt-0.5 text-xs text-muted-foreground sm:text-sm">
                {isOwnGrade
                  ? 'Bir ders seç ya da sıradaki testten doğrudan devam et.'
                  : 'Bir ders seç; üniteleri ve konu testlerini gör.'}
              </p>
            </div>

            {lessons.length ? (
              <ul className={`grid grid-cols-1 gap-3 sm:grid-cols-2 ${!hasSidebar ? 'lg:grid-cols-3' : ''}`}>
                {lessons.map((lesson) => {
                  const prog = lessonProgressBySlug.get(lesson.slug) ?? null;
                  const lessonIdNum = prog ? Number(prog.id) : null;
                  const openTest =
                    lessonIdNum !== null && studentData
                      ? studentData.openTestByLesson.get(lessonIdNum) ?? null
                      : null;
                  const nextStep =
                    lessonIdNum !== null && studentData
                      ? studentData.nextSteps.get(lessonIdNum) ?? null
                      : null;

                  const totalQ = Math.max(lesson.questionCount, prog?.totalQuestions ?? 0);
                  const solvedQ = prog ? Math.min(totalQ, prog.solvedQuestions) : 0;
                  const pct = totalQ > 0 ? Math.min(100, Math.round((solvedQ / totalQ) * 100)) : 0;
                  const quickHref = openTest
                    ? openTest.href
                    : nextStep && nextStep.remaining > 0
                      ? sequentialTestHref(nextStep.lessonId)
                      : null;

                  return (
                    <li
                      key={lesson.slug}
                      className={`flex h-full flex-col justify-between rounded-2xl transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 ${r.item} ${r.itemHover}`}
                    >
                      <Link
                        href={buildSoruBankasiLessonPath(gradeSlug, lesson.slug)}
                        className="group flex items-center gap-3.5 p-3.5"
                      >
                        <NeonSubjectIcon lessonName={lesson.name} className="h-11 w-11 shrink-0" iconClassName="h-5 w-5" />
                        <span className="min-w-0 flex-1">
                          <span className={`block truncate font-bold leading-snug ${r.display} ${r.ink} ${r.groupHoverAccent}`}>
                            {lesson.name}
                          </span>
                          {prog ? (
                            <span className="mt-1.5 block">
                              <span className="flex items-center justify-between gap-2 text-[11px] font-semibold text-muted-foreground">
                                <span>
                                  {solvedQ} / {totalQ} soru
                                </span>
                                <span className={`font-bold ${r.accent}`}>%{pct}</span>
                              </span>
                              <span className="mt-1 block h-1.5 w-full overflow-hidden rounded-full bg-slate-200/80 dark:bg-slate-800">
                                <span
                                  className="block h-full rounded-full bg-gradient-to-r from-cyan-500 to-emerald-500 transition-[width] duration-300"
                                  style={{ width: `${pct}%` }}
                                />
                              </span>
                            </span>
                          ) : (
                            <span className="mt-1 block">
                              <NeonCount value={lesson.questionCount} unit="soru" />
                            </span>
                          )}
                        </span>
                        <ChevronRight className={`h-5 w-5 shrink-0 ${r.muted} ${r.groupHoverAccent}`} aria-hidden="true" />
                      </Link>

                      {/* 2. Öğrenciye özel hızlı test aksiyonu (yarım kalan test veya sıradaki 10 soru) */}
                      {quickHref && (
                        <div className={`border-t px-3.5 py-2 ${r.divider}`}>
                          <Link
                            href={quickHref}
                            className={`inline-flex w-full items-center justify-between gap-2 text-xs font-bold ${r.accent} hover:underline`}
                          >
                            <span className="inline-flex items-center gap-1.5 truncate">
                              {openTest ? (
                                <>
                                  <Play className="h-3 w-3 shrink-0 fill-current" aria-hidden="true" />
                                  <span className="truncate">
                                    Devam et ({openTest.answered}/{openTest.total})
                                  </span>
                                </>
                              ) : (
                                <>
                                  <Sparkles className="h-3 w-3 shrink-0" aria-hidden="true" />
                                  <span className="truncate">
                                    Sıradaki {Math.min(10, nextStep!.remaining)} soru
                                  </span>
                                </>
                              )}
                            </span>
                            <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          </Link>
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
            ) : (
              <p className="py-8 text-center text-sm text-muted-foreground">Bu sınıfta henüz ders eklenmemiş.</p>
            )}
          </section>

          {dailyQuestionSet && (
            <div id="gunun-sorusu-bolumu" className="scroll-mt-24">
              <DailyQuestionOfTheDay set={dailyQuestionSet} />
            </div>
          )}
        </div>

        {/* Sağ yan sütun: Bu Haftanın Kazanım Testleri + Yeni Sorular Eklenen Konular */}
        {hasSidebar && (
          <aside className="flex flex-col gap-5">
            {weekTopics.length > 0 && (
              <section aria-labelledby="sinif-haftanin-testleri" className={`${r.panel} flex flex-col gap-3.5 p-5`}>
                <div>
                  <h2 id="sinif-haftanin-testleri" className="text-base font-black text-default">
                    Bu haftanın kazanım testleri
                  </h2>
                  <p className="text-xs text-muted-foreground">
                    {week}. hafta · {gradeName} müfredatına göre
                  </p>
                </div>
                <ul className="flex flex-col gap-2">
                  {weekTopics.slice(0, 6).map((t) => (
                    <TopicRow
                      key={t.id}
                      title={t.title}
                      subtitle={`${t.lessonName} · ${t.questionCount} soru`}
                      href={t.href}
                      imageUrl={t.imageUrl}
                      lessonName={t.lessonName}
                    />
                  ))}
                </ul>
              </section>
            )}

            {showRecentTopics && (
              <section aria-labelledby="sinif-yeni-sorular" className={`${r.panel} flex flex-col gap-3.5 p-5`}>
                <div>
                  <h2 id="sinif-yeni-sorular" className="text-base font-black text-default">
                    Yeni sorular eklenen konular
                  </h2>
                  <p className="text-xs text-muted-foreground">
                    {gradeName} için en son güncellenen testler
                  </p>
                </div>
                <ul className="flex flex-col gap-2">
                  {recentTopics.map((t) => (
                    <TopicRow
                      key={t.id}
                      title={t.title}
                      subtitle={`${t.lessonName} · ${t.questionCount} soru`}
                      href={t.href}
                      imageUrl={t.imageUrl}
                      lessonName={t.lessonName}
                    />
                  ))}
                </ul>
              </section>
            )}
          </aside>
        )}
      </div>
    </div>
  );
}
