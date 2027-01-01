import type { Metadata } from 'next';
import { createAnonClient } from '@/utils/supabase/server-anon';
import SoruCevapClient from './SoruCevapClient';

export const revalidate = 604800;

export const metadata: Metadata = {
  title: 'Soru & Cevap',
  description: 'Takıldığın ders sorularını paylaş, arkadaşlarına yardım et ve çalışma motivasyonunu paylaş.',
};

export default async function SoruCevapPage() {
  const supabase = createAnonClient();
  const [{ data: grades }, { data: lessons }, { data: lessonGrades }] = await Promise.all([
    supabase.from('grades').select('id, name, order_no').eq('is_active', true).order('order_no'),
    supabase.from('lessons').select('id, name, order_no').eq('is_active', true).order('order_no'),
    supabase.from('lesson_grades').select('grade_id, lesson_id').eq('is_active', true),
  ]);

  return (
    <SoruCevapClient
      grades={(grades as { id: number; name: string; order_no: number }[] | null) ?? []}
      lessons={(lessons as { id: number; name: string; order_no: number }[] | null) ?? []}
      lessonGrades={(lessonGrades as { grade_id: number; lesson_id: number }[] | null) ?? []}
    />
  );
}
