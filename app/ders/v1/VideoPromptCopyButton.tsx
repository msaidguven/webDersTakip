'use client';

import { useMemo, useState } from 'react';
import { Copy } from 'lucide-react';
import { useProfileRole } from '@/app/src/hooks/useIsAdmin';
import { buildNewVideoSessionPrompt } from '@/app/studio/prompts/videoSessionPrompt';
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
  const [copiedTopicKey, setCopiedTopicKey] = useState<string | null>(null);
  const [copyErrorState, setCopyErrorState] = useState<{ topicKey: string; message: string } | null>(null);
  const topic = data.contents.find((item) => String(item.id) === currentTopicKey);

  const copied = copiedTopicKey === currentTopicKey;
  const copyError = copyErrorState?.topicKey === currentTopicKey ? copyErrorState.message : null;

  const prompt = useMemo(() => {
    if (!topic) return '';
    const topicData = buildTopicPromptData({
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
    return buildNewVideoSessionPrompt(topicData);
  }, [currentTopicKey, data, topic, topicId, week]);

  if (role !== 'admin') return null;
  const markCopied = () => {
    setCopiedTopicKey(currentTopicKey);
    window.setTimeout(() => {
      setCopiedTopicKey((prev) => (prev === currentTopicKey ? null : prev));
    }, 1800);
  };
  const copy = async () => {
    if (!prompt) {
      setCopyErrorState({ topicKey: currentTopicKey, message: 'Kopyalanacak konu verisi henüz hazır değil.' });
      return;
    }
    setCopyErrorState(null);
    try {
      await navigator.clipboard.writeText(prompt);
      markCopied();
    } catch {
      if (fallbackCopyText(prompt)) {
        markCopied();
      } else {
        setCopyErrorState({ topicKey: currentTopicKey, message: 'Kopyalama başarısız oldu.' });
      }
    }
  };
  return <div className="flex flex-wrap items-center gap-2">
    <button type="button" onClick={copy} disabled={!prompt} className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 shadow-sm hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50">
      <Copy className="h-4 w-4" aria-hidden="true" />{copied ? 'Kopyalandı' : 'Video promptunu kopyala'}
    </button>
    <span className="text-xs text-slate-500">~{prompt.length.toLocaleString('tr-TR')} karakter</span>
    {copyError && <span className="text-xs font-medium text-rose-600">{copyError}</span>}
  </div>;
}
