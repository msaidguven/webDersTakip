// app/[gradeSlug]/[lessonSlug]/page.tsx
// Bu dosya, mevcut page.tsx'in YERİNİ ALIR. Eski page.tsx içeriği
// app/[gradeSlug]/[lessonSlug]/icerik/page.tsx dosyasına taşındı.

import { cache } from 'react';
import Link from "@/app/src/components/AppLink";
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { createAnonClient } from '@/utils/supabase/server-anon';
import { parseGradeSegment, getCurrentCurriculumWeek } from '@/app/src/lib/routeParsing';
import { getGradeIcon } from '@/app/src/lib/homeMapping';
import { getCurriculumCalendar } from '@/app/src/lib/curriculumCalendar';
import { getQuestionCountsByTopicId } from '@/app/src/lib/questionCounts';
import { fetchLearningOutcomeModules, fetchTopicWeekSpans, type LearningOutcomeModule, type WeekRange } from '@/app/src/lib/kazanimPlan';
import { SoruBankasiAbout, joinTr } from '@/app/src/components/SoruBankasiHeader';
import r from '@/app/src/components/robotic/robotic.module.css';
import MufredatOverviewClient, { Unit } from '../../ders/Mufredatoverviewclient';
import { usesNewCurriculum } from '@/app/src/lib/curriculumModel';

// Bu sayfa taslak/admin önizlemesi göstermiyor (o iş /ders?... + admin paneli üzerinden
// yapılıyor) — tamamen public içerik, bu yüzden ISR ile cache'lenebiliyor. ?hafta= sorgu
// parametresi artık SUNUCUDA okunmuyor (searchParams okumak Next'i sayfayı dinamik render
// etmeye zorlardı) — MufredatOverviewClient zaten client-side useSearchParams() kullanıyor,
// "hafta" override'ı oraya taşındı (bkz. Mufredatoverviewclient.tsx).
// Firebase App Hosting (Cloud Run) üzerinde gereksiz SSR/DB yükünü önlemek için içerik/soru
// değişince ilgili sayfa anında yenilenir (bkz. app/src/lib/topicPageRevalidation.ts); bu süre
// yalnızca tarihe bağlı bilgiler (ör. müfredat haftası) için fallback üst sınırıdır. Segment config
// literal olmak zorunda; tüm sayfalar pazartesi 03:00 TR'de (yeni müfredat haftası) toplu
// yenilenir — bkz. app/src/lib/scheduledCacheRefresh.ts.
export const revalidate = false;

interface Params {
  gradeSlug: string;
  lessonSlug: string;
}

interface PageProps {
  params: Promise<Params>;
}

export async function generateStaticParams(): Promise<Params[]> {
  return [];
}

type UnitRow = {
  id: number;
  title: string;
  slug: string | null;
  order_no: number;
  start_week: number | null;
  end_week: number | null;
  is_active: boolean;
};
type TopicRow = { id: number; unit_id: number; title: string; slug: string | null; order_no: number; unit_section_id: number | null };
type UnitSectionRow = { id: number; title: string; order_no: number };
type GradeRow = { id: number; name: string; order_no: number; slug: string | null };
type LessonRow = { id: number; name: string; slug: string | null; icon: string | null };
type LessonGradeRow = { lesson_id: number };
type GradeLessonOption = { id: number; name: string; slug: string | null; icon: string | null };

const getMufredatOverviewData = cache(async function getMufredatOverviewData(gradeSlug: string, lessonSlug: string) {
  const supabase = createAnonClient();

  const decodedGradeSlug = decodeURIComponent(gradeSlug || '').trim();
  const decodedLessonSlug = decodeURIComponent(lessonSlug || '').trim();

  let grade: GradeRow | null = null;
  let lesson: LessonRow | null = null;

  const { data: gradeBySlug } = await supabase
    .from('grades')
    .select('id, name, order_no, slug')
    .eq('slug', decodedGradeSlug)
    .maybeSingle();
  grade = gradeBySlug as GradeRow | null;

  if (!grade) {
    const gradeOrderNo = parseGradeSegment(decodedGradeSlug);
    const gradeId = Number(decodedGradeSlug);
    const gradeQueryValue = gradeOrderNo ?? (Number.isFinite(gradeId) ? gradeId : null);

    if (gradeQueryValue) {
      const { data: gradeByFallback } = await supabase
        .from('grades')
        .select('id, name, order_no, slug')
        .eq(gradeOrderNo ? 'order_no' : 'id', gradeQueryValue)
        .maybeSingle();
      grade = gradeByFallback as GradeRow | null;
    }
  }

  const { data: lessonBySlug } = await supabase
    .from('lessons')
    .select('id, name, slug, icon')
    .eq('slug', decodedLessonSlug)
    .eq('is_active', true)
    .maybeSingle();
  lesson = lessonBySlug as LessonRow | null;

  if (!lesson) {
    const lessonId = Number(decodedLessonSlug);
    if (Number.isFinite(lessonId)) {
      const { data: lessonById } = await supabase
        .from('lessons')
        .select('id, name, slug, icon')
        .eq('id', lessonId)
        .eq('is_active', true)
        .maybeSingle();
      lesson = lessonById as LessonRow | null;
    }
  }

  if (!grade || !lesson) {
    return null;
  }

  const gId = grade.id;
  const lId = lesson.id;

  const { data: lessonGradeData } = await supabase
    .from('lesson_grades')
    .select('is_active')
    .eq('lesson_id', lId)
    .eq('grade_id', gId)
    .maybeSingle();

  if ((lessonGradeData as { is_active: boolean } | null)?.is_active !== true) {
    return null;
  }

  const unitsQuery = supabase
    .from('units')
    .select('id, title, slug, order_no, start_week, end_week, is_active')
    .eq('lesson_id', lId)
    .eq('grade_id', gId)
    .eq('is_active', true)
    .order('order_no', { ascending: true });
  const { data: unitsData } = await unitsQuery;

  const units = (unitsData as UnitRow[] | null) || [];

  const totalWeeks = (() => {
    const maxFromUnits = units.reduce((max, u) => Math.max(max, u.end_week ?? u.start_week ?? 0), 0);
    return Math.max(1, Math.min(52, maxFromUnits || 30));
  })();

  // Her ünite için konu listesi (sayı etiketi + doğrudan görünen liste). heroImageUrl
  // (kullanıcının 2026-09-06 isteği: "bu sayfalara da küçük resimler eklenebilir mi") —
  // ünite tanıtım sayfasındaki/soru bankasındaki AYNI topic_contents.hero_image_url.
  const unitIds = units.map((u) => u.id);
  let topicsByUnit: Record<
    number,
    { id: number; loId?: number; title: string; slug: string | null; sectionAnchor?: string | null; order_no: number; sectionId: number | null; sectionTitle: string | null; sectionOrder: number | null; questionCount: number; hasContent: boolean; heroImageUrl: string | null; weekSpan: WeekRange | null }[]
  > = {};
  const unitQuestionCounts = new Map<number, number>();
  if (unitIds.length > 0) {
    const { data: topicsData } = await supabase
      .from('topics')
      .select('id, unit_id, title, slug, order_no, unit_section_id')
      .in('unit_id', unitIds)
      .eq('is_active', true)
      .order('order_no', { ascending: true });

    const topicRows = (topicsData as TopicRow[] | null) || [];
    const topicIds = topicRows.map((t) => t.id);
    const sectionIds = [...new Set(topicRows.map((t) => t.unit_section_id).filter((id): id is number => id != null))];
    const { data: sectionRows } = sectionIds.length
      ? await supabase.from('unit_sections').select('id, title, order_no').in('id', sectionIds)
      : { data: [] as UnitSectionRow[] };
    const sectionById = new Map(
      ((sectionRows as UnitSectionRow[] | null) || []).map((section) => [section.id, section])
    );
    // Konu öğretim haftası (İlerlemem ders raporundaki etiketle aynı kaynak). Yalnız etiket: sorgu
    // hata verirse sayfa etiketsiz üretilir.
    const [questionCountsByTopic, { data: contentRows }, weekSpans, loModulesByTopic] = await Promise.all([
      getQuestionCountsByTopicId(supabase, topicIds, { activeOnly: true, excludeClassical: true }),
      topicIds.length
        ? supabase.from('topic_contents').select('topic_id, hero_image_url').in('topic_id', topicIds).eq('is_published', true)
        : Promise.resolve({ data: [] as { topic_id: number; hero_image_url: string | null }[] }),
      fetchTopicWeekSpans(supabase, topicIds).catch((): Record<number, WeekRange | null> => ({})),
      fetchLearningOutcomeModules(supabase, topicIds).catch((): Record<number, LearningOutcomeModule[]> => ({})),
    ]);
    const contentByTopicId = new Map(
      ((contentRows as { topic_id: number; hero_image_url: string | null }[] | null) || []).map((r) => [r.topic_id, r.hero_image_url])
    );

    topicsByUnit = topicRows.reduce(
      (acc, t) => {
        if (!acc[t.unit_id]) acc[t.unit_id] = [];
        const qCount = questionCountsByTopic.get(t.id) ?? 0;
        unitQuestionCounts.set(t.unit_id, (unitQuestionCounts.get(t.unit_id) ?? 0) + qCount);
        const hasContent = contentByTopicId.has(t.id);
        const heroImageUrl = contentByTopicId.get(t.id) ?? null;
        const modules = loModulesByTopic[t.id];
        if (modules?.length) {
          for (const mod of modules) {
            acc[t.unit_id].push({
              id: t.id,
              loId: mod.id,
              title: mod.title,
              slug: t.slug,
              sectionAnchor: mod.sectionAnchor,
              order_no: t.order_no,
              sectionId: t.unit_section_id,
              sectionTitle: t.unit_section_id == null ? null : sectionById.get(t.unit_section_id)?.title ?? null,
              sectionOrder: t.unit_section_id == null ? null : sectionById.get(t.unit_section_id)?.order_no ?? null,
              questionCount: qCount,
              hasContent,
              heroImageUrl,
              weekSpan: mod.weekSpan ?? weekSpans[t.id] ?? null,
            });
          }
        } else {
          acc[t.unit_id].push({
            id: t.id,
            title: t.title,
            slug: t.slug,
            order_no: t.order_no,
            sectionId: t.unit_section_id,
            sectionTitle: t.unit_section_id == null ? null : sectionById.get(t.unit_section_id)?.title ?? null,
            sectionOrder: t.unit_section_id == null ? null : sectionById.get(t.unit_section_id)?.order_no ?? null,
            questionCount: qCount,
            hasContent,
            heroImageUrl,
            weekSpan: weekSpans[t.id] ?? null,
          });
        }
        return acc;
      },
      {} as Record<
        number,
        { id: number; loId?: number; title: string; slug: string | null; sectionAnchor?: string | null; order_no: number; sectionId: number | null; sectionTitle: string | null; sectionOrder: number | null; questionCount: number; hasContent: boolean; heroImageUrl: string | null; weekSpan: WeekRange | null }[]
      >
    );
  }

  const unitsWithTopicCount: Unit[] = units.map((u) => ({
    ...u,
    topicCount: topicsByUnit[u.id]?.length ?? null,
    topics: topicsByUnit[u.id] ?? [],
    questionCount: unitQuestionCounts.get(u.id) ?? 0,
  }));

  // Sınıf değiştirme dropdown'u — TÜM aktif sınıflar HER ZAMAN listelenir, hiçbiri
  // gizlenmez (kullanıcının 2026-09-05 kesin isteği). Daha önce burada dersin o sınıfta
  // aktif olup olmadığına göre sınıfı gizleyen iki versiyon denendi, ikisi de veri
  // seyrekliği/güvenilirliği yüzünden gerçek sınıfları kaybettirdi. Doğru çözüm sınıfı
  // gizlemek değil: seçilen sınıfta BU ders yoksa link doğrudan aynı ders slug'ına değil,
  // o sınıfta GERÇEKTEN var olan bir derse gider (varsa aynı ders, yoksa o sınıfın ilk
  // dersi) — böylece hiçbir zaman "Ders bulunamadı" ölü ucuna düşülmez.
  const { data: allGradesData } = await supabase
    .from('grades')
    .select('id, name, slug, order_no')
    .eq('is_active', true)
    .order('order_no', { ascending: true });
  const activeGradeRows = (allGradesData as { id: number; name: string; slug: string | null; order_no: number }[] | null) || [];
  const activeGradeIds = activeGradeRows.map((g) => g.id);

  const { data: gradeLessonRows } = activeGradeIds.length
    ? await supabase
        .from('lesson_grades')
        .select('grade_id, lesson_id, lessons(slug, name, is_active)')
        .in('grade_id', activeGradeIds)
        .eq('is_active', true)
    : { data: [] as { grade_id: number; lesson_id: number; lessons: { slug: string | null; name: string; is_active: boolean } | { slug: string | null; name: string; is_active: boolean }[] | null }[] };

  type GradeLessonRow = { grade_id: number; lesson_id: number; lessons: { slug: string | null; name: string; is_active: boolean } | { slug: string | null; name: string; is_active: boolean }[] | null };
  const lessonsByGrade = new Map<number, { lessonId: number; slug: string | null; name: string }[]>();
  for (const row of ((gradeLessonRows as GradeLessonRow[] | null) || [])) {
    const lessonRow = Array.isArray(row.lessons) ? row.lessons[0] : row.lessons;
    if (!lessonRow || lessonRow.is_active === false || !lessonRow.slug) continue;
    const list = lessonsByGrade.get(row.grade_id) || [];
    list.push({ lessonId: row.lesson_id, slug: lessonRow.slug, name: lessonRow.name });
    lessonsByGrade.set(row.grade_id, list);
  }
  for (const list of lessonsByGrade.values()) list.sort((a, b) => a.name.localeCompare(b.name, 'tr'));

  const allGrades = activeGradeRows.map((g) => {
    const gradeLessonList = lessonsByGrade.get(g.id) || [];
    const sameLesson = gradeLessonList.find((l) => l.lessonId === lId);
    const targetLessonSlug = sameLesson?.slug ?? gradeLessonList[0]?.slug ?? null;
    return {
      id: g.id,
      name: g.name,
      slug: g.slug,
      icon: getGradeIcon(g.order_no),
      lessonSlug: targetLessonSlug,
    };
  });

  // Aynı sınıftaki diğer dersler (hızlı ders değiştirme menüsü için)
  const siblingLessonGradesQuery = supabase
    .from('lesson_grades')
    .select('lesson_id')
    .eq('grade_id', gId)
    .eq('is_active', true);
  const { data: lessonGradesData } = await siblingLessonGradesQuery;

  const siblingLessonIds = ((lessonGradesData as LessonGradeRow[] | null) || []).map((lg) => lg.lesson_id);
  let gradeLessons: GradeLessonOption[] = [];
  if (siblingLessonIds.length) {
    const { data: siblingLessonsData } = await supabase
      .from('lessons')
      .select('id, name, slug, icon, order_no')
      .in('id', siblingLessonIds)
      .eq('is_active', true)
      .order('order_no', { ascending: true });
    gradeLessons = ((siblingLessonsData as (LessonRow & { order_no: number | null })[] | null) || []).map((l) => ({
      id: l.id,
      name: l.name,
      slug: l.slug,
      icon: l.icon,
    }));
  }

  return {
    gradeId: gId.toString(),
    lessonId: lId.toString(),
    gradeName: grade.name,
    lessonName: lesson.name,
    lessonIcon: lesson.icon,
    gradeSlug: grade.slug,
    lessonSlug: lesson.slug,
    units: unitsWithTopicCount,
    totalWeeks,
    ...(await getCurriculumCalendar(supabase)),
    gradeLessons,
    allGrades,
  };
});

export default async function LessonOverviewPage({ params }: PageProps) {
  const { gradeSlug, lessonSlug } = await params;

  const data = await getMufredatOverviewData(gradeSlug, lessonSlug);

  if (!data) {
    notFound();
  }

  // ?hafta= artık burada değil, client'ta (useSearchParams ile) okunuyor — bkz. dosya
  // başındaki not. Burada sadece o parametre YOKSA kullanılacak varsayılanı hesaplıyoruz.
  const hafta = getCurrentCurriculumWeek(data.totalWeeks, data.termStartDate, data.breaks);
  const totalTopics = data.units.reduce((sum, u) => sum + (u.topics?.length ?? 0), 0);
  const totalQuestions = data.units.reduce((sum, u) => sum + (u.questionCount ?? 0), 0);
  const unitListText = joinTr(data.units.map((u) => u.title));
  const isNewCurriculum = usesNewCurriculum(data.gradeSlug || data.gradeName);
  const curriculumPhrase = isNewCurriculum
    ? 'Türkiye Yüzyılı Maarif Modeli (TYMM)'
    : 'MEB öğretim programı';
  const aboutText = data.units.length
    ? `${data.gradeName} ${data.lessonName} müfredatı ${data.units.length} ünite ve ${totalTopics} konudan oluşur: ${unitListText}. ` +
      `Her konunun ${curriculumPhrase} kazanımlarına uyumlu konu anlatımını okuyabilir` +
      `${totalQuestions > 0 ? ` ve ${totalQuestions.toLocaleString('tr-TR')} açıklamalı soruyla bilginizi pekiştirebilirsiniz.` : '.'}`
    : undefined;

  return (
    <MufredatOverviewClient
      gradeName={data.gradeName}
      lessonName={data.lessonName}
      lessonIcon={data.lessonIcon}
      gradeSlug={data.gradeSlug}
      lessonSlug={data.lessonSlug}
      gradeId={data.gradeId}
      lessonId={data.lessonId}
      units={data.units}
      currentWeek={hafta}
      totalWeeks={data.totalWeeks}
      gradeLessons={data.gradeLessons}
      allGrades={data.allGrades}
    >
      {aboutText && (
        <SoruBankasiAbout text={aboutText}>
          <p className="mt-3 max-w-[72ch] text-sm leading-relaxed text-muted-foreground">
            Üniteler okul takvimindeki işleniş haftalarına göre sıralanmıştır. Bir konuya başlamadan önce ilgili
            haftanın kazanımlarını gözden geçirmeniz, ardından alt başlıkları okuyup konu testini çözmeniz kalıcı
            öğrenmeyi hızlandırır.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {totalQuestions > 0 && data.gradeSlug && data.lessonSlug && (
              <Link
                href={`/soru-bankasi/${data.gradeSlug}/${data.lessonSlug}`}
                className={`inline-flex items-center rounded-xl px-3.5 py-2 text-xs font-bold ${r.btnGhost} ${r.btnText}`}
              >
                {data.lessonName} Soru Bankası
              </Link>
            )}
            <Link
              href="/yazili-sorulari"
              className={`inline-flex items-center rounded-xl px-3.5 py-2 text-xs font-bold ${r.btnGhost} ${r.btnText}`}
            >
              Yazılı Soruları
            </Link>
            <Link
              href="/yillik-plan"
              className={`inline-flex items-center rounded-xl px-3.5 py-2 text-xs font-bold ${r.btnGhost} ${r.btnText}`}
            >
              Haftalık Yıllık Plan
            </Link>
          </div>
        </SoruBankasiAbout>
      )}
    </MufredatOverviewClient>
  );
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { gradeSlug, lessonSlug } = await params;
  const data = await getMufredatOverviewData(gradeSlug, lessonSlug);

  if (!data) {
    return { title: 'Ders Bulunamadı' };
  }

  // Başlık/açıklamaya "Yeni Müfredat" ve TYMM ifadesi yalnızca yeni müfredata geçmiş
  // sınıflar için eklenir (8 ve 12. sınıflar henüz mevcut MEB öğretim programıyla işlenir).
  const isNewCurriculum = usesNewCurriculum(data.gradeSlug || data.gradeName);
  const unitTitles = data.units.map((u) => u.title).join(', ');
  const title = isNewCurriculum
    ? `${data.gradeName} ${data.lessonName} Yeni Müfredat Konuları ve Üniteler`
    : `${data.gradeName} ${data.lessonName} Konuları ve Üniteler`;
  const modelLabel = isNewCurriculum
    ? "Türkiye Yüzyılı Maarif Modeli'ne (TYMM)"
    : 'MEB öğretim programına';
  const description = unitTitles
    ? `${data.gradeName} ${data.lessonName} ${modelLabel} göre üniteler: ${unitTitles}. Konu anlatımları ve testlerle çalış.`
    : `${data.gradeName} ${data.lessonName} ${modelLabel} göre konu anlatımları ve testleri.`;
  const canonicalPath = `/${data.gradeSlug}/${data.lessonSlug}`;

  return {
    title,
    description,
    alternates: { canonical: canonicalPath },
    openGraph: { title, description, url: canonicalPath },
  };
}
