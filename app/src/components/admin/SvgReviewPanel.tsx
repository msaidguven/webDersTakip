'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { QuestionAnswerKeyItem } from '@/app/src/components/QuizClient';
import { QuestionEditModal } from '@/app/src/components/admin/ManagementTab';
import type { QuizQuestion } from '@/app/src/lib/quizQuestionTypes';

type ReviewItem = {
  id: number;
  svg_prompt: string | null;
  svg_position: 'above' | 'below';
  gradeName: string | null;
  lessonName: string | null;
  topicTitle: string | null;
  question: QuizQuestion;
};

export default function SvgReviewPanel() {
  const [items, setItems] = useState<ReviewItem[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [interactive, setInteractive] = useState(false);
  const [busyIds, setBusyIds] = useState<Set<number>>(new Set());
  const [bulkBusy, setBulkBusy] = useState(false);
  const [editQuestionId, setEditQuestionId] = useState<number | null>(null);
  const [notice, setNotice] = useState<{ kind: 'success' | 'error'; text: string } | null>(null);

  const fetchReviewItems = useCallback(async () => {
    const res = await fetch('/api/admin/svg-questions?status=review');
    const data = await res.json().catch(() => null);
    if (!res.ok) {
      return { ok: false as const, error: data?.error || 'Yüklenemedi', items: [] as ReviewItem[] };
    }
    return { ok: true as const, error: null, items: (data.items || []) as ReviewItem[] };
  }, []);

  const load = useCallback(async () => {
    const result = await fetchReviewItems();
    setError(result.error);
    setItems(result.items);
  }, [fetchReviewItems]);

  useEffect(() => {
    let cancelled = false;
    fetchReviewItems().then((result) => {
      if (cancelled) return;
      setError(result.error);
      setItems(result.items);
    });
    return () => {
      cancelled = true;
    };
  }, [fetchReviewItems]);

  function showNotice(kind: 'success' | 'error', text: string) {
    setNotice({ kind, text });
    window.setTimeout(() => setNotice((n) => (n?.text === text ? null : n)), 4500);
  }

  function setBusy(id: number, busy: boolean) {
    setBusyIds((prev) => {
      const next = new Set(prev);
      if (busy) next.add(id);
      else next.delete(id);
      return next;
    });
  }

  async function patchQuestion(id: number, patch: Record<string, unknown>, successMsg: string, removeFromList = false) {
    setBusy(id, true);
    const res = await fetch('/api/admin/manage/questions', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, patch }),
    });
    const data = await res.json().catch(() => null);
    setBusy(id, false);
    if (!res.ok) {
      showNotice('error', data?.error || 'İşlem başarısız');
      return false;
    }
    showNotice('success', successMsg);
    if (removeFromList) {
      setItems((prev) => (prev ? prev.filter((it) => it.id !== id) : prev));
    }
    return true;
  }

  async function handlePositionChange(item: ReviewItem, pos: 'above' | 'below') {
    if (item.svg_position === pos) return;
    setItems((prev) =>
      prev
        ? prev.map((it) =>
            it.id === item.id
              ? {
                  ...it,
                  svg_position: pos,
                  question: it.question.type !== 'matching' ? { ...it.question, svg_position: pos } : it.question,
                }
              : it
          )
        : prev
    );
    const ok = await patchQuestion(item.id, { svg_position: pos, is_active: false }, `Soru #${item.id} konumu güncellendi`);
    if (!ok) load();
  }

  async function handleBulkApprove() {
    if (!items?.length) return;
    const ids = items.map((it) => it.id);
    setBulkBusy(true);
    const res = await fetch('/api/admin/manage/questions', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ids, patch: { is_active: true } }),
    });
    const data = await res.json().catch(() => null);
    setBulkBusy(false);
    if (!res.ok) {
      showNotice('error', data?.error || 'Toplu onay başarısız');
      return;
    }
    showNotice('success', `${ids.length} soru onaylandı ve yayına alındı`);
    setItems([]);
  }

  return (
    <div className="mx-auto max-w-4xl space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-card px-4 py-3">
        <div className="space-y-0.5">
          <p className="text-sm font-bold text-foreground">
            {items === null ? 'Yükleniyor...' : `${items.length} soru SVG onayı bekliyor`}
          </p>
          <p className="text-xs text-muted-foreground">
            Sorular canlıdaki gerçek bileşenle (QuestionAnswerKeyItem) gösterilir. Onayladığınız sorular anında yayına alınır.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setInteractive((v) => !v)}
            className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors ${
              interactive
                ? 'border-indigo-500 bg-indigo-500/15 text-indigo-400'
                : 'border-border bg-surface text-muted-foreground hover:text-foreground'
            }`}
          >
            {interactive ? 'Mod: Öğrenci Deneyimi' : 'Mod: Cevap Anahtarı'}
          </button>
          {items && items.length > 1 && (
            <button
              type="button"
              onClick={handleBulkApprove}
              disabled={bulkBusy}
              className="rounded-xl bg-emerald-600 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-emerald-500 disabled:opacity-50"
            >
              {bulkBusy ? 'Onaylanıyor...' : `Tümünü Onayla (${items.length})`}
            </button>
          )}
        </div>
      </div>

      {error && <p className="text-sm font-bold text-rose-400">{error}</p>}
      {notice && (
        <div
          className={`rounded-xl border px-4 py-3 text-sm ${
            notice.kind === 'success'
              ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
              : 'border-rose-500/30 bg-rose-500/10 text-rose-300'
          }`}
        >
          {notice.text}
        </div>
      )}

      {items && items.length === 0 && !error && (
        <div className="rounded-2xl border border-border bg-card p-10 text-center space-y-3">
          <p className="text-sm text-muted-foreground">Onay bekleyen SVG sorusu yok 🎉</p>
          <Link href="/admin/svg-sorulari" className="inline-block text-xs font-bold text-indigo-400 hover:text-indigo-300">
            ← SVG Soruları listesine dön
          </Link>
        </div>
      )}

      <div className="space-y-4">
        {items?.map((item, idx) => {
          const busy = busyIds.has(item.id);
          const breadcrumb = [item.gradeName, item.lessonName, item.topicTitle].filter(Boolean).join(' · ');
          return (
            <article key={item.id} className="rounded-2xl border border-border bg-card p-4 sm:p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-3">
                <div className="flex flex-wrap items-center gap-2 min-w-0">
                  <span className="rounded-lg bg-surface px-2 py-0.5 font-mono text-xs font-bold text-muted-foreground">
                    #{item.id}
                  </span>
                  {breadcrumb && <span className="text-xs font-semibold text-indigo-400 truncate">{breadcrumb}</span>}
                </div>
                <span className="shrink-0 rounded-full bg-amber-500/15 px-2.5 py-0.5 text-[11px] font-bold text-amber-400">
                  Taslak · Onay Bekliyor
                </span>
              </div>

              <div className="rounded-xl border border-border/70 bg-background p-4">
                <QuestionAnswerKeyItem key={`${item.id}-${interactive ? 'int' : 'ans'}`} question={item.question} index={idx} interactive={interactive} />
              </div>

              {item.svg_prompt && (
                <details className="rounded-xl border border-border/60 bg-surface px-3 py-2 text-xs text-muted-foreground">
                  <summary className="cursor-pointer font-semibold select-none">SVG Prompt&apos;u göster</summary>
                  <p className="mt-1.5 whitespace-pre-wrap leading-relaxed">{item.svg_prompt}</p>
                </details>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <div className="flex items-center gap-3">
                  <span className="text-xs text-muted-foreground">Konum:</span>
                  <label className="flex items-center gap-1 text-xs text-muted-foreground cursor-pointer">
                    <input
                      type="radio"
                      name={`review-pos-${item.id}`}
                      checked={item.svg_position === 'above'}
                      disabled={busy}
                      onChange={() => handlePositionChange(item, 'above')}
                      className="accent-indigo-500"
                    />
                    Üstte
                  </label>
                  <label className="flex items-center gap-1 text-xs text-muted-foreground cursor-pointer">
                    <input
                      type="radio"
                      name={`review-pos-${item.id}`}
                      checked={item.svg_position === 'below'}
                      disabled={busy}
                      onChange={() => handlePositionChange(item, 'below')}
                      className="accent-indigo-500"
                    />
                    Altta
                  </label>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => setEditQuestionId(item.id)}
                    className="rounded-lg border border-border bg-surface px-3 py-1.5 text-xs font-semibold text-foreground hover:bg-accent disabled:opacity-50"
                  >
                    Düzenle
                  </button>
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() =>
                      patchQuestion(
                        item.id,
                        { svg_content: null, is_active: false },
                        `Soru #${item.id} SVG'si temizlendi ve bekleyenlere geri alındı`,
                        true
                      )
                    }
                    className="rounded-lg border border-rose-500/40 bg-rose-500/10 px-3 py-1.5 text-xs font-semibold text-rose-400 hover:bg-rose-500/20 disabled:opacity-50"
                  >
                    SVG&apos;yi Reddet
                  </button>
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => patchQuestion(item.id, { is_active: true }, `Soru #${item.id} onaylandı ve yayına alındı`, true)}
                    className="rounded-lg bg-emerald-600 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-emerald-500 disabled:opacity-50"
                  >
                    {busy ? 'İşleniyor...' : 'Onayla ve Yayınla'}
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {editQuestionId !== null && (
        <QuestionEditModal
          questionId={editQuestionId}
          keepDraft
          onClose={() => setEditQuestionId(null)}
          onSaved={() => {
            setEditQuestionId(null);
            load();
          }}
          showNotice={showNotice}
        />
      )}
    </div>
  );
}
