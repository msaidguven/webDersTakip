'use client';

// Öğretmenin ders listesi (teacher_lessons) seçici — profil (Derslerim) ve öğretmen anasayfasındaki
// "Derslerimi düzenle" aynı bileşeni kullanır. Seçili derslerin yanında isteğe bağlı olarak
// sadece girdiği sınıfları (grade_ids) seçebilir; boş bırakılan derste tüm sınıflar gösterilir.
import { useEffect, useMemo, useRef, useState } from 'react';
import { Check, ChevronDown, Search, X } from 'lucide-react';
import { useAuth } from '@/app/src/context/AuthContext';
import r from '@/app/src/components/robotic/robotic.module.css';

type Lesson = { id: number; name: string };
type Grade = { id: number; name: string; order_no: number };

export const MAX_TEACHER_LESSONS = 10;

function trFold(s: string) {
  return s.toLocaleLowerCase('tr-TR').replace(/i̇/g, 'i');
}

function gradeShortLabel(grade: Grade) {
  const m = grade.name.match(/\d+/);
  return m ? m[0] : grade.name;
}

function normalizeGradeKey(ids: number[] | undefined | null): string {
  if (!ids || ids.length === 0) return '';
  return [...new Set(ids)].sort((a, b) => a - b).join(',');
}

export function TeacherLessonsEditor({ onSaved }: { onSaved?: () => void }) {
  const { user, supabase } = useAuth();
  const [lessons, setLessons] = useState<Lesson[] | null>(null);
  const [grades, setGrades] = useState<Grade[]>([]);
  const [gradesByLesson, setGradesByLesson] = useState<Record<number, number[]>>({});

  const [saved, setSaved] = useState<Set<number>>(new Set());
  const [selected, setSelected] = useState<Set<number>>(new Set());
  const [savedGrades, setSavedGrades] = useState<Record<number, number[]>>({});
  const [selectedGrades, setSelectedGrades] = useState<Record<number, number[]>>({});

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
      const [{ data: lessonRows }, { data: gradeRows }, { data: unitRows }, { data: mineRows }] = await Promise.all([
        supabase.from('lessons').select('id, name').eq('is_active', true).order('name', { ascending: true }),
        supabase.from('grades').select('id, name, order_no').eq('is_active', true).order('order_no', { ascending: true }),
        supabase.from('units').select('lesson_id, grade_id').eq('is_active', true),
        supabase.from('teacher_lessons').select('lesson_id, grade_ids').eq('teacher_id', user.id),
      ]);
      if (cancelled) return;

      const activeGrades = ((gradeRows as Grade[] | null) || []).map((g) => ({
        id: Number(g.id),
        name: g.name,
        order_no: Number(g.order_no),
      }));
      const activeGradeIdSet = new Set(activeGrades.map((g) => g.id));
      const orderByGradeId = new Map(activeGrades.map((g) => [g.id, g.order_no]));

      const gMap = new Map<number, Set<number>>();
      for (const u of (unitRows as { lesson_id: number; grade_id: number }[] | null) || []) {
        const lid = Number(u.lesson_id);
        const gid = Number(u.grade_id);
        if (!activeGradeIdSet.has(gid)) continue;
        let set = gMap.get(lid);
        if (!set) {
          set = new Set<number>();
          gMap.set(lid, set);
        }
        set.add(gid);
      }
      const nextGradesByLesson: Record<number, number[]> = {};
      for (const [lid, set] of gMap.entries()) {
        nextGradesByLesson[lid] = [...set].sort(
          (a, b) => (orderByGradeId.get(a) ?? a) - (orderByGradeId.get(b) ?? b)
        );
      }

      const mine = new Set<number>();
      const mineGrades: Record<number, number[]> = {};
      for (const row of (mineRows as { lesson_id: number; grade_ids: number[] | null }[] | null) || []) {
        const lid = Number(row.lesson_id);
        mine.add(lid);
        if (Array.isArray(row.grade_ids) && row.grade_ids.length > 0) {
          const valid = row.grade_ids.map(Number).filter((gid) => activeGradeIdSet.has(gid));
          if (valid.length > 0) mineGrades[lid] = [...new Set(valid)].sort((a, b) => a - b);
        }
      }

      setLessons(((lessonRows as Lesson[] | null) || []).map((l) => ({ id: Number(l.id), name: l.name })));
      setGrades(activeGrades);
      setGradesByLesson(nextGradesByLesson);
      setSaved(mine);
      setSelected(new Set(mine));
      setSavedGrades(mineGrades);
      setSelectedGrades(mineGrades);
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

  const gradeById = useMemo(() => new Map(grades.map((g) => [g.id, g])), [grades]);

  const toggleLesson = (id: number) => {
    setMessage(null);
    setSelected((cur) => {
      const next = new Set(cur);
      if (next.has(id)) next.delete(id);
      else if (next.size < MAX_TEACHER_LESSONS) next.add(id);
      return next;
    });
  };

  const toggleGrade = (lessonId: number, gradeId: number) => {
    setMessage(null);
    setSelectedGrades((cur) => {
      const currentList = cur[lessonId] ?? [];
      const exists = currentList.includes(gradeId);
      const nextList = exists
        ? currentList.filter((id) => id !== gradeId)
        : [...currentList, gradeId].sort((a, b) => a - b);
      const next = { ...cur };
      if (nextList.length === 0) {
        delete next[lessonId];
      } else {
        next[lessonId] = nextList;
      }
      return next;
    });
  };

  const clearLessonGrades = (lessonId: number) => {
    setMessage(null);
    setSelectedGrades((cur) => {
      if (!cur[lessonId]) return cur;
      const next = { ...cur };
      delete next[lessonId];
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

  const dirty = useMemo(() => {
    if (selected.size !== saved.size) return true;
    for (const id of selected) {
      if (!saved.has(id)) return true;
      if (normalizeGradeKey(selectedGrades[id]) !== normalizeGradeKey(savedGrades[id])) return true;
    }
    return false;
  }, [selected, saved, selectedGrades, savedGrades]);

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
      const lessonIds = [...selected];
      const lessonGrades: Record<string, number[]> = {};
      for (const id of lessonIds) {
        const gIds = selectedGrades[id];
        if (gIds && gIds.length > 0) lessonGrades[String(id)] = gIds;
      }
      const res = await fetch('/api/profile/update', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lessonIds, lessonGrades }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || 'Kaydedilemedi');

      const nextSavedGrades: Record<number, number[]> = {};
      for (const id of lessonIds) {
        if (selectedGrades[id]?.length) nextSavedGrades[id] = [...selectedGrades[id]];
      }
      setSaved(new Set(lessonIds));
      setSavedGrades(nextSavedGrades);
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
      {/* Seçili dersler ve isteğe bağlı sınıf seçici */}
      {selectedLessons.length > 0 ? (
        <div className="flex flex-col gap-2">
          <ul className="flex flex-col gap-2" aria-label="Seçili dersler">
            {selectedLessons.map((l) => {
              const availableGradeIds = gradesByLesson[l.id] ?? [];
              const activeGradeIds = (selectedGrades[l.id] ?? []).filter((gid) => availableGradeIds.includes(gid));
              const hasFilter = activeGradeIds.length > 0;
              const showGradePicker = availableGradeIds.length >= 2;

              return (
                <li
                  key={l.id}
                  className={`flex flex-col gap-2 rounded-2xl border px-3.5 py-2.5 transition-colors sm:flex-row sm:items-center sm:justify-between sm:gap-3 ${r.navActive}`}
                >
                  <div className="flex min-w-0 items-center justify-between gap-2">
                    <span className="truncate text-sm font-semibold">{l.name}</span>
                    <button
                      type="button"
                      onClick={() => toggleLesson(l.id)}
                      aria-label={`${l.name} dersini kaldır`}
                      className="grid h-6 w-6 shrink-0 place-items-center rounded-lg opacity-70 transition-all hover:bg-black/10 hover:opacity-100 sm:hidden dark:hover:bg-white/10"
                    >
                      <X className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 sm:justify-end">
                    {showGradePicker && (
                      <div
                        className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-black/5 bg-white/60 p-0.5 dark:border-white/10 dark:bg-white/5"
                        role="group"
                        aria-label={`${l.name} sınıf seçimi`}
                      >
                        <button
                          type="button"
                          onClick={() => clearLessonGrades(l.id)}
                          aria-pressed={!hasFilter}
                          title="Tüm sınıfları göster"
                          className={`rounded-lg px-2 py-1 text-[11px] font-bold transition-all ${
                            !hasFilter
                              ? 'bg-[var(--neon)] text-white shadow-sm'
                              : 'text-muted-foreground hover:bg-black/5 hover:text-default dark:hover:bg-white/10'
                          }`}
                        >
                          Tümü
                        </button>
                        {availableGradeIds.map((gid) => {
                          const g = gradeById.get(gid);
                          if (!g) return null;
                          const on = activeGradeIds.includes(gid);
                          return (
                            <button
                              key={gid}
                              type="button"
                              onClick={() => toggleGrade(l.id, gid)}
                              aria-pressed={on}
                              aria-label={`${l.name} - ${g.name}`}
                              title={g.name}
                              className={`min-w-[28px] rounded-lg px-2 py-1 text-[11px] font-bold tabular-nums transition-all ${
                                on
                                  ? 'bg-[var(--neon)] text-white shadow-sm'
                                  : 'text-muted-foreground hover:bg-black/5 hover:text-default dark:hover:bg-white/10'
                              }`}
                            >
                              {gradeShortLabel(g)}.
                            </button>
                          );
                        })}
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={() => toggleLesson(l.id)}
                      aria-label={`${l.name} dersini kaldır`}
                      className="hidden h-7 w-7 shrink-0 place-items-center rounded-lg opacity-70 transition-all hover:bg-black/10 hover:opacity-100 sm:grid dark:hover:bg-white/10"
                    >
                      <X className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
          <p className="px-1 text-[11.5px] text-muted-foreground">
            Sınıf seçimi isteğe bağlıdır; <span className="font-semibold text-default">Tümü</span> seçiliyse dersin tüm sınıfları gösterilir.
          </p>
        </div>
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
                        onClick={() => toggleLesson(l.id)}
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
