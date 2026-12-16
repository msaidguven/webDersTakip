'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import Link from "@/app/src/components/AppLink";
import { ExternalLink, RefreshCw } from 'lucide-react';
import type { QuestionMatrixLessonCol, QuestionMatrixTopicCell } from '@/app/api/admin/soru-matrisi/route';

type QuestionMatrixResponse = {
  grades: { id: number; name: string }[];
  selectedGradeId: number | null;
  lessons: QuestionMatrixLessonCol[];
  weeks: number[];
  cells: Record<string, QuestionMatrixTopicCell[]>;
  summary: {
    totalTopics: number;
    totalQuestions: number;
    rich: number;
    good: number;
    low: number;
    zero: number;
    zeroWithContent: number;
    draftTotal: number;
  };
};

type WeekFilter = 'active' | 'term1' | 'all';
type MissingFilter = 'all' | 'under15' | 'zero';

function badgeStyle(cell: QuestionMatrixTopicCell): { label: string; cls: string } {
  const n = cell.activeCount;
  if (n >= 30) {
    return {
      label: `${n}`,
      cls: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/35 font-black',
    };
  }
  if (n >= 15) {
    return {
      label: `${n}`,
      cls: 'bg-sky-500/15 text-sky-700 dark:text-sky-300 border-sky-500/35 font-bold',
    };
  }
  if (n > 0) {
    return {
      label: `${n}`,
      cls: 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/35 font-bold',
    };
  }
  if (cell.hasPublishedContent) {
    return {
      label: '0',
      cls: 'bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/35 font-black',
    };
  }
  return {
    label: '0',
    cls: 'bg-muted text-muted-foreground border-border font-bold',
  };
}

function matchesFilter(cell: QuestionMatrixTopicCell, filter: MissingFilter): boolean {
  if (filter === 'zero') return cell.activeCount === 0;
  if (filter === 'under15') return cell.activeCount < 15;
  return true;
}

export default function QuestionMatrixTab() {
  const [data, setData] = useState<QuestionMatrixResponse | null>(null);
  const [gradeId, setGradeId] = useState<number | null>(null);
  const [refreshTick, setRefreshTick] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [weekFilter, setWeekFilter] = useState<WeekFilter>('term1');
  const [missingFilter, setMissingFilter] = useState<MissingFilter>('all');

  const selectGrade = useCallback((id: number) => {
    setLoading(true);
    setError(null);
    setGradeId(id);
  }, []);

  const handleRefresh = useCallback(() => {
    setLoading(true);
    setError(null);
    setRefreshTick((t) => t + 1);
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    const qs = gradeId ? `?gradeId=${gradeId}` : '';
    fetch(`/api/admin/soru-matrisi${qs}`, { cache: 'no-store', signal: controller.signal })
      .then(async (res) => {
        const json = (await res.json()) as QuestionMatrixResponse & { error?: string };
        if (!res.ok) throw new Error(json.error || `HTTP ${res.status}`);
        return json;
      })
      .then((json) => {
        setData(json);
        setError(null);
        if (gradeId === null && json.selectedGradeId) setGradeId(json.selectedGradeId);
      })
      .catch((e) => {
        if (controller.signal.aborted) return;
        setError(e instanceof Error ? e.message : 'Veri yüklenemedi');
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, [gradeId, refreshTick]);

  const visibleWeeks = useMemo(() => {
    if (!data) return [];
    const base = data.weeks.filter((w) => {
      if (weekFilter === 'active') return w <= 11;
      if (weekFilter === 'term1') return w <= 18;
      return true;
    });
    if (missingFilter === 'all') return base;
    return base.filter((w) =>
      data.lessons.some((l) => {
        const items = data.cells[`${w}:${l.lessonId}`] ?? [];
        return items.some((c) => matchesFilter(c, missingFilter));
      }),
    );
  }, [data, missingFilter, weekFilter]);

  return (
    <div className="space-y-5">
      {/* Üst Kontrol & Filtre Şeridi */}
      <div className="bg-card border border-border rounded-2xl p-4 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Sınıf Seçimi */}
          <div className="flex flex-wrap items-center gap-1.5">
            {(data?.grades ?? []).map((g) => {
              const active = g.id === (gradeId ?? data?.selectedGradeId);
              return (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => selectGrade(g.id)}
                  className={`px-3.5 py-1.5 rounded-xl text-sm font-bold transition-all border ${
                    active
                      ? 'bg-primary text-primary-foreground border-primary shadow-sm'
                      : 'bg-background text-muted-foreground border-border hover:text-foreground hover:bg-accent'
                  }`}
                >
                  {g.name}
                </button>
              );
            })}
          </div>

          {/* Hafta & Eksik Filtreleri + Yenile */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex rounded-xl border border-border bg-background p-0.5 text-xs font-semibold">
              {([
                ['active', '1–11. Hafta'],
                ['term1', '1. Dönem (1–18)'],
                ['all', 'Tümü'],
              ] as [WeekFilter, string][]).map(([k, lbl]) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setWeekFilter(k)}
                  className={`px-2.5 py-1 rounded-lg transition-colors ${
                    weekFilter === k ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {lbl}
                </button>
              ))}
            </div>

            <div className="inline-flex rounded-xl border border-border bg-background p-0.5 text-xs font-semibold">
              {([
                ['all', 'Tüm Konular'],
                ['under15', 'Eksik (<15)'],
                ['zero', 'Sorusuz (0)'],
              ] as [MissingFilter, string][]).map(([k, lbl]) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setMissingFilter(k)}
                  className={`px-2.5 py-1 rounded-lg transition-colors ${
                    missingFilter === k ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {lbl}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={handleRefresh}
              disabled={loading}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border border-border bg-background hover:bg-accent text-foreground disabled:opacity-50"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
              Yenile
            </button>
          </div>
        </div>

        {/* Özet Sayaçlar */}
        {data?.summary && (
          <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-border text-xs">
            <span className="font-bold text-foreground">
              {data.summary.totalTopics} konu · {data.summary.totalQuestions.toLocaleString('tr-TR')} yayında soru:
            </span>
            <span className="px-2.5 py-0.5 rounded-full border bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/35 font-extrabold">
              30+: {data.summary.rich}
            </span>
            <span className="px-2.5 py-0.5 rounded-full border bg-sky-500/15 text-sky-700 dark:text-sky-300 border-sky-500/35 font-bold">
              15–29: {data.summary.good}
            </span>
            <span className="px-2.5 py-0.5 rounded-full border bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/35 font-bold">
              1–14: {data.summary.low}
            </span>
            <span
              title="Kırmızı rozetler ders notu yayında olup henüz sorusu olmayan öncelikli konuları gösterir."
              className="px-2.5 py-0.5 rounded-full border bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/35 font-extrabold"
            >
              0 soru: {data.summary.zero}
              {data.summary.zeroWithContent > 0 ? ` (${data.summary.zeroWithContent} içerikli)` : ''}
            </span>
            {data.summary.draftTotal > 0 && (
              <span className="px-2.5 py-0.5 rounded-full border bg-purple-500/15 text-purple-700 dark:text-purple-300 border-purple-500/35 font-bold">
                Taslak: {data.summary.draftTotal}
              </span>
            )}
          </div>
        )}
      </div>

      {error && (
        <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-700 dark:text-rose-300">
          {error}
        </div>
      )}

      {/* Matris Tablosu */}
      <div className="bg-card border border-border rounded-2xl overflow-hidden">
        {loading && !data ? (
          <div className="p-10 text-center text-sm text-muted-foreground">Soru matrisi yükleniyor...</div>
        ) : !data || !visibleWeeks.length || !data.lessons.length ? (
          <div className="p-10 text-center text-sm text-muted-foreground">Bu filtrede gösterilecek konu bulunamadı.</div>
        ) : (
          <div className="overflow-x-auto max-h-[75vh]">
            <table className="w-full border-collapse text-left text-xs">
              <thead className="sticky top-0 z-20 bg-muted/95 backdrop-blur border-b border-border">
                <tr>
                  <th className="sticky left-0 z-30 bg-muted/95 px-3 py-2.5 font-extrabold text-foreground border-r border-border whitespace-nowrap w-20">
                    Hafta
                  </th>
                  {data.lessons.map((lesson) => (
                    <th
                      key={lesson.lessonId}
                      className="px-3 py-2.5 font-extrabold text-foreground border-r border-border last:border-r-0 min-w-[175px]"
                    >
                      <div className="flex flex-col gap-0.5">
                        <span>{lesson.name}</span>
                        <span className="text-[10px] font-semibold text-muted-foreground">
                          {lesson.totalQuestions.toLocaleString('tr-TR')} soru ·{' '}
                          {lesson.zeroTopics > 0 ? (
                            <span className="text-rose-600 dark:text-rose-400 font-bold">{lesson.zeroTopics} boş</span>
                          ) : (
                            <span className="text-emerald-600 dark:text-emerald-400 font-bold">tam</span>
                          )}
                        </span>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {visibleWeeks.map((week) => (
                  <tr key={week} className={week === 11 ? 'bg-sky-500/5' : 'hover:bg-accent/30'}>
                    <td className="sticky left-0 z-10 bg-card px-3 py-2 font-extrabold text-foreground border-r border-border whitespace-nowrap align-top">
                      <div className="flex items-center gap-1.5">
                        <span>{week}. Hf</span>
                        {week === 11 && (
                          <span className="px-1.5 py-0.5 text-[10px] rounded bg-sky-500/20 text-sky-700 dark:text-sky-300 font-black">
                            Aktif
                          </span>
                        )}
                      </div>
                    </td>
                    {data.lessons.map((lesson) => {
                      const items = (data.cells[`${week}:${lesson.lessonId}`] ?? []).filter((c) =>
                        matchesFilter(c, missingFilter),
                      );
                      return (
                        <td
                          key={lesson.lessonId}
                          className="px-2.5 py-2 border-r border-border last:border-r-0 align-top"
                        >
                          {items.length === 0 ? (
                            <span className="text-muted-foreground/40">—</span>
                          ) : (
                            <div className="flex flex-col gap-1.5">
                              {items.map((item) => {
                                const b = badgeStyle(item);
                                const spanNote =
                                  item.startWeek !== item.endWeek ? `${item.startWeek}–${item.endWeek}. hf` : `${item.startWeek}. hf`;
                                const tipParts = [
                                  item.title,
                                  `Ünite: ${item.unitTitle}`,
                                  `Hafta: ${spanNote}`,
                                  `Ders Notu: ${item.hasPublishedContent ? 'Yayında' : 'Yok'}`,
                                  `Yayında Test Sorusu: ${item.activeCount}`,
                                ];
                                if (item.draftCount > 0) tipParts.push(`Taslak (pasif) Soru: ${item.draftCount}`);
                                if (item.classicalCount > 0) tipParts.push(`Klasik / Yazılı Soru: ${item.classicalCount}`);
                                const tip = tipParts.join('\n');

                                const content = (
                                  <div
                                    title={tip}
                                    className="group flex items-start gap-1.5 rounded-lg border border-border/70 bg-background/80 px-2 py-1.5 hover:border-primary/50 hover:bg-accent/40 transition-colors"
                                  >
                                    <span
                                      className={`shrink-0 min-w-[26px] text-center px-1.5 py-0.5 rounded-md border text-[10px] leading-none tabular-nums ${b.cls}`}
                                    >
                                      {b.label}
                                    </span>
                                    <span className="min-w-0 flex-1 text-[11px] font-semibold leading-snug text-foreground line-clamp-2">
                                      {item.title}
                                    </span>
                                    {item.draftCount > 0 && (
                                      <span className="shrink-0 px-1 py-0.5 rounded text-[9px] leading-none font-bold bg-purple-500/15 text-purple-700 dark:text-purple-300">
                                        +{item.draftCount}t
                                      </span>
                                    )}
                                    {item.href && (
                                      <ExternalLink className="h-3 w-3 shrink-0 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity mt-0.5" />
                                    )}
                                  </div>
                                );
                                return item.href ? (
                                  <Link key={item.topicId} href={item.href} target="_blank" className="block">
                                    {content}
                                  </Link>
                                ) : (
                                  <div key={item.topicId}>{content}</div>
                                );
                              })}
                            </div>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
