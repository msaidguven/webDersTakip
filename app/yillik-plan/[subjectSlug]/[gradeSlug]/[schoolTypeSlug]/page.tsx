import type { Metadata } from 'next';
import Link from "@/app/src/components/AppLink";
import { notFound } from 'next/navigation';
import { createAnonClient } from '@/utils/supabase/server-anon';
import {
  getYearlyPlanRows,
  resolvePlanVariant,
  SCHOOL_TYPE_LABELS,
  schoolTypeAvailable,
  YEARLY_PLAN_SUBJECTS,
  type SchoolType,
} from '@/app/src/lib/yearlyPlanSchoolType';

export const revalidate = false;

export async function generateStaticParams() {
  return [];
}

const SCHOOL_SLUGS: Record<string, SchoolType> = {
  'anadolu-lisesi': 'anadolu',
  'fen-lisesi': 'fen',
  'sosyal-bilimler-lisesi': 'sosyal_bilimler',
};

export async function generateMetadata(
  { params }: { params: Promise<{ subjectSlug: string; gradeSlug: string; schoolTypeSlug: string }> },
): Promise<Metadata> {
  const { subjectSlug, gradeSlug, schoolTypeSlug } = await params;
  const subject = YEARLY_PLAN_SUBJECTS[subjectSlug];
  const grade = Number(gradeSlug.match(/^(\d+)-sinif$/)?.[1]);
  const schoolType = SCHOOL_SLUGS[schoolTypeSlug];
  if (!subject || ![9, 10, 11, 12].includes(grade) || !schoolType) return {};
  if (!schoolTypeAvailable(grade, schoolType, subject)) {
    return { robots: { index: false, follow: true } };
  }

  const canonical = subjectSlug === 'fizik' && grade <= 11
    ? `/yillik-plan/${subjectSlug}/${grade}-sinif`
    : `/yillik-plan/${subjectSlug}/${grade}-sinif/${schoolTypeSlug}`;
  return {
    title: `${grade}. Sınıf ${subject} Yıllık Planı - ${SCHOOL_TYPE_LABELS[schoolType]}`,
    description: `${grade}. sınıf ${subject} dersinin ${SCHOOL_TYPE_LABELS[schoolType]} çerçeve yıllık planı.`,
    alternates: { canonical },
  };
}

export default async function SchoolTypeYearlyPlanPage(
  {
    params,
    searchParams,
  }: {
    params: Promise<{ subjectSlug: string; gradeSlug: string; schoolTypeSlug: string }>;
    searchParams: Promise<{ saat?: string }>;
  },
) {
  const { subjectSlug, gradeSlug, schoolTypeSlug } = await params;
  const { saat } = await searchParams;
  const subject = YEARLY_PLAN_SUBJECTS[subjectSlug];
  const grade = Number(gradeSlug.match(/^(\d+)-sinif$/)?.[1]);
  const schoolType = SCHOOL_SLUGS[schoolTypeSlug];
  if (!subject || ![9, 10, 11, 12].includes(grade) || !schoolType) notFound();
  if (!schoolTypeAvailable(grade, schoolType, subject)) {
    return (
      <main className="mx-auto w-full max-w-3xl px-4 py-12">
        <h1 className="text-2xl font-black text-default">{grade}. Sınıf {subject} Yıllık Planı</h1>
        <p className="mt-3 rounded-2xl border border-default bg-surface p-5 text-sm text-muted-foreground">
          {SCHOOL_TYPE_LABELS[schoolType]} için bu sınıfta yıllık plan bulunmamaktadır.
        </p>
      </main>
    );
  }

  const planVariant = resolvePlanVariant(subject, grade, saat);
  const rows = await getYearlyPlanRows(createAnonClient(), grade, subject, schoolType, planVariant);
  if (!rows.length) notFound();

  const hasHourVariants = subject === 'Coğrafya' && (grade === 11 || grade === 12);

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-default">{grade}. Sınıf {subject} Yıllık Planı</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            {SCHOOL_TYPE_LABELS[schoolType]} seçildi
            {hasHourVariants ? ` · ${planVariant === '4_saat' ? '4 Saat' : '2 Saat'}` : ''}.
          </p>
        </div>
        {hasHourVariants && (
          <div className="inline-flex rounded-xl border border-default bg-surface p-1">
            <Link
              href={`/yillik-plan/${subjectSlug}/${grade}-sinif/${schoolTypeSlug}?saat=2`}
              className={`rounded-lg px-3 py-1.5 text-sm font-bold transition ${planVariant === '2_saat' ? 'bg-indigo-600 text-white' : 'text-muted-foreground hover:text-default'}`}
            >
              2 Saat
            </Link>
            <Link
              href={`/yillik-plan/${subjectSlug}/${grade}-sinif/${schoolTypeSlug}?saat=4`}
              className={`rounded-lg px-3 py-1.5 text-sm font-bold transition ${planVariant === '4_saat' ? 'bg-indigo-600 text-white' : 'text-muted-foreground hover:text-default'}`}
            >
              4 Saat
            </Link>
          </div>
        )}
      </div>
      <div className="mt-6 grid gap-4">
        {rows.map((row) => (
          <article key={`${row.week_no}-${row.row_type}-${row.month}-${row.school_type ?? 'common'}-${row.plan_variant}`} className="rounded-2xl border border-default bg-surface p-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-bold text-default">{row.week_no}. Hafta · {row.topic || row.unit || row.row_type}</h2>
              {row.hours && <span className="text-sm font-semibold text-muted-foreground">{row.hours_total ? `${row.hours} (toplam ${row.hours_total})` : row.hours} saat</span>}
            </div>
            {row.unit && <p className="mt-2 text-sm text-muted-foreground">Ünite/Tema: {row.unit}</p>}
            {row.outcomes && <p className="mt-2 whitespace-pre-line text-sm leading-relaxed">{row.outcomes}</p>}
            {row.process_components && <p className="mt-2 whitespace-pre-line text-sm leading-relaxed">{row.process_components}</p>}
            {(schoolType === 'fen' || schoolType === 'sosyal_bilimler') && row.extra_activities && (
              <aside className="mt-3 rounded-xl border border-indigo-200 bg-indigo-50 p-3 text-sm text-indigo-950 dark:border-indigo-800 dark:bg-indigo-950/30 dark:text-indigo-100">
                <strong>{SCHOOL_TYPE_LABELS[schoolType]} ek önerileri:</strong>
                <p className="mt-1 whitespace-pre-line">{row.extra_activities}</p>
              </aside>
            )}
          </article>
        ))}
      </div>
    </main>
  );
}
