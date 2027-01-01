'use client';

// Admin anasayfasındaki tasarruflu açılır/kapanır rapor kartları için tek kaynaklı sarmalayıcı:
// Sayfa açılışında 0 API/Supabase isteği; yalnızca admin "Göster"e tıklayınca ilgili içerik yüklenir.
import { useState, type ReactNode } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import r from '@/app/src/components/robotic/robotic.module.css';

export function CollapsibleAdminSection({
  id,
  icon,
  title,
  summary,
  badge,
  headerRight,
  onFirstOpen,
  children,
}: {
  id: string;
  icon: ReactNode;
  title: string;
  summary: string;
  badge?: ReactNode;
  headerRight?: ReactNode;
  onFirstOpen?: () => void;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const [openedOnce, setOpenedOnce] = useState(false);

  function toggle() {
    const next = !open;
    setOpen(next);
    if (next && !openedOnce) {
      setOpenedOnce(true);
      onFirstOpen?.();
    }
  }

  return (
    <section aria-labelledby={id} className={`flex flex-col gap-4 rounded-[22px] p-5 sm:p-7 ${r.panel}`}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <h2 id={id} className="flex items-center gap-2 text-lg font-extrabold text-default">
            {icon}
            {title}
            {badge}
          </h2>
          {!open && <p className="mt-0.5 text-xs text-muted-foreground">{summary}</p>}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {open && headerRight}
          <button
            type="button"
            onClick={toggle}
            aria-expanded={open}
            className={`inline-flex min-h-9 shrink-0 items-center justify-center gap-1.5 rounded-xl px-4 text-sm font-bold ${r.item}`}
          >
            {open ? (
              <>
                Gizle <ChevronUp className="h-4 w-4" aria-hidden="true" />
              </>
            ) : (
              <>
                Göster <ChevronDown className="h-4 w-4" aria-hidden="true" />
              </>
            )}
          </button>
        </div>
      </div>
      {open && children}
    </section>
  );
}
