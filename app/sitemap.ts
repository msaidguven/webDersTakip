import { MetadataRoute } from 'next';
import { createPublicClient } from '@/utils/supabase/public';
import { SITE_URL } from '@/app/src/lib/site';
import { getQuestionCountsByTopicId } from '@/app/src/lib/questionCounts';
import { getYaziliIndex, gradeHubs, YAZILI_INDEX_PATH } from '@/app/src/lib/yazili/publicData';

// 1 saat ISR önbellek (2026-11-23).
// NOT: `<lastmod>` bilerek eklenmiyor — topic_contents / questions tabloları sayfa bazında
// gerçek bir `updated_at` tutmadığı için her saatlik yenilemede `new Date()` basmak Google'ın
// sitemap tarihlerini güvenilmez sayıp yok saymasına yol açar.
export const revalidate = 86400;

type GradeRow = { id: number; slug: string | null };
type LessonRow = { id: number; slug: string | null };
type LessonGradeRow = { lesson_id: number; grade_id: number };
type UnitRow = { id: number; slug: string | null; lesson_id: number; grade_id: number };
type TopicRow = { id: number; slug: string | null; unit_id: number; frozen_unit_slug: string | null };

const excludedSitemapUrls = new Set([
  `${SITE_URL}/5-sinif/fen-bilimleri/isigin-dunyasi/fb-5-4-3-tam-golgenin-olusumu`,
]);

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const entries: MetadataRoute.Sitemap = [
    { url: SITE_URL, changeFrequency: 'daily', priority: 1 },
    { url: `${SITE_URL}/hakkimizda`, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${SITE_URL}/iletisim`, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${SITE_URL}/gizlilik-politikasi`, changeFrequency: 'yearly', priority: 0.2 },
    { url: `${SITE_URL}/kullanim-sartlari`, changeFrequency: 'yearly', priority: 0.2 },
    { url: `${SITE_URL}/ders-takip-cizelgesi`, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${SITE_URL}/takdir-tesekkur-hesaplama`, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${SITE_URL}/kavram-avi`, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${SITE_URL}/yillik-plan`, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${SITE_URL}/yillik-plan/fizik/9-sinif`, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${SITE_URL}/yillik-plan/fizik/10-sinif`, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${SITE_URL}/yillik-plan/fizik/11-sinif`, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${SITE_URL}/yillik-plan/fizik/12-sinif/anadolu-lisesi`, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${SITE_URL}/yillik-plan/fizik/12-sinif/fen-lisesi`, changeFrequency: 'weekly', priority: 0.7 },
  ];

  try {
    const supabase = createPublicClient();

    const results = await Promise.all([
      supabase.from('grades').select('id, slug').eq('is_active', true),
      supabase.from('lessons').select('id, slug').eq('is_active', true),
      supabase.from('lesson_grades').select('lesson_id, grade_id').eq('is_active', true),
      supabase.from('units').select('id, slug, lesson_id, grade_id').eq('is_active', true),
      supabase.from('topics').select('id, slug, unit_id, frozen_unit_slug').eq('is_active', true),
    ]);
    // Supabase sorgu hatalarını fırlatmaz, sonuçta döndürür — loglanmazsa sitemap sessizce
    // eksik çıkar (2026-09-27: canlıda eksik topics.frozen_unit_slug sütunu yüzünden konu ve
    // soru bankası adreslerinin tamamı aylarca sitemap'te yoktu, hiçbir log düşmedi).
    const queryNames = ['grades', 'lessons', 'lesson_grades', 'units', 'topics'];
    results.forEach((r, i) => {
      if (r.error) console.error(`[sitemap] ${queryNames[i]} sorgusu başarısız:`, r.error.message);
    });
    const [
      { data: gradesData },
      { data: lessonsData },
      { data: lessonGradesData },
      { data: unitsData },
      { data: topicsData },
    ] = results;

    const grades = (gradesData as GradeRow[] | null) || [];
    const lessons = (lessonsData as LessonRow[] | null) || [];
    const lessonGrades = (lessonGradesData as LessonGradeRow[] | null) || [];
    const units = (unitsData as UnitRow[] | null) || [];
    const topics = (topicsData as TopicRow[] | null) || [];

    // Soru bankası sayfaları (ünite ve konu seviyesi) yalnızca en az bir sorusu olan
    // ünite/konularda gösterilmeli; boş bir sayfayı listelemek noindex'e götürür (bkz.
    // aşağıdaki robots notları). Bağlantı doğrudan questions.topic_id üzerinden (bkz.
    // add_question_scope_and_source.sql) — tek sorgu hem ünite hem konu kontrolünde
    // aşağıda tekrar kullanılıyor.
    const unitIdByTopicId = new Map(topics.map((t) => [t.id, t.unit_id]));
    const topicIds = topics.map((t) => t.id);
    const unitIdsWithQuestions = new Set<number>();
    const topicIdsWithQuestions = new Set<number>();
    if (topicIds.length) {
      // question_type_id=4 ("classical") HARİÇ — bir konunun tek sorusu klasikse
      // getTopicTestPageData/soru-bankası sayfası bunu "sorusu yok" sayıp noindex döner
      // (bkz. quizQuestions.ts'teki aynı filtre), sitemap de AYNI tanımı kullanmalı.
      // Sayım DB'de — satır çekmek toplam 1000 soruyu geçince listeyi eksik bırakırdı.
      const countByTopic = await getQuestionCountsByTopicId(supabase, topicIds, { activeOnly: true, excludeClassical: true });
      for (const [topicId, count] of countByTopic) {
        if (count <= 0) continue;
        topicIdsWithQuestions.add(topicId);
        const unitId = unitIdByTopicId.get(topicId);
        if (unitId != null) unitIdsWithQuestions.add(unitId);
      }
    }

    // Konu ANLATIM sayfası (aşağıdaki topicPathById döngüsü) yalnızca topic_contents.is_published=true
    // olan konularda gerçekten var — aksi halde getTopicPageData null döner ve sayfa notFound() ile
    // 404 verir (bkz. [topicSlug]/page.tsx). Sitemap bunu kontrol etmeden TÜM slug'lı konuları
    // listeliyordu, Google Search Console'da "Bulunamadı (404)" olarak biriken 35 sayfanın kaynağı
    // buydu (kullanıcının paylaştığı Coverage raporu, 2026-09-17). kavrama-testi/soru bankası
    // sayfaları topic_contents'e değil questions'a bağlı olduğu için (bkz. quizPageData.ts) onlar
    // bu filtreden ETKİLENMİYOR — topicPathById haritası hâlâ TÜM konular için kuruluyor.
    const publishedTopicIds = new Set<number>();
    if (topicIds.length) {
      const { data: topicContentsData } = await supabase
        .from('topic_contents')
        .select('topic_id')
        .in('topic_id', topicIds)
        .eq('is_published', true);
      for (const tc of (topicContentsData as { topic_id: number }[] | null) || []) {
        publishedTopicIds.add(tc.topic_id);
      }
    }

    const gradeSlugById = new Map(grades.filter((g) => g.slug).map((g) => [g.id, g.slug as string]));
    const lessonSlugById = new Map(lessons.filter((l) => l.slug).map((l) => [l.id, l.slug as string]));
    // Bir ünite kendi is_active'i true olsa bile, bağlı olduğu ders bu sınıf için
    // yayından kaldırılmışsa (lesson_grades.is_active=false) sitemap'te görünmemeli —
    // yoksa gerçek sayfa 404 verirken sitemap o URL'i listelemeye devam eder.
    const publishedLessonGradeKeys = new Set(lessonGrades.map((lg) => `${lg.lesson_id}:${lg.grade_id}`));

    for (const g of grades) {
      if (g.slug) entries.push({ url: `${SITE_URL}/${g.slug}`, changeFrequency: 'weekly', priority: 0.9 });
    }

    for (const lg of lessonGrades) {
      const gradeSlug = gradeSlugById.get(lg.grade_id);
      const lessonSlug = lessonSlugById.get(lg.lesson_id);
      if (gradeSlug && lessonSlug) {
        entries.push({
          url: `${SITE_URL}/${gradeSlug}/${lessonSlug}`,
          changeFrequency: 'weekly',
          priority: 0.85,
        });
      }
    }

    const unitPathById = new Map<number, { gradeSlug: string; lessonSlug: string; unitSlug: string }>();
    // units.slug artık (lesson_id, grade_id) kapsamında unique DEĞİL (bkz. supabase/migrations/
    // units_slug_unique_per_lesson_grade.sql, kullanıcının 2026-09-21 kararı: aynı isimli iki
    // ünite olabilir) — gerçek sayfa render'ı aynı URL için hep EN DÜŞÜK id'li ünitede karar
    // kılıyor (bkz. unitOverviewPageData.ts / [topicSlug]/page.tsx'teki aynı mantık). Sitemap de
    // aynı "kazananı" seçmezse, "kaybeden" ünitenin konularını listeleyip gerçekte hiç
    // ulaşılamayan (404 veren) URL'ler crawl ettirmiş oluruz — bu yüzden aynı yol (grade/lesson/
    // unit slug) için sadece en düşük id'li ünite kazanıyor.
    const winningUnitIdByPathKey = new Map<string, number>();
    for (const u of units) {
      if (!publishedLessonGradeKeys.has(`${u.lesson_id}:${u.grade_id}`)) continue;
      const gradeSlug = gradeSlugById.get(u.grade_id);
      const lessonSlug = lessonSlugById.get(u.lesson_id);
      if (gradeSlug && lessonSlug && u.slug) {
        unitPathById.set(u.id, { gradeSlug, lessonSlug, unitSlug: u.slug });
        const pathKey = `${gradeSlug}/${lessonSlug}/${u.slug}`;
        const currentWinner = winningUnitIdByPathKey.get(pathKey);
        if (currentWinner === undefined || u.id < currentWinner) winningUnitIdByPathKey.set(pathKey, u.id);
        // /unite-testi sitemap'e hiç girmedi (noindex'ti); 2026-10-24'ten beri sayfa yok,
        // adres soru bankasına 308 ile yönleniyor (bkz. next.config.ts redirects).
      }
    }
    // Aynı yolu (grade/lesson/unit slug) paylaşan "kaybeden" ünite(ler) — o yoldaki hem
    // /soru-bankasi/ünite girişini hem de o ünitenin konularını sitemap'ten dışlamak için.
    const isWinningUnit = (unitId: number) => {
      const path = unitPathById.get(unitId);
      if (!path) return false;
      return winningUnitIdByPathKey.get(`${path.gradeSlug}/${path.lessonSlug}/${path.unitSlug}`) === unitId;
    };

    // /soru-bankasi hub sayfaları (sınıf/ders/ünite seviyesi listeleme sayfaları,
    // bkz. app/soru-bankasi/[sinif]/(...)page.tsx) — bir sınıf/ders/ünite en az bir soruya
    // sahipse eklenir (aksi halde hedef sayfa "Taslak" gösterip index:false döner).
    const gradeIdsWithQuestions = new Set<number>();
    const lessonGradeKeysWithQuestions = new Set<string>();
    for (const u of units) {
      if (!unitIdsWithQuestions.has(u.id)) continue;
      gradeIdsWithQuestions.add(u.grade_id);
      lessonGradeKeysWithQuestions.add(`${u.lesson_id}:${u.grade_id}`);
    }

    if (gradeIdsWithQuestions.size > 0) {
      entries.push({ url: `${SITE_URL}/soru-bankasi`, changeFrequency: 'weekly', priority: 0.75 });
    }

    for (const gradeId of gradeIdsWithQuestions) {
      const gradeSlug = gradeSlugById.get(gradeId);
      if (gradeSlug) {
        entries.push({ url: `${SITE_URL}/soru-bankasi/${gradeSlug}`, changeFrequency: 'weekly', priority: 0.6 });
      }
    }

    for (const key of lessonGradeKeysWithQuestions) {
      const [lessonIdStr, gradeIdStr] = key.split(':');
      const lessonSlug = lessonSlugById.get(Number(lessonIdStr));
      const gradeSlug = gradeSlugById.get(Number(gradeIdStr));
      if (lessonSlug && gradeSlug) {
        entries.push({ url: `${SITE_URL}/soru-bankasi/${gradeSlug}/${lessonSlug}`, changeFrequency: 'weekly', priority: 0.6 });
      }
    }

    for (const [unitId, unitPath] of unitPathById) {
      if (!unitIdsWithQuestions.has(unitId) || !isWinningUnit(unitId)) continue;
      entries.push({
        url: `${SITE_URL}/soru-bankasi/${unitPath.gradeSlug}/${unitPath.lessonSlug}/${unitPath.unitSlug}`,
        changeFrequency: 'weekly',
        priority: 0.65,
      });
    }

    // frozen_unit_slug'ı olan (bkz. supabase/migrations/topics_frozen_unit_slug.sql) bir konu
    // arşiv ünitesine taşınmış olabilir — o ünite is_active=false olduğu için yukarıdaki
    // `units` sorgusu (is_active=true filtreli) onu hiç getirmedi, dolayısıyla unitPathById'de
    // karşılığı yok. Grade/lesson affiliation'ı hâlâ konunun GÜNCEL (arşiv) ünitesinden geliyor
    // — sadece ÜNİTE segmenti donmuş eski slug'la değiştiriliyor, konunun indekslenmiş URL'i
    // taşımadan önceki haliyle aynı kalsın diye.
    const frozenTopicUnitIds = Array.from(
      new Set(topics.filter((t) => t.frozen_unit_slug && !unitPathById.has(t.unit_id)).map((t) => t.unit_id))
    );
    const frozenUnitLessonGradeById = new Map<number, { lesson_id: number; grade_id: number }>();
    if (frozenTopicUnitIds.length) {
      const { data: frozenUnitsData } = await supabase
        .from('units')
        .select('id, lesson_id, grade_id')
        .in('id', frozenTopicUnitIds);
      for (const u of (frozenUnitsData as { id: number; lesson_id: number; grade_id: number }[] | null) || []) {
        frozenUnitLessonGradeById.set(u.id, { lesson_id: u.lesson_id, grade_id: u.grade_id });
      }
    }

    const topicPathById = new Map<number, string>();
    for (const t of topics) {
      const unitPath = unitPathById.get(t.unit_id);
      if (unitPath && t.slug) {
        // frozen_unit_slug set edilmişse (konu taşındı ama URL donduruldu) ÜNİTE segmenti
        // olarak canlı ünitenin slug'ı DEĞİL, donmuş eski slug kullanılır — bu yüzden
        // "kazanan ünite" (isWinningUnit) kontrolü sadece frozen olmayan konular için geçerli.
        const frozen = t.frozen_unit_slug;
        if (!frozen && !isWinningUnit(t.unit_id)) continue;
        const unitSlugForPath = frozen || unitPath.unitSlug;
        const path = `${unitPath.gradeSlug}/${unitPath.lessonSlug}/${unitSlugForPath}/${t.slug}`;
        topicPathById.set(t.id, path);
        if (!publishedTopicIds.has(t.id)) continue;
        entries.push({
          url: `${SITE_URL}/${path}`,
          changeFrequency: 'weekly',
          priority: 0.7,
        });
        continue;
      }
      // Konu şu an is_active=false bir ünitede (ör. Arşiv ünitesi) — normal unitPathById'de
      // karşılığı yok ama frozen_unit_slug varsa yine de eski (donmuş) URL ile sitemap'te
      // kalmaya devam eder, grade/lesson affiliation'ı ise frozenUnitLessonGradeById'den gelir.
      if (t.frozen_unit_slug && t.slug) {
        const lg = frozenUnitLessonGradeById.get(t.unit_id);
        const gradeSlug = lg ? gradeSlugById.get(lg.grade_id) : undefined;
        const lessonSlug = lg ? lessonSlugById.get(lg.lesson_id) : undefined;
        if (gradeSlug && lessonSlug) {
          const path = `${gradeSlug}/${lessonSlug}/${t.frozen_unit_slug}/${t.slug}`;
          topicPathById.set(t.id, path);
          if (!publishedTopicIds.has(t.id)) continue;
          entries.push({
            url: `${SITE_URL}/${path}`,
            changeFrequency: 'weekly',
            priority: 0.7,
          });
        }
      }
    }

    // Ünite tanıtım sayfaları (/sınıf/ders/ünite, bkz. [unitSlug]/page.tsx) indekslenebilir ama
    // sitemap'te hiç yoktu. Yayında en az bir konusu olmayan ünite sayfası boş bir liste
    // gösterir (ince içerik), onlar eklenmiyor; aynı yolu paylaşan "kaybeden" üniteler de.
    const unitIdsWithPublishedTopics = new Set(topics.filter((t) => publishedTopicIds.has(t.id)).map((t) => t.unit_id));
    for (const [unitId, unitPath] of unitPathById) {
      if (!unitIdsWithPublishedTopics.has(unitId) || !isWinningUnit(unitId)) continue;
      entries.push({
        url: `${SITE_URL}/${unitPath.gradeSlug}/${unitPath.lessonSlug}/${unitPath.unitSlug}`,
        changeFrequency: 'weekly',
        priority: 0.8,
      });
    }

    // Soru bankası sayfası (alt başlıklar + konu geneli, questions.topic_id tek kaynak)
    // yalnızca gerçekten sorusu olan konularda gösterilmeli. URL her zaman parametresiz
    // (taban) haliyle eklenir — ?soru=ID varyasyonları sitemap'e ASLA girmez, bunlar
    // canonical ile taban sayfaya birleşir. (/kavrama-testi artık yok, buraya yönleniyor.)
    for (const [topicId, topicPath] of topicPathById) {
      if (!topicIdsWithQuestions.has(topicId)) continue;
      entries.push({
        url: `${SITE_URL}/soru-bankasi/${topicPath}`,
        changeFrequency: 'weekly',
        priority: 0.75,
      });
    }
  } catch (error) {
    console.error('[sitemap] Dinamik URL üretimi başarısız:', error);
  }

  // Yazılı soruları: yalnız yayında ve sorusu olan yazılılar (getYaziliIndex zaten bunları döner).
  try {
    const yazili = await getYaziliIndex();
    if (yazili.length) entries.push({ url: `${SITE_URL}${YAZILI_INDEX_PATH}`, changeFrequency: 'weekly', priority: 0.8 });
    for (const g of yazili) {
      for (const h of gradeHubs(g)) {
        entries.push({ url: `${SITE_URL}${h.path}`, changeFrequency: 'weekly', priority: 0.8 });
        for (const l of h.lessons) entries.push({ url: `${SITE_URL}${l.exam.path}`, changeFrequency: 'weekly', priority: 0.8 });
      }
    }
  } catch (error) {
    console.error('[sitemap] Yazılı URL üretimi başarısız:', error);
  }

  return entries.filter((entry) => !excludedSitemapUrls.has(entry.url));
}
