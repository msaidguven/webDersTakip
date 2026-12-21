'use client';

import { useMemo, useState } from 'react';
import { Copy } from 'lucide-react';
import { useProfileRole } from '@/app/src/hooks/useIsAdmin';
import { buildNewVideoSessionPrompt } from '@/app/studio/prompts/videoSessionPrompt';
import { buildTopicPromptData } from '@/app/studio/prompts/topicPromptData';
import type { Content, Outcome } from '../dersHelpers';

export default function VideoPromptCopyButton({ data, week, topicId }: {
  data: { gradeName: string; lessonName: string; unitName: string; topicTitle: string | null; gradeSlug: string | null; lessonSlug: string | null; unitSlug: string | null; contents: Content[]; outcomes: Outcome[] };
  week: number;
  topicId: string | number;
}) {
  const role = useProfileRole();
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState<string | null>(null);
  const topic = data.contents.find((item) => String(item.id) === String(topicId));
  const prompt = useMemo(() => {
    if (!topic) return '';
    const topicData = buildTopicPromptData({
      grade: data.gradeName, lesson: data.lessonName, unit: data.unitName, topic: data.topicTitle ?? '', week,
      pageUrl: ['https://www.derstakip.net', data.gradeSlug, data.lessonSlug, data.unitSlug, topic.slug].filter(Boolean).join('/'),
      topicId, outcomes: data.outcomes.filter((outcome) => String(outcome.topicId) === String(topicId)),
      sections: topic.sections ?? [], summaryHtml: topic.summaryHtml,
    });
    return buildNewVideoSessionPrompt(topicData);
  }, [data, topic, topicId, week]);

  if (role !== 'admin') return null;
  const copy = async () => {
    setCopyError(null);
    try {
      await navigator.clipboard.writeText(prompt);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopyError('Kopyalama başarısız oldu.');
    }
  };
  return <div className="flex flex-wrap items-center gap-2">
    <button type="button" onClick={copy} className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 shadow-sm hover:bg-slate-50">
      <Copy className="h-4 w-4" aria-hidden="true" />{copied ? 'Kopyalandı' : 'Video promptunu kopyala'}
    </button>
    <span className="text-xs text-slate-500">~{prompt.length.toLocaleString('tr-TR')} karakter</span>
    {copyError && <span className="text-xs font-medium text-rose-600">{copyError}</span>}
  </div>;
}
