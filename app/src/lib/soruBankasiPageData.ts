// app/src/lib/soruBankasiPageData.ts
// /soru-bankasi altındaki 3 "hub" (listeleme) sayfasının veri katmanı:
// [sinif] → dersler, [sinif]/[ders] → üniteler, [sinif]/[ders]/[unite] → konular.
// Konu (kavrama testi) sayfalarının asıl veri/oturum mantığı quizPageData.ts'te — burası
// sadece SEO'lu listeleme/gezinme amaçlı, oturum/soru state'i taşımaz. Sorgu şekli
// bilerek app/[gradeSlug]/page.tsx ve app/[gradeSlug]/[lessonSlug]/page.tsx'teki mevcut
// desenle birebir aynı (grade/lesson/unit çözümleme, is_active filtreleme, admin-aware).

import { cache } from 'react';
import { createAnonClient } from '@/utils/supabase/server-anon';
import { SITE_URL } from '@/app/src/lib/site';
import { getQuestionCountsByLessonGrade, getQuestionCountsByUnitId, getQuestionCountsByTopicId } from '@/app/src/lib/questionCounts';
import { resolvePublicGradeLesson } from '@/app/src/lib/publicGradeLesson';
import { CACHE_TAG_PUBLIC_CURRICULUM, CACHE_TAG_QUESTION_COUNTS, runCachedLookup } from '@/app/src/lib/serverLookupCache';

type GradeRow = { id: number; name: string; slug: string | null };
type LessonRow = { id: number; name: string; slug: string | null };

// Yol üreticiler client bileşenlerinden de (panel) kullanıldığı için ayrı, bağımlılıksız bir
// modülde — bu dosyayı client bundle'a çekmesinler diye. Mevcut importlar bozulmasın diye
// buradan yeniden export ediliyor.
export { buildSoruBankasiIndexPath, buildSoruBankasiGradePath, buildSoruBankasiLessonPath, buildSoruBankasiUnitPath } from './soruBankasiPaths';

export function buildSoruBankasiBreadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Ana Sayfa', item: SITE_URL },
      ...items.map((item, i) => ({ '@type': 'ListItem', position: i + 2, name: item.name, item: `${SITE_URL}${item.path}` })),
    ],
  };
}

// /soru-bankasi kök (sınıf listeleme) sayfasının veri kaynağı — anasayfadan buraya, buradan
// sınıflara (getSoruBankasiGradeData) iniliyor (kullanıcının 2026-09-06 isteği: "anasayfadan
// buraya, buradan da sınıflara gitsin"). Soru sayısı her sınıf için lesson_grades üzerinden
// toplanıyor — [sinif]/page.tsx'teki ders bazlı sayımın sınıf düzeyine toplanmış hali.
export const getSoruBankasiGradesIndexData = cache(async function getSoruBankasiGradesIndexData() {
  return runCachedLookup(
    ['soru-bankasi-grades-index'],
    [CACHE_TAG_PUBLIC_CURRICULUM, CACHE_TAG_QUESTION_COUNTS],
    async () => {
      const supabase = createAnonClient();

  const { data: gradeRows } = await supabase
    .from('grades')
    .select('id, name, slug, order_no')
    .eq('is_active', true)
    .order('order_no', { ascending: true });
  const grades = (gradeRows as { id: number; name: string; slug: string | null; order_no: number | null }[] | null) || [];
  const gradeIds = grades.map((g) => g.id);
  if (!gradeIds.length) return { grades: [], hasQuestions: false };

  const { data: lessonGradeRows } = await supabase
    .from('lesson_grades')
    .select('lesson_id, grade_id')
    .eq('is_active', true)
    .in('grade_id', gradeIds);
  const pairs = ((lessonGradeRows as { lesson_id: number; grade_id: number }[] | null) || []).map((row) => ({
    lessonId: row.lesson_id,
    gradeId: row.grade_id,
  }));
  const questionCountByLessonGrade = await getQuestionCountsByLessonGrade(supabase, pairs, { activeOnly: true, excludeClassical: true });

  const questionCountByGrade = new Map<number, number>();
  for (const pair of pairs) {
    const count = questionCountByLessonGrade.get(`${pair.lessonId}:${pair.gradeId}`) ?? 0;
    questionCountByGrade.set(pair.gradeId, (questionCountByGrade.get(pair.gradeId) ?? 0) + count);
  }

  const gradeList = grades
    .filter((g) => g.slug)
    .map((g) => ({
      name: g.name,
      slug: g.slug as string,
      level: g.order_no ?? 0,
      questionCount: questionCountByGrade.get(g.id) ?? 0,
    }));

  return {
    grades: gradeList,
    hasQuestions: gradeList.some((g) => g.questionCount > 0),
  };
    },
  );
});

export type SoruBankasiGradesIndexData = Awaited<ReturnType<typeof getSoruBankasiGradesIndexData>>;

export const getSoruBankasiGradeData = cache(async function getSoruBankasiGradeData(gradeSlug: string) {
  const decodedGradeSlug = decodeURIComponent(gradeSlug || '').trim();
  return runCachedLookup(
    ['soru-bankasi-grade', decodedGradeSlug],
    [CACHE_TAG_PUBLIC_CURRICULUM, CACHE_TAG_QUESTION_COUNTS],
    async () => {
      const supabase = createAnonClient();

  const { data: gradeData } = await supabase.from('grades').select('id, name, slug').eq('slug', decodedGradeSlug).maybeSingle();
  const grade = gradeData as GradeRow | null;
  if (!grade) return null;

  const { data: lessonGradeRows } = await supabase.from('lesson_grades').select('lesson_id, is_active').eq('grade_id', grade.id);
  const lessonIds = ((lessonGradeRows as { lesson_id: number; is_active: boolean }[] | null) || [])
    .filter((row) => row.is_active)
    .map((row) => row.lesson_id);

  if (!lessonIds.length) {
    return { gradeName: grade.name, gradeSlug: grade.slug || decodedGradeSlug, lessons: [], hasQuestions: false };
  }

  const [{ data: lessonRows }, questionCountByLesson] = await Promise.all([
    supabase.from('lessons').select('id, name, slug, order_no, icon').in('id', lessonIds).eq('is_active', true).order('order_no', { ascending: true }),
    getQuestionCountsByLessonGrade(supabase, lessonIds.map((lessonId) => ({ lessonId, gradeId: grade.id })), { activeOnly: true, excludeClassical: true }),
  ]);

  // icon/order_no anasayfadaki ders kartlarıyla (bkz. homeStats.ts + GradeLessonPicker.tsx) AYNI
  // kaynaktan — kullanıcının 2026-09-06 isteği: "derslere resim icon ekle".
  const lessons = ((lessonRows as (LessonRow & { order_no: number | null; icon: string | null })[] | null) || [])
    .filter((lesson) => lesson.slug)
    .map((lesson, idx) => ({
      name: lesson.name,
      slug: lesson.slug as string,
      icon: lesson.icon || '📘',
      colorIndex: lesson.order_no ?? idx,
      questionCount: questionCountByLesson.get(`${lesson.id}:${grade.id}`) ?? 0,
    }))
    .filter((lesson) => lesson.questionCount > 0);

  return {
    gradeName: grade.name,
    gradeSlug: grade.slug || decodedGradeSlug,
    lessons,
    hasQuestions: lessons.some((l) => l.questionCount > 0),
  };
    },
  );
});

export type SoruBankasiGradeData = NonNullable<Awaited<ReturnType<typeof getSoruBankasiGradeData>>>;

export const getSoruBankasiLessonData = cache(async function getSoruBankasiLessonData(gradeSlug: string, lessonSlug: string) {
  const decodedGradeSlug = decodeURIComponent(gradeSlug || '').trim();
  const decodedLessonSlug = decodeURIComponent(lessonSlug || '').trim();
  return runCachedLookup(
    ['soru-bankasi-lesson', decodedGradeSlug, decodedLessonSlug],
    [CACHE_TAG_PUBLIC_CURRICULUM, CACHE_TAG_QUESTION_COUNTS],
    async () => {
      const supabase = createAnonClient();

  const [{ data: gradeData }, { data: lessonData }] = await Promise.all([
    supabase.from('grades').select('id, name, slug').eq('slug', decodedGradeSlug).maybeSingle(),
    supabase.from('lessons').select('id, name, slug').eq('slug', decodedLessonSlug).eq('is_active', true).maybeSingle(),
  ]);
  const grade = gradeData as GradeRow | null;
  const lesson = lessonData as LessonRow | null;
  if (!grade || !lesson) return null;

  const { data: lessonGradeData } = await supabase
    .from('lesson_grades')
    .select('is_active')
    .eq('lesson_id', lesson.id)
    .eq('grade_id', grade.id)
    .maybeSingle();
  if ((lessonGradeData as { is_active: boolean } | null)?.is_active !== true) return null;

  const unitQuery = supabase
    .from('units')
    .select('id, title, slug, order_no')
    .eq('grade_id', grade.id)
    .eq('lesson_id', lesson.id)
    .eq('is_active', true);
  const { data: unitRows } = await unitQuery.order('order_no', { ascending: true });
  const units = (unitRows as { id: number; title: string; slug: string | null; order_no: number | null }[] | null) || [];

  const base = { gradeName: grade.name, gradeSlug: grade.slug || decodedGradeSlug, lessonName: lesson.name, lessonSlug: lesson.slug || decodedLessonSlug };
  if (!units.length) return { ...base, units: [], hasQuestions: false };

  const unitIds = units.map((u) => u.id);
  const [questionCountByUnit, { data: topicRows }] = await Promise.all([
    getQuestionCountsByUnitId(supabase, unitIds, { activeOnly: true, excludeClassical: true }),
    supabase.from('topics').select('id, unit_id, title, slug, order_no').in('unit_id', unitIds).eq('is_active', true).eq('is_archived', false).order('order_no', { ascending: true }),
  ]);
  type TopicRow = { id: number; unit_id: number; title: string; slug: string | null; order_no: number | null };
  const topicIdsByUnit = new Map<number, number[]>();
  const topicCountByUnit = new Map<number, number>();
  for (const t of (topicRows as TopicRow[] | null) || []) {
    topicCountByUnit.set(t.unit_id, (topicCountByUnit.get(t.unit_id) ?? 0) + 1);
    const list = topicIdsByUnit.get(t.unit_id) ?? [];
    list.push(t.id);
    topicIdsByUnit.set(t.unit_id, list);
  }

  // Ünite kartlarındaki görsel — kullanıcının "resimler db de vardı" işaret ettiği eski
  // tasarıma benzesin diye (bkz. [gradeSlug]/[lessonSlug]/page.tsx eski kartları): her
  // konunun kendi görseli olmayabildiğinden (bkz. gerçek veri — bazı ünitelerde sadece
  // ortadaki bir konunun görseli var), ünitenin İLK konusu değil, sırayla görseli OLAN
  // ilk konu temsilci görsel olarak alınıyor.
  const allTopicIds = topicRows?.length ? (topicRows as { id: number }[]).map((t) => t.id) : [];
  // Ders sayfasında her ünitenin altında konuları da listeleniyor (2026-10-03 yenilemesi) —
  // konu başına soru sayısı bu yüzden burada.
  const [{ data: topicContentRows }, questionCountByTopic] = allTopicIds.length
    ? await Promise.all([
        supabase.from('topic_contents').select('topic_id, hero_image_url').in('topic_id', allTopicIds),
        getQuestionCountsByTopicId(supabase, allTopicIds, { activeOnly: true, excludeClassical: true }),
      ])
    : [{ data: [] as { topic_id: number; hero_image_url: string | null }[] }, new Map<number, number>()];
  const topicsByUnit = new Map<number, { id: number; number: number; title: string; slug: string; questionCount: number }[]>();
  for (const t of (topicRows as TopicRow[] | null) || []) {
    const list = topicsByUnit.get(t.unit_id) ?? [];
    const number = (topicIdsByUnit.get(t.unit_id) ?? []).indexOf(t.id) + 1;
    const questionCount = questionCountByTopic.get(t.id) ?? 0;
    if (t.slug) list.push({ id: t.id, number, title: t.title, slug: t.slug, questionCount });
    topicsByUnit.set(t.unit_id, list);
  }
  const heroImageByTopic = new Map<number, string | null>();
  for (const row of (topicContentRows as { topic_id: number; hero_image_url: string | null }[] | null) || []) {
    heroImageByTopic.set(row.topic_id, row.hero_image_url);
  }

  const unitList = units
    // Sorusuz üniteler de listelenir (sayfada "Yakında eklenecek" olarak gösterilir).
    .map((u, i) => ({ ...u, number: i + 1 }))
    .filter((u) => u.slug)
    .map((u) => ({
      id: u.id,
      number: u.number,
      title: u.title,
      slug: u.slug as string,
      topicCount: topicCountByUnit.get(u.id) ?? 0,
      questionCount: questionCountByUnit.get(u.id) ?? 0,
      imageUrl: (topicIdsByUnit.get(u.id) ?? []).map((topicId) => heroImageByTopic.get(topicId)).find((url) => !!url) ?? null,
      topics: topicsByUnit.get(u.id) ?? [],
    }));

  return { ...base, units: unitList, hasQuestions: unitList.some((u) => u.questionCount > 0) };
    },
  );
});

export type SoruBankasiLessonData = NonNullable<Awaited<ReturnType<typeof getSoruBankasiLessonData>>>;

export const getSoruBankasiUnitData = cache(async function getSoruBankasiUnitData(gradeSlug: string, lessonSlug: string, unitSlug: string) {
  const decodedGradeSlug = decodeURIComponent(gradeSlug || '').trim();
  const decodedLessonSlug = decodeURIComponent(lessonSlug || '').trim();
  const decodedUnitSlug = decodeURIComponent(unitSlug || '').trim();
  return runCachedLookup(
    ['soru-bankasi-unit', decodedGradeSlug, decodedLessonSlug, decodedUnitSlug],
    [CACHE_TAG_PUBLIC_CURRICULUM, CACHE_TAG_QUESTION_COUNTS],
    async () => {
      const supabase = createAnonClient();

  // Kapalı ders/sınıf doğrudan URL ile de açılmasın (bkz. publicGradeLesson.ts).
  const resolved = await resolvePublicGradeLesson(supabase, decodedGradeSlug, decodedLessonSlug);
  if (!resolved) return null;
  const { grade, lesson } = resolved;

  // slug artık unique değil (aynı ders+sınıfta aynı isme/slug'a sahip iki farklı ünite
  // olabilir, bkz. supabase/migrations/units_slug_unique_per_lesson_grade.sql) — order+limit
  // ile ilk satırı deterministik olarak alıyoruz.
  const unitQuery = supabase
    .from('units')
    .select('id, title, slug')
    .eq('grade_id', grade.id)
    .eq('lesson_id', lesson.id)
    .eq('slug', decodedUnitSlug)
    .eq('is_active', true)
    .order('id', { ascending: true })
    .limit(1);
  const { data: unitRows } = await unitQuery;
  const unit = (unitRows as { id: number; title: string; slug: string | null }[] | null)?.[0] || null;
  if (!unit) return null;

  const topicQuery = supabase.from('topics').select('id, title, slug, order_no').eq('unit_id', unit.id).eq('is_active', true).eq('is_archived', false);
  const { data: topicRows } = await topicQuery.order('order_no', { ascending: true });
  const topics = (topicRows as { id: number; title: string; slug: string | null; order_no: number | null }[] | null) || [];

  const base = {
    gradeId: grade.id,
    gradeName: grade.name,
    gradeSlug: grade.slug || decodedGradeSlug,
    lessonId: lesson.id,
    lessonName: lesson.name,
    lessonSlug: lesson.slug || decodedLessonSlug,
    unitId: unit.id,
    unitTitle: unit.title,
    unitSlug: unit.slug || decodedUnitSlug,
  };
  if (!topics.length) return { ...base, topics: [], bannerImageUrl: null, hasQuestions: false };

  // Konu görselleri (topic_contents.hero_image_url) — hem ünite banner'ı (ilk konunun
  // görseli) hem de "Konu Bazlı Analizler" listesindeki her konunun kendi küçük görseli
  // için (bkz. kullanıcının 2026-09-06 verdiği tasarım referansı).
  const [questionCountByTopic, { data: topicContentRows }] = await Promise.all([
    getQuestionCountsByTopicId(supabase, topics.map((t) => t.id), { activeOnly: true, excludeClassical: true }),
    supabase.from('topic_contents').select('topic_id, hero_image_url').in('topic_id', topics.map((t) => t.id)),
  ]);
  const heroImageByTopic = new Map<number, string | null>();
  for (const row of (topicContentRows as { topic_id: number; hero_image_url: string | null }[] | null) || []) {
    heroImageByTopic.set(row.topic_id, row.hero_image_url);
  }

  const topicList = topics
    // Sorusuz konular da listelenir (sayfada "Yakında eklenecek" olarak gösterilir).
    .map((t, i) => ({ ...t, number: i + 1 }))
    .filter((t) => t.slug)
    .map((t) => ({
      id: t.id,
      number: t.number,
      title: t.title,
      slug: t.slug as string,
      questionCount: questionCountByTopic.get(t.id) ?? 0,
      heroImageUrl: heroImageByTopic.get(t.id) ?? null,
    }));

  // topics zaten order_no'ya göre sıralı çekildi — ilk sorulu konu ünitenin banner'ı.
  const bannerImageUrl = topicList.find((t) => t.questionCount > 0)?.heroImageUrl ?? null;

  return { ...base, topics: topicList, bannerImageUrl, hasQuestions: topicList.some((t) => t.questionCount > 0) };
    },
  );
});

export type SoruBankasiUnitData = NonNullable<Awaited<ReturnType<typeof getSoruBankasiUnitData>>>;
