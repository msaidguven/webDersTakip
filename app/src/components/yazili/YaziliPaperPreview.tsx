'use client';

// Yazılı kağıdı ortak UI ve yerel tercih yardımcıları (DRY): hem /yazili-sorulari/... hem /ogretmen/yazili
// aynı önizleme penceresini, sütun simgesini ve cihaz tercih anahtarlarını kullanır.
import { useEffect, useState } from 'react';
import { FileDown, X } from 'lucide-react';
import { useDismissOnBack } from '@/app/src/hooks/useDismissOnBack';
import r from '@/app/src/components/robotic/robotic.module.css';

export type PaperBusy = 'paper' | 'key' | 'word' | null;

// v2 (2026-10-22): yalnız öğretmen alanı elle değiştirince yazılır; hiç yoksa profil bilgisi kullanılır.
export const PAPER_INFO_STORAGE_KEY = 'dt-ogretmen-kagit-bilgi-v2';
export const PAPER_COLUMNS_STORAGE_KEY = 'dt-ogretmen-kagit-sutun';

export function readPaperStorage<T>(key: string): T | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

export function writePaperStorage(key: string, value: unknown) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // gizli pencere / kota — tercih yalnız bu oturumda kalır
  }
}

// Sayfa düzeni seçiminde küçük kağıt simgesi (tek / iki sütun satırları).
export function ColumnsIcon({ count }: { count: 1 | 2 }) {
  return (
    <svg viewBox="0 0 20 24" className="h-5 w-4 shrink-0" aria-hidden="true">
      <rect x="1" y="1" width="18" height="22" rx="2" fill="none" stroke="currentColor" strokeWidth="1.5" />
      {count === 1
        ? [6, 10, 14, 18].map((y) => <line key={y} x1="4" x2="16" y1={y} y2={y} stroke="currentColor" strokeWidth="1.5" />)
        : [6, 10, 14, 18].flatMap((y) => [
            <line key={`a${y}`} x1="4" x2="9" y1={y} y2={y} stroke="currentColor" strokeWidth="1.5" />,
            <line key={`b${y}`} x1="11" x2="16" y1={y} y2={y} stroke="currentColor" strokeWidth="1.5" />,
          ])}
    </svg>
  );
}

// İndirmeden önce önizleme: PDF'in basıldığı HTML'in aynısı (bkz. /api/ogretmen/yazili/onizleme), sandbox'lı
// iframe'de A4 görünümünde. Sekmeler kağıt / cevap anahtarı; indirme buradan da yapılır.
export function PaperPreview({
  load, busy, onDownload, onClose,
}: {
  load: (answerKey: boolean) => Promise<Response>;
  busy: PaperBusy;
  onDownload: (kind: Exclude<PaperBusy, null>) => void;
  onClose: () => void;
}) {
  const [answerKey, setAnswerKey] = useState(false);
  const [doc, setDoc] = useState<{ key: boolean; html: string } | { key: boolean; error: string } | null>(null);

  useEffect(() => {
    let cancelled = false;
    load(answerKey)
      .then(async (res) => {
        const data = await res.json().catch(() => null);
        if (cancelled) return;
        setDoc(res.ok && data?.html ? { key: answerKey, html: data.html } : { key: answerKey, error: data?.error || 'Önizleme hazırlanamadı' });
      })
      .catch(() => !cancelled && setDoc({ key: answerKey, error: 'Bağlantı hatası' }));
    return () => {
      cancelled = true;
    };
    // load her render'da yeni; önizleme yalnız açılışta ve sekme değişince yenilenir.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [answerKey]);

  useDismissOnBack(true, onClose);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = overflow;
    };
  }, [onClose]);

  const current = doc && doc.key === answerKey ? doc : null;
  const tab = (key: boolean, label: string) => (
    <button
      type="button"
      role="tab"
      aria-selected={answerKey === key}
      onClick={() => setAnswerKey(key)}
      className={`min-h-9 rounded-lg border px-3.5 py-1.5 text-sm font-bold transition-colors ${
        answerKey === key
          ? 'border-[var(--neon)] bg-[var(--neon)] text-white shadow-sm'
          : 'border-[var(--edge)] bg-[var(--panel-solid)] text-default hover:border-[var(--neon)]/60 hover:bg-[color-mix(in_srgb,var(--neon)_8%,transparent)] hover:text-[var(--neon)]'
      }`}
    >
      {label}
    </button>
  );

  return (
    <div role="dialog" aria-modal="true" aria-label="Kağıt önizlemesi" className="fixed inset-0 z-[80] flex flex-col bg-black/70 backdrop-blur-sm sm:p-6">
      <div className={`mx-auto flex h-full w-full max-w-4xl flex-col overflow-hidden sm:rounded-2xl ${r.themeVars} bg-[var(--panel-solid)]`}>
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--edge)] p-3">
          <div role="tablist" aria-label="Önizlenecek belge" className="flex gap-1.5 rounded-xl border border-[var(--edge)] bg-[var(--bg)]/60 p-1">
            {tab(false, 'Kağıt')}
            {tab(true, 'Cevap anahtarı')}
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onDownload(answerKey ? 'key' : 'paper')}
              disabled={busy !== null}
              className={`inline-flex min-h-9 items-center gap-1.5 rounded-xl px-3 text-sm font-bold disabled:opacity-50 ${r.btnNeon}`}
            >
              <FileDown className="h-4 w-4" aria-hidden="true" />
              {busy === (answerKey ? 'key' : 'paper') ? 'Hazırlanıyor…' : 'PDF indir'}
            </button>
            <button type="button" onClick={onClose} aria-label="Önizlemeyi kapat" className="flex h-9 w-9 items-center justify-center rounded-xl text-muted-foreground hover:text-default">
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
        <div className="relative min-h-0 flex-1 bg-[#d9dee6]">
          {!current ? (
            <div className="flex h-full items-center justify-center text-sm text-slate-600">Önizleme hazırlanıyor…</div>
          ) : 'error' in current ? (
            <div role="alert" className="flex h-full items-center justify-center text-sm font-semibold text-red-600">{current.error}</div>
          ) : (
            // Script yok (sandbox=""), içerik sunucunun ürettiği sabit HTML.
            <iframe title={answerKey ? 'Cevap anahtarı önizlemesi' : 'Kağıt önizlemesi'} srcDoc={current.html} sandbox="" className="h-full w-full border-0" />
          )}
        </div>
        <p className="border-t border-[var(--edge)] px-3 py-2 text-[11px] text-muted-foreground">
          Önizleme PDF ile aynı şablondan gelir; sayfa sonları ve sayfa numaraları yalnız PDF&apos;te görünür.
        </p>
      </div>
    </div>
  );
}
