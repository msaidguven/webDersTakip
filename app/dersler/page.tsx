import type { Metadata } from 'next';
import { createAnonClient } from '@/utils/supabase/server-anon';
import type { Grade } from '@/app/src/models/homeTypes';
import { getGradeColor, getGradeDescription, getGradeIcon } from '@/app/src/lib/homeMapping';
import {
  getHomeGradeSections,
  getPublishedUnitContent,
  type HomeGradeSection,
} from '@/app/src/lib/homeStats';
import { DerslerClient } from './DerslerClient';

export const revalidate = false;

export const metadata: Metadata = {
  title: 'Dersler | DersTakip.net',
  description: 'Tüm sınıflara ait dersler, ünite sayıları ve konu anlatımlarına tek yerden ulaşın.',
  alternates: { canonical: '/dersler' },
};

type GradeRow = {
  id: number;
  name: string;
  order_no: number;
  is_active: boolean;
  slug: string | null;
};

export default async function DerslerPage() {
  const supabase = createAnonClient();

  const { data } = await supabase
    .from('grades')
    .select('id, name, order_no, is_active, slug')
    .eq('is_active', true)
    .order('order_no', { ascending: true });

  const rows = (data as GradeRow[] | null) || [];
  const grades: Grade[] = rows.map((g) => ({
    id: g.id.toString(),
    level: g.order_no,
    name: g.name,
    slug: g.slug || `${g.order_no}-sinif`,
    description: getGradeDescription(g.order_no),
    icon: getGradeIcon(g.order_no),
    color: getGradeColor(g.order_no),
  }));

  const gradeIds = rows.map((r) => r.id);
  const publishedUnitsAll = await getPublishedUnitContent(supabase, gradeIds);
  const gradeSectionsMap = await getHomeGradeSections(
    supabase,
    rows.map((r) => ({ id: r.id, slug: r.slug })),
    publishedUnitsAll
  );

  const gradeSections: Record<string, HomeGradeSection> = {};
  for (const [id, section] of gradeSectionsMap) gradeSections[String(id)] = section;

  return <DerslerClient grades={grades} gradeSections={gradeSections} />;
}
