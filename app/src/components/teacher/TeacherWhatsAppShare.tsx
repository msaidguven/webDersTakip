'use client';

import { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { Check, Copy, MessageCircle, Send, X } from 'lucide-react';
import { useProfileRole } from '@/app/src/hooks/useIsAdmin';
import { useDismissOnBack } from '@/app/src/hooks/useDismissOnBack';

export interface TeacherWhatsAppShareProps {
  kind: 'topic' | 'test';
  topicTitle: string;
  gradeName?: string;
  lessonName?: string;
  /** Paylaşılacak yol (ör. /6-sinif/matematik/... veya /soru-bankasi/...). Verilmezse mevcut pathname. */
  path?: string;
  /** 'pill': soru bankası / standart Tailwind arayüz; 'inline': sadece modalı dışarıdan tetiklemek isteyenler için. */
  variant?: 'pill' | 'compact';
  className?: string;
}

export function buildTeacherShareMessage(opts: {
  kind: 'topic' | 'test';
  topicTitle: string;
  gradeName?: string;
  lessonName?: string;
  url: string;
}): string {
  const scope = [opts.gradeName, opts.lessonName].filter(Boolean).join(' ');
  const prefix = scope ? `${scope} — ` : '';
  if (opts.kind === 'test') {
    return `Merhaba, ${prefix}${opts.topicTitle} konusu için online tekrar testi ve soru bankası:\n${opts.url}`;
  }
  return `Merhaba, bu haftaki konumuz: ${prefix}${opts.topicTitle}. Evde konu tekrarı ve test için bağlantı:\n${opts.url}`;
}

export function TeacherShareModal({
  open,
  onClose,
  kind,
  topicTitle,
  gradeName,
  lessonName,
  path,
}: {
  open: boolean;
  onClose: () => void;
  kind: 'topic' | 'test';
  topicTitle: string;
  gradeName?: string;
  lessonName?: string;
  path?: string;
}) {
  const defaultMessage = useMemo(() => {
    const origin = typeof window !== 'undefined' ? window.location.origin : 'https://www.derstakip.net';
    const resolvedPath = path ?? (typeof window !== 'undefined' ? window.location.pathname : '');
    const url = `${origin}${resolvedPath}`;
    return buildTeacherShareMessage({ kind, topicTitle, gradeName, lessonName, url });
  }, [kind, topicTitle, gradeName, lessonName, path]);

  const [customDraft, setCustomDraft] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const draft = customDraft ?? defaultMessage;

  const handleClose = () => {
    setCustomDraft(null);
    setCopied(false);
    onClose();
  };

  useDismissOnBack(open, handleClose);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, onClose]);

  if (!open || typeof document === 'undefined') return null;

  const whatsappHref = `https://wa.me/?text=${encodeURIComponent(draft)}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(draft);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Pano erişimi yoksa sessizce geç
    }
  };

  return createPortal(
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-sm"
      onClick={handleClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="teacher-share-title"
    >
      <div
        className="w-full max-w-lg rounded-2xl border border-default bg-surface p-5 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/12 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              Öğretmen · Veli / Sınıf Paylaşımı
            </span>
            <h2 id="teacher-share-title" className="mt-1.5 text-base font-extrabold text-default">
              WhatsApp ile Tek Tıkla Paylaş
            </h2>
            <p className="mt-0.5 text-xs text-muted-foreground">
              Mesajı istersen düzenleyip veli grubuna gönderebilir ya da kopyalayabilirsin.
            </p>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Kapat"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-surface-elevated hover:text-default"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <label htmlFor="teacher-whatsapp-draft" className="sr-only">
          Paylaşım mesajı
        </label>
        <textarea
          id="teacher-whatsapp-draft"
          rows={4}
          value={draft}
          onChange={(e) => setCustomDraft(e.target.value)}
          className="mt-3.5 w-full resize-none rounded-xl border border-default bg-background p-3 text-sm leading-relaxed text-default outline-none focus:border-emerald-500"
        />

        <div className="mt-4 flex flex-col gap-2 sm:flex-row">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 text-sm font-extrabold text-slate-950 transition-opacity hover:opacity-92"
          >
            <Send className="h-4 w-4" aria-hidden="true" />
            WhatsApp&apos;ta Paylaş
          </a>
          <button
            type="button"
            onClick={() => void handleCopy()}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-default bg-surface-elevated px-4 text-sm font-bold text-default transition-colors hover:border-emerald-500/50"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-emerald-500" aria-hidden="true" />
                Kopyalandı
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" aria-hidden="true" />
                Mesajı Kopyala
              </>
            )}
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}

// Öğretmen ve admin hesapları için tek tıkla WhatsApp / veli paylaşımı düğmesi.
export function TeacherWhatsAppShare({
  kind,
  topicTitle,
  gradeName,
  lessonName,
  path,
  variant = 'pill',
  className = '',
}: TeacherWhatsAppShareProps) {
  const role = useProfileRole();
  const [open, setOpen] = useState(false);

  if (role !== 'teacher' && role !== 'admin') return null;

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={
          variant === 'compact'
            ? `inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-emerald-500/35 bg-emerald-500/10 px-2.5 text-xs font-bold text-emerald-700 transition-colors hover:bg-emerald-500/18 dark:text-emerald-300 ${className}`
            : `inline-flex min-h-9 items-center gap-1.5 rounded-xl border border-emerald-500/35 bg-emerald-500/10 px-3 text-xs font-bold text-emerald-700 transition-colors hover:bg-emerald-500/18 dark:text-emerald-300 ${className}`
        }
        title="Veli / sınıf WhatsApp grubunda paylaş"
      >
        <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>Veli / WhatsApp</span>
      </button>

      <TeacherShareModal
        open={open}
        onClose={() => setOpen(false)}
        kind={kind}
        topicTitle={topicTitle}
        gradeName={gradeName}
        lessonName={lessonName}
        path={path}
      />
    </>
  );
}
