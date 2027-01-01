'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/utils/supabase/client';
import { useRouter } from 'next/navigation';
import Link from '@/app/src/components/AppLink';
import { GraduationCap } from 'lucide-react';
import { useAuth } from '../src/context/AuthContext';
import { useProfileRole } from '../src/hooks/useIsAdmin';
import { useMyProfileBasics } from '../src/hooks/useMyGradeSlug';
import { LessonSelector, type GradeLink } from '../src/components/home/LessonSelector';
import { Grade, Lesson } from '../src/models/homeTypes';
import { getGradeColor, getGradeDescription, getGradeIcon } from '../src/lib/homeMapping';
import { roboticFontVars } from '../src/components/robotic/fonts';
import r from '../src/components/robotic/robotic.module.css';

function getLessonColor(orderNo: number): string {
  const colors = [
    'from-indigo-500 to-purple-500',
    'from-emerald-500 to-teal-500',
    'from-orange-500 to-amber-500',
    'from-blue-500 to-cyan-500',
    'from-pink-500 to-rose-500',
  ];
  return colors[Math.abs(orderNo) % colors.length];
}

type LessonGradeRow = { lesson_id: number };
type LessonRow = {
  id: number;
  name: string;
  icon: string | null;
  description: string | null;
  slug: string | null;
  order_no: number | null;
  school_types: string[] | null;
  question_count?: number | null;
};

interface GradePageClientProps {
  gradeSlug: string;
  initialGrade?: Grade | null;
  initialLessons?: Lesson[];
  gradeLinks?: GradeLink[];
  children?: React.ReactNode;
}

export default function GradePageClient({ gradeSlug, initialGrade = null, initialLessons = [], gradeLinks = [], children }: GradePageClientProps) {
  const router = useRouter();
  const { isAuthenticated } = useAuth();
  const role = useProfileRole();
  const profileBasics = useMyProfileBasics();
  const [grade, setGrade] = useState<Grade | null>(initialGrade);
  const [lessons, setLessons] = useState<Lesson[]>(initialLessons);
  const [loading, setLoading] = useState(!initialGrade);
  const [error, setError] = useState<string | null>(null);
  const showMissingGradeNotice =
    isAuthenticated &&
    role !== null &&
    role !== 'teacher' &&
    profileBasics !== null &&
    profileBasics.gradeId == null;

  useEffect(() => {
    if (initialGrade) {
      return;
    }

    const supabase = createClient();
    
    async function load() {
      // Grade slug ile bul
      const { data: gradeData, error: gradeError } = await supabase
        .from('grades')
        .select('id, name, order_no, slug')
        .eq('slug', gradeSlug)
        .single();

      if (gradeError || !gradeData) {
        console.log('Grade hatası:', gradeError);
        setError('Sınıf bulunamadı');
        setLoading(false);
        return;
      }

      const formattedGrade: Grade = {
        id: gradeData.id.toString(),
        level: gradeData.order_no,
        name: gradeData.name,
        slug: gradeData.slug || `${gradeData.order_no}-sinif`,
        description: getGradeDescription(gradeData.order_no),
        icon: getGradeIcon(gradeData.order_no),
        color: getGradeColor(gradeData.order_no),
      };

      setGrade(formattedGrade);

      // Dersleri çek
      const { data: lgData } = await supabase
        .from('lesson_grades')
        .select('lesson_id')
        .eq('grade_id', gradeData.id)
        .eq('is_active', true);

      const ids = ((lgData as LessonGradeRow[] | null) || []).map((x) => x.lesson_id);
      
      if (ids.length > 0) {
        const [{ data: dersler, error: lessonError }, { data: unitRows }] = await Promise.all([
          supabase
            .from('lessons')
            .select('id, name, icon, description, slug, order_no, school_types')
            .in('id', ids)
            .eq('is_active', true)
            .order('order_no'),
          supabase
            .from('units')
            .select('lesson_id')
            .eq('grade_id', gradeData.id)
            .eq('is_active', true)
            .in('lesson_id', ids),
        ]);

        if (lessonError) {
          setError('Dersler yüklenemedi');
        } else {
          const unitCountByLesson = new Map<number, number>();
          for (const u of (unitRows as { lesson_id: number }[] | null) || []) {
            unitCountByLesson.set(u.lesson_id, (unitCountByLesson.get(u.lesson_id) ?? 0) + 1);
          }

          const transformed: Lesson[] = ((dersler as LessonRow[] | null) || []).map((l) => ({
            id: String(l.id),
            gradeId: formattedGrade.id,
            name: l.name,
            description: l.description || '',
            icon: l.icon || '📘',
            color: getLessonColor(l.order_no ?? 0),
            unitCount: unitCountByLesson.get(l.id) ?? 0,
            questionCount: l.question_count ?? 0,
            slug: l.slug,
            schoolTypes: l.school_types ?? null,
          }));
          setLessons(transformed);
        }
      }
      
      setLoading(false);
    }

    load();
  }, [gradeSlug, initialGrade, initialLessons]);

  if (loading) return <div className="p-8 text-center text-muted-foreground">Yükleniyor...</div>;
  if (!grade) return <div className="p-8 text-center text-red-500">{error || 'Sınıf bulunamadı'}</div>;

  return (
    <div className={`${roboticFontVars} ${r.root} pb-6 antialiased lg:py-6`}>
      {showMissingGradeNotice && (
        <div className="mx-auto mt-3 mb-3 max-w-6xl px-4 sm:px-6 lg:mt-0 lg:mb-4 2xl:max-w-[1440px]">
          <div
            role="status"
            className="flex flex-wrap items-center justify-between gap-2.5 rounded-2xl border border-amber-500/30 bg-amber-500/10 px-3.5 py-2.5 text-sm text-default"
          >
            <div className="flex min-w-0 items-center gap-2">
              <GraduationCap className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" aria-hidden="true" />
              <p className="min-w-0">
                Henüz sınıf seçmedin; varsayılan olarak {grade.name} gösteriliyor.
              </p>
            </div>
            <Link
              href="/profil"
              className="shrink-0 rounded-lg bg-amber-500/20 px-3 py-1 text-xs font-bold text-amber-800 transition-colors hover:bg-amber-500/30 dark:text-amber-200"
            >
              Sınıf seç
            </Link>
          </div>
        </div>
      )}
      <LessonSelector
        grade={grade}
        lessons={lessons}
        gradeLinks={gradeLinks}
        isLoading={loading}
        error={error}
        onSelect={() => {}}
        onBack={() => router.push('/')}
      />
      {children}
    </div>
  );
}
