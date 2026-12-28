import { notFound } from 'next/navigation';
import { createClient } from '@/utils/supabase/server';
import { createServerClient as createServiceClient } from '@/utils/supabase/server-public';
import { SiniflarimClient, type ClassOptionGrade } from './SiniflarimClient';

export const dynamic = 'force-dynamic';

type UnitJoinRow = {
  grade_id: number;
  lesson_id: number;
  grades: { id: number; name: string; order_no: number; is_active: boolean } | null;
  lessons: { id: number; name: string; is_active: boolean } | null;
};

export default async function OgretmenSiniflarimPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) notFound();

  const { data: profile } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', user.id)
    .maybeSingle();

  // Faz 1: tamamlanana kadar yalnızca gerçek admin erişebilir (ViewAs öğretmen görünümünde de açılır).
  if ((profile as { role: string | null } | null)?.role !== 'admin') {
    notFound();
  }

  const sb = createServiceClient();
  const { data: unitRows } = await sb
    .from('units')
    .select('grade_id, lesson_id, grades!inner(id, name, order_no, is_active), lessons!inner(id, name, is_active)')
    .eq('grades.is_active', true)
    .eq('lessons.is_active', true);

  const byGrade = new Map<number, { orderNo: number; name: string; lessons: Map<number, string> }>();
  for (const row of (unitRows as unknown as UnitJoinRow[] | null) ?? []) {
    if (!row.grades || !row.lessons) continue;
    let entry = byGrade.get(row.grades.id);
    if (!entry) {
      entry = { orderNo: row.grades.order_no, name: row.grades.name, lessons: new Map() };
      byGrade.set(row.grades.id, entry);
    }
    entry.lessons.set(row.lessons.id, row.lessons.name);
  }

  const gradeOptions: ClassOptionGrade[] = [...byGrade.entries()]
    .sort((a, b) => a[1].orderNo - b[1].orderNo)
    .map(([id, entry]) => ({
      id,
      name: entry.name,
      lessons: [...entry.lessons.entries()]
        .sort((a, b) => a[1].localeCompare(b[1], 'tr-TR'))
        .map(([lessonId, lessonName]) => ({ id: lessonId, name: lessonName })),
    }));

  return <SiniflarimClient gradeOptions={gradeOptions} />;
}
