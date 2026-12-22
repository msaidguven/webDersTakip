'use client';

// /yazili-sorulari merkez istemci bileşeni:
// - Sınıf seçimi (mevcut tüm yayındaki sınıflar, ilk açılışta grades[0] seçili)
// - Hızlı arama ve dönem / yazılı türü filtreleri
// - Kompakt, kolay taranabilir ders kartları ve 2 sütunlu dengeli yazılı seçenekleri
import { useMemo, useState } from 'react';
import Link from '@/app/src/components/AppLink';
import { ArrowRight, ChevronRight, Search, X } from 'lucide-react';
import type { ExamListItem, YaziliIndexGrade } from '@/app/src/lib/yazili/publicData';
import { examLabel, type ExamNo, type ExamTerm } from '@/app/src/lib/yazili/common';
import { subjectStyle } from '@/app/src/lib/subjectStyle';
import r from '@/app/src/components/robotic/robotic.module.css';

type TermFilter = 'all' | ExamTerm;
type TypeFilter = 'all' | ExamNo | 'national';

const ALL_SLOTS: [ExamTerm, ExamNo][] = [
  [1, 1],
  [1, 2],
  [2, 1],
  [2, 2],
];

export function YaziliIndexClient({ grades }: { grades: YaziliIndexGrade[] }) {
  const [activeSlug, setActiveSlug] = useState<string>(() => grades[0]?.slug ?? '');
  const [searchQuery, setSearchQuery] = useState('');
  const [termFilter, setTermFilter] = useState<TermFilter>('all');
  const [typeFilter, setTypeFilter] = useState<TypeFilter>('all');

  const activeGrade = grades.find((g) => g.slug === activeSlug) ?? grades[0] ?? null;

  const hasNationalInGrade = useMemo(
    () => Boolean(activeGrade?.lessons.some((l) => l.exams.some((e) => e.national))),
    [activeGrade]
  );

  const effectiveTypeFilter: TypeFilter =
    typeFilter === 'national' && !hasNationalInGrade ? 'all' : typeFilter;

  const hasActiveFilter =
    searchQuery.trim().length > 0 || termFilter !== 'all' || effectiveTypeFilter !== 'all';

  const visibleSlots = useMemo<[ExamTerm, ExamNo][]>(() => {
    return ALL_SLOTS.filter(([term, examNo]) => {
      if (termFilter !== 'all' && term !== termFilter) return false;
      if (effectiveTypeFilter === 1 && examNo !== 1) return false;
      if (effectiveTypeFilter === 2 && examNo !== 2) return false;
      return true;
    });
  }, [termFilter, effectiveTypeFilter]);

  const filteredLessons = useMemo(() => {
    if (!activeGrade) return [];
    const q = searchQuery.trim().toLocaleLowerCase('tr');
    return activeGrade.lessons.filter((lesson) => {
      if (q && !lesson.name.toLocaleLowerCase('tr').includes(q)) return false;
      if (termFilter === 'all' && effectiveTypeFilter === 'all') return true;
      return lesson.exams.some((e) => {
        if (termFilter !== 'all' && e.term !== termFilter) return false;
        if (effectiveTypeFilter === 1 && e.examNo !== 1) return false;
        if (effectiveTypeFilter === 2 && e.examNo !== 2) return false;
        if (effectiveTypeFilter === 'national' && !e.national) return false;
        return true;
      });
    });
  }, [activeGrade, searchQuery, termFilter, effectiveTypeFilter]);

  const clearFilters = () => {
    setSearchQuery('');
    setTermFilter('all');
    setTypeFilter('all');
  };

  if (!activeGrade) {
    return (
      <p className="py-10 text-center text-sm text-muted-foreground">
        Yazılı soruları hazırlanıyor.
      </p>
    );
  }

  return (
    <section aria-labelledby="sinif-yazililari" className="mt-6 flex flex-col gap-4 sm:mt-7 sm:gap-5">
      {/* B. Sınıf seçimi + başlık */}
      <div className={`flex flex-col gap-3.5 p-4 sm:p-5 ${r.panel}`}>
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2
              id="sinif-yazililari"
              className={`text-lg font-black uppercase tracking-tight text-default sm:text-xl ${r.display}`}
            >
              {activeGrade.name} Yazılıları
            </h2>
            <p className="mt-0.5 text-xs text-muted-foreground sm:text-sm">
              {activeGrade.lessons.length} ders · Sınıfını değiştir veya ders ara.
            </p>
          </div>

          {grades.length > 1 && (
            <div
              role="tablist"
              aria-label="Yazılı soruları için sınıf seçimi"
              className={`!grid w-full grid-cols-4 gap-1 sm:!inline-flex sm:w-fit sm:flex-wrap ${r.tabs}`}
            >
              {grades.map((g) => {
                const level = Number.parseInt(g.slug, 10) || g.order;
                const isSelected = g.slug === activeGrade.slug;
                return (
                  <button
                    key={g.slug}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveSlug(g.slug)}
                    className={`min-h-[38px] whitespace-nowrap !px-1 !py-1.5 text-center !text-[11px] sm:!px-3 ${r.tab} ${isSelected ? r.tabActive : ''}`}
                  >
                    {level}. Sınıf
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* E. Hızlı arama ve filtreleme */}
        <div className={`flex flex-col gap-2.5 border-t pt-3.5 lg:flex-row lg:items-center lg:justify-between ${r.divider}`}>
          <div className="relative w-full lg:max-w-xs">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Ders ara (ör. Matematik)..."
              aria-label="Ders adına göre ara"
              className="h-10 w-full rounded-xl border border-[var(--edge)] bg-[var(--panel-solid)] pl-9 pr-9 text-sm text-default placeholder:text-muted-foreground focus:border-[var(--neon)] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Aramayı temizle"
                className="absolute right-2 top-1/2 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-lg text-muted-foreground hover:text-default"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Dönem filtresi */}
            <div role="group" aria-label="Döneme göre filtrele" className={r.tabs}>
              {([
                ['all', 'Tüm Dönemler'],
                [1, '1. Dönem'],
                [2, '2. Dönem'],
              ] as [TermFilter, string][]).map(([val, text]) => (
                <button
                  key={String(val)}
                  type="button"
                  aria-pressed={termFilter === val}
                  onClick={() => setTermFilter(val)}
                  className={`${r.tab} min-h-[32px] whitespace-nowrap ${termFilter === val ? r.tabActive : ''}`}
                >
                  {text}
                </button>
              ))}
            </div>

            {/* Yazılı türü filtresi */}
            <div role="group" aria-label="Yazılı türüne göre filtrele" className={r.tabs}>
              {([
                ['all', 'Tümü'],
                [1, '1. Yazılı'],
                [2, '2. Yazılı'],
                ...(hasNationalInGrade ? ([['national', 'Ortak Sınav']] as [TypeFilter, string][]) : []),
              ] as [TypeFilter, string][]).map(([val, text]) => (
                <button
                  key={String(val)}
                  type="button"
                  aria-pressed={effectiveTypeFilter === val}
                  onClick={() => setTypeFilter(val)}
                  className={`${r.tab} min-h-[32px] whitespace-nowrap ${effectiveTypeFilter === val ? r.tabActive : ''}`}
                >
                  {text}
                </button>
              ))}
            </div>

            {hasActiveFilter && (
              <button
                type="button"
                onClick={clearFilters}
                className="inline-flex min-h-[34px] items-center gap-1 rounded-lg px-2.5 text-xs font-semibold text-muted-foreground transition-colors hover:text-default"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Temizle</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* C & D. Ders kartları ve yazılı seçenekleri */}
      {filteredLessons.length === 0 ? (
        <div className={`flex flex-col items-center justify-center gap-3 p-8 text-center ${r.panel}`}>
          <p className="text-sm font-medium text-default">
            Seçili filtrelere uygun ders veya yazılı bulunamadı.
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className={`inline-flex min-h-9 items-center rounded-xl px-4 text-xs font-bold ${r.btnGhost} ${r.btnText}`}
          >
            Filtreleri Sıfırla
          </button>
        </div>
      ) : (
        <ul
          role="tabpanel"
          aria-label={`${activeGrade.name} ders yazılıları`}
          className="grid grid-cols-1 gap-3.5 md:grid-cols-2 lg:gap-4"
        >
          {filteredLessons.map((lesson) => {
            const { Icon, chip } = subjectStyle(lesson.name);
            const totalQuestions = lesson.exams.reduce((sum, e) => sum + e.questionCount, 0);

            return (
              <li key={lesson.slug} className={`flex flex-col gap-3 p-3.5 sm:p-4 ${r.panel}`}>
                <Link
                  href={lesson.path}
                  className={`group flex items-center gap-3 rounded-xl p-1 transition-colors ${r.hoverAccent}`}
                >
                  <span
                    className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-[var(--edge)] ${chip}`}
                    aria-hidden="true"
                  >
                    <Icon className="h-5 w-5" strokeWidth={1.9} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className={`block truncate text-sm font-bold text-default sm:text-base ${r.groupHoverAccent}`}>
                      {lesson.name}
                    </span>
                    <span className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-muted-foreground tabular-nums">
                      <span>{lesson.exams.length} yazılı</span>
                      <span aria-hidden="true">·</span>
                      <span>{totalQuestions.toLocaleString('tr-TR')} soru</span>
                    </span>
                  </span>
                  <ChevronRight
                    className={`h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 ${r.groupHoverAccent}`}
                    aria-hidden="true"
                  />
                </Link>

                <div className="grid grid-cols-2 gap-2">
                  {visibleSlots.map(([term, examNo]) => {
                    const exam: ExamListItem | undefined = lesson.exams.find(
                      (e) =>
                        e.term === term &&
                        e.examNo === examNo &&
                        (effectiveTypeFilter !== 'national' || e.national)
                    );

                    if (exam && exam.questionCount > 0) {
                      return (
                        <Link
                          key={`${term}-${examNo}`}
                          href={exam.path}
                          className={`group flex flex-col justify-between gap-1.5 rounded-xl px-3 py-2.5 transition-[border-color,transform] duration-150 hover:-translate-y-0.5 active:scale-[0.99] ${r.item} ${r.itemHover}`}
                        >
                          <div className="flex items-start justify-between gap-1.5">
                            <span className={`text-xs font-bold leading-snug text-default sm:text-[13px] ${r.groupHoverAccent}`}>
                              {exam.label}
                            </span>
                            {exam.national && (
                              <span className="shrink-0 rounded px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-[var(--neon)] ring-1 ring-inset ring-[var(--neon)]/40">
                                Ortak
                              </span>
                            )}
                          </div>
                          <div className="flex items-center justify-between gap-2 text-[11px] tabular-nums">
                            <span className="font-medium text-muted-foreground">
                              {exam.questionCount} soru
                            </span>
                            <span className={`inline-flex items-center gap-0.5 font-semibold ${r.accent}`}>
                              <span className="hidden sm:inline">Sorulara git</span>
                              <span className="sm:hidden">Çöz</span>
                              <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                            </span>
                          </div>
                        </Link>
                      );
                    }

                    return (
                      <div
                        key={`${term}-${examNo}`}
                        aria-disabled="true"
                        className="flex cursor-default select-none flex-col justify-between gap-1.5 rounded-xl border border-dashed border-[var(--edge)] px-3 py-2.5 opacity-55"
                      >
                        <span className="text-xs font-semibold leading-snug text-muted-foreground sm:text-[13px]">
                          {examLabel(term, examNo)}
                        </span>
                        <span className="text-[11px] font-medium text-muted-foreground">
                          Henüz eklenmedi
                        </span>
                      </div>
                    );
                  })}
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
