'use client';

import { useMemo, useState } from 'react';
import { Copy, Presentation } from 'lucide-react';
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

export default function VideoPromptCopyButton({ data, week, topicId }: {
  data: { gradeName: string; lessonName: string; unitName: string; topicTitle: string | null; gradeSlug: string | null; lessonSlug: string | null; unitSlug: string | null; contents: Content[]; outcomes: Outcome[] };
  week: number;
  topicId: string | number;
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
    <div className="flex flex-wrap items-center gap-2">
      <button
        type="button"
        onClick={() => void copyText(videoPrompt, 'video')}
        disabled={!videoPrompt}
        className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 shadow-sm hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
      >
        <Copy className="h-4 w-4" aria-hidden="true" />
        {copiedKind === 'video' ? 'Kopyalandı' : 'Video promptunu kopyala'}
      </button>
      <button
        type="button"
        onClick={() => void copyText(slidePrompt, 'slide')}
        disabled={!slidePrompt}
        className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-indigo-200 bg-indigo-50/70 px-3 py-2 text-sm font-semibold text-indigo-700 shadow-sm hover:bg-indigo-100/80 disabled:cursor-not-allowed disabled:opacity-50"
      >
        <Presentation className="h-4 w-4" aria-hidden="true" />
        {copiedKind === 'slide' ? 'Slayt promptu kopyalandı' : 'Slayt promptunu kopyala'}
      </button>
      <span className="text-xs text-slate-500">~{videoPrompt.length.toLocaleString('tr-TR')} karakter</span>
      {copyError && <span className="text-xs font-medium text-rose-600">{copyError}</span>}
    </div>
  );
}
