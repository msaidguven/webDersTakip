'use client';

// /soru-bankasi sayfasındaki her soru kartının üst satırı: tip rozeti + paylaş butonu +
// (admin ise) düzenle/sil butonları. Canlı test akışındaki (QuizClient.tsx içindeki
// handleShare/handleAdminDelete/QuizQuestionEditModal kullanımı) ile birebir aynı davranış —
// buraya, tek seferde bir soru değil aynı anda 20-70 soru kartı render edildiği için (her
// kartın kendi paylaş/silme durumu olması gerektiğinden) ayrı bir component olarak taşındı.
import { useState } from 'react';
import { Bookmark, ListChecks, MessageSquare, Minus, PenLine, Pencil, Plus, Share2, Shuffle, ThumbsUp, Trash2 } from 'lucide-react';
import type { QuizQuestion } from '@/app/src/lib/quizQuestionTypes';
import { getQuestionDifficultyInfo, toggleQuestionLike, type QuestionPublicStat } from '@/app/src/lib/questionPublicStats';
import { stripEmphasis } from '@/app/src/lib/latexToPlain';
import { TYPE_LABELS } from '@/app/src/components/QuizClient';
import { QuizQuestionEditModal } from '@/app/src/components/admin/QuizQuestionEditModal';
import { useAuth } from '@/app/src/context/AuthContext';
import { saveStudyItem } from '@/app/src/lib/savedStudyItems';
import { useDismissOnBack } from '@/app/src/hooks/useDismissOnBack';
import r from './robotic/robotic.module.css';

// Öğrencinin tip etiketini okumadan da ikondan tanıyabilmesi için — "modern, çocuklar
// sevsin" isteği (kullanıcı, 2026-09-12).
const TYPE_ICONS: Record<QuizQuestion['type'], typeof ListChecks> = {
  multiple_choice: ListChecks,
  blank: PenLine,
  matching: Shuffle,
  classical: MessageSquare,
};

function shareTextFor(q: QuizQuestion): string {
  if (q.type === 'matching') return 'Bu eşleştirme sorusuna bir bak!';
  return stripEmphasis(q.question_text);
}

// Soru kartının altındaki birleşik "Yorum Yap / Soru Paylaş" eylem çubuğunda kullanılıyor
// (bkz. QuestionBankBoard.tsx) — paylaşım mantığı burada kalıyor çünkü q.id/basePath'e
// ihtiyaç duyuyor, ama üst header'daki ayrı ikondan çıkarılıp alttaki çubuğa taşındı.
export function ShareQuestionButton({ question: q, basePath }: { question: QuizQuestion; basePath: string }) {
  const [shareState, setShareState] = useState<'idle' | 'copied'>('idle');

  const handleShare = async () => {
    const url = `${window.location.origin}${basePath}?soru=${q.id}`;
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({ title: 'Ders Takip - Soru', text: shareTextFor(q), url });
      } catch {
        // kullanıcı paylaşım penceresini iptal etti — sessizce geç
      }
      return;
    }
    try {
      await navigator.clipboard.writeText(url);
      setShareState('copied');
      setTimeout(() => setShareState('idle'), 2000);
    } catch {
      // Clipboard API yoksa (çok eski tarayıcı) sessizce yok say
    }
  };

  return (
    <button
      type="button"
      onClick={handleShare}
      className="flex items-center gap-1.5 text-xs font-bold text-muted-foreground transition-colors hover:text-[var(--neon,#0891B2)]"
    >
      <Share2 className="h-3.5 w-3.5" /> {shareState === 'copied' ? 'Bağlantı kopyalandı!' : 'Soru Paylaş'}
    </button>
  );
}

export function SaveQuestionButton({
  question: q,
  saved,
  onSavedChange,
}: {
  question: QuizQuestion;
  saved: boolean;
  onSavedChange: (questionId: number, isSaved: boolean) => void;
}) {
  const { user, supabase } = useAuth();
  const [busy, setBusy] = useState(false);

  const handleToggle = async () => {
    if (!user) {
      window.location.href = `/login?redirectTo=${encodeURIComponent(window.location.pathname + window.location.search)}`;
      return;
    }
    if (busy) return;
    const prev = saved;
    onSavedChange(q.id, !prev);
    setBusy(true);
    try {
      const res = await saveStudyItem(supabase, {
        kind: 'question',
        questionId: q.id,
        excerpt: q.type === 'matching' ? 'Eşleştirme sorusu' : stripEmphasis(q.question_text),
        toggle: true,
      });
      onSavedChange(q.id, res.isSaved);
    } catch {
      onSavedChange(q.id, prev);
    } finally {
      setBusy(false);
    }
  };

  return (
    <button
      type="button"
      onClick={() => void handleToggle()}
      disabled={busy}
      className={`flex items-center gap-1.5 text-xs font-bold transition-colors disabled:opacity-60 ${
        saved ? 'text-[var(--neon,#0891B2)]' : 'text-muted-foreground hover:text-[var(--neon,#0891B2)]'
      }`}
    >
      <Bookmark className={`h-3.5 w-3.5 ${saved ? 'fill-current' : ''}`} aria-hidden="true" />
      {saved ? 'Notlarda kayıtlı' : 'Notlarıma Ekle'}
    </button>
  );
}

const DIFFICULTY_TONE_CLASSES: Record<'hard' | 'medium' | 'easy', string> = {
  hard: 'bg-rose-500/10 text-rose-700 dark:text-rose-300 border-rose-500/20',
  medium: 'bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/20',
  easy: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/20',
};

export function QuestionDifficultyBadge({ stat }: { stat?: QuestionPublicStat | null }) {
  const info = getQuestionDifficultyInfo(stat);
  if (!info) return null;
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${DIFFICULTY_TONE_CLASSES[info.tone]}`}
      title={`${info.attemptCount} çözümde %${info.accuracy} doğru oranı`}
    >
      <span>{info.attemptCount} çözüm</span>
      <span aria-hidden="true">·</span>
      <span>%{info.accuracy} doğru</span>
      <span aria-hidden="true">·</span>
      <span>{info.label}</span>
    </span>
  );
}

export function HelpfulQuestionButton({
  questionId,
  liked,
  likeCount,
  onLikedChange,
}: {
  questionId: number;
  liked: boolean;
  likeCount: number;
  onLikedChange: (questionId: number, isLiked: boolean, delta: number) => void;
}) {
  const { user, supabase } = useAuth();
  const [busy, setBusy] = useState(false);

  const handleToggle = async () => {
    if (!user) {
      window.location.href = `/login?redirectTo=${encodeURIComponent(window.location.pathname + window.location.search)}`;
      return;
    }
    if (busy) return;
    const prev = liked;
    onLikedChange(questionId, !prev, prev ? -1 : 1);
    setBusy(true);
    try {
      const next = await toggleQuestionLike(supabase, questionId, user.id, prev);
      if (next !== !prev) {
        onLikedChange(questionId, next, next ? 1 : -1);
      }
    } catch {
      onLikedChange(questionId, prev, prev ? 1 : -1);
    } finally {
      setBusy(false);
    }
  };

  return (
    <button
      type="button"
      onClick={() => void handleToggle()}
      disabled={busy}
      aria-pressed={liked}
      className={`flex items-center gap-1.5 text-xs font-bold transition-colors disabled:opacity-60 ${
        liked ? 'text-[var(--neon,#0891B2)]' : 'text-muted-foreground hover:text-[var(--neon,#0891B2)]'
      }`}
    >
      <ThumbsUp className={`h-3.5 w-3.5 ${liked ? 'fill-current' : ''}`} aria-hidden="true" />
      <span>Faydalı{likeCount > 0 ? ` (${likeCount})` : ''}</span>
    </button>
  );
}

const MIN_SCALE = 1;
const MAX_SCALE = 2.2;

// 2026-10-03 soru bankası yenilemesi: liste görünümünde (bkz. QuestionBankBoard) yazı boyutu
// listenin üstünde TEK kontrol — kart başına +/- verilmezse (onScale* yok) gösterilmez.
// number verilirse rozetin önünde "Soru N" yazar.
export default function QuestionCardHeader({
  question: q,
  isAdmin,
  onDeleted,
  number,
  scale = 1,
  onScaleDecrease,
  onScaleIncrease,
}: {
  question: QuizQuestion;
  isAdmin: boolean;
  onDeleted: (questionId: number) => void;
  number?: number;
  scale?: number;
  onScaleDecrease?: () => void;
  onScaleIncrease?: () => void;
}) {
  const [editOpen, setEditOpen] = useState(false);
  const [editSaved, setEditSaved] = useState(false);
  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);
  useDismissOnBack(editOpen, () => setEditOpen(false));
  useDismissOnBack(confirmDeleteOpen, () => setConfirmDeleteOpen(false), { canDismiss: () => !deleting });

  const handleDelete = async () => {
    setDeleting(true);
    setDeleteError(null);
    try {
      const res = await fetch('/api/admin/manage/questions', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ids: [q.id] }),
      });
      if (!res.ok) {
        setDeleteError('Silinemedi, lütfen tekrar dene.');
        return;
      }
      setConfirmDeleteOpen(false);
      onDeleted(q.id);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <>
      <div className="mb-2 flex items-center justify-between gap-2 sm:mb-3">
        {(() => {
          const TypeIcon = TYPE_ICONS[q.type];
          return (
            <span className="flex min-w-0 items-center gap-2.5">
              {number != null && (
                <span className={`h-8 w-8 shrink-0 text-sm ${r.chipBox}`}>
                  <span className="sr-only">Soru </span>
                  {number}
                </span>
              )}
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--edge)] bg-[var(--panel-solid)] px-2.5 py-1 text-xs font-semibold text-muted-foreground">
                <TypeIcon className="h-3.5 w-3.5" aria-hidden="true" /> {TYPE_LABELS[q.type]}
              </span>
            </span>
          );
        })()}
        <div className="flex shrink-0 items-center gap-1">
          {onScaleDecrease && onScaleIncrease && (
          <div className="flex items-center gap-0.5 rounded-lg border border-default pr-1">
            <button
              type="button"
              onClick={onScaleDecrease}
              disabled={scale <= MIN_SCALE}
              aria-label="Yazıyı küçült"
              title="Yazıyı küçült"
              className="flex h-7 w-7 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-surface disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Minus className="h-3.5 w-3.5" />
            </button>
            <span className="w-8 text-center text-[10px] font-black text-muted-foreground">%{Math.round(scale * 100)}</span>
            <button
              type="button"
              onClick={onScaleIncrease}
              disabled={scale >= MAX_SCALE}
              aria-label="Yazıyı büyüt"
              title="Yazıyı büyüt (akıllı tahta için)"
              className="flex h-7 w-7 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-surface disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Plus className="h-3.5 w-3.5" />
            </button>
          </div>
          )}
          {isAdmin && (
            <>
              <button
                type="button"
                onClick={() => setEditOpen(true)}
                aria-label="Soruyu düzenle"
                title="Soruyu düzenle"
                className="flex h-7 w-7 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-white/10 hover:text-[var(--neon,#0891B2)]"
              >
                <Pencil className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setConfirmDeleteOpen(true)}
                aria-label="Soruyu sil"
                title="Soruyu sil"
                className="flex h-7 w-7 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-rose-500/10 hover:text-rose-500"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </>
          )}
        </div>
      </div>
      {editSaved && <p className="mb-2 text-xs font-bold text-emerald-500">Kaydedildi — güncel hâli sayfa yenilenince görünür.</p>}

      {editOpen && (
        <QuizQuestionEditModal
          questionId={q.id}
          onClose={() => setEditOpen(false)}
          onSaved={() => {
            setEditOpen(false);
            setEditSaved(true);
            setTimeout(() => setEditSaved(false), 4000);
          }}
        />
      )}

      {confirmDeleteOpen && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-2xl border border-default bg-surface-elevated p-5">
            <h3 className="text-base font-black text-default">Bu soru silinsin mi?</h3>
            <p className="mt-1.5 text-sm text-muted-foreground">Bu işlem geri alınamaz.</p>
            {deleteError && <p className="mt-2 text-xs font-bold text-rose-500">{deleteError}</p>}
            <div className="mt-4 flex gap-2.5">
              <button
                type="button"
                onClick={() => setConfirmDeleteOpen(false)}
                disabled={deleting}
                className="flex-1 rounded-xl border border-default bg-surface px-4 py-2.5 text-sm font-black text-default disabled:opacity-50"
              >
                Vazgeç
              </button>
              <button
                type="button"
                onClick={handleDelete}
                disabled={deleting}
                className="flex-1 rounded-xl bg-rose-500 px-4 py-2.5 text-sm font-black text-white hover:bg-rose-600 disabled:opacity-50"
              >
                {deleting ? 'Siliniyor...' : 'Sil'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
