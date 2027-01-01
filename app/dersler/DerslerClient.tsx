'use client';

import { useMemo, useState } from 'react';
import Link from '@/app/src/components/AppLink';
import useSWR from 'swr';
import { BookOpen, ChevronRight, GraduationCap } from 'lucide-react';
import type { Grade } from '@/app/src/models/homeTypes';
import type { HomeGradeSection } from '@/app/src/lib/homeStats';
import { SubjectIcon } from '@/app/src/components/home/SubjectIcon';
import { useAuth } from '@/app/src/context/AuthContext';
import { useProfileRole } from '@/app/src/hooks/useIsAdmin';
import { roboticFontVars } from '@/app/src/components/robotic/fonts';
import r from '@/app/src/components/robotic/robotic.module.css';

export function DerslerClient({
  grades,
  gradeSections,
}: {
  grades: Grade[];
  gradeSections: Record<string, HomeGradeSection>;
}) {
  const { isAuthenticated, user, supabase } = useAuth();
  const role = useProfileRole();
  const isTeacher = role === 'teacher';
  const [selectedGradeId, setSelectedGradeId] = useState<string>('all');

  const { data: myTeacherLessons } = useSWR<{ name: string; gradeIds: number[] | null }[]>(
    isTeacher && user ? ['teacher-dersler-lessons', user.id] : null,
    async () => {
      const { data: rows } = await supabase
        .from('teacher_lessons')
        .select('grade_ids, lessons(name)')
        .eq('teacher_id', user!.id);
      return ((rows as { grade_ids: number[] | null; lessons: { name: string } | null }[] | null) ?? [])
        .flatMap((row) =>
          row.lessons?.name
            ? [
                {
                  name: row.lessons.name,
                  gradeIds: Array.isArray(row.grade_ids) && row.grade_ids.length > 0 ? row.grade_ids.map(Number) : null,
                },
              ]
            : []
        );
    },
    { revalidateOnFocus: false }
  );

  const filteredGradeSections = useMemo(() => {
    if (!isTeacher || !myTeacherLessons || myTeacherLessons.length === 0) return gradeSections;
    const allowedMap = new Map<string, Set<number> | null>();
    for (const item of myTeacherLessons) {
      allowedMap.set(item.name, item.gradeIds ? new Set(item.gradeIds) : null);
    }
    const next: Record<string, HomeGradeSection> = {};
    for (const grade of grades) {
      const gradeIdNum = Number(grade.id);
      const section = gradeSections[grade.id];
      if (!section) continue;
      const lessons = section.lessons.filter((lesson) => {
        if (!allowedMap.has(lesson.name)) return false;
        const allowedGrades = allowedMap.get(lesson.name);
        return !allowedGrades || allowedGrades.has(gradeIdNum);
      });
      if (lessons.length > 0) next[grade.id] = { ...section, lessons };
    }
    return Object.keys(next).length > 0 ? next : gradeSections;
  }, [isTeacher, myTeacherLessons, gradeSections, grades]);

  const effectiveGrades = useMemo(() => {
    if (!isTeacher || !myTeacherLessons || myTeacherLessons.length === 0) return grades;
    const matched = grades.filter((g) => (filteredGradeSections[g.id]?.lessons.length ?? 0) > 0);
    return matched.length > 0 ? matched : grades;
  }, [isTeacher, myTeacherLessons, grades, filteredGradeSections]);

  const visibleGrades = useMemo(
    () => (selectedGradeId === 'all' ? effectiveGrades : effectiveGrades.filter((g) => g.id === selectedGradeId)),
    [effectiveGrades, selectedGradeId]
  );

  const allGroups = useMemo(() => {
    const ortaokul = effectiveGrades.filter((g) => g.level <= 8);
    const lise = effectiveGrades.filter((g) => g.level > 8);
    return [
      { key: 'ortaokul', label: 'Ortaokul', items: ortaokul },
      { key: 'lise', label: 'Lise', items: lise },
    ].filter((group) => group.items.length > 0);
  }, [effectiveGrades]);

  const groups = useMemo(() => {
    const ortaokul = visibleGrades.filter((g) => g.level <= 8);
    const lise = visibleGrades.filter((g) => g.level > 8);
    return [
      { key: 'ortaokul', label: 'Ortaokul', items: ortaokul },
      { key: 'lise', label: 'Lise', items: lise },
    ].filter((group) => group.items.length > 0);
  }, [visibleGrades]);

  return (
    <div className={`${roboticFontVars} ${r.root}`}>
      {/* Giriş yapmış kullanıcılar için mobilde sade uygulama ekranı: sadece sınıflar */}
      {isAuthenticated && (
        <section className="px-4 pb-10 pt-4 lg:hidden" aria-label="Sınıflar">
          <div className="mb-4 flex items-center justify-between gap-3">
            <div>
              <h1 className={`text-xl font-extrabold leading-tight ${r.chrome}`}>
                Sınıflar
              </h1>
              <p className="mt-0.5 text-xs text-muted-foreground">
                {isTeacher ? 'Sınıfınızı seçerek derslerinize ve konularınıza ulaşın.' : 'Sınıfını seç, derslere ve konulara ulaş.'}
              </p>
            </div>
            <span className={`shrink-0 ${r.badge}`}>{effectiveGrades.length} sınıf</span>
          </div>

          {allGroups.length === 0 ? (
            <div className={`${r.panel} p-6 text-center text-sm text-muted-foreground`}>
              Şu anda listelenecek aktif sınıf bulunmuyor.
            </div>
          ) : (
            <div className="flex flex-col gap-5">
              {allGroups.map((group) => (
                <div key={group.key} className="flex flex-col gap-2.5">
                  <div className="flex items-center gap-2.5 px-0.5">
                    <h2 className={`shrink-0 ${r.label}`}>{group.label}</h2>
                    <span className={`h-px flex-1 border-t ${r.divider}`} aria-hidden="true" />
                  </div>
                  <div className="grid grid-cols-2 gap-2.5">
                    {group.items.map((grade) => {
                      const gradeSlug = grade.slug || `${grade.level}-sinif`;
                      const lessons = filteredGradeSections[grade.id]?.lessons ?? [];
                      const totalUnits = lessons.reduce((sum, l) => sum + l.unitCount, 0);
                      return (
                        <Link
                          key={grade.id}
                          href={`/${gradeSlug}`}
                          className={`group flex min-h-[88px] flex-col justify-between rounded-[18px] p-3.5 transition-transform active:scale-[0.98] ${r.panel} ${r.itemHover}`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${r.chipBox}`} aria-hidden="true">
                              <GraduationCap className="h-[18px] w-[18px]" />
                            </span>
                            <ChevronRight
                              className={`h-4 w-4 shrink-0 opacity-50 transition-transform group-hover:translate-x-0.5 group-hover:opacity-100 ${r.accent}`}
                              aria-hidden="true"
                            />
                          </div>
                          <div className="mt-2.5 min-w-0">
                            <div className={`truncate text-[15px] font-extrabold leading-tight ${r.ink}`}>
                              {grade.name}
                            </div>
                            <div className="mt-0.5 truncate text-[11px] font-medium text-muted-foreground">
                              {lessons.length} ders · {totalUnits} ünite
                            </div>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* Masaüstü ve misafir/SEO görünümü: SSR HTML'de tüm sınıf ve ders linkleri korunur */}
      <main className={`${isAuthenticated ? 'hidden lg:block ' : ''}px-4 pb-6 pt-5 sm:px-8 sm:pb-12 sm:pt-8`}>
        <div className="mx-auto flex max-w-6xl flex-col gap-5">
          {/* Üst Başlık & Sınıf Filtresi */}
          <header className={`${r.panel} ${r.hero} flex flex-col gap-4 p-5 sm:p-6`}>
            <span className={r.scan} aria-hidden="true" />
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex min-w-0 items-center gap-3.5">
                <span className={`h-11 w-11 shrink-0 ${r.chipBox}`} aria-hidden="true">
                  <BookOpen className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <h1 className={`text-xl leading-tight sm:text-2xl ${r.chrome}`}>
                    Dersler
                  </h1>
                  <p className="mt-0.5 text-xs text-muted-foreground sm:text-sm">
                    {isTeacher
                      ? 'Derslerinize, ünitelerinize ve konu anlatımlarına tek yerden ulaşın.'
                      : 'Tüm sınıflara ait derslere, ünitelere ve konu anlatımlarına tek yerden ulaşın.'}
                  </p>
                </div>
              </div>
              <span className={`shrink-0 ${r.badge}`}>
                {effectiveGrades.length} sınıf
              </span>
            </div>

            {effectiveGrades.length >= 2 && (
              <div
                role="tablist"
                aria-label="Sınıf filtresi"
                className={`w-fit max-w-full ${r.tabs}`}
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={selectedGradeId === 'all'}
                  onClick={() => setSelectedGradeId('all')}
                  className={`${r.tab} whitespace-nowrap ${selectedGradeId === 'all' ? r.tabActive : ''}`}
                >
                  Tümü
                </button>
                {effectiveGrades.map((grade) => (
                  <button
                    key={grade.id}
                    type="button"
                    role="tab"
                    aria-selected={selectedGradeId === grade.id}
                    onClick={() => setSelectedGradeId(grade.id)}
                    className={`${r.tab} whitespace-nowrap ${selectedGradeId === grade.id ? r.tabActive : ''}`}
                  >
                    {grade.level}. Sınıf
                  </button>
                ))}
              </div>
            )}
          </header>

          {/* Sınıf & Ders Kartları */}
          {groups.length === 0 ? (
            <div className={`${r.panel} p-6 text-center text-sm text-muted-foreground`}>
              Şu anda listelenecek aktif sınıf veya ders bulunmuyor.
            </div>
          ) : (
            <div className="flex flex-col gap-6">
              {groups.map((group) => (
                <div key={group.key} className="flex flex-col gap-4">
                  {selectedGradeId === 'all' && (
                    <div className="flex items-center gap-3 px-1">
                      <h2 className={`shrink-0 ${r.label}`}>{group.label}</h2>
                      <span className={`h-px flex-1 border-t ${r.divider}`} aria-hidden="true" />
                    </div>
                  )}

                  {group.items.map((grade) => {
                    const gradeSlug = grade.slug || `${grade.level}-sinif`;
                    const lessons = filteredGradeSections[grade.id]?.lessons ?? [];
                    const totalUnits = lessons.reduce((sum, l) => sum + l.unitCount, 0);
                    const totalQuestions = lessons.reduce((sum, l) => sum + l.questionCount, 0);

                    return (
                      <section
                        key={grade.id}
                        aria-label={`${grade.name} dersleri`}
                        className={`${r.panel} flex flex-col gap-3.5 p-4 sm:p-5`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="min-w-0">
                            <h3 className={`text-base font-extrabold leading-tight sm:text-lg ${r.ink}`}>
                              {grade.name}
                            </h3>
                            <p className="mt-0.5 text-xs text-muted-foreground">
                              {lessons.length} ders · {totalUnits} ünite
                              {totalQuestions > 0 ? ` · ${totalQuestions.toLocaleString('tr-TR')} soru` : ''}
                            </p>
                          </div>
                          <Link
                            href={`/${gradeSlug}`}
                            className={`inline-flex shrink-0 items-center gap-1 text-xs font-bold hover:underline ${r.accent}`}
                          >
                            Sınıf sayfası
                            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </Link>
                        </div>

                        {lessons.length === 0 ? (
                          <div className={`rounded-xl px-4 py-3 text-xs text-muted-foreground ${r.item}`}>
                            Bu sınıf için henüz aktif ders bulunmuyor.
                          </div>
                        ) : (
                          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                            {lessons.map((lesson) => {
                              const href = lesson.slug ? `/${gradeSlug}/${lesson.slug}` : `/${gradeSlug}`;
                              return (
                                <Link
                                  key={`${grade.id}-${lesson.id}`}
                                  href={href}
                                  className={`group flex min-h-[76px] items-center gap-3.5 rounded-[18px] p-3.5 transition duration-200 hover:-translate-y-0.5 ${r.item} ${r.itemHover}`}
                                >
                                  <SubjectIcon lessonName={lesson.name} variant="solid" size="md" />
                                  <div className="min-w-0 flex-1">
                                    <div className={`truncate text-[14.5px] font-extrabold leading-tight ${r.ink} ${r.groupHoverAccent}`}>
                                      {lesson.name}
                                    </div>
                                    <div className="mt-0.5 truncate text-xs font-medium text-muted-foreground">
                                      {lesson.unitCount} ünite
                                      {lesson.questionCount > 0 ? ` · ${lesson.questionCount.toLocaleString('tr-TR')} soru` : ''}
                                    </div>
                                  </div>
                                  <ChevronRight
                                    className={`h-4 w-4 shrink-0 opacity-40 transition-transform group-hover:translate-x-0.5 group-hover:opacity-100 ${r.accent}`}
                                    aria-hidden="true"
                                  />
                                </Link>
                              );
                            })}
                          </div>
                        )}
                      </section>
                    );
                  })}
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
