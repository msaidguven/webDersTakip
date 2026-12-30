'use client';

import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { buildNewVideoPrompt, slugifyVideoPart } from '@/app/src/video-core/newVideoPrompt';

function stripHtml(raw: string | null | undefined): string {
  if (!raw) return '';
  return raw
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/(p|div|li|h[1-6]|tr)>/gi, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

export interface NewVideoPromptButtonProps {
  gradeName: string;
  lessonName: string;
  topicTitle: string;
  topicSlug?: string | null;
  sectionTitle?: string;
  sectionSlug?: string | null;
  outcomes: string[];
  contentHtmlOrMarkdown: string;
  topicRoute?: string;
  label?: string;
  className?: string;
}

export default function NewVideoPromptButton({
  gradeName,
  lessonName,
  topicTitle,
  topicSlug,
  sectionTitle,
  sectionSlug,
  outcomes,
  contentHtmlOrMarkdown,
  topicRoute,
  label,
  className,
}: NewVideoPromptButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const baseSlug = slugifyVideoPart(topicSlug || topicTitle);
    const slug = sectionTitle
      ? `${baseSlug}-${slugifyVideoPart(sectionSlug || sectionTitle)}`
      : baseSlug;

    const prompt = buildNewVideoPrompt({
      gradeName,
      lessonName,
      topicTitle,
      sectionTitle,
      outcomes,
      contentText: stripHtml(contentHtmlOrMarkdown),
      slug,
      topicRoute,
    });

    try {
      await navigator.clipboard.writeText(prompt);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = prompt;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={
        className ||
        'inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50'
      }
      title="VIDEO_KURALLARI.md uyumlu yeni video promptunu kopyala"
    >
      {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
      <span>{copied ? 'Kopyalandı' : label || (sectionTitle ? 'Video prompt' : 'Yeni video promptu')}</span>
    </button>
  );
}
