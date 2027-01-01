'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import useSWR from 'swr';
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Flag,
  Heart,
  ImagePlus,
  Loader2,
  Lock,
  MessageCircle,
  MoreHorizontal,
  Send,
  ShieldCheck,
  ThumbsUp,
  Trash2,
  X,
} from 'lucide-react';
import { useAuth } from '@/app/src/context/AuthContext';
import { useIsAdmin } from '@/app/src/hooks/useIsAdmin';
import { useMyProfileBasics } from '@/app/src/hooks/useMyGradeSlug';
import { roboticFontVars } from '@/app/src/components/robotic/fonts';
import r from '@/app/src/components/robotic/robotic.module.css';

type RefItem = { id: number; name: string; order_no: number };
type LessonGradeLink = { grade_id: number; lesson_id: number };

type QaQuestion = {
  id: number;
  authorId: string;
  authorName: string;
  authorAvatarUrl: string | null;
  authorPublicSlug: string | null;
  gradeId: number;
  gradeName: string;
  lessonId: number | null;
  lessonName: string;
  category?: string;
  body: string;
  imageUrl: string | null;
  acceptedAnswerId: number | null;
  answerCount: number;
  likeCount?: number;
  likedByMe?: boolean;
  adminApproved?: boolean;
  createdAt: string;
};

type QaAnswer = {
  id: number;
  authorId: string;
  authorName: string;
  authorAvatarUrl: string | null;
  authorPublicSlug: string | null;
  body: string;
  imageUrl: string | null;
  isAccepted: boolean;
  helpfulCount?: number;
  helpfulByMe?: boolean;
  adminApproved?: boolean;
  createdAt: string;
};

type Tab = 'unanswered' | 'recent' | 'ask' | 'mine' | 'pending_review';

function timeAgo(iso: string): string {
  const diffSec = Math.max(0, Math.floor((Date.now() - new Date(iso).getTime()) / 1000));
  if (diffSec < 60) return 'Az önce';
  const min = Math.floor(diffSec / 60);
  if (min < 60) return `${min} dk önce`;
  const hr = Math.floor(min / 60);
  if (hr < 24) return `${hr} sa önce`;
  const day = Math.floor(hr / 24);
  return `${day} gün önce`;
}

function initialsOf(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'Ö';
  return parts.slice(0, 2).map((p) => p[0].toLocaleUpperCase('tr-TR')).join('');
}

const AVATAR_TONES = [
  'bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 border-cyan-500/25',
  'bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border-indigo-500/25',
  'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/25',
  'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/25',
  'bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/25',
  'bg-violet-500/15 text-violet-700 dark:text-violet-300 border-violet-500/25',
];

function avatarToneOf(seed: string): string {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash * 31 + seed.charCodeAt(i)) | 0;
  }
  return AVATAR_TONES[Math.abs(hash) % AVATAR_TONES.length];
}

function ChatAvatar({
  name,
  avatarUrl,
  seed,
  size = 'md',
  publicSlug,
}: {
  name: string;
  avatarUrl?: string | null;
  seed: string;
  size?: 'sm' | 'md';
  publicSlug?: string | null;
}) {
  const sizeClass = size === 'sm' ? 'h-7 w-7 text-[10.5px]' : 'h-9 w-9 text-xs';
  const avatar = avatarUrl ? (
    /* eslint-disable-next-line @next/next/no-img-element */
    <img
      src={avatarUrl}
      alt={name}
      className={`${sizeClass} shrink-0 rounded-full border object-cover`}
      style={{ borderColor: 'var(--edge)' }}
    />
  ) : (
    <span
      className={`inline-flex ${sizeClass} shrink-0 items-center justify-center rounded-full border font-bold select-none ${avatarToneOf(seed)}`}
      aria-hidden="true"
    >
      {initialsOf(name)}
    </span>
  );

  if (!publicSlug) return avatar;
  return (
    <Link
      href={`/uye/${publicSlug}`}
      title={`${name} profilini gör`}
      aria-label={`${name} profilini gör`}
      className="shrink-0 rounded-full transition-opacity hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500/50"
    >
      {avatar}
    </Link>
  );
}

function AuthorNameLink({
  name,
  publicSlug,
  className,
  suffix,
}: {
  name: string;
  publicSlug?: string | null;
  className: string;
  suffix?: React.ReactNode;
}) {
  if (!publicSlug) {
    return (
      <span className={className}>
        {name}
        {suffix}
      </span>
    );
  }
  return (
    <Link
      href={`/uye/${publicSlug}`}
      title={`${name} profilini gör`}
      className={`${className} transition-colors hover:text-[var(--neon)] hover:underline decoration-dotted underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500/50 rounded`}
    >
      {name}
      {suffix}
    </Link>
  );
}

type ActionMenuItem = {
  label: string;
  icon: React.ReactNode;
  onClick: () => void;
  tone?: 'default' | 'danger' | 'success';
};

function ActionMenu({
  items,
  align = 'right',
  label = 'Seçenekler',
}: {
  items: ActionMenuItem[];
  align?: 'left' | 'right';
  label?: string;
}) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    function onDocClick(e: MouseEvent) {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') setOpen(false);
    }
    document.addEventListener('mousedown', onDocClick);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  if (items.length === 0) return null;

  return (
    <div ref={wrapRef} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={label}
        aria-expanded={open}
        aria-haspopup="menu"
        className="inline-flex h-7 w-7 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-cyan-500/10 hover:text-[var(--ink)]"
      >
        <MoreHorizontal className="h-4 w-4" />
      </button>
      {open && (
        <div
          role="menu"
          className={`absolute z-30 mt-1 min-w-[148px] rounded-xl border p-1 shadow-lg ${
            align === 'right' ? 'right-0' : 'left-0'
          }`}
          style={{
            background: 'var(--panel-solid)',
            borderColor: 'var(--edge)',
          }}
        >
          {items.map((item) => {
            const toneClass =
              item.tone === 'danger'
                ? 'text-rose-600 hover:bg-rose-500/10 dark:text-rose-400'
                : item.tone === 'success'
                  ? 'text-emerald-600 hover:bg-emerald-500/10 dark:text-emerald-400'
                  : `${r.ink} hover:bg-cyan-500/10`;
            return (
              <button
                key={item.label}
                type="button"
                role="menuitem"
                onClick={() => {
                  setOpen(false);
                  item.onClick();
                }}
                className={`flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs font-semibold transition-colors ${toneClass}`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

function QuestionDetail({
  question,
  currentUserId,
  isAdmin,
  onChanged,
  onReport,
  onOpenImage,
}: {
  question: QaQuestion;
  currentUserId: string | null;
  isAdmin: boolean;
  onChanged: () => void;
  onReport: (targetType: 'question' | 'answer', targetId: number) => void;
  onOpenImage: (url: string) => void;
}) {
  const { data: answersData, mutate: mutateAnswers } = useSWR<{ answers: QaAnswer[] }>(
    `/api/qa/questions/${question.id}`,
    (url: string) => fetch(url).then((res) => (res.ok ? res.json() : { answers: [] })),
    { revalidateOnFocus: false }
  );
  const answers = answersData?.answers ?? null;
  const [answerBody, setAnswerBody] = useState('');
  const [answerFile, setAnswerFile] = useState<File | null>(null);
  const [answerPreviewUrl, setAnswerPreviewUrl] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAnswerFileChange = (file: File | null) => {
    setAnswerPreviewUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return file ? URL.createObjectURL(file) : null;
    });
    setAnswerFile(file);
  };

  async function submitAnswer(e: React.FormEvent) {
    e.preventDefault();
    if (!currentUserId) {
      setError('Cevap yazmak için giriş yapmalısın.');
      return;
    }
    setSubmitting(true);
    setError(null);
    try {
      const fd = new FormData();
      fd.append('body', answerBody.trim());
      if (answerFile) fd.append('image', answerFile);

      const res = await fetch(`/api/qa/questions/${question.id}/answers`, {
        method: 'POST',
        body: fd,
      });
      const json = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setError(json.error || 'Cevap gönderilemedi.');
        return;
      }
      setAnswerBody('');
      handleAnswerFileChange(null);
      await mutateAnswers();
      onChanged();
    } finally {
      setSubmitting(false);
    }
  }

  async function acceptAnswer(answerId: number) {
    const res = await fetch(`/api/qa/questions/${question.id}/accept`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ answerId }),
    });
    if (res.ok) {
      await mutateAnswers();
      onChanged();
    }
  }

  async function deleteAnswer(answerId: number) {
    const res = await fetch(`/api/qa/answers/${answerId}`, { method: 'DELETE' });
    if (res.ok) {
      await mutateAnswers();
      onChanged();
    }
  }

  async function toggleAnswerHelpful(answer: QaAnswer) {
    if (!currentUserId) return;
    const nextHelpful = !answer.helpfulByMe;
    const nextCount = Math.max(0, (answer.helpfulCount ?? 0) + (nextHelpful ? 1 : -1));
    await mutateAnswers(
      (curr) => {
        if (!curr) return curr;
        return {
          ...curr,
          answers: curr.answers.map((item) =>
            item.id === answer.id
              ? { ...item, helpfulByMe: nextHelpful, helpfulCount: nextCount }
              : item
          ),
        };
      },
      { revalidate: false }
    );
    const res = await fetch(`/api/qa/answers/${answer.id}/like`, { method: 'POST' });
    if (res.ok) {
      const json = (await res.json()) as { helpful: boolean; helpfulCount: number };
      await mutateAnswers(
        (curr) => {
          if (!curr) return curr;
          return {
            ...curr,
            answers: curr.answers.map((item) =>
              item.id === answer.id
                ? { ...item, helpfulByMe: json.helpful, helpfulCount: json.helpfulCount }
                : item
            ),
          };
        },
        { revalidate: false }
      );
    } else {
      await mutateAnswers();
    }
  }

  const canAccept = Boolean(currentUserId && (currentUserId === question.authorId || isAdmin));

  return (
    <div className="mt-3 space-y-2.5 border-t pt-3" style={{ borderColor: 'var(--edge)' }}>
      {answers === null ? (
        <div className="flex items-center justify-center gap-2 py-4 text-xs text-muted-foreground">
          <Loader2 className="h-3.5 w-3.5 animate-spin" /> Cevaplar yükleniyor…
        </div>
      ) : answers.length === 0 ? (
        <div
          className="flex flex-col items-center gap-1 rounded-2xl border border-dashed px-4 py-5 text-center"
          style={{ borderColor: 'var(--edge)' }}
        >
          <MessageCircle className="h-5 w-5 text-muted-foreground/70" />
          <p className="text-xs font-medium text-muted-foreground">
            Henüz cevap yok. İlk cevabı sen yazabilirsin!
          </p>
        </div>
      ) : (
        <ul className="space-y-2.5">
          {answers.map((a) => {
            const isMine = Boolean(currentUserId && currentUserId === a.authorId);
            const isQuestionAuthor = a.authorId === question.authorId;
            return (
              <li
                key={a.id}
                className="rounded-2xl border p-3.5 sm:p-4 transition-colors"
                style={{
                  borderColor: a.isAccepted
                    ? '#10B981'
                    : isMine
                      ? 'color-mix(in srgb, var(--neon) 35%, var(--edge))'
                      : 'var(--edge)',
                  background: a.isAccepted
                    ? 'color-mix(in srgb, #10B981 7%, var(--panel-solid))'
                    : isMine
                      ? 'color-mix(in srgb, var(--neon) 6%, var(--panel-solid))'
                      : 'var(--panel-solid)',
                }}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <ChatAvatar
                      name={a.authorName}
                      avatarUrl={a.authorAvatarUrl}
                      seed={a.authorId || a.authorName}
                      size="sm"
                      publicSlug={a.authorPublicSlug}
                    />
                    <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-0.5">
                      <AuthorNameLink
                        name={a.authorName}
                        publicSlug={a.authorPublicSlug}
                        className={`truncate text-[13px] font-bold ${r.ink}`}
                        suffix={
                          isMine ? (
                            <span className="ml-1 font-semibold text-muted-foreground">(Sen)</span>
                          ) : undefined
                        }
                      />
                      {isQuestionAuthor && (
                        <span
                          className="rounded-full px-2 py-0.5 text-[10px] font-bold"
                          style={{
                            background: 'color-mix(in srgb, var(--neon) 12%, transparent)',
                            color: 'var(--neon)',
                          }}
                        >
                          Soran
                        </span>
                      )}
                      {a.isAccepted && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
                          <CheckCircle2 className="h-3 w-3" /> En İyi Cevap
                        </span>
                      )}
                      <span className="text-[11px] text-muted-foreground">{timeAgo(a.createdAt)}</span>
                    </div>
                  </div>

                  <ActionMenu
                    align="right"
                    label="Cevap seçenekleri"
                    items={[
                      ...(isAdmin && !a.adminApproved
                        ? [
                            {
                              label: 'Onayla',
                              icon: <ShieldCheck className="h-3.5 w-3.5" />,
                              tone: 'success' as const,
                              onClick: () => {
                                void fetch('/api/qa/moderate', {
                                  method: 'POST',
                                  headers: { 'Content-Type': 'application/json' },
                                  body: JSON.stringify({ targetType: 'answer', targetId: a.id, action: 'approve' }),
                                }).then(() => {
                                  void mutateAnswers();
                                  onChanged();
                                });
                              },
                            },
                            {
                              label: 'Sil & Bildir',
                              icon: <Trash2 className="h-3.5 w-3.5" />,
                              tone: 'danger' as const,
                              onClick: () => {
                                void fetch('/api/qa/moderate', {
                                  method: 'POST',
                                  headers: { 'Content-Type': 'application/json' },
                                  body: JSON.stringify({ targetType: 'answer', targetId: a.id, action: 'reject' }),
                                }).then(() => {
                                  void mutateAnswers();
                                  onChanged();
                                });
                              },
                            },
                          ]
                        : []),
                      ...(canAccept && !a.isAccepted
                        ? [
                            {
                              label: 'En İyi Seç',
                              icon: <CheckCircle2 className="h-3.5 w-3.5" />,
                              tone: 'success' as const,
                              onClick: () => void acceptAnswer(a.id),
                            },
                          ]
                        : []),
                      ...(Boolean(currentUserId && (currentUserId === a.authorId || currentUserId === question.authorId || isAdmin))
                        ? [
                            {
                              label: 'Sil',
                              icon: <Trash2 className="h-3.5 w-3.5" />,
                              tone: 'danger' as const,
                              onClick: () => void deleteAnswer(a.id),
                            },
                          ]
                        : []),
                      {
                        label: 'Bildir',
                        icon: <Flag className="h-3.5 w-3.5" />,
                        onClick: () => onReport('answer', a.id),
                      },
                    ]}
                  />
                </div>

                <p className={`mt-2.5 pl-[38px] whitespace-pre-wrap text-[14px] leading-relaxed ${r.ink}`}>
                  {a.body}
                </p>

                {a.imageUrl && (
                  <div className="mt-2.5 pl-[38px]">
                    <button
                      type="button"
                      onClick={() => onOpenImage(a.imageUrl!)}
                      className="block overflow-hidden rounded-xl border"
                      style={{ borderColor: 'var(--edge)' }}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={a.imageUrl} alt="Çözüm görseli" className="max-h-60 w-auto object-contain" />
                    </button>
                  </div>
                )}

                <div className="mt-2.5 flex items-center gap-2 pl-[38px]">
                  <button
                    type="button"
                    onClick={() => void toggleAnswerHelpful(a)}
                    aria-pressed={Boolean(a.helpfulByMe)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11.5px] font-semibold transition-colors ${
                      a.helpfulByMe
                        ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                        : 'text-muted-foreground hover:bg-cyan-500/10 hover:text-[var(--neon)]'
                    }`}
                  >
                    <ThumbsUp className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Faydalı</span>
                    {(a.helpfulCount ?? 0) > 0 && (
                      <span className="tabular-nums font-bold">{a.helpfulCount}</span>
                    )}
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}

      {currentUserId ? (
        <form onSubmit={(e) => void submitAnswer(e)} className="pt-1 space-y-2">
          {answerPreviewUrl && (
            <div className="relative inline-block overflow-hidden rounded-xl border" style={{ borderColor: 'var(--edge)' }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={answerPreviewUrl} alt="Seçilen görsel" className="max-h-24 w-auto object-contain" />
              <button
                type="button"
                onClick={() => handleAnswerFileChange(null)}
                aria-label="Görseli kaldır"
                className="absolute right-1 top-1 rounded-full bg-black/70 p-0.5 text-white"
              >
                <X className="h-3 w-3" />
              </button>
            </div>
          )}
          <div
            className="flex items-end gap-2 rounded-2xl border p-1.5 pl-2 focus-within:ring-2 focus-within:ring-cyan-500/35"
            style={{
              background: 'var(--panel-solid)',
              borderColor: 'var(--edge)',
            }}
          >
            <label
              title="Fotoğraf ekle"
              className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl text-muted-foreground transition-colors hover:bg-cyan-500/10 hover:text-[var(--neon)]"
            >
              <ImagePlus className="h-4 w-4" />
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp,image/heic,image/heif"
                className="hidden"
                onChange={(e) => handleAnswerFileChange(e.target.files?.[0] ?? null)}
              />
            </label>
            <textarea
              value={answerBody}
              onChange={(e) => setAnswerBody(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey && answerBody.trim().length >= 2 && !submitting) {
                  e.preventDefault();
                  void submitAnswer(e);
                }
              }}
              rows={1}
              maxLength={1000}
              placeholder="Cevabını yaz…"
              className="max-h-32 min-h-[36px] flex-1 resize-y bg-transparent py-2 text-sm leading-snug focus:outline-none"
              style={{ color: 'var(--ink)' }}
            />
            <button
              type="submit"
              disabled={submitting || answerBody.trim().length < 2}
              aria-label="Gönder"
              className={`inline-flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-xl px-4 text-xs font-bold text-white disabled:opacity-45 ${r.btnNeon} ${r.btnText}`}
            >
              {submitting ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Send className="h-3.5 w-3.5" />}
              <span className="hidden sm:inline">Gönder</span>
            </button>
          </div>
          {error && <p className="px-1 text-xs font-semibold text-rose-500">{error}</p>}
        </form>
      ) : (
        <p className="pt-1 text-xs text-muted-foreground">Cevap yazmak için giriş yapmalısın.</p>
      )}
    </div>
  );
}

export default function SoruCevapClient({
  grades,
  lessons,
  lessonGrades,
}: {
  grades: RefItem[];
  lessons: RefItem[];
  lessonGrades: LessonGradeLink[];
}) {
  const { user, loading: authLoading } = useAuth();
  const isAdmin = useIsAdmin();
  const profile = useMyProfileBasics();

  const [tab, setTab] = useState<Tab>('recent');
  const [filterLessonKey, setFilterLessonKey] = useState<string | null>(null);
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [lightboxUrl, setLightboxUrl] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  // Soru sor formu
  const [askGradeId, setAskGradeId] = useState<number>(grades[0]?.id ?? 0);
  const resolvedAskGradeId = profile?.gradeId ?? askGradeId;
  const visibleLessons = useMemo(() => {
    const gId = profile?.gradeId ?? askGradeId;
    const allowed = new Set(lessonGrades.filter((lg) => lg.grade_id === gId).map((lg) => lg.lesson_id));
    const filtered = allowed.size > 0 ? lessons.filter((l) => allowed.has(l.id)) : lessons;
    return filtered;
  }, [lessons, lessonGrades, profile?.gradeId, askGradeId]);

  const [askLessonKey, setAskLessonKey] = useState<string>('');
  const resolvedAskLessonKey =
    askLessonKey === 'general' || visibleLessons.some((l) => String(l.id) === askLessonKey)
      ? askLessonKey
      : String(visibleLessons[0]?.id ?? 'general');
  const [askBody, setAskBody] = useState('');
  const [askFile, setAskFile] = useState<File | null>(null);
  const [askPreviewUrl, setAskPreviewUrl] = useState<string | null>(null);
  const [askBusy, setAskBusy] = useState(false);
  const [askError, setAskError] = useState<string | null>(null);

  const handleAskFileChange = (file: File | null) => {
    setAskPreviewUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return file ? URL.createObjectURL(file) : null;
    });
    setAskFile(file);
  };

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };

  // Şimdilik öğrenci sayısı az olduğu için tüm sınıfların paylaşımları herkese görünür;
  // kullanıcı sayısı arttığında sınıf bazlı filtre (profile?.gradeId) yeniden açılabilir.
  const queryParams = new URLSearchParams({ tab: tab === 'ask' ? 'unanswered' : tab });
  if (tab !== 'mine' && tab !== 'pending_review' && filterLessonKey) {
    queryParams.set('lessonId', filterLessonKey);
  }

  const { data, isLoading, mutate } = useSWR<{ items: QaQuestion[] }>(
    !user || tab === 'ask' ? null : `/api/qa/questions?${queryParams.toString()}`,
    (url: string) => fetch(url).then((res) => (res.ok ? res.json() : Promise.reject(new Error('Yüklenemedi')))),
    { revalidateOnFocus: false }
  );

  async function handleAskSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!user) {
      setAskError('Soru sormak için giriş yapmalısın.');
      return;
    }
    setAskBusy(true);
    setAskError(null);
    try {
      const fd = new FormData();
      fd.append('gradeId', String(resolvedAskGradeId));
      fd.append('lessonId', resolvedAskLessonKey);
      fd.append('body', askBody.trim());
      if (askFile) fd.append('image', askFile);

      const res = await fetch('/api/qa/questions', { method: 'POST', body: fd });
      const json = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setAskError(json.error || 'Soru gönderilemedi.');
        return;
      }
      setAskBody('');
      handleAskFileChange(null);
      setTab('recent');
      showToast('Sorun yayınlandı!');
      void mutate();
    } finally {
      setAskBusy(false);
    }
  }

  async function handleDelete(id: number) {
    const res = await fetch(`/api/qa/questions/${id}`, { method: 'DELETE' });
    if (res.ok) {
      showToast('Soru silindi.');
      void mutate();
    }
  }

  async function handleToggleQuestionLike(q: QaQuestion) {
    if (!user) {
      showToast('Beğenmek için giriş yapmalısın.');
      return;
    }
    const nextLiked = !q.likedByMe;
    const nextCount = Math.max(0, (q.likeCount ?? 0) + (nextLiked ? 1 : -1));
    await mutate(
      (curr) => {
        if (!curr) return curr;
        return {
          ...curr,
          items: curr.items.map((item) =>
            item.id === q.id ? { ...item, likedByMe: nextLiked, likeCount: nextCount } : item
          ),
        };
      },
      { revalidate: false }
    );
    const res = await fetch(`/api/qa/questions/${q.id}/like`, { method: 'POST' });
    if (res.ok) {
      const json = (await res.json()) as { liked: boolean; likeCount: number };
      await mutate(
        (curr) => {
          if (!curr) return curr;
          return {
            ...curr,
            items: curr.items.map((item) =>
              item.id === q.id ? { ...item, likedByMe: json.liked, likeCount: json.likeCount } : item
            ),
          };
        },
        { revalidate: false }
      );
    } else {
      const errJson = (await res.json().catch(() => null)) as { error?: string } | null;
      if (errJson?.error) showToast(errJson.error);
      await mutate();
    }
  }

  async function handleReport(targetType: 'question' | 'answer', targetId: number) {
    if (!user) {
      showToast('Bildirmek için giriş yapmalısın.');
      return;
    }
    const res = await fetch('/api/qa/report', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ targetType, targetId, reason: 'Uygunsuz veya ders dışı' }),
    });
    if (res.ok) showToast('Bildirimin alındı, teşekkürler.');
  }

  async function handleModerate(targetType: 'question' | 'answer', targetId: number, action: 'approve' | 'reject') {
    const res = await fetch('/api/qa/moderate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ targetType, targetId, action }),
    });
    if (res.ok) {
      showToast(action === 'approve' ? 'Onaylandı.' : 'Silindi ve kullanıcıya bildirim gönderildi.');
      void mutate();
    }
  }

  const tabs: { key: Tab; label: string }[] = [
    { key: 'recent', label: 'Tümü' },
    { key: 'mine', label: 'Sorularım' },
    ...(isAdmin ? [{ key: 'pending_review' as Tab, label: 'Onay Bekleyenler' }] : []),
  ];

  return (
    <div className={`${roboticFontVars} ${r.root} py-4 sm:py-5 antialiased`}>
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        {/* Başlık */}
        <header className={`mb-4 flex flex-col gap-3 rounded-[20px] p-4 sm:flex-row sm:items-center sm:justify-between ${r.panel} ${r.hero}`}>
          <span className={r.scan} aria-hidden="true" />
          <div>
            <div className="flex items-center gap-2">
              <span className={r.led} aria-hidden="true" />
              <span className={r.label}>Soru &amp; Paylaşım</span>
            </div>
            <h1 className={`mt-1 text-2xl font-extrabold leading-tight sm:text-3xl ${r.chrome}`}>
              Soru &amp; Cevap
            </h1>
            <p className={`mt-0.5 text-xs sm:text-sm ${r.muted}`}>
              Takıldığın soruyu sor, arkadaşlarına yardım et veya motivasyon paylaş.
            </p>
          </div>
          <div className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold" style={{ borderColor: 'var(--edge)', background: 'color-mix(in srgb, var(--neon) 7%, transparent)', color: 'var(--neon)' }}>
            <ShieldCheck className="h-4 w-4 shrink-0" />
            <span>Yönetici Onaylı</span>
          </div>
        </header>

        {authLoading ? (
          <div className="space-y-3">
            <div className="h-12 animate-pulse rounded-[16px] bg-surface-elevated" />
            <div className="h-44 animate-pulse rounded-[20px] bg-surface-elevated" />
          </div>
        ) : !user ? (
          <div className={`flex flex-col items-center gap-3 rounded-[20px] px-6 py-12 text-center ${r.panel}`}>
            <span className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${r.tint}`}>
              <Lock className="h-6 w-6 text-[var(--neon)]" />
            </span>
            <h2 className={`text-lg font-extrabold ${r.ink}`}>Soru &amp; Cevap üyelere özeldir</h2>
            <p className={`max-w-md text-xs sm:text-sm leading-relaxed ${r.muted}`}>
              Takıldığın soruları sormak, arkadaşlarının paylaşımlarını görmek ve çözüm yazmak için giriş yapmalısın.
            </p>
            <div className="mt-1 flex flex-wrap items-center justify-center gap-2.5">
              <Link
                href="/login?next=/soru-cevap"
                className={`inline-flex items-center justify-center rounded-xl px-5 py-2.5 text-sm font-bold text-white ${r.btnNeon} ${r.btnText}`}
              >
                Giriş Yap
              </Link>
              <Link
                href="/register"
                className={`inline-flex items-center justify-center rounded-xl px-5 py-2.5 text-sm font-bold ${r.btnGhost}`}
              >
                Kayıt Ol
              </Link>
            </div>
          </div>
        ) : (
        <>
        {/* Sekmeler — solda sade sekme grubu, sağda tek ana aksiyon */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div
            className="inline-flex flex-wrap items-center gap-1 rounded-2xl border p-1"
            style={{ borderColor: 'var(--edge)', background: 'var(--panel-solid)' }}
          >
            {tabs.map((t) => {
              const active = tab === t.key;
              return (
                <button
                  key={t.key}
                  type="button"
                  onClick={() => setTab(t.key)}
                  className={`rounded-xl px-4 py-1.5 text-xs sm:text-sm font-bold transition-colors ${
                    active ? r.navActive : `${r.muted} hover:bg-cyan-500/10 hover:text-[var(--ink)]`
                  }`}
                >
                  {t.label}
                </button>
              );
            })}
          </div>
          <button
            type="button"
            onClick={() => setTab(tab === 'ask' ? 'recent' : 'ask')}
            className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs sm:text-sm font-bold transition-all ${
              tab === 'ask' ? r.btnGhost : `${r.btnNeon} text-white`
            }`}
          >
            {tab === 'ask' ? 'Listeye Dön' : '+ Soru Sor'}
          </button>
        </div>

        <div className={tab === 'ask' ? 'grid grid-cols-1 gap-4' : 'grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_240px] lg:items-start'}>
          <div className="min-w-0 space-y-3">
            {tab === 'ask' ? (
              <form onSubmit={(e) => void handleAskSubmit(e)} className={`space-y-4 rounded-[20px] p-4 sm:p-5 ${r.panel}`}>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {!profile?.gradeId && (
                    <label className="space-y-1 text-xs font-bold">
                      <span className={r.muted}>Sınıf</span>
                      <select
                        value={askGradeId}
                        onChange={(e) => setAskGradeId(Number(e.target.value))}
                        className="w-full rounded-xl border px-3 py-2 text-sm"
                        style={{ background: 'var(--panel-solid)', borderColor: 'var(--edge)', color: 'var(--ink)' }}
                      >
                        {grades.map((g) => (
                          <option key={g.id} value={g.id}>
                            {g.name}
                          </option>
                        ))}
                      </select>
                    </label>
                  )}
                  <label className="space-y-1 text-xs font-bold">
                    <span className={r.muted}>Ders / Kategori</span>
                    <select
                      value={resolvedAskLessonKey}
                      onChange={(e) => setAskLessonKey(e.target.value)}
                      className="w-full rounded-xl border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500/40"
                      style={{ background: 'var(--panel-solid)', borderColor: 'var(--edge)', color: 'var(--ink)' }}
                    >
                      {visibleLessons.map((l) => (
                        <option key={l.id} value={String(l.id)}>
                          {l.name}
                        </option>
                      ))}
                      <option value="general">Genel / Motivasyon</option>
                    </select>
                  </label>
                </div>

                <label className="block space-y-1 text-xs font-bold">
                  <span className={r.muted}>Mesajın ({askBody.trim().length}/600)</span>
                  <textarea
                    value={askBody}
                    onChange={(e) => setAskBody(e.target.value)}
                    rows={4}
                    maxLength={600}
                    placeholder="Sorunu veya paylaşımını buraya yaz…"
                    className="w-full rounded-xl border px-3 py-2.5 text-sm leading-relaxed focus:outline-none focus:ring-2 focus:ring-cyan-500/40"
                    style={{ background: 'var(--panel-solid)', borderColor: 'var(--edge)', color: 'var(--ink)' }}
                  />
                </label>

                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <label
                      className="inline-flex cursor-pointer items-center gap-2 rounded-xl border px-3 py-2 text-xs font-bold transition-colors hover:border-[var(--neon)]"
                      style={{ borderColor: 'var(--edge)', background: 'var(--panel-solid)', color: 'var(--ink)' }}
                    >
                      <ImagePlus className="h-4 w-4 text-[var(--neon)]" />
                      <span>{askFile ? 'Fotoğrafı değiştir' : 'Fotoğraf ekle'}</span>
                      <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp,image/heic,image/heif"
                        className="hidden"
                        onChange={(e) => handleAskFileChange(e.target.files?.[0] ?? null)}
                      />
                    </label>
                  </div>
                  {askPreviewUrl && (
                    <div className="relative inline-block overflow-hidden rounded-xl border" style={{ borderColor: 'var(--edge)' }}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={askPreviewUrl} alt="Önizleme" className="max-h-48 w-auto object-contain" />
                      <button
                        type="button"
                        onClick={() => handleAskFileChange(null)}
                        aria-label="Fotoğrafı kaldır"
                        className="absolute right-1.5 top-1.5 rounded-full bg-black/70 p-1 text-white"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  )}
                </div>

                {askError && (
                  <p role="alert" className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-xs font-semibold text-rose-600 dark:text-rose-400">
                    {askError}
                  </p>
                )}

                <div className="flex justify-end pt-1">
                  <button
                    type="submit"
                    disabled={askBusy || askBody.trim().length < 5}
                    className={`inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold text-white disabled:opacity-50 ${r.btnNeon} ${r.btnText}`}
                  >
                    {askBusy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                    Paylaş
                  </button>
                </div>
              </form>
            ) : tab === 'mine' && !user ? (
              <div className={`rounded-[20px] p-6 text-center text-sm text-muted-foreground ${r.panel}`}>
                Kendi sorularını görmek için giriş yapmalısın.
              </div>
            ) : isLoading ? (
              <div className="space-y-3">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="h-28 animate-pulse rounded-[20px] bg-surface-elevated" />
                ))}
              </div>
            ) : !data?.items?.length ? (
              <div className={`flex flex-col items-center gap-3 rounded-[20px] p-8 text-center ${r.panel}`}>
                <p className={`text-sm font-bold ${r.ink}`}>Henüz paylaşım yok.</p>
                <button
                  type="button"
                  onClick={() => setTab('ask')}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold text-white ${r.btnNeon}`}
                >
                  + İlk Soruyu Sor
                </button>
              </div>
            ) : (
              data.items.map((q) => {
                const isExpanded = expandedId === q.id;
                const canDelete = Boolean(user && (user.id === q.authorId || isAdmin));
                return (
                  <article key={q.id} className={`rounded-[22px] p-4 sm:p-5 ${r.panel}`}>
                    {/* Üst satır: avatar + yazar + zaman | rozet + seçenekler */}
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-3">
                        <ChatAvatar
                          name={q.authorName}
                          avatarUrl={q.authorAvatarUrl}
                          seed={q.authorId || q.authorName}
                          publicSlug={q.authorPublicSlug}
                        />
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                            <AuthorNameLink
                              name={q.authorName}
                              publicSlug={q.authorPublicSlug}
                              className={`truncate text-sm font-bold ${r.ink}`}
                            />
                            <span className="text-[11px] text-muted-foreground">{timeAgo(q.createdAt)}</span>
                          </div>
                          <div className="mt-0.5 flex flex-wrap items-center gap-1.5">
                            <span className={r.badge}>
                              {q.gradeName} · {q.lessonName}
                            </span>
                            {q.acceptedAnswerId && (
                              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10.5px] font-bold text-emerald-600 dark:text-emerald-400">
                                <CheckCircle2 className="h-3 w-3" /> Çözüldü
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      <ActionMenu
                        align="right"
                        label="Soru seçenekleri"
                        items={[
                          ...(isAdmin && !q.adminApproved
                            ? [
                                {
                                  label: 'Onayla',
                                  icon: <ShieldCheck className="h-3.5 w-3.5" />,
                                  tone: 'success' as const,
                                  onClick: () => void handleModerate('question', q.id, 'approve'),
                                },
                                {
                                  label: 'Reddet & Sil',
                                  icon: <Trash2 className="h-3.5 w-3.5" />,
                                  tone: 'danger' as const,
                                  onClick: () => void handleModerate('question', q.id, 'reject'),
                                },
                              ]
                            : []),
                          ...(canDelete
                            ? [
                                {
                                  label: 'Sil',
                                  icon: <Trash2 className="h-3.5 w-3.5" />,
                                  tone: 'danger' as const,
                                  onClick: () => void handleDelete(q.id),
                                },
                              ]
                            : []),
                          {
                            label: 'Bildir',
                            icon: <Flag className="h-3.5 w-3.5" />,
                            onClick: () => void handleReport('question', q.id),
                          },
                        ]}
                      />
                    </div>

                    {/* Soru metni ve görseli — tam genişlikte ferah */}
                    <p className={`mt-3 whitespace-pre-wrap text-[15px] font-medium leading-relaxed ${r.ink}`}>
                      {q.body}
                    </p>

                    {q.imageUrl && (
                      <button
                        type="button"
                        onClick={() => setLightboxUrl(q.imageUrl!)}
                        className="mt-3 block overflow-hidden rounded-xl border"
                        style={{ borderColor: 'var(--edge)' }}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={q.imageUrl} alt="Soru fotoğrafı" className="max-h-72 w-auto object-contain" />
                      </button>
                    )}

                    {/* Alt şerit: beğen + cevap sayısı | Cevapları Gör / Gizle */}
                    <div className="mt-3 flex items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-1">
                        <button
                          type="button"
                          onClick={() => void handleToggleQuestionLike(q)}
                          aria-pressed={Boolean(q.likedByMe)}
                          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold transition-colors ${
                            q.likedByMe
                              ? 'bg-rose-500/15 text-rose-600 dark:text-rose-400'
                              : 'text-muted-foreground hover:bg-rose-500/10 hover:text-rose-600 dark:hover:text-rose-400'
                          }`}
                        >
                          <Heart
                            className={`h-3.5 w-3.5 ${q.likedByMe ? 'fill-current' : ''}`}
                            aria-hidden="true"
                          />
                          <span>{(q.likeCount ?? 0) > 0 ? q.likeCount : 'Beğen'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setExpandedId(isExpanded ? null : q.id)}
                          className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold text-muted-foreground transition-colors hover:bg-cyan-500/10 hover:text-[var(--neon)]"
                        >
                          <MessageCircle className="h-3.5 w-3.5" />
                          <span>{q.answerCount > 0 ? `${q.answerCount} cevap` : 'Henüz cevap yok'}</span>
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => setExpandedId(isExpanded ? null : q.id)}
                        className={`inline-flex items-center gap-1 rounded-full px-4 py-1.5 text-xs font-bold transition-all ${
                          isExpanded ? r.btnGhost : `${r.btnNeon} text-white`
                        }`}
                      >
                        <span>{isExpanded ? 'Gizle' : q.answerCount > 0 ? 'Cevapları Gör' : 'Cevapla'}</span>
                        {isExpanded ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
                      </button>
                    </div>

                    {isExpanded && (
                      <QuestionDetail
                        question={q}
                        currentUserId={user?.id ?? null}
                        isAdmin={isAdmin}
                        onChanged={() => void mutate()}
                        onReport={(t, id) => void handleReport(t, id)}
                        onOpenImage={setLightboxUrl}
                      />
                    )}
                  </article>
                );
              })
            )}
          </div>

          {/* Sağ sütun: Derslere / kategoriye göre filtre (r.panel relative olduğundan sticky dış sarmalayıcıda!) */}
          {tab !== 'ask' && (
          <aside className="lg:sticky lg:top-24">
            <div className={`rounded-[20px] p-3.5 ${r.panel}`}>
              <h2 className={`mb-2 px-1 ${r.label}`}>Kategoriler</h2>
              <div className="space-y-1">
                <button
                  type="button"
                  onClick={() => setFilterLessonKey(null)}
                  className={`w-full rounded-xl px-3 py-2 text-left text-xs font-bold transition-colors ${
                    filterLessonKey === null ? r.navActive : `${r.ink} hover:bg-cyan-500/10`
                  }`}
                >
                  Tümü
                </button>
                <button
                  type="button"
                  onClick={() => setFilterLessonKey(filterLessonKey === 'general' ? null : 'general')}
                  className={`w-full truncate rounded-xl px-3 py-2 text-left text-xs font-bold transition-colors ${
                    filterLessonKey === 'general' ? r.navActive : `${r.ink} hover:bg-cyan-500/10`
                  }`}
                >
                  Genel / Motivasyon
                </button>
                {visibleLessons.map((l) => {
                  const key = String(l.id);
                  const active = filterLessonKey === key;
                  return (
                    <button
                      key={l.id}
                      type="button"
                      onClick={() => setFilterLessonKey(active ? null : key)}
                      className={`w-full truncate rounded-xl px-3 py-2 text-left text-xs font-bold transition-colors ${
                        active ? r.navActive : `${r.ink} hover:bg-cyan-500/10`
                      }`}
                    >
                      {l.name}
                    </button>
                  );
                })}
              </div>
            </div>
          </aside>
          )}
        </div>
        </>
        )}
      </div>

      {lightboxUrl && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          onClick={() => setLightboxUrl(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxUrl(null)}
            aria-label="Kapat"
            className="absolute right-4 top-4 rounded-full bg-white/15 p-2 text-white"
          >
            <X className="h-5 w-5" />
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={lightboxUrl}
            alt="Büyütülmüş görsel"
            className="max-h-[90vh] max-w-[90vw] rounded-xl object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}

      {toast && (
        <div className="fixed bottom-20 left-1/2 z-50 -translate-x-1/2 rounded-xl border px-4 py-2 text-xs font-bold shadow-lg lg:bottom-6" style={{ background: 'var(--panel-solid)', borderColor: 'var(--neon)', color: 'var(--ink)' }}>
          {toast}
        </div>
      )}
    </div>
  );
}
