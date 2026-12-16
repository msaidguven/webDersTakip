'use client';

// /yazili-sorulari merkez istemci bileşeni:
// Üstte sınıf sekmeleri (GradeTabs), altında seçili sınıfın ders kartları ve her dersin
// içinde 4 yazılı (1. Dönem 1-2, 2. Dönem 1-2) eşit 2x2 ızgarada.
import { useState } from 'react';
import Link from "@/app/src/components/AppLink";
import { ChevronRight } from 'lucide-react';
import type { YaziliIndexGrade } from '@/app/src/lib/yazili/publicData';
import { examLabel, type ExamNo, type ExamTerm } from '@/app/src/lib/yazili/common';
import { GradeTabs } from '@/app/src/components/home/HomeHighlightPrimitives';
import { NeonSubjectIcon } from '@/app/src/components/robotic/NeonSubjectIcon';
import { NeonCount } from '@/app/src/components/robotic/NeonCount';
import r from '@/app/src/components/robotic/robotic.module.css';

export function YaziliIndexClient({ grades }: { grades: YaziliIndexGrade[] }) {
  const tabGrades = grades.map((g) => ({
    id: g.slug,
    level: Number.parseInt(g.slug, 10) || g.order,
  }));

  const [activeSlug, setActiveSlug] = useState<string>(() => grades[0]?.slug ?? '');
  const activeGrade = grades.find((g) => g.slug === activeSlug) ?? grades[0] ?? null;

  if (!activeGrade) {
    return (
      <p className="py-10 text-center text-sm text-muted-foreground">
        Yazılı soruları hazırlanıyor.
      </p>
    );
  }

  return (
    <section aria-labelledby="sinif-yazililari" className="mt-6 flex flex-col gap-5 sm:mt-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2
            id="sinif-yazililari"
            className={`text-lg font-black uppercase tracking-tight text-default sm:text-xl ${r.display}`}
          >
            {activeGrade.name} Yazılıları
          </h2>
          <p className="mt-0.5 text-xs text-muted-foreground sm:text-sm">
            Dersini seç, dönem ve yazılıya göre açık uçlu soruları çöz.
          </p>
        </div>

        <GradeTabs
          grades={tabGrades}
          activeId={activeGrade.slug}
          onSelect={setActiveSlug}
          label="Yazılı soruları için sınıf seçimi"
        />
      </div>

      <ul
        role="tabpanel"
        aria-label={`${activeGrade.name} ders yazılıları`}
        className="grid grid-cols-1 gap-4 md:grid-cols-2"
      >
        {activeGrade.lessons.map((lesson) => {
          const totalQuestions = lesson.exams.reduce((sum, e) => sum + e.questionCount, 0);
          return (
            <li key={lesson.slug} className={`flex flex-col gap-3.5 p-4 sm:p-5 ${r.panel}`}>
              <Link
                href={lesson.path}
                className={`group flex items-center gap-3 rounded-xl transition-colors ${r.hoverAccent}`}
              >
                <NeonSubjectIcon
                  lessonName={lesson.name}
                  className="h-10 w-10 shrink-0"
                  iconClassName="h-5 w-5"
                />
                <span className="min-w-0 flex-1">
                  <span className={`block truncate text-sm font-bold text-default sm:text-base ${r.groupHoverAccent}`}>
                    {lesson.name}
                  </span>
                  <span className="mt-0.5 flex items-center gap-2 text-xs text-muted-foreground">
                    <span>{lesson.exams.length} yazılı</span>
                    <span aria-hidden="true">·</span>
                    <NeonCount value={totalQuestions} unit="soru" />
                  </span>
                </span>
                <ChevronRight
                  className={`h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 ${r.groupHoverAccent}`}
                  aria-hidden="true"
                />
              </Link>

              <div className="grid grid-cols-2 gap-2">
                {([
                  [1, 1],
                  [1, 2],
                  [2, 1],
                  [2, 2],
                ] as [ExamTerm, ExamNo][]).map(([term, examNo]) => {
                  const exam = lesson.exams.find((e) => e.term === term && e.examNo === examNo);
                  if (exam) {
                    return (
                      <Link
                        key={`${term}-${examNo}`}
                        href={exam.path}
                        className={`group flex items-center gap-2.5 rounded-xl px-3 py-2.5 transition-[border-color,transform] duration-150 hover:-translate-y-0.5 active:scale-[0.99] ${r.item} ${r.itemHover}`}
                      >
                        <span className={`h-8 w-8 shrink-0 text-[11px] ${r.chipBox}`} aria-hidden="true">
                          {term}·{examNo}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className={`block truncate text-xs font-bold text-default sm:text-[13px] ${r.groupHoverAccent}`}>
                            {exam.label}
                          </span>
                          <span className="block whitespace-nowrap text-[11px] font-medium tabular-nums text-muted-foreground">
                            {exam.questionCount} soru
                          </span>
                        </span>
                      </Link>
                    );
                  }
                  return (
                    <div
                      key={`${term}-${examNo}`}
                      aria-disabled="true"
                      className="flex cursor-default select-none items-center gap-2.5 rounded-xl border border-dashed border-[var(--edge)] px-3 py-2.5 opacity-55"
                    >
                      <span className={`h-8 w-8 shrink-0 text-[11px] ${r.chipBox}`} aria-hidden="true">
                        {term}·{examNo}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-xs font-semibold text-muted-foreground sm:text-[13px]">
                          {examLabel(term, examNo)}
                        </span>
                        <span className="block whitespace-nowrap text-[11px] font-medium text-muted-foreground">
                          Yakında
                        </span>
                      </span>
                    </div>
                  );
                })}
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
