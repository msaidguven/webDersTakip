'use client';

import { useState } from 'react';
import { AlertCircle, Check, Copy } from 'lucide-react';
import { useProfileRole } from '@/app/src/hooks/useIsAdmin';
import { buildSubtopicVideoPrompt } from '@/app/src/video-preview/prompts/subtopicVideoPromptTemplate';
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

export interface SectionVideoPromptButtonProps {
  section: TopicSection;
  sectionOrder: number;
  totalSections: number;
  chapterSlug?: string | null;
  prevSection?: Pick<TopicSection, 'id' | 'heading'> | null;
  nextSection?: Pick<TopicSection, 'id' | 'heading'> | null;
  topic: Content;
  gradeName: string;
  lessonName: string;
  unitName: string;
  gradeSlug: string | null;
  lessonSlug: string | null;
  unitSlug: string | null;
  outcomes: Outcome[];
  className?: string;
}

export default function SectionVideoPromptButton({
  section,
  sectionOrder,
  totalSections,
  chapterSlug,
  prevSection,
  nextSection,
  topic,
  gradeName,
  lessonName,
  unitName,
  gradeSlug,
  lessonSlug,
  unitSlug,
  outcomes,
  className,
}: SectionVideoPromptButtonProps) {
  const role = useProfileRole();
  const [status, setStatus] = useState<'idle' | 'copied' | 'error'>('idle');

  if (role !== 'admin') return null;

  const handleCopy = async () => {
    const pageUrl = ['https://www.derstakip.net', gradeSlug, lessonSlug, unitSlug, topic.slug]
      .filter(Boolean)
      .join('/');

    const prompt = buildSubtopicVideoPrompt({
      gradeName,
      lessonName,
      unitName,
      topic,
      section,
      sectionOrder,
      totalSections,
      outcomes,
      prevSection,
      nextSection,
      pageUrl: pageUrl ? (chapterSlug ? `${pageUrl}#${chapterSlug}` : pageUrl) : null,
      chapterSlug,
    });

    const markCopied = () => {
      setStatus('copied');
      window.setTimeout(() => {
        setStatus((prev) => (prev === 'copied' ? 'idle' : prev));
      }, 2200);
    };

    const markError = () => {
      setStatus('error');
      window.setTimeout(() => {
        setStatus((prev) => (prev === 'error' ? 'idle' : prev));
      }, 3000);
    };

    if (!prompt) {
      markError();
      return;
    }

    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(prompt);
        markCopied();
        return;
      }
      if (fallbackCopyText(prompt)) {
        markCopied();
      } else {
        markError();
      }
    } catch {
      if (fallbackCopyText(prompt)) {
        markCopied();
      } else {
        markError();
      }
    }
  };

  const label =
    status === 'copied'
      ? 'Prompt kopyalandı'
      : status === 'error'
        ? 'Kopyalanamadı'
        : 'Video hazırlama promptunu kopyala';

  return (
    <button
      type="button"
      onClick={() => void handleCopy()}
      title={`"${section.heading}" alt konusu için eksiksiz video hazırlama promptunu kopyala`}
      aria-label={`${section.heading} için video hazırlama promptunu kopyala`}
      aria-live="polite"
      className={className}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 5,
        whiteSpace: 'nowrap',
        padding: '0 10px',
        fontSize: 12,
        fontWeight: 600,
        maxWidth: '100%',
        ...(status === 'copied'
          ? {
              color: '#047857',
              borderColor: 'rgba(16, 185, 129, 0.45)',
              background: 'rgba(16, 185, 129, 0.12)',
            }
          : status === 'error'
            ? {
                color: '#be123c',
                borderColor: 'rgba(244, 63, 94, 0.45)',
                background: 'rgba(244, 63, 94, 0.12)',
              }
            : {}),
      }}
    >
      {status === 'copied' ? (
        <Check size={14} aria-hidden="true" />
      ) : status === 'error' ? (
        <AlertCircle size={14} aria-hidden="true" />
      ) : (
        <Copy size={14} aria-hidden="true" />
      )}
      <span>{label}</span>
    </button>
  );
}
