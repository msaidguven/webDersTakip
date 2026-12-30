// app/[gradeSlug]/[lessonSlug]/[unitSlug]/[topicSlug]/page.tsx
// Konu okuma sayfası — ünite ve konu, haftaya göre değil doğrudan slug'a göre bulunur.

import { cache, Suspense } from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { createAnonClient } from '@/utils/supabase/server-anon';
import { parseGradeSegment, getCurrentCurriculumWeek, getActiveCurriculumWeek } from '@/app/src/lib/routeParsing';
import { getQuestionCountsByTopicId } from '@/app/src/lib/questionCounts';
import { getLessonWeekData } from '@/app/src/lib/lessonWeekData';
import { getCurriculumCalendar } from '@/app/src/lib/curriculumCalendar';
import { fetchTopicOutcomeSchedule, type WeekRange } from '@/app/src/lib/kazanimPlan';
import { getTopicYaziliMeta } from '@/app/src/lib/yazili/publicData';
import { CACHE_TAG_TOPIC_PAGE, runCachedLookup, topicPageTag } from '@/app/src/lib/serverLookupCache';
import { SITE_URL, stripHtml } from '@/app/src/lib/site';
import DersClientV1 from '../../../../ders/v1/DersClientV1';
import DersHighlight from '../../../../ders/DersHighlight';
import ReadingProgressBar from '@/app/src/components/ReadingProgressBar';

// Bu sayfa taslak/admin önizlemesi göstermiyor (o iş admin paneli /admin/konu-icerik
// üzerinden yapılıyor) — yani her zaman herkese aynı, tamamen public içerik döner. Bu
// sayede ISR ile cache'lenebiliyor: saatlik fallback + admin bir konuyu düzenlediğinde
// ilgili sayfanın anında güncellenmesi için revalidateTopicPage/revalidateUnitPages
// (bkz. app/src/lib/topicPageRevalidation.ts) admin kayıt endpoint'lerinden çağrılıyor.
// Firebase App Hosting (Cloud Run) üzerinde gereksiz SSR/DB yükünü önlemek için içerik/soru
// değişince ilgili sayfa anında yenilenir (bkz. app/src/lib/topicPageRevalidation.ts); bu süre
// yalnızca tarihe bağlı bilgiler (ör. müfredat haftası) için fallback üst sınırıdır. Segment config
// literal olmak zorunda; tüm sayfalar pazartesi 03:00 TR'de (yeni müfredat haftası) toplu
// yenilenir — bkz. app/src/lib/scheduledCacheRefresh.ts.
export const revalidate = false;

interface Params {
  gradeSlug: string;
  lessonSlug: string;
  unitSlug: string;
  topicSlug: string;
}

// ÖNEMLİ: Bu projedeki Next.js 16.1.6 kurulumunda, generateStaticParams tanımlı
// OLMAYAN dinamik segmentli sayfalar hiçbir zaman ISR cache'ine girmiyor —
// yukarıdaki revalidate ayarı sessizce yok sayılıyor (her istek "Cache-Control:
// no-store" ile geliyor). Boş bir generateStaticParams bile bu davranışı düzeltip
// ilk ziyaretten sonra sayfanın gerçekten cache'lenmesini sağlıyor (dynamicParams
// varsayılan olarak true olduğu için burada listelenmeyen slug'lar da normal
// şekilde ilk istekte üretilip cache'e alınıyor). İleride en çok görüntülenen
// konuları burada döndürerek deploy anında build-time prerender de yapılabilir.
export async function generateStaticParams(): Promise<Params[]> {
  return [];
}

interface PageProps {
  params: Promise<Params>;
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
type GradeRow = { id: number; name: string; slug: string | null };
type LessonRow = { id: number; name: string; slug: string | null };

function buildTopicPath(data: NonNullable<Awaited<ReturnType<typeof getTopicPageData>>>) {
  return `/${data.gradeSlug}/${data.lessonSlug}/${data.unitSlug}/${data.topicSlug}`;
}

function buildBreadcrumbJsonLd(data: NonNullable<Awaited<ReturnType<typeof getTopicPageData>>>) {
  const topicPath = buildTopicPath(data);
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Ana Sayfa', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: data.gradeName, item: `${SITE_URL}/${data.gradeSlug}` },
      { '@type': 'ListItem', position: 3, name: data.lessonName, item: `${SITE_URL}/${data.gradeSlug}/${data.lessonSlug}` },
      { '@type': 'ListItem', position: 4, name: data.unitName, item: `${SITE_URL}/${data.gradeSlug}/${data.lessonSlug}/${data.unitSlug}` },
      { '@type': 'ListItem', position: 5, name: data.topicTitle, item: `${SITE_URL}${topicPath}` },
    ],
  };
}

function buildLearningResourceJsonLd(data: NonNullable<Awaited<ReturnType<typeof getTopicPageData>>>) {
  const topicPath = buildTopicPath(data);
  const canonicalUrl = `${SITE_URL}${topicPath}`;
  const activeContent = data.contents.find((c) => c.slug === data.topicSlug);
  const firstSectionHtml = activeContent?.sections.find((s) => s.html)?.html || null;
  const bodyText = firstSectionHtml
    ? stripHtml(firstSectionHtml, 120)
    : activeContent?.content
      ? stripHtml(activeContent.content, 120)
      : null;
  const teaches = data.outcomes
    .map((o) => o.description?.trim())
    .filter((d): d is string => Boolean(d))
    .slice(0, 8);

  return {
    '@context': 'https://schema.org',
    '@type': ['LearningResource', 'Article'],
    name: `${data.topicTitle} Konu Anlatımı — ${data.gradeName} ${data.lessonName}`,
    headline: `${data.topicTitle} Konu Anlatımı — ${data.gradeName} ${data.lessonName}`,
    description: buildMetaDescription(data, bodyText),
    url: canonicalUrl,
    mainEntityOfPage: { '@type': 'WebPage', '@id': canonicalUrl },
    inLanguage: 'tr-TR',
    isAccessibleForFree: true,
    learningResourceType: 'Konu Anlatımı',
    educationalLevel: data.gradeName,
    about: { '@type': 'Thing', name: `${data.lessonName} — ${data.unitName}` },
    ...(teaches.length ? { teaches } : {}),
    ...(activeContent?.heroImageUrl ? { image: activeContent.heroImageUrl } : {}),
    ...(activeContent?.createdAt ? { datePublished: activeContent.createdAt, dateModified: activeContent.createdAt } : {}),
    author: { '@type': 'Organization', '@id': `${SITE_URL}/#organization`, name: 'Ders Takip' },
    publisher: { '@type': 'Organization', '@id': `${SITE_URL}/#organization`, name: 'Ders Takip' },
  };
}

type Supabase = ReturnType<typeof createAnonClient>;

async function resolveGrade(supabase: Supabase, decodedGradeSlug: string): Promise<GradeRow | null> {
  const { data: gradeBySlug } = await supabase
    .from('grades')
    .select('id, name, slug')
    .eq('slug', decodedGradeSlug)
    .maybeSingle();
  if (gradeBySlug) return gradeBySlug as GradeRow;

  const gradeOrderNo = parseGradeSegment(decodedGradeSlug);
  const gradeId = Number(decodedGradeSlug);
  const gradeQueryValue = gradeOrderNo ?? (Number.isFinite(gradeId) ? gradeId : null);
  if (!gradeQueryValue) return null;

  const { data: gradeByFallback } = await supabase
    .from('grades')
    .select('id, name, slug')
    .eq(gradeOrderNo ? 'order_no' : 'id', gradeQueryValue)
    .maybeSingle();
  return gradeByFallback as GradeRow | null;
}

async function resolveLesson(supabase: Supabase, decodedLessonSlug: string): Promise<LessonRow | null> {
  const { data: lessonBySlug } = await supabase
    .from('lessons')
    .select('id, name, slug')
    .eq('slug', decodedLessonSlug)
    .eq('is_active', true)
    .maybeSingle();
  if (lessonBySlug) return lessonBySlug as LessonRow;

  const lessonId = Number(decodedLessonSlug);
  if (!Number.isFinite(lessonId)) return null;

  const { data: lessonById } = await supabase
    .from('lessons')
    .select('id, name, slug')
    .eq('id', lessonId)
    .eq('is_active', true)
    .maybeSingle();
  return lessonById as LessonRow | null;
}

// "Ünite Testi" bağlantısı yalnızca gerçekten sorusu olan ünitelerde gösterilmeli; sidebar
// üzerinden ünite değiştirmek sayfayı yeniden yüklemediği için bunu tüm üniteler için tek
// seferde (topics -> questions.topic_id) hesaplayıp Unit'e ekliyoruz. Admin için buton
// yanında gerçek soru sayısını da göstermek üzere ayrıca sayıyoruz.
async function computeQuestionCountByUnit(supabase: Supabase, units: UnitRow[]): Promise<Map<number, number>> {
  const questionCountByUnit = new Map<number, number>();
  const unitIds = units.map((u) => u.id);
  if (!unitIds.length) return questionCountByUnit;

  const { data: allTopicsData } = await supabase
    .from('topics')
    .select('id, unit_id')
    .in('unit_id', unitIds)
    .eq('is_active', true);
  const unitIdByTopicId = new Map(((allTopicsData as { id: number; unit_id: number }[] | null) || []).map((t) => [t.id, t.unit_id]));
  const topicIds = Array.from(unitIdByTopicId.keys());
  if (!topicIds.length) return questionCountByUnit;

  // question_type_id=4 ("classical") HARİÇ — "Ünite Testi" linki/soru sayısı öğrencinin
  // çözebileceği sorulara göre olmalı (kullanıcı isteği, 2026-09-13). Sayım DB'de (1000 satır
  // limitine takılmasın diye, bkz. questionCounts.ts).
  const countByTopic = await getQuestionCountsByTopicId(supabase, topicIds, { activeOnly: true, excludeClassical: true });
  for (const [topicId, count] of countByTopic) {
    const unitId = unitIdByTopicId.get(topicId);
    if (unitId == null) continue;
    questionCountByUnit.set(unitId, (questionCountByUnit.get(unitId) ?? 0) + count);
  }
  return questionCountByUnit;
}

type GradeLessonRow = { id: number; name: string; slug: string | null; icon: string | null };
type GradeOptionRow = { id: number; name: string; slug: string | null };

// Hiyerarşi barındaki "Sınıf" dropdown'u için — tüm yayındaki sınıflar. Ders/ünite
// dropdown'larıyla aynı desende: sayfadan hiç çıkmadan sınıf da değiştirilebilsin diye.
async function fetchAllGrades(supabase: Supabase): Promise<GradeOptionRow[]> {
  const { data } = await supabase
    .from('grades')
    .select('id, name, slug')
    .eq('is_active', true)
    .order('order_no', { ascending: true });
  return (data as GradeOptionRow[] | null) || [];
}

// Konu sayfasındaki yeni "Ders Değiştir" dropdown'u için — o sınıftaki TÜM aktif dersler.
// Öğrenci sayfadan hiç çıkmadan başka bir derse geçebilsin diye (bkz. kullanıcının
// 2026-09-05 isteği: "koca sayfada hangi ders belli değil, hızlı ders/ünite değiştirebilse iyi olur").
async function fetchGradeLessons(supabase: Supabase, gradeId: number): Promise<GradeLessonRow[]> {
  const { data } = await supabase
    .from('lesson_grades')
    .select('lesson_id, lessons(id, name, slug, icon, is_active)')
    .eq('grade_id', gradeId)
    .eq('is_active', true);

  type Row = { lesson_id: number; lessons: GradeLessonRow & { is_active: boolean } | (GradeLessonRow & { is_active: boolean })[] | null };
  const lessons: GradeLessonRow[] = [];
  for (const row of ((data as Row[] | null) || [])) {
    const lessonRow = Array.isArray(row.lessons) ? row.lessons[0] : row.lessons;
    if (!lessonRow || lessonRow.is_active === false) continue;
    lessons.push({ id: lessonRow.id, name: lessonRow.name, slug: lessonRow.slug, icon: lessonRow.icon });
  }
  lessons.sort((a, b) => a.name.localeCompare(b.name, 'tr'));
  return lessons;
}

// Bir konu Arşiv ünitesine taşındığında (bkz. app/api/admin/tymm/archive-topic/route.ts)
// eski URL'nin ünite segmenti (decodedUnitSlug) artık HİÇBİR ünitenin canlı slug'ına
// eşleşmeyebilir — ya eski ünite tamamen silinmiştir (Toplu Sil) ya da hâlâ var ama bu
// konuyu artık içermiyordur. topics.frozen_unit_slug (bkz. supabase/migrations/
// topics_frozen_unit_slug.sql) o taşımadan ÖNCEKİ slug'ı sakladığı için, normal yol konuyu
// bulamazsa buradan konunun GÜNCEL (gerçek) ünitesini bulup içeriği ordan çekebiliriz — URL
// segmentleri (ünite dahil) hiç değişmeden, sayfa eskisi gibi render olur.
async function resolveFrozenTopicUnit(
  supabase: Supabase,
  lId: number,
  gId: number,
  decodedUnitSlug: string,
  decodedTopicSlug: string
): Promise<UnitRow | null> {
  const { data } = await supabase
    .from('topics')
    .select('id, units!inner(id, title, slug, order_no, start_week, end_week, is_active, lesson_id, grade_id)')
    .eq('frozen_unit_slug', decodedUnitSlug)
    .eq('slug', decodedTopicSlug)
    .eq('is_active', true)
    .eq('units.lesson_id', lId)
    .eq('units.grade_id', gId)
    .maybeSingle();
  if (!data) return null;
  type EmbeddedUnit = UnitRow & { lesson_id: number; grade_id: number };
  const row = data as { units: EmbeddedUnit | EmbeddedUnit[] | null };
  const unit = Array.isArray(row.units) ? row.units[0] : row.units;
  return unit ? { id: unit.id, title: unit.title, slug: unit.slug, order_no: unit.order_no, start_week: unit.start_week, end_week: unit.end_week, is_active: unit.is_active } : null;
}

function normalizeDescription(text: string, maxLength = 158) {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLength) return clean;
  const sliced = clean.slice(0, maxLength - 1);
  const lastSpace = sliced.lastIndexOf(' ');
  return `${sliced.slice(0, lastSpace > 120 ? lastSpace : sliced.length).trimEnd()}…`;
}

function buildMetaDescription(data: NonNullable<Awaited<ReturnType<typeof getTopicPageData>>>, bodyText: string | null) {
  const prefix = `${data.topicTitle} konu anlatımı: ${data.gradeName} ${data.lessonName}, ${data.unitName} ünitesi.`;
  const detail = bodyText
    ? ` ${bodyText}`
    : ' Örnekler ve interaktif alıştırmalarla konuyu öğren.';
  return normalizeDescription(`${prefix}${detail}`);
}

const getTopicPageData = cache(async function getTopicPageData(gradeSlug: string, lessonSlug: string, unitSlug: string, topicSlug: string) {
  const decodedGradeSlug = decodeURIComponent(gradeSlug || '').trim();
  const decodedLessonSlug = decodeURIComponent(lessonSlug || '').trim();
  const decodedUnitSlug = decodeURIComponent(unitSlug || '').trim();
  const decodedTopicSlug = decodeURIComponent(topicSlug || '').trim();
  const canonicalKey = `/${decodedGradeSlug}/${decodedLessonSlug}/${decodedUnitSlug}/${decodedTopicSlug}`;

  return runCachedLookup(
    ['topic-page-data', canonicalKey],
    [CACHE_TAG_TOPIC_PAGE, topicPageTag(canonicalKey)],
    async () => {
      const supabase = createAnonClient();

  // Sınıf, ders ve müfredat takvimi birbirinden BAĞIMSIZ — art arda (sıralı) değil
  // paralel çekiyoruz. Bu tek değişiklik, sayfa açılışındaki ~13 ardışık Supabase
  // round-trip'ini birkaç paralel dalgaya indirerek asıl yavaşlığın kaynağını (round-trip
  // SAYISI, veri boyutu değil) hedefliyor — bkz. getLessonWeekData'daki activeTopic notu.
  const [grade, lesson, calendar] = await Promise.all([
    resolveGrade(supabase, decodedGradeSlug),
    resolveLesson(supabase, decodedLessonSlug),
    getCurriculumCalendar(supabase),
  ]);

  if (!grade || !lesson) {
    return null;
  }

  const gId = grade.id;
  const lId = lesson.id;

  // Bu sayfa artık taslak göstermiyor: is_active/is_published filtreleri koşulsuz
  // uygulanır (admin dahil kimse taslağı buradan göremez — önizleme admin panelinde).
  const unitsQuery = supabase
    .from('units')
    .select('id, title, slug, order_no, start_week, end_week, is_active')
    .eq('lesson_id', lId)
    .eq('grade_id', gId)
    .eq('is_active', true)
    .order('order_no', { ascending: true });

  // lesson_grades ve units de birbirinden bağımsız — ikisi de sadece gId/lId'ye bağlı.
  const [{ data: lessonGradeData }, { data: unitsData }] = await Promise.all([
    supabase
      .from('lesson_grades')
      .select('is_active')
      .eq('lesson_id', lId)
      .eq('grade_id', gId)
      .maybeSingle(),
    unitsQuery,
  ]);

  // Satır yoksa da kapalı say (`=== false` satırsız durumu açık bırakıyordu). Dersin kendisi
  // (lessons.is_active) resolveLesson'da süzülüyor — 2026-10-03'e kadar süzülmüyordu ve kapalı
  // 6. sınıf Türkçe'nin konu sayfası lesson_grades açılınca herkese açılmıştı.
  if ((lessonGradeData as { is_active: boolean } | null)?.is_active !== true) {
    return null;
  }

  const units = (unitsData as UnitRow[] | null) || [];

  // slug artık (lesson_id, grade_id) kapsamında unique değil (bkz. supabase/migrations/
  // units_slug_unique_per_lesson_grade.sql) — birden fazla eşleşme olursa en düşük id'li
  // kazanır, diğer public sorgularla (unitOverviewPageData.ts, quizPageData.ts,
  // soruBankasiPageData.ts'nin .order('id').limit(1) mantığı) TUTARLI kalsın diye. Aksi
  // halde sitemap'teki bir URL bu sayfada farklı bir unit'e, başka bir sayfada farklı bir
  // unit'e çözülüp 404/yanlış içerik riski oluşturabilirdi.
  const unitCandidates = units.filter((u) => u.slug === decodedUnitSlug);
  const activeUnit = unitCandidates.length
    ? unitCandidates.reduce((lowest, u) => (u.id < lowest.id ? u : lowest))
    : null;

  const totalWeeks = (() => {
    const maxFromUnits = units.reduce((max, u) => Math.max(max, u.end_week ?? u.start_week ?? 0), 0);
    return Math.max(1, Math.min(52, maxFromUnits || 30));
  })();
  const { termStartDate, termEndDate, breaks } = calendar;
  const suggestedWeek = getCurrentCurriculumWeek(totalWeeks, termStartDate, breaks);
  const activeWeek = getActiveCurriculumWeek(termStartDate, termEndDate, breaks);

  // Normal yolda ünite hiç bulunamadıysa (silinmiş olabilir — bkz. resolveFrozenTopicUnit
  // üstündeki not) doğrudan donmuş slug'a düşüyoruz; bulunduysa (aşağıda konu onun içinde
  // çıkmazsa) ikinci bir şans olarak yine deneriz.
  let contentUnit = activeUnit;
  let usingFrozenUnit = false;
  if (!contentUnit) {
    contentUnit = await resolveFrozenTopicUnit(supabase, lId, gId, decodedUnitSlug, decodedTopicSlug);
    if (!contentUnit) return null;
    usingFrozenUnit = true;
  }

  // Görüntüleme/ilerleme amaçlı temsili hafta: ünitenin haftaya denk gelen aralığı
  let unitStart = contentUnit.start_week ?? 1;
  let unitEnd = contentUnit.end_week ?? totalWeeks;
  let week = Math.min(unitEnd, Math.max(unitStart, suggestedWeek));

  // Soru sayacı (tüm üniteler, "Ünite Testi" butonu için) ile aktif konunun içeriği de
  // birbirinden bağımsız — paralel çekiyoruz. Konu içeriğini (alt başlıklar, ders notu,
  // kazanımlar) SUNUCU tarafında çekiyoruz ki Google ve diğer arama motorları sayfayı ilk
  // yüklemede tam içerikle görsün. Ünitedeki diğer konuların ağır içeriğini burada
  // ÇEKMİYORUZ — sadece açılan konu (decodedTopicSlug) tam yüklenir, diğerleri sidebar
  // için hafif kalır ve client tarafında ihtiyaç oldukça (DersClient ->
  // ensureTopicContentLoaded) yüklenir.
  const [questionCountByUnit, weekData, gradeLessons, allGrades] = await Promise.all([
    computeQuestionCountByUnit(supabase, units),
    getLessonWeekData(supabase, contentUnit.id, week, false, { slug: decodedTopicSlug }),
    fetchGradeLessons(supabase, gId),
    fetchAllGrades(supabase),
  ]);
  let { outcomes, contents } = weekData;

  const unitsWithQuestionFlag = units.map((u) => {
    const testQuestionCount = questionCountByUnit.get(u.id) ?? 0;
    return { ...u, has_questions: testQuestionCount > 0, test_question_count: testQuestionCount };
  });

  let activeTopic = contents.find((c) => c.slug === decodedTopicSlug) ?? null;

  // Ünite normal yoldan bulunmuştu ama konu artık onun içinde değil — muhtemelen Arşiv
  // ünitesine taşındı (bkz. archive-topic route). Henüz denemediysek donmuş slug'la son bir
  // kez dene; bu da başarısız olursa konu gerçekten yok demektir (gerçek 404).
  if (!activeTopic && !usingFrozenUnit) {
    const frozenUnit = await resolveFrozenTopicUnit(supabase, lId, gId, decodedUnitSlug, decodedTopicSlug);
    if (!frozenUnit) return null;
    usingFrozenUnit = true;
    contentUnit = frozenUnit;
    unitStart = contentUnit.start_week ?? 1;
    unitEnd = contentUnit.end_week ?? totalWeeks;
    week = Math.min(unitEnd, Math.max(unitStart, suggestedWeek));
    const frozenWeekData = await getLessonWeekData(supabase, contentUnit.id, week, false, { slug: decodedTopicSlug });
    outcomes = frozenWeekData.outcomes;
    contents = frozenWeekData.contents;
    activeTopic = contents.find((c) => c.slug === decodedTopicSlug) ?? null;
  }
  if (!activeTopic) {
    return null;
  }

  return {
    gradeId: gId.toString(),
    lessonId: lId.toString(),
    gradeName: grade.name,
    lessonName: lesson.name,
    unitName: contentUnit.title,
    outcomes,
    contents,
    units: unitsWithQuestionFlag,
    gradeLessons,
    allGrades,
    totalWeeks,
    week,
    currentWeek: activeWeek,
    termStartDate,
    termEndDate,
    breaks,
    gradeSlug: grade.slug,
    lessonSlug: lesson.slug,
    // frozen_unit_slug'la çözüldüyse ÜNİTE segmenti canlı (ör. "arsiv") ünitenin slug'ı
    // DEĞİL, URL'de zaten gelen ESKİ slug olarak kalır — indekslenmiş URL asla değişmez.
    unitSlug: usingFrozenUnit ? decodedUnitSlug : contentUnit.slug,
    topicId: activeTopic.id,
    topicTitle: activeTopic.title,
    topicSlug: activeTopic.slug,
  };
    },
  );
});

async function getCachedTopicExtras(canonicalPath: string, topicId: number, gradeId: number, lessonId: number) {
  return runCachedLookup(
    ['topic-page-extras', canonicalPath, String(topicId), String(gradeId), String(lessonId)],
    [CACHE_TAG_TOPIC_PAGE, topicPageTag(canonicalPath)],
    async () => {
      const anon = createAnonClient();
      const [schedule, topicYaziliMeta, studioVideos] = await Promise.all([
        fetchTopicOutcomeSchedule(anon, topicId).catch((error): Record<number, WeekRange[]> => {
          console.error('[konu] kazanım takvimi alınamadı:', error);
          return {};
        }),
        getTopicYaziliMeta(topicId, gradeId, lessonId).catch(() => ({
          classicalCount: 0,
          exams: [],
        })),
        (async () => {
          try {
            const { data: rows } = await anon
              .from('studio_video_projects')
              .select('id, title, project_json')
              .eq('topic_id', topicId)
              .eq('status', 'published')
              .order('updated_at', { ascending: false });
            return (rows ?? []).map((r) => ({
              id: String(r.id),
              title: String(r.title),
              durationSec:
                typeof (r.project_json as { audio?: { durationInSeconds?: unknown } } | null)?.audio?.durationInSeconds === 'number'
                  ? (r.project_json as { audio: { durationInSeconds: number } }).audio.durationInSeconds
                  : undefined,
            }));
          } catch {
            return [];
          }
        })(),
      ]);
      return { schedule, topicYaziliMeta, studioVideos };
    },
  );
}

export default async function TopicPage({ params }: PageProps) {
  const { gradeSlug, lessonSlug, unitSlug, topicSlug } = await params;

  const data = await getTopicPageData(gradeSlug, lessonSlug, unitSlug, topicSlug);

  if (!data) {
    notFound();
  }

  // Kazanımların haftaları: alınamazsa sayfa yine açılır, kazanım kartı tüm kazanımları hafta seçmeden gösterir.
  const { schedule, topicYaziliMeta, studioVideos } = await getCachedTopicExtras(
    buildTopicPath(data),
    Number(data.topicId),
    Number(data.gradeId),
    Number(data.lessonId),
  );
  const pageData = {
    ...data,
    outcomes: data.outcomes.map((o) => ({ ...o, weekRanges: (o.id != null && schedule[Number(o.id)]) || [] })),
  };

  return (
    <>
      <script
        id="structured-data-breadcrumb"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(buildBreadcrumbJsonLd(data)).replace(/</g, '\\u003c'),
        }}
      />
      <script
        id="structured-data-learning-resource"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(buildLearningResourceJsonLd(data)).replace(/</g, '\\u003c'),
        }}
      />
      <ReadingProgressBar />
      <DersClientV1
        initialData={pageData}
        gradeId={data.gradeId}
        lessonId={data.lessonId}
        week={data.week}
        currentWeek={data.currentWeek}
        topicYaziliMeta={topicYaziliMeta}
        studioVideos={studioVideos}
      />
      <Suspense fallback={null}>
        <DersHighlight />
      </Suspense>
    </>
  );
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { gradeSlug, lessonSlug, unitSlug, topicSlug } = await params;
  const data = await getTopicPageData(gradeSlug, lessonSlug, unitSlug, topicSlug);

  if (!data) {
    return { title: 'Konu Bulunamadı' };
  }

  const activeContent = data.contents.find((c) => c.slug === data.topicSlug);
  const firstSectionHtml = activeContent?.sections.find((s) => s.html)?.html || null;
  const bodyText = firstSectionHtml
    ? stripHtml(firstSectionHtml, 120)
    : activeContent?.content
      ? stripHtml(activeContent.content, 120)
      : null;
  const description = buildMetaDescription(data, bodyText);

  // "Konu Anlatımı" title'da: aramalar "<konu> konu anlatımı" biçiminde; URL'ye eklemek
  // yerine (301 + sıralama dalgalanması) en güçlü sinyal olan title'a konuldu.
  const title = `${data.topicTitle} Konu Anlatımı — ${data.gradeName} ${data.lessonName}`;
  const canonicalPath = buildTopicPath(data);
  const canonicalUrl = `${SITE_URL}${canonicalPath}`;

  return {
    title,
    description,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      type: 'article',
    },
    twitter: {
      card: 'summary',
      title,
      description,
    },
  };
}
