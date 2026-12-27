'use client';

// Öğretmenin ders listesi (teacher_lessons) seçici — profil (Derslerim) ve öğretmen anasayfasındaki
// "Derslerimi düzenle" aynı bileşeni kullanır. Seçili dersler kompakt rozet olarak görünür,
// ders ekleme/çıkarma aranabilir açılır seçici (select box) üzerinden yapılır.
import { useEffect, useMemo, useRef, useState } from 'react';
import { Check, ChevronDown, Search, X } from 'lucide-react';
import { useAuth } from '@/app/src/context/AuthContext';
import r from '@/app/src/components/robotic/robotic.module.css';

type Lesson = { id: number; name: string };

export const MAX_TEACHER_LESSONS = 10;

function trFold(s: string) {
  return s.toLocaleLowerCase('tr-TR').replace(/i̇/g, 'i');
}

export function TeacherLessonsEditor({ onSaved }: { onSaved?: () => void }) {
  const { user, supabase } = useAuth();
  const [lessons, setLessons] = useState<Lesson[] | null>(null);
  const [saved, setSaved] = useState<Set<number>>(new Set());
  const [selected, setSelected] = useState<Set<number>>(new Set());
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);

  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!user) return;
    let cancelled = false;
    (async () => {
      const [{ data: lessonRows }, { data: mineRows }] = await Promise.all([
        supabase.from('lessons').select('id, name').eq('is_active', true).order('name', { ascending: true }),
        supabase.from('teacher_lessons').select('lesson_id').eq('teacher_id', user.id),
      ]);
      if (cancelled) return;
      const mine = new Set(((mineRows as { lesson_id: number }[] | null) || []).map((row) => row.lesson_id));
      setLessons((lessonRows as Lesson[] | null) || []);
      setSaved(mine);
      setSelected(new Set(mine));
    })();
    return () => {
      cancelled = true;
    };
  }, [supabase, user]);

  useEffect(() => {
    if (!open) return;
    searchInputRef.current?.focus();

    const handlePointerDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  const toggle = (id: number) => {
    setMessage(null);
    setSelected((cur) => {
      const next = new Set(cur);
      if (next.has(id)) next.delete(id);
      else if (next.size < MAX_TEACHER_LESSONS) next.add(id);
      return next;
    });
  };

  const selectedLessons = useMemo(
    () => (lessons ? lessons.filter((l) => selected.has(l.id)) : []),
    [lessons, selected]
  );

  const filteredLessons = useMemo(() => {
    if (!lessons) return [];
    const q = trFold(query.trim());
    if (!q) return lessons;
    return lessons.filter((l) => trFold(l.name).includes(q));
  }, [lessons, query]);

  const dirty = selected.size !== saved.size || [...selected].some((id) => !saved.has(id));
  const atLimit = selected.size >= MAX_TEACHER_LESSONS;

  const handleSave = async () => {
    if (!selected.size) {
      setMessage({ ok: false, text: 'En az bir ders seçmelisin' });
      return;
    }
    setSaving(true);
    setMessage(null);
    setOpen(false);
    try {
      const res = await fetch('/api/profile/update', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lessonIds: [...selected] }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || 'Kaydedilemedi');
      setSaved(new Set(selected));
      setMessage({ ok: true, text: 'Derslerin kaydedildi' });
      onSaved?.();
    } catch (err) {
      setMessage({ ok: false, text: err instanceof Error ? err.message : 'Kaydedilemedi' });
    } finally {
      setSaving(false);
    }
  };

  if (lessons === null) {
    return <div aria-busy="true" aria-label="Dersler yükleniyor" className="h-24 animate-pulse rounded-xl bg-surface" />;
  }

  return (
    <div className="flex flex-col gap-3.5">
      {/* Seçili dersler */}
      {selectedLessons.length > 0 ? (
        <ul className="flex flex-wrap gap-2" aria-label="Seçili dersler">
          {selectedLessons.map((l) => (
            <li key={l.id}>
              <span className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-sm font-semibold ${r.navActive}`}>
                <span>{l.name}</span>
                <button
                  type="button"
                  onClick={() => toggle(l.id)}
                  aria-label={`${l.name} dersini kaldır`}
                  className="grid h-5 w-5 place-items-center rounded-md opacity-75 transition-opacity hover:bg-black/10 hover:opacity-100 dark:hover:bg-white/10"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="rounded-xl border border-dashed border-[var(--edge)] px-3.5 py-2.5 text-xs text-muted-foreground">
          Henüz ders seçilmedi. Aşağıdaki kutudan ders ekleyebilirsin.
        </p>
      )}

      {/* Aranabilir select box */}
      <div ref={containerRef} className="relative">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-haspopup="listbox"
          className={`flex min-h-11 w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2 text-left text-sm transition-colors ${r.item} ${open ? r.neonBorder : ''}`}
        >
          <span className="truncate font-medium text-muted-foreground">
            {atLimit ? `En fazla ${MAX_TEACHER_LESSONS} ders seçilebilir` : 'Ders seç veya ekle…'}
          </span>
          <span className="flex shrink-0 items-center gap-2">
            <span className={`rounded-md bg-[var(--track)] px-2 py-0.5 text-[11px] font-bold text-default ${r.mono}`}>
              {selected.size}/{MAX_TEACHER_LESSONS}
            </span>
            <ChevronDown
              className={`h-4 w-4 text-muted-foreground transition-transform duration-150 ${open ? 'rotate-180' : ''}`}
              aria-hidden="true"
            />
          </span>
        </button>

        {open && (
          <div
            className={`absolute left-0 right-0 z-30 mt-2 overflow-hidden rounded-xl border border-[var(--edge)] ${r.menu}`}
          >
            <div className="flex items-center gap-2 border-b border-[var(--edge)] px-3 py-2">
              <Search className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
              <input
                ref={searchInputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Ders ara…"
                aria-label="Ders ara"
                className="w-full bg-transparent text-sm text-default placeholder:text-muted-foreground focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Aramayı temizle"
                  className="text-muted-foreground hover:text-default"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>

            <ul role="listbox" aria-multiselectable="true" className="max-h-60 overflow-y-auto p-1.5">
              {filteredLessons.length === 0 ? (
                <li className="px-3 py-4 text-center text-xs text-muted-foreground">Eşleşen ders bulunamadı.</li>
              ) : (
                filteredLessons.map((l) => {
                  const on = selected.has(l.id);
                  const disabled = !on && atLimit;
                  return (
                    <li key={l.id} role="option" aria-selected={on}>
                      <button
                        type="button"
                        disabled={disabled}
                        onClick={() => toggle(l.id)}
                        className={`flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-sm transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${
                          on
                            ? 'bg-[color-mix(in_srgb,var(--neon)_12%,transparent)] font-semibold text-default'
                            : 'text-default hover:bg-[color-mix(in_srgb,var(--neon)_7%,transparent)]'
                        }`}
                      >
                        <span className="truncate">{l.name}</span>
                        <span
                          className={`grid h-5 w-5 shrink-0 place-items-center rounded-md border transition-colors ${
                            on
                              ? 'border-[var(--neon)] bg-[var(--neon)] text-white'
                              : 'border-[var(--edge)] bg-transparent'
                          }`}
                          aria-hidden="true"
                        >
                          {on && <Check className="h-3.5 w-3.5 stroke-[2.5]" />}
                        </span>
                      </button>
                    </li>
                  );
                })
              )}
            </ul>
          </div>
        )}
      </div>

      {/* Kaydet satırı */}
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => void handleSave()}
          disabled={!dirty || saving}
          className={`inline-flex min-h-10 items-center justify-center rounded-xl px-5 text-sm font-bold disabled:opacity-50 ${r.btnNeon} ${r.btnText}`}
        >
          {saving ? 'Kaydediliyor...' : 'Kaydet'}
        </button>
        {message && (
          <p role={message.ok ? 'status' : 'alert'} className={`text-sm font-semibold ${message.ok ? r.accent : 'text-red-500'}`}>
            {message.text}
          </p>
        )}
      </div>
    </div>
  );
}
