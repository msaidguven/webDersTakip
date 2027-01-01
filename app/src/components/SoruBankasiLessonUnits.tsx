'use client';

// Soru bankası ders sayfasındaki (/soru-bankasi/[sinif]/[ders]) ünite kartları (2026-10-03
// yenilemesi): görsel + "N. ünite" + başlık + konu/soru sayısı, kartın altında ünitenin konuları
// (her biri kendi soru bankası sayfasına) — öğrenciye kısayol, Google'a iç bağlantı.
// Başlık/sayılar/görsel SSR'dan (ISR'a uygun); ilerleme YALNIZ giriş yapmış kullanıcıya, client'ta
// /api/soru-bankasi/units-progress ile tüm üniteler TEK istekte (misafir hiç istek atmaz).
import { useEffect, useMemo, useState } from 'react';
import Link from "@/app/src/components/AppLink";
import { ChevronRight } from 'lucide-react';
import { NeonSubjectIcon } from './robotic/NeonSubjectIcon';
import { NeonCount } from './robotic/NeonCount';
import { useAuth } from '@/app/src/context/AuthContext';
import { useProfileRole } from '@/app/src/hooks/useIsAdmin';
import { useTopicMastery } from '@/app/src/hooks/useTopicMastery';
import type { TopicMastery } from '@/app/src/lib/topicMastery';
import { hasClientSession } from '@/app/src/lib/clientSession';
import r from './robotic/robotic.module.css';

interface UnitForList {
  id: number;
  number: number;
  title: string;
  slug: string;
  questionCount: number;
  imageUrl: string | null;
  topics: { id: number; number: number; title: string; slug: string; questionCount: number }[];
}

interface UnitStatus {
  poolSize: number;
  solved: number;
  correct: number;
}

export default function SoruBankasiLessonUnits({
  units,
  lessonName,
  gradeSlug,
  lessonSlug,
}: {
  units: UnitForList[];
  lessonName: string;
  gradeSlug: string;
  lessonSlug: string;
}) {
  const { user } = useAuth();
  const role = useProfileRole();
  const isStudent = Boolean(user && role !== null && role !== 'teacher');
  const { data: mastery } = useTopicMastery();
  const [statusByUnit, setStatusByUnit] = useState<Record<number, UnitStatus>>({});

  const masteryByTopicId = useMemo(() => {
    const map = new Map<number, TopicMastery>();
    if (!mastery) return map;
    for (const lesson of mastery.lessons) {
      for (const unit of lesson.units) {
        for (const tp of unit.topics) {
          map.set(tp.id, tp);
        }
      }
    }
    return map;
  }, [mastery]);

  useEffect(() => {
    let cancelled = false;
    const unitIds = units.filter((unit) => unit.questionCount > 0).map((unit) => unit.id);
    if (!unitIds.length) return;
    hasClientSession()
      .then((loggedIn) => (loggedIn ? fetch(`/api/soru-bankasi/units-progress?unitIds=${unitIds.join(',')}`) : null))
      .then((res) => (res?.ok ? res.json() : null))
      .then((data: { units: Record<number, UnitStatus> } | null) => {
        if (!cancelled && data) setStatusByUnit(data.units);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gradeSlug, lessonSlug]);

  if (!units.length) return <p className="py-8 text-center text-sm text-muted-foreground">Bu derste henüz ünite eklenmemiş.</p>;

  return (
    <ol className="flex flex-col gap-4">
      {units.map((unit) => {
        const unitHref = `/soru-bankasi/${gradeSlug}/${lessonSlug}/${unit.slug}`;
        const status = statusByUnit[unit.id];
        const showProgress = !!status && status.solved > 0;
        const percent = status && status.poolSize > 0 ? Math.min(100, Math.round((status.solved / status.poolSize) * 100)) : 0;
        const available = unit.questionCount > 0;
        return (
          <li key={unit.slug} className={`overflow-hidden rounded-[20px] ${r.panel}`}>
            <div className={`flex items-center gap-2.5 p-2.5 sm:gap-4 sm:p-4 ${available ? '' : 'opacity-70'}`}>
              {unit.imageUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={unit.imageUrl} alt="" loading="lazy" decoding="async" className="h-14 w-[72px] shrink-0 rounded-xl bg-surface-elevated object-cover sm:h-20 sm:w-32" />
              ) : (
                <NeonSubjectIcon lessonName={lessonName} className="h-14 w-[72px] sm:h-20 sm:w-32" iconClassName="h-6 w-6 sm:h-7 sm:w-7" />
              )}
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className={`truncate text-[11px] font-semibold sm:text-xs ${r.accent}`}>{unit.number}. ünite</span>
                  {available && role !== 'teacher' && (
                    <Link
                      href={unitHref}
                      aria-label={`${unit.title} ünite genel tekrar testi`}
                      className={`inline-flex min-h-7 shrink-0 items-center gap-0.5 rounded-lg px-2 text-[10px] font-bold whitespace-nowrap transition-colors sm:min-h-8 sm:gap-1 sm:rounded-xl sm:px-3 sm:text-xs ${r.btnGhost} ${r.btnText}`}
                    >
                      <span className="sm:hidden">Tekrar testi</span>
                      <span className="hidden sm:inline">Ünite Genel Tekrar Testi</span>
                      <ChevronRight className="h-3 w-3 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                    </Link>
                  )}
                </div>
                <h3 className={`mt-0.5 text-[15px] font-bold leading-snug text-default sm:text-lg ${r.display}`}>{unit.title}</h3>
                {!available ? (
                  <span className="mt-0.5 block text-xs text-muted-foreground sm:mt-1 sm:text-sm">Sorular yakında eklenecek</span>
                ) : showProgress ? (
                  <span className="mt-1.5 block sm:mt-2">
                    <span className="flex items-center justify-between gap-2 text-[10.5px] text-muted-foreground sm:text-xs">
                      <span className="truncate">
                        <span className="font-semibold text-default">{status.solved}/{status.poolSize}</span> çözüldü
                      </span>
                      <span className="shrink-0">%{Math.round((status.correct / status.solved) * 100)} doğruluk</span>
                    </span>
                    <span className="mt-1 block h-1.5 overflow-hidden rounded-full bg-surface-elevated" aria-hidden="true">
                      <span className={`block h-full rounded-full ${r.btnNeon}`} style={{ width: `${percent}%` }} />
                    </span>
                  </span>
                ) : (
                  <span className="mt-1 flex flex-wrap items-center gap-2.5 sm:mt-1.5 sm:gap-3">
                    <NeonCount value={unit.topics.length} unit="konu" />
                    <NeonCount value={unit.questionCount} unit="soru" />
                  </span>
                )}
              </div>
            </div>
            {unit.topics.length > 0 && (
              isStudent ? (
                <ul
                  className="grid grid-cols-1 gap-2 border-t border-default bg-zinc-100/80 p-2.5 dark:bg-black/20 sm:grid-cols-2 sm:gap-2.5 sm:p-3.5"
                  aria-label={`${unit.title} konuları`}
                >
                  {unit.topics.map((topic) => {
                    const mt = masteryByTopicId.get(topic.id);
                    const solved = mt?.solved ?? 0;
                    const totalQ = mt?.total ?? topic.questionCount;
                    const accuracyPct =
                      solved > 0 && mt?.correct != null
                        ? Math.round((mt.correct / solved) * 100)
                        : mt?.accuracy ?? null;
                    const correctCount =
                      solved > 0
                        ? mt?.correct != null
                          ? Math.min(solved, Math.max(0, mt.correct))
                          : mt?.accuracy != null
                            ? Math.round((mt.accuracy / 100) * solved)
                            : 0
                        : 0;
                    const wrongCount = Math.max(0, solved - correctCount);
                    const correctPct = totalQ > 0 ? Math.min(100, (correctCount / totalQ) * 100) : 0;
                    const wrongPct = totalQ > 0 ? Math.min(100 - correctPct, (wrongCount / totalQ) * 100) : 0;
                    const accuracyTextClass =
                      accuracyPct == null
                        ? r.muted
                        : accuracyPct >= 80
                          ? 'text-emerald-600 dark:text-emerald-400'
                          : accuracyPct >= 60
                            ? 'text-amber-600 dark:text-amber-400'
                            : 'text-rose-600 dark:text-rose-400';

                    const inner = (
                      <>
                        <div className="flex items-center justify-between gap-2">
                          <span className={`text-[11px] font-bold ${r.mono} ${topic.questionCount > 0 ? r.accent : r.muted}`}>
                            Konu {unit.number}.{topic.number}
                          </span>
                          <div className="flex items-center gap-1.5">
                            {topic.questionCount > 0 ? (
                              <span className={`text-[10.5px] font-medium ${r.mono} ${r.muted}`}>
                                {topic.questionCount} soru
                              </span>
                            ) : (
                              <span className={`rounded border px-1.5 py-0.5 text-[9.5px] font-semibold uppercase ${r.mono} ${r.divider} ${r.muted}`}>
                                Yakında
                              </span>
                            )}
                            {topic.questionCount > 0 && (
                              <ChevronRight className={`h-3.5 w-3.5 opacity-45 transition-all group-hover:translate-x-0.5 group-hover:opacity-100 ${r.accent}`} />
                            )}
                          </div>
                        </div>

                        <p className={`mt-0.5 line-clamp-2 text-[13.5px] font-bold leading-snug sm:mt-1.5 sm:min-h-[2.5rem] sm:text-[14px] ${r.ink} ${topic.questionCount > 0 ? 'transition-colors group-hover:text-[var(--neon)]' : 'opacity-75'}`}>
                          {topic.title}
                        </p>

                        <div className="mt-2 sm:mt-2.5">
                          <div className="mb-1 flex items-center justify-between gap-2 text-[10px] sm:mb-1.5 sm:text-[10.5px]">
                            <span className="font-semibold text-muted-foreground tabular-nums">
                              {solved > 0 ? `${solved}/${totalQ} çözüldü` : 'Henüz çözülmedi'}
                            </span>
                            {solved > 0 && (
                              <span className={`flex items-center gap-1.5 font-bold tabular-nums ${r.mono}`}>
                                <span className="text-emerald-600 dark:text-emerald-400" title="Doğru">{correctCount}D</span>
                                <span className="text-rose-600 dark:text-rose-400" title="Yanlış">{wrongCount}Y</span>
                                {accuracyPct != null && (
                                  <span className={accuracyTextClass}>%{accuracyPct}</span>
                                )}
                              </span>
                            )}
                          </div>
                          <div
                            className="flex h-1.5 overflow-hidden rounded-full bg-zinc-200 dark:bg-white/10 sm:h-2"
                            role="img"
                            aria-label={solved > 0 ? `${correctCount} doğru, ${wrongCount} yanlış, ${Math.max(0, totalQ - solved)} çözülmemiş` : 'Henüz soru çözülmedi'}
                          >
                            {correctPct > 0 && (
                              <div
                                className="h-full bg-emerald-500 transition-all duration-300"
                                style={{ width: `${correctPct}%` }}
                              />
                            )}
                            {wrongPct > 0 && (
                              <div
                                className="h-full bg-rose-500 transition-all duration-300"
                                style={{ width: `${wrongPct}%` }}
                              />
                            )}
                          </div>
                        </div>
                      </>
                    );

                    const cardCls = `group flex flex-col justify-between rounded-xl border border-zinc-200 bg-[var(--panel-solid)] p-2.5 shadow-sm shadow-zinc-900/[0.04] transition-all dark:border-white/15 dark:shadow-none sm:rounded-2xl sm:p-3.5 ${
                      solved > 0 ? 'border-l-[3px] border-l-[var(--neon)]' : ''
                    } ${
                      topic.questionCount > 0 ? 'hover:-translate-y-0.5 hover:border-[var(--neon)]/60 hover:shadow-md' : 'opacity-65'
                    }`;

                    return (
                      <li key={topic.id}>
                        {topic.questionCount > 0 ? (
                          <Link
                            href={`${unitHref}/${topic.slug}`}
                            className={cardCls}
                          >
                            {inner}
                          </Link>
                        ) : (
                          <div className={cardCls}>
                            {inner}
                          </div>
                        )}
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <ul className="divide-y divide-[var(--border)] border-t border-default" aria-label={`${unit.title} konuları`}>
                  {unit.topics.map((topic) =>
                    topic.questionCount > 0 ? (
                      <li key={topic.id}>
                        <Link href={`${unitHref}/${topic.slug}`} className="group flex min-h-11 items-center gap-3 px-4 py-2.5 text-sm transition-colors hover:bg-surface-elevated/60">
                          <span className="w-6 shrink-0 text-xs font-semibold text-muted-foreground">{topic.number}.</span>
                          <span className={`min-w-0 flex-1 font-medium text-default ${r.groupHoverAccent}`}>{topic.title}</span>
                          <span className="shrink-0 text-xs text-muted-foreground">{topic.questionCount} soru</span>
                        </Link>
                      </li>
                    ) : (
                      <li key={topic.id} className="flex min-h-11 items-center gap-3 px-4 py-2.5 text-sm opacity-70">
                        <span className="w-6 shrink-0 text-xs font-semibold text-muted-foreground">{topic.number}.</span>
                        <span className="min-w-0 flex-1 font-medium text-default">{topic.title}</span>
                        <span className="shrink-0 text-xs text-muted-foreground">Sorular yakında eklenecek</span>
                      </li>
                    )
                  )}
                </ul>
              )
            )}
          </li>
        );
      })}
    </ol>
  );
}
