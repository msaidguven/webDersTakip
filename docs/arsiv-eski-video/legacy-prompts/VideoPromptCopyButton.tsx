'use client';

import { useMemo, useState } from 'react';
import { Check, Copy, Presentation } from 'lucide-react';
import { useProfileRole } from '@/app/src/hooks/useIsAdmin';
import { buildNewVideoSessionPrompt } from '@/app/studio/prompts/videoSessionPrompt';
import { buildNewSlideSessionPrompt } from '@/app/studio/prompts/slideSessionPrompt';
import { buildTopicPromptData } from '@/app/studio/prompts/topicPromptData';
import type { Content, Outcome } from '../dersHelpers';

function fallbackCopyText(text: string): boolean {
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.top = '-9999px';
  textarea.style.left = '-9999px';
  document.body.appendChild(textarea);
  textarea.select();
  try {
    return document.execCommand('copy');
  } finally {
    document.body.removeChild(textarea);
  }
}

export default function VideoPromptCopyButton({ data, week, topicId, hasVideo = false }: {
  data: { gradeName: string; lessonName: string; unitName: string; topicTitle: string | null; gradeSlug: string | null; lessonSlug: string | null; unitSlug: string | null; contents: Content[]; outcomes: Outcome[] };
  week: number;
  topicId: string | number;
  hasVideo?: boolean;
}) {
  const role = useProfileRole();
  const currentTopicKey = String(topicId);
  const [copiedKind, setCopiedKind] = useState<'video' | 'slide' | null>(null);
  const [copyErrorState, setCopyErrorState] = useState<{ topicKey: string; message: string } | null>(null);
  const topic = data.contents.find((item) => String(item.id) === currentTopicKey);

  const copyError = copyErrorState?.topicKey === currentTopicKey ? copyErrorState.message : null;

  const topicData = useMemo(() => {
    if (!topic) return null;
    return buildTopicPromptData({
      grade: data.gradeName,
      lesson: data.lessonName,
      unit: data.unitName,
      topic: topic.title || data.topicTitle || '',
      subtitle: topic.subtitle,
      week,
      pageUrl: ['https://www.derstakip.net', data.gradeSlug, data.lessonSlug, data.unitSlug, topic.slug].filter(Boolean).join('/'),
      topicId,
      outcomes: data.outcomes.filter((outcome) => String(outcome.topicId) === currentTopicKey),
      sections: topic.sections ?? [],
      contentHtml: topic.content,
      highlights: topic.highlights,
      summaryHtml: topic.summaryHtml,
      discussionPromptHtml: topic.discussionPromptHtml,
    });
  }, [currentTopicKey, data, topic, topicId, week]);

  const videoPrompt = useMemo(() => (topicData ? buildNewVideoSessionPrompt(topicData) : ''), [topicData]);
  const slidePrompt = useMemo(() => (topicData ? buildNewSlideSessionPrompt(topicData) : ''), [topicData]);

  if (role !== 'admin') return null;

  const copyText = async (text: string, kind: 'video' | 'slide') => {
    if (!text) {
      setCopyErrorState({ topicKey: currentTopicKey, message: 'Kopyalanacak konu verisi henüz hazır değil.' });
      return;
    }
    setCopyErrorState(null);
    const mark = () => {
      setCopiedKind(kind);
      window.setTimeout(() => {
        setCopiedKind((prev) => (prev === kind ? null : prev));
      }, 1800);
    };
    try {
      await navigator.clipboard.writeText(text);
      mark();
    } catch {
      if (fallbackCopyText(text)) {
        mark();
      } else {
        setCopyErrorState({ topicKey: currentTopicKey, message: 'Kopyalama başarısız oldu.' });
      }
    }
  };

  return (
    <div
      role="region"
      aria-label="Yönetici prompt araçları"
      className="mb-3 flex flex-wrap items-center justify-end gap-2 rounded-2xl border border-[#6c63ff]/20 bg-[#6c63ff]/[0.05] px-3 py-2 backdrop-blur-sm dark:border-[#6c63ff]/30 dark:bg-[#6c63ff]/[0.08]"
    >
      <span className="mr-auto hidden text-[11px] font-semibold uppercase tracking-[0.08em] text-[#6c63ff]/80 sm:inline">
        Admin
      </span>
      <div className="inline-flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => void copyText(videoPrompt, 'video')}
          disabled={!videoPrompt}
          className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-[#6c63ff]/25 bg-white px-2.5 text-xs font-semibold text-slate-700 shadow-sm transition hover:border-[#6c63ff]/50 hover:text-[#5b52e5] disabled:cursor-not-allowed disabled:opacity-50 dark:bg-slate-900/70 dark:text-slate-200 dark:hover:text-[#a5a0ff]"
        >
          {copiedKind === 'video' ? (
            <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
          ) : (
            <Copy className="h-3.5 w-3.5 text-[#6c63ff]" aria-hidden="true" />
          )}
          <span>{copiedKind === 'video' ? 'Kopyalandı' : 'Video promptunu kopyala'}</span>
        </button>
        {hasVideo && (
          <span
            title="Bu konu için video hazırlanmış"
            aria-label="Bu konu için video hazırlanmış"
            className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400"
          >
            <Check className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden="true" />
          </span>
        )}
      </div>
      <button
        type="button"
        onClick={() => void copyText(slidePrompt, 'slide')}
        disabled={!slidePrompt}
        className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-[#6c63ff]/30 bg-[#6c63ff]/10 px-2.5 text-xs font-semibold text-[#5b52e5] transition hover:bg-[#6c63ff]/15 disabled:cursor-not-allowed disabled:opacity-50 dark:text-[#b4afff] dark:hover:bg-[#6c63ff]/20"
      >
        {copiedKind === 'slide' ? (
          <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
        ) : (
          <Presentation className="h-3.5 w-3.5" aria-hidden="true" />
        )}
        <span>{copiedKind === 'slide' ? 'Slayt promptu kopyalandı' : 'Slayt promptunu kopyala'}</span>
      </button>
      <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
        ~{videoPrompt.length.toLocaleString('tr-TR')} kr
      </span>
      {copyError && <span className="text-xs font-medium text-rose-600 dark:text-rose-400">{copyError}</span>}
    </div>
  );
}
