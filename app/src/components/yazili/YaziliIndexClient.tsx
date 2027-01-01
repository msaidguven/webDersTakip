'use client';

// /yazili-sorulari merkez istemci bileşeni:
// - Girişli öğrenci kendi sınıfının derslerini doğrudan görür (diğer sınıflar gizli).
// - Misafir, öğretmen ve sınıf seçmemiş kullanıcılar sınıf sekmelerinden sınıf seçer.
// - İlk ekranda yalnızca ders kartları yer alır; derse tıklayınca o dersin yazılıları açılır.
import { useMemo, useState } from 'react';
import Link from '@/app/src/components/AppLink';
import useSWR from 'swr';
import { ArrowLeft, ChevronRight } from 'lucide-react';
import { useAuth } from '@/app/src/context/AuthContext';
import { useMyGradeSlug } from '@/app/src/hooks/useMyGradeSlug';
import { useProfileRole } from '@/app/src/hooks/useIsAdmin';
import type { YaziliIndexGrade } from '@/app/src/lib/yazili/publicData';
import { subjectStyle } from '@/app/src/lib/subjectStyle';
import r from '@/app/src/components/robotic/robotic.module.css';

export function YaziliIndexClient({ grades }: { grades: YaziliIndexGrade[] }) {
  const { user, supabase } = useAuth();
  const myGradeSlug = useMyGradeSlug();
  const role = useProfileRole();
  const [pickedSlug, setPickedSlug] = useState<string | null>(null);
  const [pickedTeacherLesson, setPickedTeacherLesson] = useState<string | null>(null);

  const isTeacher = role === 'teacher';
  const { data: myTeacherLessons } = useSWR<{ name: string; gradeIds: number[] | null }[]>(
    isTeacher && user ? ['teacher-yazili-lessons', user.id] : null,
    async () => {
      const { data: rows } = await supabase
        .from('teacher_lessons')
        .select('grade_ids, lessons(name)')
        .eq('teacher_id', user!.id);
      return ((rows as { grade_ids: number[] | null; lessons: { name: string } | null }[] | null) ?? [])
        .flatMap((row) =>
          row.lessons?.name
            ? [{ name: row.lessons.name, gradeIds: Array.isArray(row.grade_ids) && row.grade_ids.length > 0 ? row.grade_ids.map(Number) : null }]
            : []
        );
    },
    { revalidateOnFocus: false }
  );
  const teacherLessons = useMemo(() => {
    const map = new Map<
      string,
      {
        name: string;
        slug: string;
        grades: {
          gradeId: number;
          gradeName: string;
          gradeSlug: string;
          gradeOrder: number;
          path: string;
          examCount: number;
          questionCount: number;
        }[];
        totalExams: number;
        totalQuestions: number;
      }
    >();

    for (const g of grades) {
      for (const l of g.lessons) {
        const activeExams = l.exams.filter((e) => e.questionCount > 0);
        if (activeExams.length === 0) continue;
        const qCount = activeExams.reduce((sum, e) => sum + e.questionCount, 0);
        let entry = map.get(l.name);
        if (!entry) {
          entry = { name: l.name, slug: l.slug, grades: [], totalExams: 0, totalQuestions: 0 };
          map.set(l.name, entry);
        }
        entry.grades.push({
          gradeId: Number(g.id),
          gradeName: g.name,
          gradeSlug: g.slug,
          gradeOrder: g.order,
          path: l.path,
          examCount: activeExams.length,
          questionCount: qCount,
        });
        entry.totalExams += activeExams.length;
        entry.totalQuestions += qCount;
      }
    }

    return [...map.values()]
      .map((item) => ({
        ...item,
        grades: [...item.grades].sort((a, b) => a.gradeOrder - b.gradeOrder),
      }))
      .sort((a, b) => a.name.localeCompare(b.name, 'tr'));
  }, [grades]);

  const visibleTeacherLessons = useMemo(() => {
    if (!myTeacherLessons || myTeacherLessons.length === 0) return teacherLessons;
    const allowedMap = new Map<string, Set<number> | null>();
    for (const item of myTeacherLessons) {
      allowedMap.set(item.name, item.gradeIds ? new Set(item.gradeIds) : null);
    }
    const matched = teacherLessons
      .filter((l) => allowedMap.has(l.name))
      .map((l) => {
        const allowedGrades = allowedMap.get(l.name);
        if (!allowedGrades) return l;
        const filteredGrades = l.grades.filter((g) => allowedGrades.has(g.gradeId));
        return {
          ...l,
          grades: filteredGrades,
          totalExams: filteredGrades.reduce((sum, g) => sum + g.examCount, 0),
          totalQuestions: filteredGrades.reduce((sum, g) => sum + g.questionCount, 0),
        };
      })
      .filter((l) => l.grades.length > 0);
    return matched.length > 0 ? matched : teacherLessons;
  }, [teacherLessons, myTeacherLessons]);

  if (isTeacher) {
    const singleLessonOnly = visibleTeacherLessons.length === 1;
    const selectedLesson = singleLessonOnly
      ? visibleTeacherLessons[0]
      : pickedTeacherLesson
        ? visibleTeacherLessons.find((l) => l.name === pickedTeacherLesson) ?? null
        : null;

    return (
      <section aria-labelledby="ogretmen-ders-yazililari" className="mt-5 flex flex-col gap-4 sm:mt-7 sm:gap-5">
        <div className={`flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5 ${r.panel}`}>
          <div className="flex items-center gap-3">
            {selectedLesson && !singleLessonOnly && (
              <button
                type="button"
                onClick={() => setPickedTeacherLesson(null)}
                aria-label="Derslerime dön"
                className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl transition-transform active:scale-95 sm:hidden ${r.iconBtn}`}
              >
                <ArrowLeft className="h-[18px] w-[18px]" aria-hidden="true" />
              </button>
            )}
            <div className="min-w-0">
              <h2
                id="ogretmen-ders-yazililari"
                className={`truncate text-lg font-black uppercase tracking-tight text-default sm:text-xl ${r.display}`}
              >
                {selectedLesson ? `${selectedLesson.name} · Sınıflar` : 'Derslerim'}
              </h2>
              <p className="mt-0.5 text-xs text-muted-foreground sm:text-sm">
                {selectedLesson
                  ? `${selectedLesson.grades.length} sınıf · Yazılılarını görmek istediğiniz sınıfı seçin.`
                  : `${visibleTeacherLessons.length} ders · Önce dersinizi seçin, ardından sınıflar listelensin.`}
              </p>
            </div>
          </div>
          {selectedLesson && !singleLessonOnly && (
            <button
              type="button"
              onClick={() => setPickedTeacherLesson(null)}
              className={`hidden min-h-10 w-fit items-center gap-1.5 rounded-xl px-3.5 text-xs font-bold sm:inline-flex ${r.btnGhost} ${r.btnText}`}
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Derslerime dön
            </button>
          )}
        </div>

        {!selectedLesson ? (
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {visibleTeacherLessons.map((lesson) => {
              const { Icon, chip } = subjectStyle(lesson.name);
              return (
                <li key={lesson.name}>
                  <button
                    type="button"
                    onClick={() => setPickedTeacherLesson(lesson.name)}
                    className={`group flex w-full items-center gap-3.5 rounded-2xl p-4 text-left transition-transform duration-150 hover:-translate-y-0.5 active:scale-[0.99] ${r.item} ${r.itemHover}`}
                  >
                    <span
                      className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-[var(--edge)] ${chip}`}
                      aria-hidden="true"
                    >
                      <Icon className="h-5 w-5" strokeWidth={1.9} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className={`block truncate text-base font-bold text-default ${r.groupHoverAccent}`}>
                        {lesson.name}
                      </span>
                      <span className="mt-0.5 block text-xs text-muted-foreground tabular-nums">
                        {lesson.grades.length} sınıf · {lesson.totalExams} yazılı · {lesson.totalQuestions.toLocaleString('tr-TR')} soru
                      </span>
                    </span>
                    <ChevronRight
                      className={`h-5 w-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 ${r.groupHoverAccent}`}
                      aria-hidden="true"
                    />
                  </button>
                </li>
              );
            })}
          </ul>
        ) : (
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {selectedLesson.grades.map((g) => (
              <li key={g.gradeSlug}>
                <Link
                  href={g.path}
                  className={`group flex items-center gap-3 rounded-2xl p-4 transition-transform duration-150 hover:-translate-y-0.5 active:scale-[0.99] ${r.item} ${r.itemHover}`}
                >
                  <span className={`h-10 w-10 shrink-0 text-xs ${r.chipBox}`} aria-hidden="true">
                    {Number.parseInt(g.gradeSlug, 10) || g.gradeOrder}.
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className={`block truncate text-base font-bold text-default ${r.groupHoverAccent}`}>
                      {g.gradeName}
                    </span>
                    <span className="mt-0.5 block text-xs text-muted-foreground tabular-nums">
                      {g.examCount} yazılı · {g.questionCount.toLocaleString('tr-TR')} soru
                    </span>
                  </span>
                  <ChevronRight
                    className={`h-5 w-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 ${r.groupHoverAccent}`}
                    aria-hidden="true"
                  />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    );
  }

  const hasMyGrade = Boolean(myGradeSlug && grades.some((g) => g.slug === myGradeSlug));
  const isLockedToMyGrade = role !== 'teacher' && role !== 'admin' && hasMyGrade;
  const resolvedDefaultSlug = hasMyGrade ? myGradeSlug! : (grades[0]?.slug ?? '');
  const activeSlug = isLockedToMyGrade ? resolvedDefaultSlug : (pickedSlug ?? resolvedDefaultSlug);
  const activeGrade = grades.find((g) => g.slug === activeSlug) ?? grades[0] ?? null;

  if (!activeGrade) {
    return (
      <p className="py-10 text-center text-sm text-muted-foreground">
        Yazılı soruları hazırlanıyor.
      </p>
    );
  }

  const visibleLessons = activeGrade.lessons.filter((l) => l.exams.some((e) => e.questionCount > 0));

  return (
    <section aria-labelledby="sinif-yazililari" className="mt-6 flex flex-col gap-4 sm:mt-7 sm:gap-5">
      <div className={`flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5 ${r.panel}`}>
        <div>
          <h2
            id="sinif-yazililari"
            className={`text-lg font-black uppercase tracking-tight text-default sm:text-xl ${r.display}`}
          >
            {activeGrade.name} Dersleri
          </h2>
          <p className="mt-0.5 text-xs text-muted-foreground sm:text-sm">
            {visibleLessons.length} ders · Yazılılarını görmek istediğin dersi seç.
          </p>
        </div>

        {!isLockedToMyGrade && grades.length > 1 && (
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
                  onClick={() => setPickedSlug(g.slug)}
                  className={`min-h-[38px] whitespace-nowrap !px-1 !py-1.5 text-center !text-[11px] sm:!px-3 ${r.tab} ${isSelected ? r.tabActive : ''}`}
                >
                  {level}. Sınıf
                </button>
              );
            })}
          </div>
        )}
      </div>

      {visibleLessons.length === 0 ? (
        <div className={`p-8 text-center text-sm text-muted-foreground ${r.panel}`}>
          Bu sınıf için yazılı soruları hazırlanıyor.
        </div>
      ) : (
        <ul
          role="tabpanel"
          aria-label={`${activeGrade.name} yazılı dersleri`}
          className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3"
        >
          {visibleLessons.map((lesson) => {
            const { Icon, chip } = subjectStyle(lesson.name);
            const activeExams = lesson.exams.filter((e) => e.questionCount > 0);
            const totalQuestions = activeExams.reduce((sum, e) => sum + e.questionCount, 0);

            return (
              <li key={lesson.slug}>
                <Link
                  href={lesson.path}
                  className={`group flex items-center gap-3.5 rounded-2xl p-4 transition-transform duration-150 hover:-translate-y-0.5 active:scale-[0.99] ${r.item} ${r.itemHover}`}
                >
                  <span
                    className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-[var(--edge)] ${chip}`}
                    aria-hidden="true"
                  >
                    <Icon className="h-5 w-5" strokeWidth={1.9} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className={`block truncate text-base font-bold text-default ${r.groupHoverAccent}`}>
                      {lesson.name}
                    </span>
                    <span className="mt-0.5 block text-xs text-muted-foreground tabular-nums">
                      {activeExams.length} yazılı · {totalQuestions.toLocaleString('tr-TR')} soru
                    </span>
                  </span>
                  <ChevronRight
                    className={`h-5 w-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 ${r.groupHoverAccent}`}
                    aria-hidden="true"
                  />
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
