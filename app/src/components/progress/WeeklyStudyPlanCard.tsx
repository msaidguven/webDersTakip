'use client';

// Yazılı & Müfredat Odaklı "Bu Hafta Ne Çalışmalı?" kartı (/ilerlemem).
// Sınıfın güncel haftası ve yayındaki yazılı kapsamı (/api/student/weekly-plan) ile öğrencinin
// kişisel konu ustalığını (useTopicMastery) ve okuma ilerlemesini (useTopicContentProgress)
// birleştirip en fazla 4 net çalışma adımı önerir.
import { useMemo } from 'react';
import Link from "@/app/src/components/AppLink";
import useSWR from 'swr';
import { ArrowRight, BookOpen, CalendarClock, CheckCircle2, ClipboardCheck, Flame, ListChecks } from 'lucide-react';
import { useTopicMastery } from '@/app/src/hooks/useTopicMastery';
import { useTopicContentProgress } from '@/app/src/hooks/useTopicContentProgress';
import type { TopicMastery } from '@/app/src/lib/topicMastery';
import type { WeeklyPlanResponse } from '@/app/api/student/weekly-plan/route';
import { subjectStyle } from '@/app/src/lib/subjectStyle';
import r from '../robotic/robotic.module.css';

interface StudyRecommendation {
  topic: TopicMastery;
  lessonId: number;
  lessonName: string;
  reasonLabel: string;
  reasonTone: 'exam' | 'week' | 'weak';
  priority: number;
  isRead: boolean;
  isViewed: boolean;
  examPath: string | null;
}

async function fetchWeeklyPlan(url: string): Promise<WeeklyPlanResponse | null> {
  const res = await fetch(url);
  if (!res.ok) return null;
  return (await res.json()) as WeeklyPlanResponse;
}

export function WeeklyStudyPlanCard() {
  const { data: mastery, isLoading: masteryLoading } = useTopicMastery();
  const { data: contentMap } = useTopicContentProgress();
  const gradeId = mastery?.gradeId ?? null;

  const { data: plan, isLoading: planLoading } = useSWR<WeeklyPlanResponse | null>(
    gradeId ? `/api/student/weekly-plan?gradeId=${gradeId}` : null,
    fetchWeeklyPlan,
    { revalidateOnFocus: false, dedupingInterval: 60_000 }
  );

  const computed = useMemo(() => {
    if (!mastery) return null;

    const thisWeekSet = new Set(plan?.thisWeekTopicIds ?? []);
    const examByTopicId = new Map<number, { label: string; path: string }>();
    const examTopicIds = new Set<number>();
    const currentWeek = plan?.week ?? 0;
    // Yalnız güncel veya yaklaşan dönem yazılısı (weekTo >= currentWeek - 1) aktif yazılı odağı olur;
    // geçmiş yazılılar bu haftanın müfredat konularının önüne geçmez.
    const activeExams = (plan?.exams ?? []).filter((ex) => currentWeek === 0 || ex.weekTo >= currentWeek - 1);

    for (const ex of activeExams) {
      for (const tid of ex.topicIds) {
        examTopicIds.add(tid);
        if (!examByTopicId.has(tid)) {
          examByTopicId.set(tid, { label: ex.label, path: ex.path });
        }
      }
    }

    const candidates: StudyRecommendation[] = [];
    let examReadyTopics = 0;
    let examTotalTopics = 0;

    for (const lesson of mastery.lessons) {
      // Tüm ünitelerdeki benzersiz konular (sorusu olmayanlar dahil)
      for (const unit of lesson.units) {
        for (const topic of unit.topics) {
          const cp = contentMap?.[topic.id];
          const isRead = Boolean(cp?.isCompleted);
          const isViewed = Boolean(cp?.lastViewedAt);
          const inExam = examTopicIds.has(topic.id);
          const inWeek = thisWeekSet.has(topic.id);
          const isReady = topic.state === 'learned' || (topic.total === 0 && isRead);

          if (inExam) {
            examTotalTopics += 1;
            if (isReady || (topic.solved >= 5 && (topic.accuracy ?? 0) >= 70)) {
              examReadyTopics += 1;
            }
          }

          // Tamamen öğrenilmiş (learned) ve okunmuş konuları önerme
          if (isReady) continue;

          let priority = 0;
          let reasonLabel = '';
          let reasonTone: StudyRecommendation['reasonTone'] = 'week';

          if (inExam && topic.state === 'weak') {
            priority = 100 - (topic.accuracy ?? 0);
            reasonLabel = 'Yazılı · Zorlanıyorsun';
            reasonTone = 'exam';
          } else if (inExam && !isRead && topic.solved === 0) {
            priority = 85;
            reasonLabel = 'Yazılı Konusu';
            reasonTone = 'exam';
          } else if (inExam) {
            priority = 75 - Math.min(20, topic.solved);
            reasonLabel = 'Yazılı Tekrarı';
            reasonTone = 'exam';
          } else if (inWeek && topic.state === 'weak') {
            priority = 72;
            reasonLabel = `${plan?.week ?? ''}. Hafta · Tekrar`;
            reasonTone = 'week';
          } else if (inWeek) {
            priority = 65 - (isRead ? 8 : 0) - Math.min(10, topic.solved);
            reasonLabel = plan?.week ? `Bu Hafta · ${plan.week}. Hafta` : 'Bu Hafta';
            reasonTone = 'week';
          } else if (topic.state === 'weak') {
            priority = 55 - (topic.accuracy ?? 0) * 0.3;
            reasonLabel = 'Zorlandığın Konu';
            reasonTone = 'weak';
          } else {
            continue;
          }

          candidates.push({
            topic,
            lessonId: lesson.id,
            lessonName: lesson.name,
            reasonLabel,
            reasonTone,
            priority,
            isRead,
            isViewed,
            examPath: examByTopicId.get(topic.id)?.path ?? null,
          });
        }
      }
    }

    candidates.sort((a, b) => b.priority - a.priority);

    // Ders çeşitliliği: aynı dersten en fazla 2 öneri, toplam en fazla 4 kart
    const picked: StudyRecommendation[] = [];
    const perLesson = new Map<number, number>();
    for (const c of candidates) {
      const cnt = perLesson.get(c.lessonId) ?? 0;
      if (cnt >= 2) continue;
      picked.push(c);
      perLesson.set(c.lessonId, cnt + 1);
      if (picked.length >= 4) break;
    }

    const examReadyPct = examTotalTopics > 0 ? Math.round((examReadyTopics / examTotalTopics) * 100) : null;
    const firstExamPath = activeExams[0]?.path ?? plan?.exams?.[0]?.path ?? null;

    return {
      picked,
      examTotalTopics,
      examReadyTopics,
      examReadyPct,
      firstExamPath,
    };
  }, [mastery, contentMap, plan]);

  if (masteryLoading || planLoading) {
    return <div aria-busy="true" aria-label="Haftalık çalışma planı yükleniyor" className="h-44 animate-pulse rounded-2xl bg-surface-elevated" />;
  }

  if (!mastery || !computed) return null;

  const hasExams = computed.examTotalTopics > 0 && plan?.activeExamLabel;

  return (
    <section aria-labelledby="haftalik-plan-baslik" className={`flex flex-col gap-4 p-4 sm:p-6 ${r.panel}`}>
      {/* Üst başlık + Yazılı hazırlık çubuğu */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-1">
          <span className={`inline-flex w-fit items-center gap-1.5 ${r.label}`}>
            <CalendarClock className="h-3.5 w-3.5" aria-hidden="true" />
            {plan?.week ? `${plan.week}. öğretim haftası` : 'Haftalık odak'}
            {hasExams ? ` · ${plan.activeExamLabel}` : ''}
          </span>
          <h2 id="haftalik-plan-baslik" className={`text-lg font-bold tracking-tight text-default uppercase sm:text-xl ${r.display}`}>
            Bu Hafta Ne Çalışmalı?
          </h2>
        </div>

        {hasExams && computed.examReadyPct !== null && (
          <div className="flex flex-wrap items-center gap-3 rounded-xl border border-[var(--edge)] bg-[var(--bg)]/55 px-3.5 py-2">
            <div className="flex flex-col gap-1">
              <span className="text-[11px] font-bold text-muted-foreground">
                {plan.activeExamLabel} hazırlığı ·{' '}
                <strong className="text-default">
                  {computed.examReadyTopics}/{computed.examTotalTopics} konu
                </strong>
              </span>
              <div className={`h-1.5 w-36 ${r.track}`} role="progressbar" aria-valuenow={computed.examReadyPct} aria-valuemin={0} aria-valuemax={100}>
                <div className={r.fill} style={{ width: `${Math.max(computed.examReadyPct, 4)}%` }} />
              </div>
            </div>
            <span className={`text-sm font-extrabold tabular-nums ${r.accent}`}>%{computed.examReadyPct}</span>
            {computed.firstExamPath && (
              <Link
                href={computed.firstExamPath}
                className="inline-flex items-center gap-1 rounded-lg border border-[var(--edge)] bg-[var(--panel-solid)] px-2.5 py-1 text-xs font-bold text-default transition-colors hover:border-cyan-500/50"
              >
                <ClipboardCheck className="h-3.5 w-3.5 text-cyan-500" aria-hidden="true" />
                Yazılılar
              </Link>
            )}
          </div>
        )}
      </div>

      {computed.picked.length === 0 ? (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4">
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-500" aria-hidden="true" />
            <div>
              <p className="text-sm font-bold text-default">Bu haftanın ve yazılı kapsamının önündesin!</p>
              <p className="text-xs text-muted-foreground">Soru Defterim&apos;den yanlış yaptığın soruları tekrar ederek formunu koru.</p>
            </div>
          </div>
          <Link
            href="/ilerlemem/defterim"
            className="inline-flex min-h-9 items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 text-xs font-bold text-white hover:bg-emerald-700"
          >
            Soru Defterim <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      ) : (
        <ul className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {computed.picked.map((rec) => {
            const st = subjectStyle(rec.lessonName);
            const badgeCls =
              rec.reasonTone === 'exam'
                ? 'border-amber-500/35 bg-amber-500/12 text-amber-800 dark:text-amber-300'
                : rec.reasonTone === 'weak'
                  ? 'border-rose-500/35 bg-rose-500/12 text-rose-700 dark:text-rose-300'
                  : 'border-cyan-500/35 bg-cyan-500/12 text-cyan-800 dark:text-cyan-300';

            const statusParts: string[] = [];
            statusParts.push(rec.isRead ? 'Konu okundu ✓' : rec.isViewed ? 'Konu yarıda' : 'Konu okunmadı');
            if (rec.topic.total > 0) {
              statusParts.push(
                rec.topic.accuracy != null
                  ? `${rec.topic.solved}/${rec.topic.total} soru · %${rec.topic.accuracy}`
                  : `${rec.topic.solved}/${rec.topic.total} soru`
              );
            }

            return (
              <li
                key={rec.topic.id}
                className={`flex flex-col justify-between gap-3 rounded-2xl p-4 ${r.item}`}
              >
                <div className="flex flex-col gap-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-default">
                      <span className={`h-2 w-2 rounded-full ${st.bar}`} aria-hidden="true" />
                      {rec.lessonName}
                    </span>
                    <span className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-bold ${badgeCls}`}>
                      {rec.reasonTone === 'exam' && <Flame className="h-3 w-3" aria-hidden="true" />}
                      {rec.reasonLabel}
                    </span>
                  </div>
                  <p className="text-sm font-extrabold leading-snug text-default">{rec.topic.title}</p>
                  <p className="text-xs text-muted-foreground">{statusParts.join(' · ')}</p>
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  {rec.topic.contentHref && (
                    <Link
                      href={rec.topic.contentHref}
                      className={`inline-flex min-h-9 flex-1 items-center justify-center gap-1.5 rounded-xl px-3 text-xs font-bold ${
                        !rec.isRead ? `${r.btnNeon} text-white` : `${r.btnGhost} text-default`
                      }`}
                    >
                      <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                      {rec.isRead ? 'Tekrar Oku' : 'Konuyu Oku'}
                    </Link>
                  )}
                  {rec.topic.href && rec.topic.total > 0 && (
                    <Link
                      href={rec.topic.href}
                      className={`inline-flex min-h-9 flex-1 items-center justify-center gap-1.5 rounded-xl px-3 text-xs font-bold ${
                        rec.isRead ? `${r.btnNeon} text-white` : `${r.btnGhost} text-default`
                      }`}
                    >
                      <ListChecks className="h-3.5 w-3.5" aria-hidden="true" />
                      Soru Çöz
                    </Link>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
