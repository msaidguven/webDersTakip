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
        const body = (
          <>
            {unit.imageUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={unit.imageUrl} alt="" loading="lazy" decoding="async" className="h-16 w-24 shrink-0 rounded-xl bg-surface-elevated object-cover sm:h-20 sm:w-32" />
            ) : (
              <NeonSubjectIcon lessonName={lessonName} className="h-16 w-24 sm:h-20 sm:w-32" iconClassName="h-7 w-7" />
            )}
            <span className="min-w-0 flex-1">
              <span className={`text-xs font-semibold ${r.accent}`}>{unit.number}. ünite</span>
              <span className={`mt-0.5 block text-lg font-bold leading-snug text-default transition-colors ${r.display} ${r.groupHoverAccent}`}>{unit.title}</span>
              {!available ? (
                <span className="mt-1 block text-sm text-muted-foreground">Sorular yakında eklenecek</span>
              ) : showProgress ? (
                <span className="mt-2 block">
                  <span className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
                    <span>
                      <span className="font-semibold text-default">{status.solved}/{status.poolSize}</span> soru çözüldü
                    </span>
                    <span>%{Math.round((status.correct / status.solved) * 100)} doğruluk</span>
                  </span>
                  <span className="mt-1 block h-1.5 overflow-hidden rounded-full bg-surface-elevated" aria-hidden="true">
                    <span className={`block h-full rounded-full ${r.btnNeon}`} style={{ width: `${percent}%` }} />
                  </span>
                </span>
              ) : (
                <span className="mt-1.5 flex flex-wrap items-center gap-3">
                  <NeonCount value={unit.topics.length} unit="konu" />
                  <NeonCount value={unit.questionCount} unit="soru" />
                </span>
              )}
            </span>
            {available && <ChevronRight className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" aria-hidden="true" />}
          </>
        );
        return (
          <li key={unit.slug} className={`overflow-hidden rounded-[20px] ${r.panel}`}>
            {available ? (
              <Link href={unitHref} className="group flex items-center gap-4 p-3 transition-colors hover:bg-surface-elevated/60 sm:p-4">
                {body}
              </Link>
            ) : (
              <div className="group flex items-center gap-4 p-3 opacity-70 sm:p-4">{body}</div>
            )}
            {unit.topics.length > 0 && (
              isStudent ? (
                <ul
                  className="grid grid-cols-1 gap-2.5 border-t border-default p-3 sm:grid-cols-2 sm:p-3.5"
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
                    const completionPct = totalQ > 0 ? Math.min(100, Math.round((solved / totalQ) * 100)) : 0;
                    const accuracyBarClass =
                      accuracyPct == null
                        ? 'bg-transparent'
                        : accuracyPct >= 80
                          ? 'bg-emerald-500'
                          : accuracyPct >= 60
                            ? 'bg-amber-500'
                            : 'bg-rose-500';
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

                        <p className={`mt-1.5 min-h-[2.5rem] line-clamp-2 text-[14px] font-bold leading-snug ${r.ink} ${topic.questionCount > 0 ? 'transition-colors group-hover:text-[var(--neon)]' : 'opacity-75'}`}>
                          {topic.title}
                        </p>

                        <div className="mt-2.5 space-y-1.5 border-t pt-2.5" style={{ borderColor: 'var(--edge)' }}>
                          <div className="flex items-center gap-2">
                            <span className="w-[74px] shrink-0 text-[10.5px] font-semibold text-muted-foreground">
                              Başarı Oranı
                            </span>
                            <div className="h-2 flex-1 overflow-hidden rounded-full bg-zinc-200 dark:bg-white/10">
                              <div
                                className={`h-full rounded-full transition-all duration-300 ${accuracyBarClass}`}
                                style={{ width: `${accuracyPct ?? 0}%` }}
                              />
                            </div>
                            <span className={`w-9 shrink-0 text-right text-[10.5px] font-bold tabular-nums ${r.mono} ${accuracyTextClass}`}>
                              {accuracyPct == null ? '%0' : `%${accuracyPct}`}
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="w-[74px] shrink-0 text-[10.5px] font-semibold text-muted-foreground">
                              Tamamlama
                            </span>
                            <div className="h-2 flex-1 overflow-hidden rounded-full bg-zinc-200 dark:bg-white/10">
                              <div
                                className={`h-full rounded-full transition-all duration-300 ${r.fill}`}
                                style={{ width: `${completionPct}%` }}
                              />
                            </div>
                            <span className={`w-9 shrink-0 text-right text-[10.5px] font-bold tabular-nums ${r.mono} ${completionPct > 0 ? r.accent : r.muted}`}>
                              %{completionPct}
                            </span>
                          </div>
                        </div>
                      </>
                    );

                    const cardCls = `group flex flex-col justify-between rounded-2xl border p-3.5 transition-all ${
                      topic.questionCount > 0 ? 'hover:-translate-y-0.5 hover:border-[var(--neon)]/50' : 'opacity-70'
                    }`;

                    return (
                      <li key={topic.id}>
                        {topic.questionCount > 0 ? (
                          <Link
                            href={`${unitHref}/${topic.slug}`}
                            className={cardCls}
                            style={{
                              borderColor: 'var(--edge)',
                              background: 'color-mix(in srgb, var(--panel-solid) 65%, transparent)',
                            }}
                          >
                            {inner}
                          </Link>
                        ) : (
                          <div
                            className={cardCls}
                            style={{
                              borderColor: 'var(--edge)',
                              background: 'color-mix(in srgb, var(--panel-solid) 50%, transparent)',
                            }}
                          >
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
