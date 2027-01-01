'use client';

import { useMemo, useState } from 'react';
import Link from '@/app/src/components/AppLink';
import { BookOpen, GraduationCap, Plus, Search, X } from 'lucide-react';
import r from '@/app/src/components/robotic/robotic.module.css';
import type { GradeOption } from '@/app/ders/Mufredatoverviewclient';
import { MAX_TEACHER_LESSONS } from './TeacherLessonsEditor';
import type {
  TeacherGradeItem,
  TeacherLessonItem,
  TeacherLessonMeta,
} from './useTeacherLessonsManager';

const FRAME = `rounded-[22px] ${r.panel}`;

function trFold(s: string) {
  return s.toLocaleLowerCase('tr-TR').replace(/i̇/g, 'i');
}

export function TeacherLessonsNavPanel({
  lessons,
  addableLessons,
  loading,
  saving,
  error,
  atLimit,
  isCurrentLessonSelected,
  currentLessonId,
  onAddLesson,
  onRemoveLesson,
  onClearError,
  onNavigate,
  bare = false,
}: {
  lessons: TeacherLessonItem[];
  addableLessons: TeacherLessonMeta[];
  loading: boolean;
  saving: boolean;
  error: string | null;
  atLimit: boolean;
  isCurrentLessonSelected: boolean;
  currentLessonId: number;
  onAddLesson: (lessonId: number) => Promise<boolean>;
  onRemoveLesson: (lessonId: number) => Promise<boolean>;
  onClearError: () => void;
  onNavigate?: () => void;
  bare?: boolean;
}) {
  const [adding, setAdding] = useState(false);
  const [query, setQuery] = useState('');

  const filteredAddable = useMemo(() => {
    const q = trFold(query.trim());
    if (!q) return addableLessons;
    return addableLessons.filter((l) => trFold(l.name).includes(q));
  }, [addableLessons, query]);

  const canRemove = lessons.length > 1;

  const content = (
    <>
      {!bare && (
        <div className="mb-2 flex items-center justify-between gap-1 px-2">
          <h2 className={`flex items-center gap-2 ${r.label}`}>
            <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" /> Derslerim
          </h2>
          <button
            type="button"
            onClick={() => {
              onClearError();
              setAdding((v) => !v);
              setQuery('');
            }}
            aria-expanded={adding}
            aria-label={adding ? 'Ders eklemeyi kapat' : 'Ders ekle veya çıkar'}
            title={adding ? 'Kapat' : 'Ders ekle / çıkar'}
            className={`grid h-6 w-6 shrink-0 place-items-center rounded-lg border transition-colors ${
              adding
                ? 'border-[var(--neon)] bg-[var(--neon)] text-white'
                : 'border-[var(--edge)] text-muted-foreground hover:border-[var(--neon)] hover:text-[var(--neon)]'
            }`}
          >
            {adding ? <X className="h-3.5 w-3.5" aria-hidden="true" /> : <Plus className="h-3.5 w-3.5" aria-hidden="true" />}
          </button>
        </div>
      )}

      {bare && (
        <div className="mb-2.5 flex items-center justify-between gap-2">
          <span className="text-xs font-semibold text-muted-foreground">
            {lessons.length}/{MAX_TEACHER_LESSONS} ders seçili
          </span>
          <button
            type="button"
            onClick={() => {
              onClearError();
              setAdding((v) => !v);
              setQuery('');
            }}
            className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-bold transition-colors ${
              adding
                ? 'border-[var(--neon)] bg-[var(--neon)] text-white'
                : 'border-[var(--edge)] text-default hover:border-[var(--neon)] hover:text-[var(--neon)]'
            }`}
          >
            {adding ? <X className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
            <span>{adding ? 'Kapat' : 'Ders Ekle'}</span>
          </button>
        </div>
      )}

      {error && (
        <p role="alert" className="mb-2 rounded-lg border border-rose-500/30 bg-rose-500/10 px-2.5 py-1.5 text-[11px] font-semibold text-rose-600 dark:text-rose-300">
          {error}
        </p>
      )}

      {loading && lessons.length === 0 ? (
        <div className="space-y-1.5 px-1 py-1" aria-busy="true">
          <div className="h-8 animate-pulse rounded-xl bg-black/5 dark:bg-white/5" />
          <div className="h-8 animate-pulse rounded-xl bg-black/5 dark:bg-white/5" />
        </div>
      ) : (
        <nav className="space-y-0.5" aria-label="Öğretmen dersleri">
          {lessons.map((l) => (
            <div
              key={l.id}
              className={`group relative flex items-center gap-1 rounded-xl ${
                l.active ? r.navActive : ''
              }`}
            >
              <Link
                href={l.href}
                onClick={onNavigate}
                title={l.name}
                className={`!flex min-w-0 flex-1 items-center gap-2.5 px-3 py-2 text-sm font-bold ${r.navLink} !normal-case !tracking-normal !whitespace-normal ${
                  l.active ? '!bg-transparent !border-transparent !shadow-none' : ''
                }`}
              >
                <span className="shrink-0 text-base leading-none">{l.icon || '📘'}</span>
                <span className="truncate">{l.name}</span>
              </Link>
              <button
                type="button"
                disabled={saving || !canRemove}
                onClick={() => void onRemoveLesson(l.id)}
                title={canRemove ? `${l.name} dersini kaldır` : 'En az bir dersiniz kalmalı'}
                aria-label={`${l.name} dersini kaldır`}
                className={`mr-1.5 grid h-6 w-6 shrink-0 place-items-center rounded-md text-muted-foreground transition-opacity hover:bg-rose-500/15 hover:text-rose-600 disabled:cursor-not-allowed disabled:opacity-30 dark:hover:text-rose-300 ${
                  adding || bare ? 'opacity-80' : 'opacity-0 group-hover:opacity-100 focus-visible:opacity-100'
                }`}
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          ))}

          {lessons.length === 0 && (
            <p className="px-2 py-2 text-xs text-muted-foreground">Henüz ders seçmediniz.</p>
          )}
        </nav>
      )}

      {!loading && !isCurrentLessonSelected && !atLimit && !adding && Number.isFinite(currentLessonId) && (
        <button
          type="button"
          disabled={saving}
          onClick={() => void onAddLesson(currentLessonId)}
          className={`mt-2 flex w-full items-center justify-center gap-1.5 rounded-xl border border-dashed border-[var(--neon)]/50 px-2.5 py-2 text-xs font-bold transition-colors hover:bg-[color-mix(in_srgb,var(--neon)_8%,transparent)] disabled:opacity-50 ${r.accent}`}
        >
          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Bu dersi ekle</span>
        </button>
      )}

      {adding && (
        <div className="mt-2 border-t pt-2" style={{ borderColor: 'var(--edge)' }}>
          {atLimit ? (
            <p className="px-1 py-1.5 text-[11px] font-medium text-muted-foreground">
              En fazla {MAX_TEACHER_LESSONS} ders ekleyebilirsiniz.
            </p>
          ) : (
            <>
              {addableLessons.length > 6 && (
                <div className="mb-1.5 flex items-center gap-1.5 rounded-lg border px-2 py-1.5" style={{ borderColor: 'var(--edge)' }}>
                  <Search className="h-3.5 w-3.5 shrink-0 text-muted-foreground" aria-hidden="true" />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Ders ara…"
                    aria-label="Eklenecek ders ara"
                    className="w-full bg-transparent text-xs text-default placeholder:text-muted-foreground focus:outline-none"
                  />
                </div>
              )}
              <ul className="max-h-52 space-y-0.5 overflow-y-auto pr-0.5">
                {filteredAddable.length === 0 ? (
                  <li className="px-2 py-2 text-center text-[11px] text-muted-foreground">
                    Eklenecek ders bulunamadı.
                  </li>
                ) : (
                  filteredAddable.map((l) => (
                    <li key={l.id}>
                      <button
                        type="button"
                        disabled={saving}
                        onClick={async () => {
                          await onAddLesson(l.id);
                        }}
                        title={`${l.name} dersini ekle`}
                        className="flex w-full items-center justify-between gap-2 rounded-lg px-2 py-1.5 text-left text-xs font-semibold text-default transition-colors hover:bg-[color-mix(in_srgb,var(--neon)_8%,transparent)] disabled:opacity-50"
                      >
                        <span className="flex min-w-0 items-center gap-2">
                          <span className="shrink-0 text-sm leading-none">{l.icon || '📘'}</span>
                          <span className="truncate">{l.name}</span>
                        </span>
                        <Plus className={`h-3.5 w-3.5 shrink-0 ${r.accent}`} aria-hidden="true" />
                      </button>
                    </li>
                  ))
                )}
              </ul>
            </>
          )}
        </div>
      )}
    </>
  );

  if (bare) return <div>{content}</div>;
  return <div className={`${FRAME} p-3`}>{content}</div>;
}

export function TeacherGradesNavPanel({
  grades,
  addableGrades,
  loading,
  saving,
  error,
  isCurrentLessonSelected,
  onAddGrade,
  onRemoveGrade,
  onClearError,
  onNavigate,
  bare = false,
}: {
  grades: TeacherGradeItem[];
  addableGrades: GradeOption[];
  loading: boolean;
  saving: boolean;
  error: string | null;
  isCurrentLessonSelected: boolean;
  onAddGrade: (gradeId: number) => Promise<boolean>;
  onRemoveGrade: (gradeId: number) => Promise<boolean>;
  onClearError: () => void;
  onNavigate?: () => void;
  bare?: boolean;
}) {
  const [adding, setAdding] = useState(false);
  const canRemove = isCurrentLessonSelected && grades.length > 1;

  const content = (
    <>
      {!bare && (
        <div className="mb-2 flex items-center justify-between gap-1 px-2">
          <h2 className={`flex items-center gap-2 ${r.label}`}>
            <GraduationCap className="h-4 w-4 shrink-0" aria-hidden="true" /> Sınıflarım
          </h2>
          <button
            type="button"
            onClick={() => {
              onClearError();
              setAdding((v) => !v);
            }}
            aria-expanded={adding}
            aria-label={adding ? 'Sınıf eklemeyi kapat' : 'Sınıf ekle veya çıkar'}
            title={adding ? 'Kapat' : 'Sınıf ekle / çıkar'}
            className={`grid h-6 w-6 shrink-0 place-items-center rounded-lg border transition-colors ${
              adding
                ? 'border-[var(--neon)] bg-[var(--neon)] text-white'
                : 'border-[var(--edge)] text-muted-foreground hover:border-[var(--neon)] hover:text-[var(--neon)]'
            }`}
          >
            {adding ? <X className="h-3.5 w-3.5" aria-hidden="true" /> : <Plus className="h-3.5 w-3.5" aria-hidden="true" />}
          </button>
        </div>
      )}

      {bare && (
        <div className="mb-2.5 flex items-center justify-between gap-2">
          <span className="text-xs font-semibold text-muted-foreground">
            {isCurrentLessonSelected ? `${grades.length} sınıf seçili` : 'Bu ders listenizde değil'}
          </span>
          <button
            type="button"
            onClick={() => {
              onClearError();
              setAdding((v) => !v);
            }}
            className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-bold transition-colors ${
              adding
                ? 'border-[var(--neon)] bg-[var(--neon)] text-white'
                : 'border-[var(--edge)] text-default hover:border-[var(--neon)] hover:text-[var(--neon)]'
            }`}
          >
            {adding ? <X className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
            <span>{adding ? 'Kapat' : 'Sınıf Ekle'}</span>
          </button>
        </div>
      )}

      {error && (
        <p role="alert" className="mb-2 rounded-lg border border-rose-500/30 bg-rose-500/10 px-2.5 py-1.5 text-[11px] font-semibold text-rose-600 dark:text-rose-300">
          {error}
        </p>
      )}

      {loading && grades.length === 0 ? (
        <div className="space-y-1.5 px-1 py-1" aria-busy="true">
          <div className="h-8 animate-pulse rounded-xl bg-black/5 dark:bg-white/5" />
          <div className="h-8 animate-pulse rounded-xl bg-black/5 dark:bg-white/5" />
        </div>
      ) : (
        <nav className="space-y-0.5" aria-label="Öğretmen sınıfları">
          {grades.map((g) => (
            <div
              key={g.id}
              className={`group relative flex items-center gap-1 rounded-xl ${
                g.active ? r.navActive : ''
              }`}
            >
              <Link
                href={g.href}
                onClick={onNavigate}
                className={`!flex min-w-0 flex-1 items-center gap-2.5 px-3 py-2 text-sm font-bold ${r.navLink} !normal-case !tracking-normal !whitespace-normal ${
                  g.active ? '!bg-transparent !border-transparent !shadow-none' : ''
                }`}
              >
                <span className="shrink-0 text-base leading-none">{g.icon || '📘'}</span>
                <span className="truncate">{g.name}</span>
              </Link>
              {isCurrentLessonSelected && (
                <button
                  type="button"
                  disabled={saving || !canRemove}
                  onClick={() => void onRemoveGrade(g.id)}
                  title={canRemove ? `${g.name} sınıfını kaldır` : 'En az bir sınıf kalmalı'}
                  aria-label={`${g.name} sınıfını kaldır`}
                  className={`mr-1.5 grid h-6 w-6 shrink-0 place-items-center rounded-md text-muted-foreground transition-opacity hover:bg-rose-500/15 hover:text-rose-600 disabled:cursor-not-allowed disabled:opacity-30 dark:hover:text-rose-300 ${
                    adding || bare ? 'opacity-80' : 'opacity-0 group-hover:opacity-100 focus-visible:opacity-100'
                  }`}
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          ))}

          {grades.length === 0 && (
            <p className="px-2 py-2 text-xs text-muted-foreground">Henüz sınıf seçilmedi.</p>
          )}
        </nav>
      )}

      {adding && (
        <div className="mt-2 border-t pt-2" style={{ borderColor: 'var(--edge)' }}>
          {addableGrades.length === 0 ? (
            <p className="px-1 py-1.5 text-[11px] font-medium text-muted-foreground">
              Bu dersin tüm sınıfları ekli.
            </p>
          ) : (
            <ul className="max-h-52 space-y-0.5 overflow-y-auto pr-0.5">
              {addableGrades.map((g) => (
                <li key={g.id}>
                  <button
                    type="button"
                    disabled={saving}
                    onClick={async () => {
                      await onAddGrade(g.id);
                    }}
                    title={`${g.name} sınıfını ekle`}
                    className="flex w-full items-center justify-between gap-2 rounded-lg px-2 py-1.5 text-left text-xs font-semibold text-default transition-colors hover:bg-[color-mix(in_srgb,var(--neon)_8%,transparent)] disabled:opacity-50"
                  >
                    <span className="flex min-w-0 items-center gap-2">
                      <span className="shrink-0 text-sm leading-none">{g.icon || '📘'}</span>
                      <span className="truncate">{g.name}</span>
                    </span>
                    <Plus className={`h-3.5 w-3.5 shrink-0 ${r.accent}`} aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </>
  );

  if (bare) return <div>{content}</div>;
  return <div className={`${FRAME} p-3`}>{content}</div>;
}
