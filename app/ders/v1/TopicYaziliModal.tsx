'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { Check, CloudCheck, ExternalLink, FileText, Loader2, Plus, X } from 'lucide-react';
import MathText from '@/app/src/components/MathText';
import { YaziliSvg } from '@/app/src/components/yazili/YaziliSvg';
import { useIsTeacherOrAdmin } from '@/app/src/components/yazili/YaziliTeacherSection';
import { useDismissOnBack } from '@/app/src/hooks/useDismissOnBack';
import { DIFFICULTY_BAND_LABEL, difficultyBand, type DifficultyBand } from '@/app/src/lib/yazili/papers';
import type { TopicYaziliExamLink } from '@/app/src/lib/yazili/publicData';
import type { TopicYaziliQuestion } from '@/app/api/topic-yazili/route';

type DraftItem = { id: number; points: number; auto?: boolean };

function equalPoints(n: number): number[] {
  if (!n) return [];
  const base = Math.floor(100 / n);
  const rem = 100 - base * n;
  return Array.from({ length: n }, (_, i) => base + (i >= n - rem ? 1 : 0));
}

const BANDS: DifficultyBand[] = ['kolay', 'orta', 'zor'];

export default function TopicYaziliModal({
  open,
  onClose,
  topicId,
  topicTitle,
  gradeName,
  lessonName,
  exams,
}: {
  open: boolean;
  onClose: () => void;
  topicId: number;
  topicTitle: string;
  gradeName: string;
  lessonName: string;
  exams: TopicYaziliExamLink[];
}) {
  useDismissOnBack(open, onClose);
  const isTeacher = useIsTeacherOrAdmin();

  const [questions, setQuestions] = useState<TopicYaziliQuestion[]>([]);
  const [loadedTopicId, setLoadedTopicId] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [bandFilter, setBandFilter] = useState<DifficultyBand | 'all'>('all');

  // Öğretmen yazılı taslağı durumu
  const [selectedExamId, setSelectedExamId] = useState<number | null>(exams[0]?.id ?? null);
  const effectiveExamId = useMemo(
    () => (selectedExamId && exams.some((e) => e.id === selectedExamId) ? selectedExamId : exams[0]?.id ?? null),
    [selectedExamId, exams],
  );
  const [draftItems, setDraftItems] = useState<DraftItem[]>([]);
  const [draftTitle, setDraftTitle] = useState<string | null>(null);
  const [loadingDraft, setLoadingDraft] = useState(false);
  const [saveState, setSaveState] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle');
  const [branchForbidden, setBranchForbidden] = useState(false);

  // Escape ile kapat
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  // Soruları yükle (topicId başına bir kez)
  useEffect(() => {
    if (!open || loadedTopicId === topicId) return;
    let cancelled = false;
    queueMicrotask(() => {
      if (cancelled) return;
      setLoading(true);
      setLoadError(null);
      setBandFilter('all');
    });
    fetch(`/api/topic-yazili?topicId=${topicId}`)
      .then(async (res) => {
        if (!res.ok) throw new Error('Sorular yüklenemedi');
        return res.json() as Promise<{ questions?: TopicYaziliQuestion[] }>;
      })
      .then((data) => {
        if (cancelled) return;
        setQuestions(data.questions ?? []);
        setLoadedTopicId(topicId);
      })
      .catch((err) => {
        if (cancelled) return;
        setLoadError(err instanceof Error ? err.message : 'Sorular yüklenemedi');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [open, topicId, loadedTopicId]);

  // Öğretmen ise seçili yazılı taslağını çek
  useEffect(() => {
    if (!open || !isTeacher || !effectiveExamId) return;
    let cancelled = false;
    queueMicrotask(() => {
      if (cancelled) return;
      setLoadingDraft(true);
      setBranchForbidden(false);
      setSaveState('idle');
    });
    fetch(`/api/ogretmen/yazili/taslak?examId=${effectiveExamId}`)
      .then(async (res) => {
        if (res.status === 403) {
          if (!cancelled) setBranchForbidden(true);
          return null;
        }
        if (!res.ok) return null;
        return res.json() as Promise<{ draft?: { items?: DraftItem[]; title?: string | null } | null }>;
      })
      .then((data) => {
        if (cancelled || !data) return;
        setDraftItems(Array.isArray(data.draft?.items) ? data.draft!.items! : []);
        setDraftTitle(data.draft?.title ?? null);
      })
      .catch(() => {})
      .finally(() => {
        if (!cancelled) setLoadingDraft(false);
      });
    return () => {
      cancelled = true;
    };
  }, [open, isTeacher, effectiveExamId]);

  const draftIdSet = useMemo(() => new Set(draftItems.map((i) => i.id)), [draftItems]);

  const toggleQuestionInDraft = useCallback(
    async (questionId: number) => {
      if (!effectiveExamId || branchForbidden) return;
      const exists = draftIdSet.has(questionId);
      const nextIds = exists
        ? draftItems.filter((i) => i.id !== questionId).map((i) => i.id)
        : [...draftItems.map((i) => i.id), questionId];
      const pts = equalPoints(nextIds.length);
      const nextItems: DraftItem[] = nextIds.map((id, idx) => ({ id, points: pts[idx] ?? 0, auto: true }));

      setDraftItems(nextItems);
      setSaveState('saving');
      try {
        const res = await fetch('/api/ogretmen/yazili/taslak', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            examId: effectiveExamId,
            items: nextItems,
            autoPoints: true,
            title: draftTitle,
          }),
        });
        setSaveState(res.ok ? 'saved' : 'error');
      } catch {
        setSaveState('error');
      }
    },
    [effectiveExamId, branchForbidden, draftIdSet, draftItems, draftTitle],
  );

  const filteredQuestions = useMemo(() => {
    if (bandFilter === 'all') return questions;
    return questions.filter((q) => difficultyBand(q.difficulty) === bandFilter);
  }, [questions, bandFilter]);

  if (!open) return null;

  const selectedExam = exams.find((e) => e.id === effectiveExamId) ?? null;

  return (
    <div
      className="fixed inset-0 z-[999] flex items-end sm:items-center justify-center bg-slate-900/70 backdrop-blur-sm sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="topic-yazili-title"
    >
      <div
        className="flex w-full max-w-3xl max-h-[90dvh] flex-col overflow-hidden rounded-t-3xl sm:rounded-2xl border border-border bg-background shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Üst Başlık */}
        <header className="flex items-start justify-between gap-3 border-b border-border px-5 py-4">
          <div className="min-w-0">
            <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
              {gradeName} · {lessonName}
            </p>
            <h2 id="topic-yazili-title" className="mt-0.5 text-lg font-extrabold text-foreground truncate">
              {topicTitle} — Örnek Yazılı Soruları
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="shrink-0 rounded-xl border border-border bg-muted/40 p-2 text-muted-foreground transition hover:bg-muted hover:text-foreground"
            aria-label="Kapat"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </header>

        {/* Öğretmen Yazılı Taslağı Çubuğu */}
        {isTeacher && (
          <div className="border-b border-border bg-amber-500/5 px-5 py-3 text-xs">
            {exams.length > 0 ? (
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-bold text-foreground">Yazılı Taslağı:</span>
                  {exams.length === 1 ? (
                    <span className="rounded-lg border border-border bg-background px-2.5 py-1 font-semibold text-foreground">
                      {exams[0].label}
                    </span>
                  ) : (
                    <div className="flex flex-wrap gap-1.5">
                      {exams.map((ex) => (
                        <button
                          key={ex.id}
                          type="button"
                          onClick={() => setSelectedExamId(ex.id)}
                          className={`rounded-lg border px-2.5 py-1 font-semibold transition ${
                            ex.id === effectiveExamId
                              ? 'border-primary bg-primary text-primary-foreground'
                              : 'border-border bg-background text-muted-foreground hover:text-foreground'
                          }`}
                        >
                          {ex.label}
                        </button>
                      ))}
                    </div>
                  )}
                  {!branchForbidden && (
                    <span className="text-muted-foreground">
                      {loadingDraft ? 'Yükleniyor…' : `${draftItems.length} soru seçili`}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-3">
                  {saveState === 'saving' && (
                    <span className="inline-flex items-center gap-1 text-muted-foreground">
                      <Loader2 size={13} className="animate-spin" aria-hidden="true" /> Kaydediliyor
                    </span>
                  )}
                  {saveState === 'saved' && (
                    <span className="inline-flex items-center gap-1 font-semibold text-emerald-600 dark:text-emerald-400">
                      <CloudCheck size={14} aria-hidden="true" /> Taslağa kaydedildi
                    </span>
                  )}
                  {saveState === 'error' && (
                    <span className="font-semibold text-destructive">Kaydedilemedi</span>
                  )}
                  {branchForbidden ? (
                    <span className="text-muted-foreground">Branşın dışındaki ders taslağına eklenemez</span>
                  ) : (
                    <Link
                      href={effectiveExamId ? `/ogretmen/yazili?examId=${effectiveExamId}` : '/ogretmen/yazili'}
                      className="inline-flex items-center gap-1 font-bold text-primary hover:underline"
                    >
                      Yazılı Kağıdıma Git <ExternalLink size={12} aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </div>
            ) : (
              <div className="flex flex-wrap items-center justify-between gap-2 text-muted-foreground">
                <span>Bu konu henüz yayındaki bir yazılıya bağlı değil.</span>
                <Link href="/ogretmen/yazili" className="inline-flex items-center gap-1 font-bold text-primary hover:underline">
                  Yazılı Hazırla <ExternalLink size={12} aria-hidden="true" />
                </Link>
              </div>
            )}
          </div>
        )}

        {/* Zorluk Filtresi + İlgili Yazılı Linkleri */}
        {!loading && !loadError && questions.length > 0 && (
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-muted/20 px-5 py-2.5">
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setBandFilter('all')}
                className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                  bandFilter === 'all'
                    ? 'bg-foreground text-background'
                    : 'bg-background text-muted-foreground hover:text-foreground border border-border'
                }`}
              >
                Tümü ({questions.length})
              </button>
              {BANDS.map((b) => {
                const count = questions.filter((q) => difficultyBand(q.difficulty) === b).length;
                if (!count) return null;
                return (
                  <button
                    key={b}
                    type="button"
                    onClick={() => setBandFilter(b)}
                    className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                      bandFilter === b
                        ? 'bg-foreground text-background'
                        : 'bg-background text-muted-foreground hover:text-foreground border border-border'
                    }`}
                  >
                    {DIFFICULTY_BAND_LABEL[b]} ({count})
                  </button>
                );
              })}
            </div>
            {selectedExam && (
              <Link
                href={selectedExam.path}
                className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
              >
                <FileText size={13} aria-hidden="true" />
                {selectedExam.label} sayfasına git
              </Link>
            )}
          </div>
        )}

        {/* İçerik */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
          {loading && (
            <div className="flex items-center justify-center gap-2 py-12 text-sm text-muted-foreground">
              <Loader2 size={18} className="animate-spin" aria-hidden="true" />
              Örnek yazılı soruları yükleniyor…
            </div>
          )}

          {loadError && (
            <div className="rounded-xl border border-destructive/30 bg-destructive/10 p-4 text-sm text-destructive">
              {loadError}
            </div>
          )}

          {!loading && !loadError && filteredQuestions.length === 0 && (
            <p className="py-10 text-center text-sm text-muted-foreground">
              Bu filtreye uygun örnek yazılı sorusu bulunamadı.
            </p>
          )}

          {!loading &&
            !loadError &&
            filteredQuestions.map((q, idx) => {
              const band = difficultyBand(q.difficulty);
              const inDraft = draftIdSet.has(q.id);
              const svgNode = q.svgContent ? <YaziliSvg svgContent={q.svgContent} /> : null;
              return (
                <article key={q.id} className="rounded-2xl border border-border bg-card p-4 sm:p-5 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-md bg-muted px-1.5 text-xs font-bold text-foreground">
                        {idx + 1}
                      </span>
                      <span className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                        {DIFFICULTY_BAND_LABEL[band]}
                      </span>
                    </div>

                    {isTeacher && exams.length > 0 && !branchForbidden && (
                      <button
                        type="button"
                        disabled={loadingDraft}
                        onClick={() => void toggleQuestionInDraft(q.id)}
                        className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition ${
                          inDraft
                            ? 'border-emerald-600/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                            : 'border-border bg-background text-foreground hover:border-primary hover:text-primary'
                        }`}
                      >
                        {inDraft ? (
                          <>
                            <Check size={14} aria-hidden="true" /> Taslakta
                          </>
                        ) : (
                          <>
                            <Plus size={14} aria-hidden="true" /> Taslağa ekle
                          </>
                        )}
                      </button>
                    )}
                  </div>

                  {q.svgPosition === 'above' && svgNode}
                  <div className="text-sm sm:text-[15px] leading-relaxed text-foreground">
                    <MathText text={q.text} />
                  </div>
                  {q.svgPosition === 'below' && svgNode}

                  <details className="group rounded-xl border border-border/70 bg-muted/30 px-3.5 py-2.5 text-sm">
                    <summary className="cursor-pointer select-none font-semibold text-primary marker:content-none flex items-center justify-between">
                      <span>Cevabı gör</span>
                      <span className="text-xs text-muted-foreground group-open:hidden">Aç</span>
                      <span className="hidden text-xs text-muted-foreground group-open:inline">Gizle</span>
                    </summary>
                    <div className="mt-3 space-y-2.5 border-t border-border/60 pt-2.5 text-sm leading-relaxed text-foreground">
                      <div>
                        <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">Örnek Cevap</p>
                        <div className="mt-1">
                          <MathText text={q.modelAnswer} />
                        </div>
                      </div>
                      {q.answerSvgContent && (
                        <div>
                          <p className="mb-1 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">Cevap Çizimi</p>
                          <YaziliSvg svgContent={q.answerSvgContent} />
                        </div>
                      )}
                      {q.keyTerms.length > 0 && (
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground mr-1">
                            Anahtar kavramlar:
                          </span>
                          {q.keyTerms.map((term, i) => (
                            <span key={i} className="rounded-md border border-border bg-background px-2 py-0.5 text-xs font-medium">
                              {term}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </details>
                </article>
              );
            })}
        </div>
      </div>
    </div>
  );
}
