'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  SCHOOL_TYPE_LABELS,
  schoolTypeAvailable,
  YEARLY_PLAN_SUBJECTS,
  type SchoolType,
} from '@/app/src/lib/yearlyPlanSchoolType';
import r from '@/app/src/components/robotic/robotic.module.css';

export interface SelectorLessonOption {
  slug: string;
  name: string;
}

export interface SelectorGradeOption {
  slug: string;
  name: string;
  lessons: SelectorLessonOption[];
}

const SCHOOL_TYPE_OPTIONS: { slug: string; type: SchoolType; label: string }[] = [
  { slug: 'anadolu-lisesi', type: 'anadolu', label: SCHOOL_TYPE_LABELS.anadolu },
  { slug: 'fen-lisesi', type: 'fen', label: SCHOOL_TYPE_LABELS.fen },
  { slug: 'sosyal-bilimler-lisesi', type: 'sosyal_bilimler', label: SCHOOL_TYPE_LABELS.sosyal_bilimler },
];

const SCHOOL_TYPE_GRADES = [9, 10, 11, 12];

function parseGradeNumber(slug: string): number | null {
  const match = slug.match(/^(\d+)-sinif$/);
  return match ? Number(match[1]) : null;
}

function buildMergedGrades(initialGrades: SelectorGradeOption[]): SelectorGradeOption[] {
  const bySlug = new Map<string, { slug: string; name: string; order: number; lessons: Map<string, SelectorLessonOption> }>();

  for (const grade of initialGrades) {
    const order = parseGradeNumber(grade.slug) ?? 999;
    const lessonMap = new Map<string, SelectorLessonOption>();
    for (const lesson of grade.lessons) {
      lessonMap.set(lesson.slug, lesson);
    }
    bySlug.set(grade.slug, { slug: grade.slug, name: grade.name, order, lessons: lessonMap });
  }

  for (const num of SCHOOL_TYPE_GRADES) {
    const gradeSlug = `${num}-sinif`;
    let grade = bySlug.get(gradeSlug);
    if (!grade) {
      grade = { slug: gradeSlug, name: `${num}. Sınıf`, order: num, lessons: new Map() };
      bySlug.set(gradeSlug, grade);
    }
    for (const [slug, name] of Object.entries(YEARLY_PLAN_SUBJECTS)) {
      if (!grade.lessons.has(slug)) {
        grade.lessons.set(slug, { slug, name });
      }
    }
  }

  return [...bySlug.values()]
    .sort((a, b) => a.order - b.order || a.name.localeCompare(b.name, 'tr'))
    .map((g) => ({
      slug: g.slug,
      name: g.name,
      lessons: [...g.lessons.values()],
    }));
}

export function SchoolTypeSelector({ grades: initialGrades = [] }: { grades?: SelectorGradeOption[] }) {
  const router = useRouter();
  const grades = useMemo(() => buildMergedGrades(initialGrades), [initialGrades]);

  const [gradeSlug, setGradeSlug] = useState(() => grades[0]?.slug ?? '9-sinif');
  const [lessonSlug, setLessonSlug] = useState(() => grades[0]?.lessons[0]?.slug ?? 'cografya');
  const [schoolType, setSchoolType] = useState('anadolu-lisesi');

  useEffect(() => {
    const saved = localStorage.getItem('yillik-plan-school-type');
    if (saved && SCHOOL_TYPE_OPTIONS.some((o) => o.slug === saved)) {
      queueMicrotask(() => setSchoolType(saved));
    }
  }, []);

  const activeGrade = grades.find((g) => g.slug === gradeSlug) ?? grades[0];
  const lessons = activeGrade?.lessons ?? [];
  const activeLesson = lessons.find((l) => l.slug === lessonSlug) ?? lessons[0];

  const gradeNumber = activeGrade ? parseGradeNumber(activeGrade.slug) : null;
  const frameworkSubject = activeLesson ? YEARLY_PLAN_SUBJECTS[activeLesson.slug] : undefined;
  const hasSchoolTypePlan =
    Boolean(frameworkSubject) && gradeNumber !== null && SCHOOL_TYPE_GRADES.includes(gradeNumber);

  const availableSchoolTypes = useMemo(() => {
    if (!hasSchoolTypePlan || !frameworkSubject || gradeNumber === null) return [];
    return SCHOOL_TYPE_OPTIONS.filter((opt) => schoolTypeAvailable(gradeNumber, opt.type, frameworkSubject));
  }, [hasSchoolTypePlan, frameworkSubject, gradeNumber]);

  const effectiveSchoolType =
    availableSchoolTypes.some((o) => o.slug === schoolType)
      ? schoolType
      : (availableSchoolTypes[0]?.slug ?? 'anadolu-lisesi');

  function handleGradeChange(nextGradeSlug: string) {
    setGradeSlug(nextGradeSlug);
    const nextGrade = grades.find((g) => g.slug === nextGradeSlug);
    if (nextGrade && !nextGrade.lessons.some((l) => l.slug === lessonSlug)) {
      setLessonSlug(nextGrade.lessons[0]?.slug ?? '');
    }
  }

  function openPlan() {
    if (!activeGrade || !activeLesson) return;

    if (hasSchoolTypePlan && gradeNumber !== null) {
      localStorage.setItem('yillik-plan-school-type', effectiveSchoolType);
      router.push(`/yillik-plan/${activeLesson.slug}/${gradeNumber}-sinif/${effectiveSchoolType}`);
      return;
    }

    const gradeEl = document.getElementById(`sinif-${activeGrade.slug}`);
    if (gradeEl instanceof HTMLDetailsElement) {
      gradeEl.open = true;
    }
    const lessonEl = document.getElementById(`plan-${activeGrade.slug}-${activeLesson.slug}`);
    if (lessonEl instanceof HTMLDetailsElement) {
      lessonEl.open = true;
      lessonEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (gradeEl) {
      gradeEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  return (
    <div className="grid grid-cols-1 items-end gap-2.5 sm:flex sm:flex-nowrap sm:gap-3">
      <label className="flex flex-col gap-1 sm:w-40 sm:shrink-0">
        <span className={r.label}>Sınıf</span>
        <select
          id="yillik-plan-sinif"
          name="sinif"
          value={activeGrade?.slug ?? ''}
          onChange={(event) => handleGradeChange(event.target.value)}
          className={`h-10 w-full rounded-xl border border-[var(--edge)] bg-[var(--panel-solid)] px-3 text-sm font-medium ${r.ink} outline-none transition-colors focus:border-[var(--neon)] focus:shadow-[0_0_0_1px_var(--neon)]`}
        >
          {grades.map((grade) => (
            <option key={grade.slug} value={grade.slug}>{grade.name}</option>
          ))}
        </select>
      </label>
      <label className="flex flex-col gap-1 sm:min-w-0 sm:flex-1">
        <span className={r.label}>Ders</span>
        <select
          id="yillik-plan-ders"
          name="ders"
          value={activeLesson?.slug ?? ''}
          onChange={(event) => setLessonSlug(event.target.value)}
          className={`h-10 w-full rounded-xl border border-[var(--edge)] bg-[var(--panel-solid)] px-3 text-sm font-medium ${r.ink} outline-none transition-colors focus:border-[var(--neon)] focus:shadow-[0_0_0_1px_var(--neon)]`}
        >
          {lessons.map((lesson) => (
            <option key={lesson.slug} value={lesson.slug}>{lesson.name}</option>
          ))}
        </select>
      </label>
      {hasSchoolTypePlan && (
        <label className="flex flex-col gap-1 sm:w-52 sm:shrink-0">
          <span className={r.label}>Okul türü</span>
          <select
            id="yillik-plan-okul-turu"
            name="okulTuru"
            value={effectiveSchoolType}
            onChange={(event) => setSchoolType(event.target.value)}
            className={`h-10 w-full rounded-xl border border-[var(--edge)] bg-[var(--panel-solid)] px-3 text-sm font-medium ${r.ink} outline-none transition-colors focus:border-[var(--neon)] focus:shadow-[0_0_0_1px_var(--neon)]`}
          >
            {availableSchoolTypes.map((option) => (
              <option key={option.slug} value={option.slug}>{option.label}</option>
            ))}
          </select>
        </label>
      )}
      <button
        type="button"
        onClick={openPlan}
        className={`h-10 shrink-0 rounded-xl px-5 text-sm font-semibold sm:w-auto ${r.btnNeon} ${r.btnText}`}
      >
        Planı göster
      </button>
    </div>
  );
}
