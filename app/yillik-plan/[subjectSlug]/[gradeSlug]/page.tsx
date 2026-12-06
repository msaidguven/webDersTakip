import type { Metadata } from 'next';
import { notFound, redirect } from 'next/navigation';
import { createAnonClient } from '@/utils/supabase/server-anon';
import { getYearlyPlanRows } from '@/app/src/lib/yearlyPlanSchoolType';

export const revalidate = 86400;

export async function generateMetadata(
  { params }: { params: Promise<{ subjectSlug: string; gradeSlug: string }> },
): Promise<Metadata> {
  const { subjectSlug, gradeSlug } = await params;
  const grade = Number(gradeSlug.match(/^(\d+)-sinif$/)?.[1]);
  if (subjectSlug !== 'fizik' || ![9, 10, 11, 12].includes(grade)) return {};
  if (grade === 12) {
    return {
      alternates: { canonical: '/yillik-plan/fizik/12-sinif/anadolu-lisesi' },
      robots: { index: false, follow: true },
    };
  }
  return {
    title: `${grade}. Sınıf Fizik Yıllık Planı`,
    description: `${grade}. sınıf Fizik dersinin okul türüne göre çerçeve yıllık planı.`,
    alternates: { canonical: `/yillik-plan/fizik/${grade}-sinif` },
  };
}

export default async function SharedYearlyPlanPage(
  { params }: { params: Promise<{ subjectSlug: string; gradeSlug: string }> },
) {
  const { subjectSlug, gradeSlug } = await params;
  const grade = Number(gradeSlug.match(/^(\d+)-sinif$/)?.[1]);
  if (subjectSlug !== 'fizik' || ![9, 10, 11, 12].includes(grade)) notFound();
  if (grade === 12) redirect('/yillik-plan/fizik/12-sinif/anadolu-lisesi');

  const rows = await getYearlyPlanRows(createAnonClient(), grade, 'Fizik', 'anadolu');
  if (!rows.length) notFound();

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6">
      <h1 className="text-3xl font-black text-default">{grade}. Sınıf Fizik Yıllık Planı</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Ortak plan · Fen Lisesi ek önerileri yalnızca Fen Lisesi sayfasında gösterilir.
      </p>
      <div className="mt-6 grid gap-4">
        {rows.map((row) => (
          <article key={`${row.week_no}-${row.row_type}-${row.month}`} className="rounded-2xl border border-default bg-surface p-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-bold text-default">{row.week_no}. Hafta · {row.topic || row.unit || row.row_type}</h2>
              {row.hours && <span className="text-sm font-semibold text-muted-foreground">{row.hours} saat</span>}
            </div>
            {row.unit && <p className="mt-2 text-sm text-muted-foreground">Ünite/Tema: {row.unit}</p>}
            {row.outcomes && <p className="mt-2 whitespace-pre-line text-sm leading-relaxed">{row.outcomes}</p>}
            {row.process_components && <p className="mt-2 whitespace-pre-line text-sm leading-relaxed">{row.process_components}</p>}
          </article>
        ))}
      </div>
    </main>
  );
}
