import { cache } from 'react';
import Link from "@/app/src/components/AppLink";
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { createAnonClient } from '@/utils/supabase/server-anon';
import { parseGradeSegment } from '@/app/src/lib/routeParsing';
import { getQuestionCountsByLessonGrade } from '@/app/src/lib/questionCounts';
import { getGradeColor, getGradeDescription, getGradeIcon } from '../src/lib/homeMapping';
import { Grade, Lesson } from '../src/models/homeTypes';
import type { GradeLink } from '../src/components/home/LessonSelector';
import r from '../src/components/robotic/robotic.module.css';
import { HideForAuthenticated } from '@/app/src/components/yazili/YaziliTeacherSection';
import GradePageClient from './GradePageClient';

// Bu sayfa taslak/admin önizlemesi göstermiyor (o iş /ders?... + admin paneli üzerinden
// yapılıyor) — tamamen public içerik, bu yüzden ISR ile cache'lenebiliyor. Konu
// sayfasındaki gibi generateStaticParams olmadan bu projede revalidate sessizce
// çalışmıyor (bkz. [topicSlug]/page.tsx'teki not).
// Firebase App Hosting (Cloud Run) üzerinde gereksiz SSR/DB yükünü önlemek için içerik/soru
// değişince ilgili sayfa anında yenilenir (bkz. app/src/lib/topicPageRevalidation.ts); bu süre
// yalnızca tarihe bağlı bilgiler (ör. müfredat haftası) için fallback üst sınırıdır. Segment config
// literal olmak zorunda; tüm sayfalar pazartesi 03:00 TR'de (yeni müfredat haftası) toplu
// yenilenir — bkz. app/src/lib/scheduledCacheRefresh.ts.
export const revalidate = false;

interface Params {
  gradeSlug: string;
}

export async function generateStaticParams(): Promise<Params[]> {
  return [];
}

type GradeRow = { id: number; name: string; order_no: number; slug: string | null };
type LessonGradeRow = { lesson_id: number; is_active: boolean };
type LessonRow = {
  id: number;
  name: string;
  icon: string | null;
  description: string | null;
  slug: string | null;
  order_no: number | null;
  school_types: string[] | null;
};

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

const getGradePageData = cache(async function getGradePageData(gradeSlug: string): Promise<{ grade: Grade | null; lessons: Lesson[] }> {
  const supabase = createAnonClient();
  const decodedGradeSlug = decodeURIComponent(gradeSlug || '').trim();

  const { data: gradeBySlug } = await supabase
    .from('grades')
    .select('id, name, order_no, slug')
    .eq('slug', decodedGradeSlug)
    .maybeSingle();

  let gradeData = gradeBySlug as GradeRow | null;

  if (!gradeData) {
    const gradeOrderNo = parseGradeSegment(decodedGradeSlug);
    const gradeId = Number(decodedGradeSlug);
    const gradeQueryValue = gradeOrderNo ?? (Number.isFinite(gradeId) ? gradeId : null);

    if (gradeQueryValue) {
      const { data: gradeByFallback } = await supabase
        .from('grades')
        .select('id, name, order_no, slug')
        .eq(gradeOrderNo ? 'order_no' : 'id', gradeQueryValue)
        .maybeSingle();
      gradeData = gradeByFallback as GradeRow | null;
    }
  }

  if (!gradeData) {
    return { grade: null, lessons: [] };
  }

  const grade: Grade = {
    id: String(gradeData.id),
    level: gradeData.order_no,
    name: gradeData.name,
    slug: gradeData.slug || `${gradeData.order_no}-sinif`,
    description: getGradeDescription(gradeData.order_no),
    icon: getGradeIcon(gradeData.order_no),
    color: getGradeColor(gradeData.order_no),
  };

  const { data: lessonGrades } = await supabase.from('lesson_grades').select('lesson_id, is_active').eq('grade_id', gradeData.id);

  const lessonGradeRows = (lessonGrades as LessonGradeRow[] | null) || [];
  const ids = lessonGradeRows.filter((row) => row.is_active).map((x) => x.lesson_id);

  if (!ids.length) {
    return { grade, lessons: [] };
  }

  const unitRowsQuery = supabase
    .from('units')
    .select('lesson_id')
    .eq('grade_id', gradeData.id)
    .in('lesson_id', ids)
    .eq('is_active', true);

  const [questionCountByLesson, { data: lessonRows }, { data: unitRows }] = await Promise.all([
    getQuestionCountsByLessonGrade(supabase, ids.map((lessonId) => ({ lessonId, gradeId: gradeData.id })), { activeOnly: true, excludeClassical: true }),
    supabase
      .from('lessons')
      .select('id, name, icon, description, slug, order_no, school_types')
      .in('id', ids)
      .eq('is_active', true)
      .order('order_no'),
    unitRowsQuery,
  ]);

  const unitCountByLesson = new Map<number, number>();
  for (const u of (unitRows as { lesson_id: number }[] | null) || []) {
    unitCountByLesson.set(u.lesson_id, (unitCountByLesson.get(u.lesson_id) ?? 0) + 1);
  }

  const lessons: Lesson[] = ((lessonRows as LessonRow[] | null) || []).map((lesson) => ({
    id: String(lesson.id),
    gradeId: grade.id,
    name: lesson.name,
    description: lesson.description || '',
    icon: lesson.icon || '📘',
    color: getLessonColor(lesson.order_no ?? 0),
    unitCount: unitCountByLesson.get(lesson.id) ?? 0,
    questionCount: questionCountByLesson.get(`${lesson.id}:${gradeData.id}`) ?? 0,
    slug: lesson.slug,
    schoolTypes: lesson.school_types ?? null,
  }));

  return { grade, lessons };
});

// Başlıktaki sınıf sekmeleri için yayındaki sınıflar (anasayfadaki listeyle aynı: is_active).
const getActiveGradeLinks = cache(async function getActiveGradeLinks(): Promise<GradeLink[]> {
  const { data } = await createAnonClient().from('grades').select('order_no, slug').eq('is_active', true).order('order_no');
  return ((data as { order_no: number; slug: string | null }[] | null) || []).map((g) => ({ level: g.order_no, slug: g.slug || `${g.order_no}-sinif` }));
});

const GRADE_STUDY_FOCUS: Record<number, string> = {
  5: '5. sınıf, ilkokuldan ortaokula geçiş yılıdır ve tüm ortaokul derslerinin temel kavramları bu dönemde atılır. Konuları işlendiği hafta kısa özetlerle tekrar etmek ve her konu sonunda pekiştirme testi çözmek, sonraki sınıflarda oluşabilecek bilgi boşluklarını en baştan önler.',
  6: '6. sınıfta derslerdeki kavram sayısı artar ve öğrencilerin neden-sonuç ilişkisi kurması, tablo/grafik okuması ve problem çözme hızını geliştirmesi beklenir. Ünite bazlı düzenli konu tekrarı ve cevap anahtarlı sorularla pratik yapmak yazılı başarısını doğrudan yükseltir.',
  7: '7. sınıf, ortaokul müfredatının derinleştiği ve bir sonraki yıl yapılacak sınavlara güçlü bir zemin oluşturduğu kritik bir basamaktır. Kazanım sırasına göre ilerlemek, yanlış yapılan soruları açıklamasından inceleyerek öğrenmek kalıcı başarı sağlar.',
  8: '8. sınıf, ortaokul kazanımlarının bütünleştirildiği ve LGS hazırlığının yoğunlaştığı yıldır. Konu anlatımıyla temel bilgiyi sağlamlaştırıp yeni nesil ve kazanım odaklı sorularla düzenli tekrar yapmak önem taşır.',
  9: '9. sınıf, lise eğitimine ve Türkiye Yüzyılı Maarif Modeli (TYMM) öğretim programına geçiş yılıdır. Derslerin kavramsal derinliği arttığı için konuları yazılı haftasına bırakmadan haftalık planla düzenli takip etmek büyük avantaj sağlar.',
};

function joinTurkish(items: string[]): string {
  if (items.length <= 1) return items[0] ?? '';
  return `${items.slice(0, -1).join(', ')} ve ${items[items.length - 1]}`;
}

export default async function GradePage({ params }: { params: Promise<Params> }) {
  const { gradeSlug } = await params;
  const [{ grade, lessons }, gradeLinks] = await Promise.all([getGradePageData(gradeSlug), getActiveGradeLinks()]);
  if (!grade) notFound();

  const totalUnits = lessons.reduce((sum, l) => sum + (l.unitCount || 0), 0);
  const totalQuestions = lessons.reduce((sum, l) => sum + (l.questionCount || 0), 0);
  const lessonNamesText = joinTurkish(lessons.map((l) => l.name));
  const focusNote =
    GRADE_STUDY_FOCUS[grade.level] ??
    `${grade.name} derslerinde düzenli haftalık tekrar, kazanım odaklı konu anlatımları ve açıklamalı soru çözümüyle okul başarısını kalıcı hâle getirebilirsiniz.`;

  return (
    <GradePageClient gradeSlug={gradeSlug} initialGrade={grade} initialLessons={lessons} gradeLinks={gradeLinks}>
      {lessons.length > 0 && (
        <HideForAuthenticated>
          <div className="mx-auto mt-8 max-w-6xl px-4 sm:mt-10 sm:px-6 2xl:max-w-[1440px]">
          <section aria-labelledby="sinif-rehberi" className={`rounded-[22px] p-5 sm:p-7 ${r.panel}`}>
            <p className={r.label}>{grade.name} müfredat ve çalışma rehberi</p>
            <h2 id="sinif-rehberi" className={`mt-1 text-lg font-bold text-default sm:text-xl ${r.display}`}>
              {grade.name} Konu Anlatımları ve Soru Bankası Nasıl Kullanılır?
            </h2>
            <p className="mt-2.5 max-w-[78ch] text-sm leading-relaxed text-muted-foreground">
              {grade.name} sayfasında güncel MEB öğretim programına göre hazırlanmış{' '}
              <strong>{lessonNamesText}</strong> dersleri yer alır. Toplam{' '}
              <strong>{totalUnits} ünite</strong> ve{' '}
              <strong>{totalQuestions.toLocaleString('tr-TR')} açıklamalı soru</strong> ile okulda işlenen konuları
              aynı hafta tekrar edebilir, ünite ve yazılı öncesi eksiklerinizi görebilirsiniz.
            </p>
            <p className="mt-2.5 max-w-[78ch] text-sm leading-relaxed text-muted-foreground">{focusNote}</p>

            <div className={`mt-5 grid grid-cols-1 gap-3 border-t pt-5 sm:grid-cols-3 ${r.divider}`}>
              <div className={`rounded-2xl p-4 ${r.item}`}>
                <h3 className="text-sm font-bold text-default">Ücretsiz ve Üyeliksiz Erişim</h3>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  Tüm {grade.name} konu anlatımlarını ve cevap anahtarlı soru bankasını üye olmadan inceleyebilir,
                  ücretsiz hesapla ilerlemenizi kaydedebilirsiniz.
                </p>
              </div>
              <div className={`rounded-2xl p-4 ${r.item}`}>
                <h3 className="text-sm font-bold text-default">Haftalık Müfredat Uyumu</h3>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  Ünite ve konular resmî öğretim programlarına göre sıralanır. Hangi hafta hangi konuda olduğunuzu{' '}
                  <Link href="/yillik-plan" className={`font-semibold underline underline-offset-2 ${r.accent}`}>
                    yıllık plan
                  </Link>{' '}
                  sayfasından takip edebilirsiniz.
                </p>
              </div>
              <div className={`rounded-2xl p-4 ${r.item}`}>
                <h3 className="text-sm font-bold text-default">Soru Bankası ve Yazılılar</h3>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  Konu anlatımından hemen sonra{' '}
                  <Link
                    href={`/soru-bankasi/${grade.slug}`}
                    className={`font-semibold underline underline-offset-2 ${r.accent}`}
                  >
                    {grade.name} soru bankası
                  </Link>{' '}
                  ve{' '}
                  <Link href="/yazili-sorulari" className={`font-semibold underline underline-offset-2 ${r.accent}`}>
                    yazılı soruları
                  </Link>{' '}
                  ile bilginizi test edebilirsiniz.
                </p>
              </div>
            </div>
          </section>
          </div>
        </HideForAuthenticated>
      )}
    </GradePageClient>
  );
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { gradeSlug } = await params;
  const { grade, lessons } = await getGradePageData(gradeSlug);

  if (!grade) {
    return { title: 'Sınıf Bulunamadı' };
  }

  const lessonNames = lessons.map((l) => l.name).join(', ');
  const title = `${grade.name} Konu Anlatımı ve Online Testler`;
  const description = lessonNames
    ? `${grade.name} için ${lessonNames} derslerinde haftalık müfredata uygun konu anlatımları ve interaktif testler.`
    : `${grade.name} için MEB müfredatına uygun konu anlatımları ve interaktif testler.`;
  const canonicalPath = `/${grade.slug}`;

  return {
    title,
    description,
    alternates: { canonical: canonicalPath },
    openGraph: { title, description, url: canonicalPath },
  };
}
