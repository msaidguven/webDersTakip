'use client';

// İçerik (konu anlatımı / video / etkileşimli ders) için TEK ortak 2'li tepki çubuğu.
// 5 yıldız yerine aksiyon alınabilir iki net sinyal: "Anladım / Faydalı" vs "Biraz karışık".
// Sayfanın ISR cache'ini etkilememesi için istemci tarafında yüklenir.
import { useEffect, useState } from 'react';
import { HelpCircle, ThumbsUp } from 'lucide-react';

export type ContentFeedbackTargetType = 'topic' | 'video' | 'interactive_lesson';
type Reaction = 'helpful' | 'confusing';

const VOTER_TOKEN_STORAGE_KEY = 'dt_content_feedback_voter_v1';

function getOrCreateVoterToken(): string | null {
  if (typeof window === 'undefined') return null;
  try {
    let token = window.localStorage.getItem(VOTER_TOKEN_STORAGE_KEY);
    if (!token || token.length < 16) {
      token =
        typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
          ? crypto.randomUUID()
          : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 18)}`;
      window.localStorage.setItem(VOTER_TOKEN_STORAGE_KEY, token);
    }
    return token;
  } catch {
    return null;
  }
}

export function ContentFeedbackBar({
  targetType,
  targetId,
  prompt = 'Bu konu anlatımı sana yardımcı oldu mu?',
  className = '',
}: {
  targetType: ContentFeedbackTargetType;
  targetId: string | number;
  prompt?: string;
  className?: string;
}) {
  const normalizedId = String(targetId);
  const [myReaction, setMyReaction] = useState<Reaction | null>(null);
  const [helpfulCount, setHelpfulCount] = useState<number>(0);
  const [busy, setBusy] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [note, setNote] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    const token = getOrCreateVoterToken();
    const qs = new URLSearchParams({ targetType, targetId: normalizedId });
    if (token) qs.set('voterToken', token);

    fetch(`/api/content-feedback?${qs.toString()}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((json: { helpfulCount?: number; myReaction?: Reaction | null } | null) => {
        if (cancelled || !json) return;
        setHelpfulCount(json.helpfulCount ?? 0);
        setMyReaction(json.myReaction ?? null);
        setLoaded(true);
      })
      .catch(() => {
        if (!cancelled) setLoaded(true);
      });

    return () => {
      cancelled = true;
    };
  }, [targetType, normalizedId]);

  async function submitReaction(next: Reaction) {
    if (busy) return;
    setBusy(true);
    setNote(null);

    const prevReaction = myReaction;
    const prevHelpful = helpfulCount;
    const toggled: Reaction | null = prevReaction === next ? null : next;

    setMyReaction(toggled);
    if (prevReaction === 'helpful' && toggled !== 'helpful') {
      setHelpfulCount((c) => Math.max(0, c - 1));
    } else if (prevReaction !== 'helpful' && toggled === 'helpful') {
      setHelpfulCount((c) => c + 1);
    }

    try {
      const voterToken = getOrCreateVoterToken();
      const res = await fetch('/api/content-feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          targetType,
          targetId: normalizedId,
          reaction: next,
          voterToken,
        }),
      });
      if (!res.ok) {
        setMyReaction(prevReaction);
        setHelpfulCount(prevHelpful);
        return;
      }
      const json = (await res.json()) as {
        myReaction: Reaction | null;
        helpfulCount: number;
      };
      setMyReaction(json.myReaction);
      setHelpfulCount(json.helpfulCount);
      if (json.myReaction === 'helpful') {
        setNote('Teşekkürler, faydalı olduğuna sevindik!');
      } else if (json.myReaction === 'confusing') {
        setNote('Geri bildirimin kaydedildi. Bu anlatımı sadeleştirmek için inceleyeceğiz.');
      }
    } catch {
      setMyReaction(prevReaction);
      setHelpfulCount(prevHelpful);
    } finally {
      setBusy(false);
    }
  }

  return (
    <section
      aria-label="İçerik değerlendirmesi"
      className={`my-6 flex flex-col gap-3 rounded-2xl border border-border/80 bg-card/70 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between ${className}`}
    >
      <div className="min-w-0">
        <p className="text-sm font-semibold text-foreground">{prompt}</p>
        {note ? (
          <p className="mt-0.5 text-xs font-medium text-emerald-700 dark:text-emerald-400">{note}</p>
        ) : loaded && helpfulCount > 0 ? (
          <p className="mt-0.5 text-xs text-muted-foreground">
            {helpfulCount} öğrenci bu içeriği faydalı buldu.
          </p>
        ) : null}
      </div>

      <div className="flex shrink-0 flex-wrap items-center gap-2">
        <button
          type="button"
          disabled={busy}
          onClick={() => void submitReaction('helpful')}
          aria-pressed={myReaction === 'helpful'}
          className={`inline-flex min-h-9 items-center gap-1.5 rounded-xl border px-3.5 py-1.5 text-xs font-bold transition-colors disabled:opacity-60 ${
            myReaction === 'helpful'
              ? 'border-emerald-500 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
              : 'border-border bg-background text-foreground hover:border-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300'
          }`}
        >
          <ThumbsUp className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Anladım / Faydalı</span>
        </button>
        <button
          type="button"
          disabled={busy}
          onClick={() => void submitReaction('confusing')}
          aria-pressed={myReaction === 'confusing'}
          className={`inline-flex min-h-9 items-center gap-1.5 rounded-xl border px-3.5 py-1.5 text-xs font-bold transition-colors disabled:opacity-60 ${
            myReaction === 'confusing'
              ? 'border-amber-500 bg-amber-500/15 text-amber-700 dark:text-amber-300'
              : 'border-border bg-background text-foreground hover:border-amber-400 hover:text-amber-700 dark:hover:text-amber-300'
          }`}
        >
          <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Biraz karışık</span>
        </button>
      </div>
    </section>
  );
}
