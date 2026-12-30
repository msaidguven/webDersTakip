'use client';

import { useState } from 'react';
import { Check, Clapperboard } from 'lucide-react';
import { buildTopicPromptData } from '@/app/studio/prompts/topicPromptData';
import { buildShortVideoSessionPrompt } from '@/app/studio/prompts/shortVideoSessionPrompt';
import type { Content, Outcome, TopicSection } from '../dersHelpers';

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

export interface SectionShortPromptButtonProps {
  section: TopicSection;
  topic: Content;
  gradeName: string;
  lessonName: string;
  unitName: string;
  gradeSlug: string | null;
  lessonSlug: string | null;
  unitSlug: string | null;
  week: number;
  outcomes: Outcome[];
  className?: string;
}

export default function SectionShortPromptButton({
  section,
  topic,
  gradeName,
  lessonName,
  unitName,
  gradeSlug,
  lessonSlug,
  unitSlug,
  week,
  outcomes,
  className,
}: SectionShortPromptButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const topicData = buildTopicPromptData({
      grade: gradeName,
      lesson: lessonName,
      unit: unitName,
      topic: topic.title || '',
      subtitle: topic.subtitle,
      week,
      pageUrl: ['https://www.derstakip.net', gradeSlug, lessonSlug, unitSlug, topic.slug]
        .filter(Boolean)
        .join('/'),
      topicId: topic.id,
      outcomes: outcomes.filter((o) => String(o.topicId) === String(topic.id)),
      sections: [section],
      contentHtml: null,
      highlights: undefined,
      summaryHtml: null,
      discussionPromptHtml: null,
    });

    const prompt = buildShortVideoSessionPrompt({
      topicData,
      section,
      topicSlug: topic.slug,
    });

    const mark = () => {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    };

    try {
      await navigator.clipboard.writeText(prompt);
      mark();
    } catch {
      if (fallbackCopyText(prompt)) mark();
    }
  };

  return (
    <button
      type="button"
      onClick={() => void handleCopy()}
      title={`"${section.heading}" için dikey Short video promptunu kopyala`}
      aria-label={`${section.heading} için short video promptunu kopyala`}
      className={className}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 5,
        whiteSpace: 'nowrap',
        padding: '0 10px',
        fontSize: 12,
        fontWeight: 600,
      }}
    >
      {copied ? (
        <Check size={14} aria-hidden="true" />
      ) : (
        <Clapperboard size={14} aria-hidden="true" />
      )}
      <span>{copied ? 'Kopyalandı' : 'Short prompt'}</span>
    </button>
  );
}
