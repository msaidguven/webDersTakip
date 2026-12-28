import type { Metadata } from 'next';
import Link from "@/app/src/components/AppLink";
import { notFound, redirect } from 'next/navigation';
import { createAnonClient } from '@/utils/supabase/server-anon';
import {
  getYearlyPlanRows,
  resolvePlanVariant,
  YEARLY_PLAN_SUBJECTS,
} from '@/app/src/lib/yearlyPlanSchoolType';

export const revalidate = false;

export async function generateStaticParams() {
  return [];
}

export async function generateMetadata(
  { params }: { params: Promise<{ subjectSlug: string; gradeSlug: string }> },
): Promise<Metadata> {
  const { subjectSlug, gradeSlug } = await params;
  const subject = YEARLY_PLAN_SUBJECTS[subjectSlug];
  const grade = Number(gradeSlug.match(/^(\d+)-sinif$/)?.[1]);
  if (!subject || ![9, 10, 11, 12].includes(grade)) return {};
  if (subjectSlug === 'fizik' && grade === 12) {
    return {
      alternates: { canonical: '/yillik-plan/fizik/12-sinif/anadolu-lisesi' },
      robots: { index: false, follow: true },
    };
  }
  return {
    title: `${grade}. Sınıf ${subject} Yıllık Planı`,
    description: `${grade}. sınıf ${subject} dersinin okul türüne göre çerçeve yıllık planı.`,
    alternates: { canonical: `/yillik-plan/${subjectSlug}/${grade}-sinif` },
  };
}

export default async function SharedYearlyPlanPage(
  {
    params,
    searchParams,
  }: {
    params: Promise<{ subjectSlug: string; gradeSlug: string }>;
    searchParams: Promise<{ saat?: string }>;
  },
) {
  const { subjectSlug, gradeSlug } = await params;
  const { saat } = await searchParams;
  const subject = YEARLY_PLAN_SUBJECTS[subjectSlug];
  const grade = Number(gradeSlug.match(/^(\d+)-sinif$/)?.[1]);
  if (!subject || ![9, 10, 11, 12].includes(grade)) notFound();
  if (subjectSlug === 'fizik' && grade === 12) {
    redirect('/yillik-plan/fizik/12-sinif/anadolu-lisesi');
  }

  const planVariant = resolvePlanVariant(subject, grade, saat);
  const rows = await getYearlyPlanRows(createAnonClient(), grade, subject, 'anadolu', planVariant);
  if (!rows.length) notFound();

  const hasHourVariants = subject === 'Coğrafya' && (grade === 11 || grade === 12);
  const extraSchoolLabel = subject === 'Coğrafya' ? 'Sosyal Bilimler Lisesi' : 'Fen Lisesi';

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-default">{grade}. Sınıf {subject} Yıllık Planı</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Ortak plan · {extraSchoolLabel} ek önerileri yalnızca ilgili okul türü sayfasında gösterilir.
          </p>
        </div>
        {hasHourVariants && (
          <div className="inline-flex rounded-xl border border-default bg-surface p-1">
            <Link
              href={`/yillik-plan/${subjectSlug}/${grade}-sinif?saat=2`}
              className={`rounded-lg px-3 py-1.5 text-sm font-bold transition ${planVariant === '2_saat' ? 'bg-indigo-600 text-white' : 'text-muted-foreground hover:text-default'}`}
            >
              2 Saat
            </Link>
            <Link
              href={`/yillik-plan/${subjectSlug}/${grade}-sinif?saat=4`}
              className={`rounded-lg px-3 py-1.5 text-sm font-bold transition ${planVariant === '4_saat' ? 'bg-indigo-600 text-white' : 'text-muted-foreground hover:text-default'}`}
            >
              4 Saat
            </Link>
          </div>
        )}
      </div>
      <div className="mt-6 grid gap-4">
        {rows.map((row) => (
          <article key={`${row.week_no}-${row.row_type}-${row.month}-${row.plan_variant}`} className="rounded-2xl border border-default bg-surface p-4">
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
