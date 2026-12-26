import type { PreviewLessonProject, PreviewNarrationSegment, PreviewSceneDefinition } from '../types';

export const DOGU_VE_GUNEY_CEPHELERI_SLUG = 'dogu-ve-guney-cepheleri';

export const DOGU_VE_GUNEY_CEPHELERI_TOPIC_ROUTE =
  '/8-sinif/t-c-inkilap-tarihi-ve-ataturkculuk/milli-bir-destan-ya-istiklal-ya-olum/dogu-ve-guney-cepheleri';

export type SceneArchetype =
  | 'interface-simulation'
  | 'before-after'
  | 'process-flow'
  | 'data-visualization'
  | 'macro-focus'
  | 'knowledge-challenge'
  | 'spatial-transformation'
  | 'timeline-map';

export interface CueBeat {
  id: string;
  phrase: string;
  visualAction: string;
  animationId: string;
  learningPurpose: string;
}

export interface SceneVisualPlan {
  sceneId: string;
  title: string;
  learningObjective: string;
  archetype: SceneArchetype;
  narrationScript: string;
  narrationSegments: Array<{
    id: string;
    text: string;
    pauseAfterSec?: number;
  }>;
  visualTransformation: {
    initialState: string;
    action: string;
    finalState: string;
    physicalMovement: string;
    educationalMeaning: string;
  };
  cueBeats: CueBeat[];
  typography: string;
  soundDesign: string;
}

function estimateDurationSec(segments: Array<{ text: string; pauseAfterSec?: number }>): number {
  const totalChars = segments.reduce((sum, s) => sum + s.text.trim().length, 0);
  const totalPause = segments.reduce((sum, s) => sum + (s.pauseAfterSec ?? 0), 0);
  // Natural Turkish TTS ~13.5 chars/sec + pauses + 1s breathing room
  return Math.max(12, Math.ceil(totalChars / 13.5 + totalPause + 1));
}

function buildSceneDef(
  plan: SceneVisualPlan,
  order: number,
  subtitle: string,
  badgeLabel: string,
  phase: PreviewSceneDefinition['phase'],
  transition: PreviewSceneDefinition['transition'] = 'crossfade'
): PreviewSceneDefinition {
  const narrationSegments: PreviewNarrationSegment[] = plan.narrationSegments.map((s) => ({
    text: s.text,
    ...(s.pauseAfterSec !== undefined ? { pauseAfterSec: s.pauseAfterSec } : {}),
  }));
  const durationSec = estimateDurationSec(plan.narrationSegments);

  return {
    id: plan.sceneId,
    order,
    title: plan.title,
    subtitle,
    learningObjective: plan.learningObjective,
    curriculumOutcome: 'İTA.8.3.1',
    phase,
    durationSec,
    transition,
    visualDescription: `${plan.visualTransformation.initialState} ${plan.visualTransformation.action}`,
    visualElements: [
      { id: `${plan.sceneId}-primary`, label: plan.typography, role: 'hero' },
      { id: `${plan.sceneId}-motion`, label: plan.visualTransformation.physicalMovement, role: 'process' },
    ],
    animations: plan.cueBeats.map((cb, idx) => ({
      id: cb.animationId,
      target: cb.phrase,
      type: idx === 0 ? 'reveal' : 'highlight',
      startRatio: Number((idx / Math.max(1, plan.cueBeats.length)).toFixed(2)),
      endRatio: Number(((idx + 1) / Math.max(1, plan.cueBeats.length)).toFixed(2)),
      description: cb.visualAction,
    })),
    onScreenTexts: [plan.title, plan.typography],
    narrationScript: plan.narrationScript,
    narrationSegments,
    accentColor: '#0F766E',
    backgroundGradient: 'linear-gradient(135deg, #F8F5EE 0%, #F2EFE7 58%, #EAE6DC 100%)',
    badgeLabel,
  };
}

export const DOGU_VE_GUNEY_CEPHELERI_PLANS: SceneVisualPlan[] = [
  {
    sceneId: 'scene-01-iki-cephe-iki-farkli-mucadele',
    title: 'İki Cephe, İki Farklı Mücadele',
    learningObjective: 'Doğu ve Güney cephelerinin Millî Mücadele içindeki yerini kavramak.',
    archetype: 'timeline-map',
    narrationScript:
      "Bir ülke düşünün... Bir yanda düzenli orduyla yürütülen bir savaş, diğer yanda şehirlerini savunmak için birleşen halk. Millî Mücadele'de Türkiye, iki farklı cephede iki farklı direniş hikâyesi yaşadı. Peki bu mücadeleler nasıl zaferle sonuçlandı?",
    narrationSegments: [
      { id: 's01-1', text: 'Bir ülke düşünün... Bir yanda düzenli orduyla yürütülen bir savaş.', pauseAfterSec: 0.4 },
      { id: 's01-2', text: 'Diğer yanda şehirlerini savunmak için birleşen halk.', pauseAfterSec: 0.4 },
      { id: 's01-3', text: "Millî Mücadele'de Türkiye, iki farklı cephede iki farklı direniş hikâyesi yaşadı.", pauseAfterSec: 0.3 },
      { id: 's01-4', text: 'Peki bu mücadeleler nasıl zaferle sonuçlandı?', pauseAfterSec: 1.5 },
    ],
    visualTransformation: {
      initialState: 'Anadolu haritası tam görünür. Doğu ve Güney bölgeleri henüz işaretlenmemiş.',
      action: 'Doğu Anadolu’da askerî rota, Güney Anadolu’da üç şehir işaretçisi belirir.',
      finalState: 'Harita üzerinde Doğu Cephesi ve Güney Cephesi iki farklı görsel bölge olarak ayrılır.',
      physicalMovement: 'Harita hafifçe yaklaşır, Doğu hattı ve Güneydeki üç şehir işaretçisi sırayla belirir.',
      educationalMeaning: 'İki cephenin farklı mücadele yöntemlerine sahip olduğu sezdirilir.',
    },
    cueBeats: [
      { id: 'c01-1', phrase: 'düzenli orduyla yürütülen bir savaş', visualAction: 'Doğu Anadolu’da askerî birlik işaretleri belirir.', animationId: 'east-army', learningPurpose: 'Düzenli ordu cephesini tanıtmak.' },
      { id: 'c01-2', phrase: 'şehirlerini savunmak için birleşen halk', visualAction: 'Güneyde Antep, Maraş ve Urfa şehir işaretçileri açılır.', animationId: 'south-cities', learningPurpose: 'Halk direnişi şehirlerini göstermek.' },
      { id: 'c01-3', phrase: 'iki farklı direniş hikâyesi', visualAction: 'Haritada iki cephe farklı tonlarla vurgulanır.', animationId: 'two-fronts', learningPurpose: 'İki cepheyi karşılaştırmalı görmek.' },
      { id: 'c01-4', phrase: 'nasıl zaferle sonuçlandı', visualAction: 'Kamera iki bölge arasında kısa geçiş yapar.', animationId: 'hook-question', learningPurpose: 'Merak uyandırmak.' },
    ],
    typography: 'DOĞU VE GÜNEY CEPHELERİ',
    soundDesign: 'Düşük yoğunluklu tarihî belgesel müziği, cepheler belirdiğinde yumuşak vurgu.',
  },
  {
    sceneId: 'scene-02-dogu-cephesinin-ortaya-cikisi',
    title: "Doğu Cephesi'nin Ortaya Çıkışı",
    learningObjective: "Doğu Anadolu'daki işgal ve saldırı sürecinin nedenlerini anlamak.",
    archetype: 'timeline-map',
    narrationScript:
      "Birinci Dünya Savaşı'nın ardından Doğu Anadolu'da yeni bir tehlike ortaya çıktı. Ermeni silahlı güçleri, işgalci devletlerin desteğiyle bölgedeki Türk nüfusa yönelik saldırılar gerçekleştirdi. Mondros Ateşkes Antlaşması'nın 24. maddesi bu süreçte önemli bir gelişmeydi. Sevr Antlaşması hükümleri de bölgede bir Ermeni devleti kurulması hedefini gündeme getirdi.",
    narrationSegments: [
      { id: 's02-1', text: "Birinci Dünya Savaşı'nın ardından Doğu Anadolu'da yeni bir tehlike ortaya çıktı.", pauseAfterSec: 0.3 },
      { id: 's02-2', text: 'Ermeni silahlı güçleri, işgalci devletlerin desteğiyle bölgedeki Türk nüfusa yönelik saldırılar gerçekleştirdi.', pauseAfterSec: 0.3 },
      { id: 's02-3', text: "Mondros Ateşkes Antlaşması'nın 24. maddesi bu süreçte önemli bir gelişmeydi.", pauseAfterSec: 0.3 },
      { id: 's02-4', text: 'Sevr Antlaşması hükümleri de bölgede bir Ermeni devleti kurulması hedefini gündeme getirdi.', pauseAfterSec: 0.4 },
    ],
    visualTransformation: {
      initialState: 'Doğu Anadolu haritası ve dönemin siyasi sınırları görünür.',
      action: 'Mondros 24. madde kartı ve ardından Sevr haritası açılarak Doğu Anadolu üzerindeki talepler gösterilir.',
      finalState: 'Doğu Anadolu üzerinde askerî tehdit ve siyasi talepler ayrı katmanlarla gösterilir.',
      physicalMovement: 'Harita yakınlaşması, belge kartı açılışı ve Sevr haritası katmanının görünmesi.',
      educationalMeaning: "Doğu Cephesi'nin askerî ve siyasi nedenlerini birbirinden ayırarak kavratmak.",
    },
    cueBeats: [
      { id: 'c02-1', phrase: "Doğu Anadolu'da yeni bir tehlike", visualAction: 'Doğu Anadolu bölgesi haritada vurgulanır.', animationId: 'east-danger', learningPurpose: 'Bölgeyi konumlandırmak.' },
      { id: 'c02-2', phrase: 'Türk nüfusa yönelik saldırılar', visualAction: 'Dönemin tarihî fotoğrafı açılır.', animationId: 'east-photo', learningPurpose: 'Sahadaki durumu göstermek.' },
      { id: 'c02-3', phrase: '24. maddesi', visualAction: 'Mondros Ateşkes Antlaşması 24. madde metin kartı yakınlaşır.', animationId: 'mondros-24', learningPurpose: 'İşgal zeminini göstermek.' },
      { id: 'c02-4', phrase: 'Sevr Antlaşması hükümleri', visualAction: 'Sevr Antlaşması haritası açılır.', animationId: 'sevres-map', learningPurpose: 'Toprak taleplerini somutlaştırmak.' },
    ],
    typography: 'MONDROS • 24. MADDE • SEVR',
    soundDesign: 'Belge açılma sesi, harita geçişinde hafif düşük frekanslı vurgu.',
  },
  {
    sceneId: 'scene-03-kazim-karabekir-ve-15-kolordu',
    title: 'Kâzım Karabekir Paşa ve 15. Kolordu',
    learningObjective: "Doğu Cephesi'nin düzenli ordu tarafından yürütüldüğünü öğrenmek.",
    archetype: 'macro-focus',
    narrationScript:
      "Büyük Millet Meclisi, Doğu Anadolu'daki saldırılara karşı askerî bir çözüm için harekete geçti. Doğu Cephesi'nin komutanlığına Kâzım Karabekir Paşa getirildi. Onun emrindeki 15. Kolordu, Doğu Cephesi'nde mücadele edecek düzenli askerî birlikti.",
    narrationSegments: [
      { id: 's03-1', text: "Büyük Millet Meclisi, Doğu Anadolu'daki saldırılara karşı askerî bir çözüm için harekete geçti.", pauseAfterSec: 0.3 },
      { id: 's03-2', text: "Doğu Cephesi'nin komutanlığına Kâzım Karabekir Paşa getirildi.", pauseAfterSec: 0.4 },
      { id: 's03-3', text: "Onun emrindeki 15. Kolordu, Doğu Cephesi'nde mücadele edecek düzenli askerî birlikti.", pauseAfterSec: 0.5 },
    ],
    visualTransformation: {
      initialState: 'Kâzım Karabekir Paşa’nın gerçek portresi tam net görünür.',
      action: 'BMM binası fotoğrafı, komutan portresi ve 15. Kolordu birlik fotoğrafı sırayla odaklanır.',
      finalState: 'Komutan portresi ve 15. Kolordu birlik fotoğrafı arasında görsel ilişki kurulur.',
      physicalMovement: 'Portreye kontrollü yaklaşma ve 15. Kolordu fotoğrafına yatay odak kayması.',
      educationalMeaning: 'Komutan ve düzenli ordu arasındaki ilişkiyi somutlaştırmak.',
    },
    cueBeats: [
      { id: 'c03-1', phrase: 'Büyük Millet Meclisi', visualAction: 'Birinci TBMM binası fotoğrafı belirir.', animationId: 'bmm-building', learningPurpose: 'Siyasi iradeyi göstermek.' },
      { id: 'c03-2', phrase: 'Kâzım Karabekir Paşa', visualAction: 'Kâzım Karabekir Paşa portresine yaklaşılır.', animationId: 'karabekir-portrait', learningPurpose: 'Cephe komutanını tanıtmak.' },
      { id: 'c03-3', phrase: '15. Kolordu', visualAction: '15. Kolordu askerlerinin tarihî fotoğrafı açılır.', animationId: 'corps-photo', learningPurpose: 'Düzenli birliği göstermek.' },
      { id: 'c03-4', phrase: 'düzenli askerî birlikti', visualAction: 'Düzenli ordu vurgusu belirginleşir.', animationId: 'regular-army-badge', learningPurpose: 'Düzenli ordu niteliğini pekiştirmek.' },
    ],
    typography: 'KÂZIM KARABEKİR PAŞA • 15. KOLORDU',
    soundDesign: 'Hafif askerî ritim, portre geçişinde yumuşak vurgu.',
  },
  {
    sceneId: 'scene-04-dogu-cephesinde-taarruz',
    title: "Doğu Cephesi'nde Taarruz",
    learningObjective: "Doğu Cephesi'nde askerî harekâtın başlangıcını ve yönünü kavramak.",
    archetype: 'spatial-transformation',
    narrationScript:
      "28 Eylül 1920'de 15. Kolordu taarruza geçti. Doğu Cephesi'nde askerî üstünlük Millî Mücadele güçlerinin lehine değişmeye başladı. Birlikler, bölgedeki önemli şehirleri yeniden kontrol altına almak için harekete geçti.",
    narrationSegments: [
      { id: 's04-1', text: "28 Eylül 1920'de 15. Kolordu taarruza geçti.", pauseAfterSec: 0.3 },
      { id: 's04-2', text: "Doğu Cephesi'nde askerî üstünlük Millî Mücadele güçlerinin lehine değişmeye başladı.", pauseAfterSec: 0.4 },
      { id: 's04-3', text: 'Birlikler, bölgedeki önemli şehirleri yeniden kontrol altına almak için harekete geçti.', pauseAfterSec: 0.4 },
    ],
    visualTransformation: {
      initialState: 'Doğu Cephesi haritası, Erzurum, Sarıkamış ve Kars işaretlenmiş şekilde açılır.',
      action: '15. Kolordu taarruz rotası harita üzerinde çizilir ve harekât yönü ilerler.',
      finalState: 'Sarıkamış ve Kars işaretçileri kontrol değişimini gösterir.',
      physicalMovement: 'Rota çizimi, askerî ok hareketi ve harita yakınlaşması.',
      educationalMeaning: 'Askerî taarruzun coğrafi yönünü ve sonuçlarını kavratmak.',
    },
    cueBeats: [
      { id: 'c04-1', phrase: '28 Eylül 1920', visualAction: 'Tarih rozeti açılır.', animationId: 'date-28-sep', learningPurpose: 'Taarruz tarihini sabitlemek.' },
      { id: 'c04-2', phrase: '15. Kolordu taarruza geçti', visualAction: 'Erzurum’dan doğuya harekât oku çizilir.', animationId: 'attack-route', learningPurpose: 'Harekât yönünü göstermek.' },
      { id: 'c04-3', phrase: 'askerî üstünlük', visualAction: 'Haritadaki cephe alanı Millî Mücadele lehine döner.', animationId: 'front-shift', learningPurpose: 'Üstünlük değişimini göstermek.' },
      { id: 'c04-4', phrase: 'önemli şehirleri yeniden kontrol altına almak', visualAction: 'Sarıkamış ve Kars işaretçileri vurgulanır.', animationId: 'target-cities', learningPurpose: 'Hedef şehirleri göstermek.' },
    ],
    typography: '28 EYLÜL 1920',
    soundDesign: 'Hafif ritmik askerî vurgu, rota çizilirken hareket sesi.',
  },
  {
    sceneId: 'scene-05-sarikamis-kars-ve-gumru',
    title: "Sarıkamış, Kars ve Gümrü'nün Geri Alınması",
    learningObjective: "Doğu Cephesi'ndeki askerî kazanımları öğrenmek.",
    archetype: 'process-flow',
    narrationScript:
      "Önce Sarıkamış geri alındı. Ardından Kars yeniden kontrol altına alındı. İlerleyiş Gümrü'ye kadar ulaştı. Ermeni kuvvetleri yenilgiye uğratıldı ve diplomatik çözümün yolu açıldı.",
    narrationSegments: [
      { id: 's05-1', text: 'Önce Sarıkamış geri alındı.', pauseAfterSec: 0.3 },
      { id: 's05-2', text: 'Ardından Kars yeniden kontrol altına alındı.', pauseAfterSec: 0.3 },
      { id: 's05-3', text: "İlerleyiş Gümrü'ye kadar ulaştı.", pauseAfterSec: 0.3 },
      { id: 's05-4', text: 'Ermeni kuvvetleri yenilgiye uğratıldı ve diplomatik çözümün yolu açıldı.', pauseAfterSec: 0.5 },
    ],
    visualTransformation: {
      initialState: 'Sarıkamış, Kars ve Gümrü konumları gösterilen harita ve Sarıkamış fotoğrafı.',
      action: 'Şehirler ve tarihî fotoğrafları seslendirme sırasına göre tek tek vurgulanır.',
      finalState: 'Üç şehir üzerinde tarihî harekâtın tamamlandığını gösteren rota.',
      physicalMovement: 'Her şehirde işaretçi aydınlanması, rota uzaması ve şehir fotoğrafı geçişi.',
      educationalMeaning: 'Harekâtın aşamalı ilerleyişini göstermek.',
    },
    cueBeats: [
      { id: 'c05-1', phrase: 'Sarıkamış geri alındı', visualAction: 'Sarıkamış işaretçisi ve tarihî fotoğrafı belirginleşir.', animationId: 'city-sarikamis', learningPurpose: 'İlk geri alınan şehri göstermek.' },
      { id: 'c05-2', phrase: 'Kars yeniden kontrol altına alındı', visualAction: 'Kars işaretçisi ve tarihî Kars fotoğrafı açılır.', animationId: 'city-kars', learningPurpose: 'Kars başarısını göstermek.' },
      { id: 'c05-3', phrase: "Gümrü'ye kadar ulaştı", visualAction: 'Rota Gümrü’ye uzanır ve Gümrü fotoğrafı görünür.', animationId: 'city-gumru', learningPurpose: 'İlerleyişin son noktasını göstermek.' },
      { id: 'c05-4', phrase: 'Ermeni kuvvetleri yenilgiye uğratıldı', visualAction: 'Harekât haritası ve diplomatik geçiş tamamlanır.', animationId: 'victory-east', learningPurpose: 'Askerî zaferin diplomatik kapıyı açtığını kavramak.' },
    ],
    typography: 'SARIKAMIŞ → KARS → GÜMRÜ',
    soundDesign: 'Her şehir işaretlendiğinde hafif coğrafi işaretleme sesi.',
  },
  {
    sceneId: 'scene-06-general-harbord-raporu',
    title: 'General Harbord Raporu',
    learningObjective: "General Harbord Raporu'nun Doğu Cephesi açısından önemini kavramak.",
    archetype: 'macro-focus',
    narrationScript:
      "Doğu Anadolu'daki gelişmeler yalnızca askerî alanda değerlendirilmedi. General Harbord tarafından hazırlanan rapor, bölgedeki nüfus durumunu uluslararası kamuoyuna taşıdı. Raporda Ermenilerin bölgede nüfus çoğunluğuna sahip olmadığı ortaya kondu. Bu belge, Türklerin bölgedeki hak iddialarını destekleyen önemli bir uluslararası değerlendirmeydi.",
    narrationSegments: [
      { id: 's06-1', text: "Doğu Anadolu'daki gelişmeler yalnızca askerî alanda değerlendirilmedi.", pauseAfterSec: 0.3 },
      { id: 's06-2', text: 'General Harbord tarafından hazırlanan rapor, bölgedeki nüfus durumunu uluslararası kamuoyuna taşıdı.', pauseAfterSec: 0.3 },
      { id: 's06-3', text: 'Raporda Ermenilerin bölgede nüfus çoğunluğuna sahip olmadığı ortaya kondu.', pauseAfterSec: 0.4 },
      { id: 's06-4', text: 'Bu belge, Türklerin bölgedeki hak iddialarını destekleyen önemli bir uluslararası değerlendirmeydi.', pauseAfterSec: 0.5 },
    ],
    visualTransformation: {
      initialState: 'General Harbord portresi tam net görünür.',
      action: 'Portreden raporun tarihî belge görseline ve nüfus değerlendirme vurgusuna geçilir.',
      finalState: 'General Harbord portresi ve rapor görseli yan yana görünür.',
      physicalMovement: 'Portreden belgeye odak kayması ve belge üzerinde kontrollü yakınlaşma.',
      educationalMeaning: 'Uluslararası raporların siyasi ve diplomatik mücadeledeki rolünü kavratmak.',
    },
    cueBeats: [
      { id: 'c06-1', phrase: 'yalnızca askerî alanda değerlendirilmedi', visualAction: 'Diplomatik inceleme alanı açılır.', animationId: 'diplomatic-switch', learningPurpose: 'Askerî boyut dışındaki mücadeleyi tanıtmak.' },
      { id: 'c06-2', phrase: 'General Harbord', visualAction: 'General Harbord portresi vurgulanır.', animationId: 'harbord-portrait', learningPurpose: 'Raporu hazırlayan komutanı tanıtmak.' },
      { id: 'c06-3', phrase: 'nüfus çoğunluğuna sahip olmadığı', visualAction: 'Rapor bulgu kartı yakınlaşır.', animationId: 'harbord-finding', learningPurpose: 'Raporun temel sonucunu göstermek.' },
      { id: 'c06-4', phrase: 'uluslararası değerlendirmeydi', visualAction: 'Rapor dönem görseli tam odak olur.', animationId: 'harbord-doc', learningPurpose: 'Belgenin uluslararası değerini pekiştirmek.' },
    ],
    typography: 'GENERAL HARBORD RAPORU',
    soundDesign: 'Kâğıt açılma sesi, düşük yoğunluklu belgesel müziği.',
  },
  {
    sceneId: 'scene-07-gumru-antlasmasi',
    title: 'Gümrü Antlaşması',
    learningObjective: "Gümrü Antlaşması'nın tarihini ve temel hükümlerini öğrenmek.",
    archetype: 'before-after',
    narrationScript:
      "Askerî zaferin ardından diplomatik görüşmeler başladı. 3 Aralık 1920'de Ermenistan ile Gümrü Antlaşması imzalandı. Ermeniler, Sevr Antlaşması'nın geçersizliğini kabul etti. Ayrıca Doğu Anadolu üzerindeki toprak taleplerinden vazgeçti. Böylece askerî başarı diplomatik bir kazanıma dönüştü.",
    narrationSegments: [
      { id: 's07-1', text: 'Askerî zaferin ardından diplomatik görüşmeler başladı.', pauseAfterSec: 0.3 },
      { id: 's07-2', text: "3 Aralık 1920'de Ermenistan ile Gümrü Antlaşması imzalandı.", pauseAfterSec: 0.4 },
      { id: 's07-3', text: "Ermeniler, Sevr Antlaşması'nın geçersizliğini kabul etti.", pauseAfterSec: 0.4 },
      { id: 's07-4', text: 'Ayrıca Doğu Anadolu üzerindeki toprak taleplerinden vazgeçti.', pauseAfterSec: 0.4 },
      { id: 's07-5', text: 'Böylece askerî başarı diplomatik bir kazanıma dönüştü.', pauseAfterSec: 0.5 },
    ],
    visualTransformation: {
      initialState: 'Sevr haritasındaki talepler sol tarafta, Gümrü Antlaşması harita/belgesi sağda önizleme olarak yer alır.',
      action: '3 Aralık 1920 damgası belirir, Sevr haritası geri çekilir ve Gümrü antlaşma sonucu netleşir.',
      finalState: 'Gümrü Antlaşması sınır haritası ve 3 Aralık 1920 tarihi net görünür.',
      physicalMovement: 'Tarih damgası belirmesi, Sevr katmanının geri çekilmesi ve Gümrü sonucuna odak.',
      educationalMeaning: 'Askerî zaferin antlaşmayla siyasi sonuca dönüşmesini göstermek.',
    },
    cueBeats: [
      { id: 'c07-1', phrase: 'diplomatik görüşmeler başladı', visualAction: 'Askerî süreç diplomatik alana geçer.', animationId: 'diplo-start', learningPurpose: 'Savaşın masa başına taşındığını göstermek.' },
      { id: 'c07-2', phrase: '3 Aralık 1920', visualAction: 'Tarih damgası belirir.', animationId: 'date-3-dec', learningPurpose: 'Antlaşma tarihini öğretmek.' },
      { id: 'c07-3', phrase: "Sevr Antlaşması'nın geçersizliğini kabul etti", visualAction: 'Sevr talepleri geçersiz işaretiyle geri çekilir.', animationId: 'sevres-invalid', learningPurpose: 'Sevr’in reddini göstermek.' },
      { id: 'c07-4', phrase: 'toprak taleplerinden vazgeçti', visualAction: 'Doğu Anadolu talep alanı nötrleşir.', animationId: 'claims-dropped', learningPurpose: 'Sınır güvencesini göstermek.' },
      { id: 'c07-5', phrase: 'diplomatik bir kazanıma dönüştü', visualAction: 'Gümrü Antlaşması sonucu tam net görünür.', animationId: 'gumru-final', learningPurpose: 'Diplomatik zaferi pekiştirmek.' },
    ],
    typography: 'GÜMRÜ ANTLAŞMASI • 3 ARALIK 1920',
    soundDesign: 'Belge mühür sesi, sakin ve güçlü kapanış vurgusu.',
  },
  {
    sceneId: 'scene-08-gumrunun-tarihi-onemi',
    title: "Gümrü'nün Tarihî Önemi",
    learningObjective: "Gümrü Antlaşması'nın askerî ve siyasi sonuçlarını birbirinden ayırmak.",
    archetype: 'data-visualization',
    narrationScript:
      "Gümrü Antlaşması, Büyük Millet Meclisi Hükûmetinin uluslararası alandaki ilk askerî ve siyasi başarısıydı. Askerî başarı, 15. Kolordu'nun sahada kazandığı zaferdi. Siyasi başarı ise Ermenistan'ın Sevr'in geçersizliğini kabul etmesiydi. Ermenistan, BMM Hükûmetini uluslararası alanda tanıyan ilk devlet oldu.",
    narrationSegments: [
      { id: 's08-1', text: 'Gümrü Antlaşması, Büyük Millet Meclisi Hükûmetinin uluslararası alandaki ilk askerî ve siyasi başarısıydı.', pauseAfterSec: 0.4 },
      { id: 's08-2', text: "Askerî başarı, 15. Kolordu'nun sahada kazandığı zaferdi.", pauseAfterSec: 0.4 },
      { id: 's08-3', text: "Siyasi başarı ise Ermenistan'ın Sevr'in geçersizliğini kabul etmesiydi.", pauseAfterSec: 0.4 },
      { id: 's08-4', text: 'Ermenistan, BMM Hükûmetini uluslararası alanda tanıyan ilk devlet oldu.', pauseAfterSec: 0.6 },
    ],
    visualTransformation: {
      initialState: 'İki sütunlu başarı alanı ve Gümrü haritası.',
      action: 'İlk olarak 15. Kolordu askerî zaferi, ardından Gümrü diplomatik sonucu ve ilk tanıyan devlet bağlantısı açılır.',
      finalState: 'Askerî başarı ve siyasi başarı iki ayrı görsel odak olarak görünür.',
      physicalMovement: 'İki aşamalı kart açılışı ve BMM–Ermenistan diplomatik tanıma hattı çizimi.',
      educationalMeaning: 'Askerî ve siyasi başarı arasındaki farkı öğretmek.',
    },
    cueBeats: [
      { id: 'c08-1', phrase: 'ilk askerî ve siyasi başarısıydı', visualAction: 'İki farklı görsel alan açılır.', animationId: 'two-pillars', learningPurpose: 'Başarının iki boyutunu tanıtmak.' },
      { id: 'c08-2', phrase: 'Askerî başarı', visualAction: '15. Kolordu fotoğrafı belirir.', animationId: 'mil-success', learningPurpose: 'Sahadaki zaferi göstermek.' },
      { id: 'c08-3', phrase: 'Siyasi başarı', visualAction: 'Gümrü Antlaşması sonucu açılır.', animationId: 'pol-success', learningPurpose: 'Siyasi kazanımı göstermek.' },
      { id: 'c08-4', phrase: 'ilk devlet oldu', visualAction: 'Ermenistan ve BMM arasındaki diplomatik tanıma ilişkisi vurgulanır.', animationId: 'first-recognition', learningPurpose: 'İlk tanıyan devlet bilgisini pekiştirmek.' },
    ],
    typography: 'İLK ASKERÎ VE SİYASİ ZAFER',
    soundDesign: 'İki başarı türü arasında hafif ses geçişi.',
  },
  {
    sceneId: 'scene-09-guney-cephesinin-ortaya-cikisi',
    title: "Güney Cephesi'nin Ortaya Çıkışı",
    learningObjective: "Güney Cephesi'nin oluşum nedenlerini öğrenmek.",
    archetype: 'timeline-map',
    narrationScript:
      "Şimdi rotamızı Anadolu'nun güneyine çevirelim. Mondros Ateşkes Antlaşması'ndan sonra İngilizler Antep, Maraş ve Urfa'yı işgal etti. Daha sonra bu şehirleri Fransızlara devretti. Fransızların bölgedeki Ermenilerle iş birliği yaparak baskı uygulaması üzerine Güney Cephesi'nde direniş başladı.",
    narrationSegments: [
      { id: 's09-1', text: "Şimdi rotamızı Anadolu'nun güneyine çevirelim.", pauseAfterSec: 0.3 },
      { id: 's09-2', text: "Mondros Ateşkes Antlaşması'ndan sonra İngilizler Antep, Maraş ve Urfa'yı işgal etti.", pauseAfterSec: 0.4 },
      { id: 's09-3', text: 'Daha sonra bu şehirleri Fransızlara devretti.', pauseAfterSec: 0.3 },
      { id: 's09-4', text: "Fransızların bölgedeki Ermenilerle iş birliği yaparak baskı uygulaması üzerine Güney Cephesi'nde direniş başladı.", pauseAfterSec: 0.5 },
    ],
    visualTransformation: {
      initialState: 'Güney Anadolu haritası.',
      action: 'Antep, Maraş ve Urfa işaretçileri belirir, İngiliz işgalinden Fransız devrine geçiş gösterilir.',
      finalState: 'Üç şehir aynı harita üzerinde işaretlenmiş, Güney Cephesi vurgulanmış olur.',
      physicalMovement: 'Kamera güneye kayar, şehir işaretçileri sırayla açılır.',
      educationalMeaning: "Güney Cephesi'nin coğrafi kapsamını ve oluşum nedenlerini açıklamak.",
    },
    cueBeats: [
      { id: 'c09-1', phrase: "Anadolu'nun güneyine çevirelim", visualAction: 'Harita Güney Anadolu’ya odaklanır.', animationId: 'pan-south', learningPurpose: 'Coğrafi geçişi sağlamak.' },
      { id: 'c09-2', phrase: "Antep, Maraş ve Urfa'yı işgal etti", visualAction: 'Üç şehir haritada işaretlenir.', animationId: 'mark-3-cities', learningPurpose: 'İşgal edilen şehirleri göstermek.' },
      { id: 'c09-3', phrase: 'Fransızlara devretti', visualAction: 'İşgal kontrol etiketi İngilizlerden Fransızlara geçer.', animationId: 'handover-france', learningPurpose: 'İşgal devrini göstermek.' },
      { id: 'c09-4', phrase: "Güney Cephesi'nde direniş başladı", visualAction: 'Güney Cephesi kolajı ve direniş vurgusu açılır.', animationId: 'south-resistance', learningPurpose: 'Direnişin nedenini kavramak.' },
    ],
    typography: 'ANTEP • MARAŞ • URFA',
    soundDesign: 'Harita geçiş sesi, düşük seviyeli tarihî atmosfer.',
  },
  {
    sceneId: 'scene-10-kuvayi-milliye',
    title: 'Kuvâ-yı Millîye: Halkın Direnişi',
    learningObjective: "Güney Cephesi'nin Doğu Cephesi'nden farklı olarak halk direnişiyle yürütüldüğünü kavramak.",
    archetype: 'before-after',
    narrationScript:
      "Güney Cephesi'nde düzenli ordu birlikleri bulunmuyordu. Savunmayı halkın kendi imkânlarıyla oluşturduğu Kuvâ-yı Millîye birlikleri üstlendi. Yerel halk, gönüllü birlikler hâlinde birleşerek şehirlerini savundu. Mustafa Kemal Paşa da bölge halkını örgütlemek amacıyla subaylar görevlendirdi.",
    narrationSegments: [
      { id: 's10-1', text: "Güney Cephesi'nde düzenli ordu birlikleri bulunmuyordu.", pauseAfterSec: 0.3 },
      { id: 's10-2', text: "Savunmayı halkın kendi imkânlarıyla oluşturduğu Kuvâ-yı Millîye birlikleri üstlendi.", pauseAfterSec: 0.4 },
      { id: 's10-3', text: 'Yerel halk, gönüllü birlikler hâlinde birleşerek şehirlerini savundu.', pauseAfterSec: 0.4 },
      { id: 's10-4', text: 'Mustafa Kemal Paşa da bölge halkını örgütlemek amacıyla subaylar görevlendirdi.', pauseAfterSec: 0.5 },
    ],
    visualTransformation: {
      initialState: 'Düzenli ordu bulunmayan boş birlik alanı ve Kuvâ-yı Millîye önizlemesi.',
      action: 'Kuvâ-yı Millîye tarihî fotoğrafı açılır ve yerel savunma noktaları birbirine bağlanır.',
      finalState: 'Farklı yerel birlikler ortak bir savunma hattı oluşturur.',
      physicalMovement: 'Fotoğraf yakınlaşması ve yerel savunma noktalarının birleşme animasyonu.',
      educationalMeaning: 'Halkın kendi imkânlarıyla örgütlenmesinin önemini anlatmak.',
    },
    cueBeats: [
      { id: 'c10-1', phrase: 'düzenli ordu birlikleri bulunmuyordu', visualAction: 'Düzenli ordu yokluğu vurgulanır.', animationId: 'no-regular', learningPurpose: 'Cephenin temel farkını göstermek.' },
      { id: 'c10-2', phrase: 'Kuvâ-yı Millîye birlikleri', visualAction: 'Kuvâ-yı Millîye tarihî fotoğrafı tam net açılır.', animationId: 'kuva-photo', learningPurpose: 'Halk milislerini göstermek.' },
      { id: 'c10-3', phrase: 'gönüllü birlikler hâlinde birleşerek', visualAction: 'Yerel direniş noktaları birleşir.', animationId: 'volunteer-unite', learningPurpose: 'Dayanışmayı göstermek.' },
      { id: 'c10-4', phrase: 'subaylar görevlendirdi', visualAction: 'Örgütlenme desteği kartı açılır.', animationId: 'officers-sent', learningPurpose: 'Mustafa Kemal Paşa’nın desteğini göstermek.' },
    ],
    typography: 'KUVÂ-YI MİLLÎYE',
    soundDesign: 'Sivil ve kararlı tarihî atmosfer.',
  },
  {
    sceneId: 'scene-11-maras-direnisi',
    title: 'Maraş Direnişi: Sütçü İmam',
    learningObjective: "Maraş direnişinin başlamasında Sütçü İmam'ın rolünü kavramak.",
    archetype: 'macro-focus',
    narrationScript:
      "Maraş'ta Fransız ve Ermeni güçlerinin baskılarına karşı halk direnişi başladı. Sütçü İmam, yaşanan taşkınlıklara karşı gösterdiği tepkiyle Maraş direnişinin sembol isimlerinden biri oldu. Rıdvan Hoca da şehirdeki direnişin önemli isimleri arasında yer aldı. Maraş halkı 22 gün süren mücadele sonunda şehri düşmandan temizledi.",
    narrationSegments: [
      { id: 's11-1', text: "Maraş'ta Fransız ve Ermeni güçlerinin baskılarına karşı halk direnişi başladı.", pauseAfterSec: 0.3 },
      { id: 's11-2', text: 'Sütçü İmam, yaşanan taşkınlıklara karşı gösterdiği tepkiyle Maraş direnişinin sembol isimlerinden biri oldu.', pauseAfterSec: 0.4 },
      { id: 's11-3', text: 'Rıdvan Hoca da şehirdeki direnişin önemli isimleri arasında yer aldı.', pauseAfterSec: 0.4 },
      { id: 's11-4', text: 'Maraş halkı 22 gün süren mücadele sonunda şehri düşmandan temizledi.', pauseAfterSec: 0.5 },
    ],
    visualTransformation: {
      initialState: 'Maraş şehir fotoğrafı ve Sütçü İmam portresi.',
      action: 'Sütçü İmam portresi, Maraş Ulu Camii (Rıdvan Hoca) fotoğrafı ve 22 günlük zaman çizelgesi ilerler.',
      finalState: 'Maraş şehir görüntüsü üzerinde 22 günlük direniş vurgusu belirir.',
      physicalMovement: 'Portre yakınlaşması ve 22 günlük zaman çubuğunun dolması.',
      educationalMeaning: 'Yerel önderlerin halk direnişindeki rolünü göstermek.',
    },
    cueBeats: [
      { id: 'c11-1', phrase: "Maraş'ta", visualAction: 'Maraş tarihî şehir fotoğrafı görünür.', animationId: 'maras-city', learningPurpose: 'Mekânı tanıtmak.' },
      { id: 'c11-2', phrase: 'Sütçü İmam', visualAction: 'Sütçü İmam portresi odaklanır.', animationId: 'sutcu-imam', learningPurpose: 'Sembol ismi tanıtmak.' },
      { id: 'c11-3', phrase: 'Rıdvan Hoca', visualAction: 'Maraş Ulu Camii tarihî görseli ve Rıdvan Hoca kartı açılır.', animationId: 'ridvan-hoca', learningPurpose: 'Manevi önderliği göstermek.' },
      { id: 'c11-4', phrase: '22 gün süren mücadele', visualAction: '22 günlük zaman çizelgesi tamamlanır.', animationId: 'maras-22-days', learningPurpose: 'Direniş süresini pekiştirmek.' },
    ],
    typography: 'MARAŞ • 22 GÜN',
    soundDesign: 'Kontrollü dramatik müzik, portre geçişlerinde yumuşak vurgu.',
  },
  {
    sceneId: 'scene-12-urfa-direnisi',
    title: 'Urfa Direnişi: Ali Saip Bey ve Onikiler',
    learningObjective: "Urfa'daki direnişin örgütlenme biçimini öğrenmek.",
    archetype: 'process-flow',
    narrationScript:
      "Urfa'da direnişin örgütlenmesinde Ali Saip Bey önemli rol oynadı. Onikiler grubu da halkın örgütlenmesinde etkili oldu. Yerel önderler halkı bir araya getirdi. Onikiler grubu Fransızlara bir ültimatom vererek şehrin boşaltılmasını istedi. Mücadele sonucunda Fransızlar Urfa'dan çekilmek zorunda kaldı.",
    narrationSegments: [
      { id: 's12-1', text: "Urfa'da direnişin örgütlenmesinde Ali Saip Bey önemli rol oynadı.", pauseAfterSec: 0.3 },
      { id: 's12-2', text: 'Onikiler grubu da halkın örgütlenmesinde etkili oldu.', pauseAfterSec: 0.3 },
      { id: 's12-3', text: 'Yerel önderler halkı bir araya getirdi.', pauseAfterSec: 0.3 },
      { id: 's12-4', text: 'Onikiler grubu Fransızlara bir ültimatom vererek şehrin boşaltılmasını istedi.', pauseAfterSec: 0.4 },
      { id: 's12-5', text: "Mücadele sonucunda Fransızlar Urfa'dan çekilmek zorunda kaldı.", pauseAfterSec: 0.5 },
    ],
    visualTransformation: {
      initialState: 'Urfa tarihî kalesi ve şehir fotoğrafı ile Ali Saip Bey portresi.',
      action: 'Ali Saip Bey, Onikiler örgütlenmesi ve ültimatom kartı sırayla açılır, şehir kurtuluşu vurgulanır.',
      finalState: 'Urfa’nın işgalden kurtuluşunu temsil eden şehir fotoğrafı ve sonuç kartı görünür.',
      physicalMovement: 'Akış adımlarının bağlanması ve Urfa fotoğrafına odaklanma.',
      educationalMeaning: 'Yerel örgütlenme ve kararlı siyasi girişimin önemini anlatmak.',
    },
    cueBeats: [
      { id: 'c12-1', phrase: 'Ali Saip Bey', visualAction: 'Ali Saip Bey portresi görünür.', animationId: 'ali-saip', learningPurpose: 'Urfa önderini tanıtmak.' },
      { id: 'c12-2', phrase: 'Onikiler grubu', visualAction: 'Onikiler yerel örgütlenme kartı açılır.', animationId: 'onikiler', learningPurpose: 'Yerel grubu tanıtmak.' },
      { id: 'c12-3', phrase: 'halkı bir araya getirdi', visualAction: 'Direniş noktaları birleşir.', animationId: 'urfa-unite', learningPurpose: 'Toplumsal birliği göstermek.' },
      { id: 'c12-4', phrase: 'ültimatom vererek', visualAction: 'Ültimatom metin kartı yakınlaşır.', animationId: 'ultimatum', learningPurpose: 'Siyasi kararlılığı göstermek.' },
      { id: 'c12-5', phrase: "Fransızlar Urfa'dan çekilmek zorunda kaldı", visualAction: 'Urfa kurtuluş işareti açılır.', animationId: 'urfa-free', learningPurpose: 'Sonucu göstermek.' },
    ],
    typography: 'URFA • ALİ SAİP BEY • ONİKİLER',
    soundDesign: 'Belge geçişinde hafif kâğıt sesi, kurtuluş anında ölçülü vurgu.',
  },
  {
    sceneId: 'scene-13-antep-savunmasi-sahin-bey',
    title: 'Antep Savunması: Şahin Bey',
    learningObjective: "Şahin Bey'in Antep savunmasındaki rolünü öğrenmek.",
    archetype: 'macro-focus',
    narrationScript:
      "Antep'te direnişin en önemli isimlerinden biri Şahin Bey'di. Antep-Kilis yolunda Fransızların ikmal hatlarına karşı mücadele etti. Şahin Bey, Kuvâ-yı Millîye birlikleriyle birlikte işgal güçlerinin ilerleyişini zorlaştırdı. Bu mücadele sırasında şehit düştü. Onun direnişi Antep savunmasının sembollerinden biri hâline geldi.",
    narrationSegments: [
      { id: 's13-1', text: "Antep'te direnişin en önemli isimlerinden biri Şahin Bey'di.", pauseAfterSec: 0.3 },
      { id: 's13-2', text: 'Antep-Kilis yolunda Fransızların ikmal hatlarına karşı mücadele etti.', pauseAfterSec: 0.4 },
      { id: 's13-3', text: 'Şahin Bey, Kuvâ-yı Millîye birlikleriyle birlikte işgal güçlerinin ilerleyişini zorlaştırdı.', pauseAfterSec: 0.4 },
      { id: 's13-4', text: 'Bu mücadele sırasında şehit düştü.', pauseAfterSec: 0.4 },
      { id: 's13-5', text: 'Onun direnişi Antep savunmasının sembollerinden biri hâline geldi.', pauseAfterSec: 0.5 },
    ],
    visualTransformation: {
      initialState: 'Şahin Bey portresi tam net görünür.',
      action: 'Antep–Kilis ikmal yolu haritası çizilir, direniş noktası vurgulanır ve Antep şehir fotoğrafı açılır.',
      finalState: 'Şahin Bey portresi ve Antep savunma haritası birlikte görünür.',
      physicalMovement: 'Portre yakınlaşması, Antep-Kilis hattında rota çizimi ve şehir fotoğrafı geçişi.',
      educationalMeaning: "Şahin Bey'in ikmal yollarına karşı yürüttüğü mücadelenin önemini göstermek.",
    },
    cueBeats: [
      { id: 'c13-1', phrase: "Şahin Bey'di", visualAction: 'Şahin Bey portresi vurgulanır.', animationId: 'sahin-bey', learningPurpose: 'Kahramanı tanıtmak.' },
      { id: 'c13-2', phrase: 'Antep-Kilis yolunda', visualAction: 'Antep–Kilis harita hattı açılır.', animationId: 'antep-kilis', learningPurpose: 'Mücadele hattını göstermek.' },
      { id: 'c13-3', phrase: 'ikmal hatlarına karşı mücadele etti', visualAction: 'İkmal kesme rotası hareketle çizilir.', animationId: 'supply-block', learningPurpose: 'Stratejik önemi göstermek.' },
      { id: 'c13-4', phrase: 'şehit düştü', visualAction: 'Portreye sakin, saygılı yakınlaşma.', animationId: 'martyr-tribute', learningPurpose: 'Fedakârlığı vurgulamak.' },
      { id: 'c13-5', phrase: 'Antep savunmasının sembollerinden', visualAction: 'Gaziantep Kalesi fotoğrafı açılır.', animationId: 'antep-castle', learningPurpose: 'Şehir savunmasıyla bağlamak.' },
    ],
    typography: 'ŞAHİN BEY • ANTEP SAVUNMASI',
    soundDesign: 'Duygusal ancak abartısız tarihî belgesel müziği.',
  },
  {
    sceneId: 'scene-14-antepin-11-aylik-direnisi',
    title: "Antep'in 11 Aylık Direnişi",
    learningObjective: 'Antep savunmasının uzunluğunu ve önemini kavramak.',
    archetype: 'data-visualization',
    narrationScript:
      "Antep halkı, işgal karşısında uzun süre direndi. Şahin Bey'in mücadelesiyle simgeleşen savunma, Kuvâ-yı Millîye birlikleri ve halkın dayanışmasıyla sürdürüldü. Antep'teki direniş yaklaşık 11 ay boyunca devam etti. Bu mücadele, Millî Mücadele'nin en dikkat çekici şehir savunmalarından biri oldu.",
    narrationSegments: [
      { id: 's14-1', text: 'Antep halkı, işgal karşısında uzun süre direndi.', pauseAfterSec: 0.3 },
      { id: 's14-2', text: "Şahin Bey'in mücadelesiyle simgeleşen savunma, Kuvâ-yı Millîye birlikleri ve halkın dayanışmasıyla sürdürüldü.", pauseAfterSec: 0.4 },
      { id: 's14-3', text: "Antep'teki direniş yaklaşık 11 ay boyunca devam etti.", pauseAfterSec: 0.5 },
      { id: 's14-4', text: "Bu mücadele, Millî Mücadele'nin en dikkat çekici şehir savunmalarından biri oldu.", pauseAfterSec: 0.5 },
    ],
    visualTransformation: {
      initialState: 'Antep savunması tarihî fotoğrafı tam net görünür.',
      action: '11 aylık zaman çizelgesi ilerler ve Kuvâ-yı Millîye dayanışma vurgusu açılır.',
      finalState: '11 aylık savunma süresi büyük ve net biçimde gösterilir.',
      physicalMovement: '11 aylık zaman çubuğunun adım adım dolması ve fotoğraf odaklanması.',
      educationalMeaning: 'Direnişin süresini ve halkın dayanıklılığını kavratmak.',
    },
    cueBeats: [
      { id: 'c14-1', phrase: 'Antep halkı', visualAction: 'Antep savunması tarihî fotoğrafı açılır.', animationId: 'antep-people', learningPurpose: 'Halk savunmasını göstermek.' },
      { id: 'c14-2', phrase: 'Kuvâ-yı Millîye birlikleri', visualAction: 'Dayanışma kartı ve milis vurgusu görünür.', animationId: 'antep-kuva', learningPurpose: 'Örgütlü direnişi göstermek.' },
      { id: 'c14-3', phrase: '11 ay boyunca', visualAction: '11 aylık zaman çizelgesi ilerler.', animationId: 'timeline-11m', learningPurpose: 'Sürenin uzunluğunu somutlaştırmak.' },
      { id: 'c14-4', phrase: 'şehir savunmalarından biri oldu', visualAction: 'Antep tarihî fotoğrafı vurgulanır.', animationId: 'antep-legacy', learningPurpose: 'Tarihî önemi pekiştirmek.' },
    ],
    typography: 'ANTEP • 11 AYLIK DİRENİŞ',
    soundDesign: 'Zaman çizelgesinde hafif ritmik ses, sonunda ölçülü vurgu.',
  },
  {
    sceneId: 'scene-15-diger-direnis-onderleri',
    title: "Güney Cephesi'ndeki Diğer Direniş Önderleri",
    learningObjective: "Güney Cephesi'ndeki yerel önderlerin katkılarını tanımak.",
    archetype: 'before-after',
    narrationScript:
      "Güney Cephesi'ndeki direniş yalnızca tek bir şehirde yaşanmadı. Maraş'ta Sütçü İmam ve Rıdvan Hoca öne çıktı. Urfa'da Ali Saip Bey ve Onikiler grubu etkili oldu. Antep'te ise Şahin Bey ve Kılıç Ali Bey öne çıktı. Bu önderler halkın ortak direniş iradesini güçlendirdi.",
    narrationSegments: [
      { id: 's15-1', text: "Güney Cephesi'ndeki direniş yalnızca tek bir şehirde yaşanmadı.", pauseAfterSec: 0.3 },
      { id: 's15-2', text: "Maraş'ta Sütçü İmam ve Rıdvan Hoca öne çıktı.", pauseAfterSec: 0.3 },
      { id: 's15-3', text: "Urfa'da Ali Saip Bey ve Onikiler grubu etkili oldu.", pauseAfterSec: 0.3 },
      { id: 's15-4', text: "Antep'te ise Şahin Bey ve Kılıç Ali Bey öne çıktı.", pauseAfterSec: 0.3 },
      { id: 's15-5', text: 'Bu önderler halkın ortak direniş iradesini güçlendirdi.', pauseAfterSec: 0.5 },
    ],
    visualTransformation: {
      initialState: 'Güney Anadolu haritası ve üç şehir.',
      action: 'Her şehir için ilgili önderlerin portre kartları seslendirme sırasıyla açılır.',
      finalState: 'Üç şehir ve yerel önderleri ortak direniş hattında birleşir.',
      physicalMovement: 'Şehir kartlarının sırayla açılması ve ortak direniş bağlantısının çizilmesi.',
      educationalMeaning: 'Farklı yerel önderlerin ortak mücadeledeki rolünü ilişkilendirmek.',
    },
    cueBeats: [
      { id: 'c15-1', phrase: "Maraş'ta Sütçü İmam ve Rıdvan Hoca", visualAction: 'Maraş kartı ve Sütçü İmam portresi açılır.', animationId: 'leaders-maras', learningPurpose: 'Maraş önderlerini hatırlatmak.' },
      { id: 'c15-2', phrase: "Urfa'da Ali Saip Bey ve Onikiler grubu", visualAction: 'Urfa kartı ve Ali Saip Bey portresi açılır.', animationId: 'leaders-urfa', learningPurpose: 'Urfa önderlerini hatırlatmak.' },
      { id: 'c15-3', phrase: "Antep'te ise Şahin Bey ve Kılıç Ali Bey", visualAction: 'Antep kartı, Şahin Bey ve Kılıç Ali Bey portreleri açılır.', animationId: 'leaders-antep', learningPurpose: 'Antep önderlerini tanıtmak.' },
      { id: 'c15-4', phrase: 'ortak direniş iradesini güçlendirdi', visualAction: 'Üç şehir ortak direniş bandında birleşir.', animationId: 'leaders-unite', learningPurpose: 'Ortak iradeyi pekiştirmek.' },
    ],
    typography: 'ÜÇ ŞEHİR • ORTAK DİRENİŞ',
    soundDesign: 'Şehirler arasında yumuşak geçiş efektleri.',
  },
  {
    sceneId: 'scene-16-ankara-antlasmasi',
    title: 'Ankara Antlaşması',
    learningObjective: "Ankara Antlaşması'nın Güney Cephesi'ni kapattığını öğrenmek.",
    archetype: 'timeline-map',
    narrationScript:
      "Sakarya Zaferi'nin ardından diplomatik süreç hızlandı. Türkiye Büyük Millet Meclisi Hükûmeti ile Fransa arasında 20 Ekim 1921'de Ankara Antlaşması imzalandı. Bu antlaşmayla Güney Cephesi'ndeki savaş resmen sona erdi. Türkiye, güneydeki askerî mücadelesini diplomatik bir anlaşmayla tamamladı.",
    narrationSegments: [
      { id: 's16-1', text: "Sakarya Zaferi'nin ardından diplomatik süreç hızlandı.", pauseAfterSec: 0.3 },
      { id: 's16-2', text: "Türkiye Büyük Millet Meclisi Hükûmeti ile Fransa arasında 20 Ekim 1921'de Ankara Antlaşması imzalandı.", pauseAfterSec: 0.4 },
      { id: 's16-3', text: "Bu antlaşmayla Güney Cephesi'ndeki savaş resmen sona erdi.", pauseAfterSec: 0.4 },
      { id: 's16-4', text: 'Türkiye, güneydeki askerî mücadelesini diplomatik bir anlaşmayla tamamladı.', pauseAfterSec: 0.5 },
    ],
    visualTransformation: {
      initialState: 'Güney Cephesi haritası, direniş noktaları görünür.',
      action: '20 Ekim 1921 damgası ve Ankara Antlaşması gerçek belgesi açılır; savaş işaretleri kapanır.',
      finalState: 'Antlaşma belgesi ve kapanmış cephe haritası birlikte görünür.',
      physicalMovement: 'Belge yakınlaşması, harita üzerindeki çatışma işaretlerinin kalkması.',
      educationalMeaning: 'Askerî direnişin diplomatik çözümle sona ermesini göstermek.',
    },
    cueBeats: [
      { id: 'c16-1', phrase: "Sakarya Zaferi'nin ardından", visualAction: 'Zaman çizelgesinde Sakarya Zaferi işaretlenir.', animationId: 'sakarya-link', learningPurpose: 'Tarihsel bağlamı kurmak.' },
      { id: 'c16-2', phrase: '20 Ekim 1921', visualAction: '20 Ekim 1921 tarih damgası belirir.', animationId: 'date-20-oct', learningPurpose: 'Antlaşma tarihini öğretmek.' },
      { id: 'c16-3', phrase: 'Ankara Antlaşması imzalandı', visualAction: 'Ankara Antlaşması belgesi açılır.', animationId: 'ankara-doc', learningPurpose: 'Gerçek belgeyi göstermek.' },
      { id: 'c16-4', phrase: "Güney Cephesi'ndeki savaş resmen sona erdi", visualAction: 'Haritadaki cephe kapanış işareti belirir.', animationId: 'south-closed', learningPurpose: 'Cephenin kapanışını vurgulamak.' },
    ],
    typography: 'ANKARA ANTLAŞMASI • 20 EKİM 1921',
    soundDesign: 'Belge mühür sesi ve sakin tamamlanma vurgusu.',
  },
  {
    sceneId: 'scene-17-sehir-unvanlari',
    title: "Maraş, Urfa ve Antep'in Unvanları",
    learningObjective: "TBMM tarafından verilen şehir unvanlarını ve İstiklal Madalyası'nı öğrenmek.",
    archetype: 'data-visualization',
    narrationScript:
      "Güney Cephesi'nde gösterilen cesaret ve fedakârlık unutulmadı. Maraş'a Kahraman unvanı verildi. Urfa'ya Şanlı unvanı verildi. Antep'e ise Gazi unvanı verildi. Bu şehirler ayrıca İstiklal Madalyası ile onurlandırıldı.",
    narrationSegments: [
      { id: 's17-1', text: "Güney Cephesi'nde gösterilen cesaret ve fedakârlık unutulmadı.", pauseAfterSec: 0.3 },
      { id: 's17-2', text: "Maraş'a Kahraman unvanı verildi.", pauseAfterSec: 0.3 },
      { id: 's17-3', text: "Urfa'ya Şanlı unvanı verildi.", pauseAfterSec: 0.3 },
      { id: 's17-4', text: "Antep'e ise Gazi unvanı verildi.", pauseAfterSec: 0.3 },
      { id: 's17-5', text: 'Bu şehirler ayrıca İstiklal Madalyası ile onurlandırıldı.', pauseAfterSec: 0.4 },
    ],
    visualTransformation: {
      initialState: 'Maraş şehir fotoğrafı görünür.',
      action: 'Üç şehir ve unvanları sırayla açılır, ardından İstiklal Madalyası fotoğrafı odaklanır.',
      finalState: 'Üç şehir, unvanları ve İstiklal Madalyası bir arada görünür.',
      physicalMovement: 'Şehir kartlarının sırayla açılması ve madalya fotoğrafının parlamadan netleşmesi.',
      educationalMeaning: 'Şehir isimleri ile tarihî unvanlar arasında bağlantı kurmak.',
    },
    cueBeats: [
      { id: 'c17-1', phrase: "Maraş'a Kahraman unvanı", visualAction: 'Kahramanmaraş unvan kartı açılır.', animationId: 'title-kahraman', learningPurpose: 'Maraş unvanını öğretmek.' },
      { id: 'c17-2', phrase: "Urfa'ya Şanlı unvanı", visualAction: 'Şanlıurfa unvan kartı açılır.', animationId: 'title-sanli', learningPurpose: 'Urfa unvanını öğretmek.' },
      { id: 'c17-3', phrase: "Antep'e ise Gazi unvanı", visualAction: 'Gaziantep unvan kartı açılır.', animationId: 'title-gazi', learningPurpose: 'Antep unvanını öğretmek.' },
      { id: 'c17-4', phrase: 'İstiklal Madalyası', visualAction: 'İstiklal Madalyası gerçek fotoğrafı açılır.', animationId: 'medal-photo', learningPurpose: 'Madalya onurunu göstermek.' },
    ],
    typography: 'KAHRAMAN • ŞANLI • GAZİ',
    soundDesign: 'Her unvan belirirken hafif vurgu sesi, madalyada gururlu müzik.',
  },
  {
    sceneId: 'scene-18-cephelerin-karsilastirilmasi',
    title: 'Doğu ve Güney Cephelerinin Karşılaştırılması',
    learningObjective: 'İki cephedeki mücadele yöntemlerinin farkını kavramak.',
    archetype: 'before-after',
    narrationScript:
      "Şimdi iki cepheyi karşılaştıralım. Doğu Cephesi'nde 15. Kolordu, düzenli orduyla mücadele etti. Güney Cephesi'nde ise halkın oluşturduğu Kuvâ-yı Millîye birlikleri direnişi üstlendi. Doğu Cephesi Gümrü Antlaşması'yla önemli bir diplomatik sonuca ulaştı. Güney Cephesi ise Ankara Antlaşması'yla kapandı.",
    narrationSegments: [
      { id: 's18-1', text: 'Şimdi iki cepheyi karşılaştıralım.', pauseAfterSec: 0.3 },
      { id: 's18-2', text: "Doğu Cephesi'nde 15. Kolordu, düzenli orduyla mücadele etti.", pauseAfterSec: 0.4 },
      { id: 's18-3', text: "Güney Cephesi'nde ise halkın oluşturduğu Kuvâ-yı Millîye birlikleri direnişi üstlendi.", pauseAfterSec: 0.4 },
      { id: 's18-4', text: "Doğu Cephesi Gümrü Antlaşması'yla önemli bir diplomatik sonuca ulaştı.", pauseAfterSec: 0.3 },
      { id: 's18-5', text: "Güney Cephesi ise Ankara Antlaşması'yla kapandı.", pauseAfterSec: 0.5 },
    ],
    visualTransformation: {
      initialState: 'İki cephe karşılaştırma alanı.',
      action: 'Doğu tarafında 15. Kolordu ve Gümrü, Güney tarafında Kuvâ-yı Millîye ve Ankara Antlaşması sırayla açılır.',
      finalState: 'İki cephenin askerî örgütlenmesi ve diplomatik sonuçları karşılaştırmalı görünür.',
      physicalMovement: 'İki sütun arasında sıralı odak kayması ve antlaşma mühürlerinin belirmesi.',
      educationalMeaning: 'Düzenli ordu ile halk direnişi arasındaki temel farkı öğretmek.',
    },
    cueBeats: [
      { id: 'c18-1', phrase: 'iki cepheyi karşılaştıralım', visualAction: 'Karşılaştırma ekseni kurulur.', animationId: 'split-compare', learningPurpose: 'Karşılaştırma çerçevesi kurmak.' },
      { id: 'c18-2', phrase: '15. Kolordu, düzenli orduyla', visualAction: 'Doğu tarafında 15. Kolordu fotoğrafı netleşir.', animationId: 'cmp-east-army', learningPurpose: 'Doğu birliğini sabitlemek.' },
      { id: 'c18-3', phrase: 'Kuvâ-yı Millîye birlikleri', visualAction: 'Güney tarafında Kuvâ-yı Millîye fotoğrafı netleşir.', animationId: 'cmp-south-kuva', learningPurpose: 'Güney birliğini sabitlemek.' },
      { id: 'c18-4', phrase: "Gümrü Antlaşması'yla", visualAction: 'Doğu tarafında Gümrü Antlaşması sonucu açılır.', animationId: 'cmp-gumru', learningPurpose: 'Doğu antlaşmasını eşleştirmek.' },
      { id: 'c18-5', phrase: "Ankara Antlaşması'yla kapandı", visualAction: 'Güney tarafında Ankara Antlaşması belgesi açılır.', animationId: 'cmp-ankara', learningPurpose: 'Güney antlaşmasını eşleştirmek.' },
    ],
    typography: 'DOĞU: DÜZENLİ ORDU | GÜNEY: HALK DİRENİŞİ',
    soundDesign: 'İki alan arasında dengeli ses geçişi.',
  },
  {
    sceneId: 'scene-19-hizli-ozet-dogu-cephesi',
    title: 'Hızlı Konu Özeti: Doğu Cephesi',
    learningObjective: "Doğu Cephesi'nin temel kavramlarını tekrar etmek.",
    archetype: 'process-flow',
    narrationScript:
      "Birincisi, Kâzım Karabekir Paşa komutasındaki 15. Kolordu mücadele etti. İkincisi, General Harbord Raporu bölgedeki nüfus durumuna ilişkin uluslararası değerlendirme sundu. Üçüncüsü, 3 Aralık 1920'de imzalanan Gümrü Antlaşması BMM'nin ilk askerî ve siyasi başarısı oldu.",
    narrationSegments: [
      { id: 's19-1', text: 'Birincisi, Kâzım Karabekir Paşa komutasındaki 15. Kolordu mücadele etti.', pauseAfterSec: 0.3 },
      { id: 's19-2', text: 'İkincisi, General Harbord Raporu bölgedeki nüfus durumuna ilişkin uluslararası değerlendirme sundu.', pauseAfterSec: 0.3 },
      { id: 's19-3', text: "Üçüncüsü, 3 Aralık 1920'de imzalanan Gümrü Antlaşması BMM'nin ilk askerî ve siyasi başarısı oldu.", pauseAfterSec: 0.5 },
    ],
    visualTransformation: {
      initialState: 'Doğu Cephesi haritası ve 15. Kolordu fotoğrafı.',
      action: 'Üç temel bilgi kartı anlatım sırasıyla tek tek açılır.',
      finalState: 'Üç temel kavramın görsel bağlantısı tamamlanır.',
      physicalMovement: 'Her maddede bağlantı çizgisinin uzaması ve ilgili görselin vurgulanması.',
      educationalMeaning: "Doğu Cephesi'nin temel öğrenme noktalarını hafızada pekiştirmek.",
    },
    cueBeats: [
      { id: 'c19-1', phrase: '15. Kolordu mücadele etti', visualAction: '15. Kolordu fotoğrafı ve 1. özet kartı.', animationId: 'sum-e-1', learningPurpose: 'Komutan ve orduyu tekrar etmek.' },
      { id: 'c19-2', phrase: 'General Harbord Raporu', visualAction: 'Harbord kartı ve rapor görseli açılır.', animationId: 'sum-e-2', learningPurpose: 'Raporu tekrar etmek.' },
      { id: 'c19-3', phrase: '3 Aralık 1920', visualAction: 'Tarih damgası vurgulanır.', animationId: 'sum-e-3', learningPurpose: 'Tarihi pekiştirmek.' },
      { id: 'c19-4', phrase: 'ilk askerî ve siyasi başarısı', visualAction: 'Gümrü sonucu kartı açılır.', animationId: 'sum-e-4', learningPurpose: 'Önemi pekiştirmek.' },
    ],
    typography: '15. KOLORDU • HARBORD • GÜMRÜ',
    soundDesign: 'Her bilgi arasında hafif geçiş sesi.',
  },
  {
    sceneId: 'scene-20-hizli-ozet-guney-cephesi',
    title: 'Hızlı Konu Özeti: Güney Cephesi',
    learningObjective: "Güney Cephesi'nin temel kavramlarını tekrar etmek.",
    archetype: 'process-flow',
    narrationScript:
      "Birincisi, halkın oluşturduğu Kuvâ-yı Millîye birlikleri mücadele etti. İkincisi, Maraş, Urfa ve Antep'te yerel önderler direnişe öncülük etti. Üçüncüsü, 20 Ekim 1921 tarihli Ankara Antlaşması'yla Güney Cephesi resmen kapandı.",
    narrationSegments: [
      { id: 's20-1', text: 'Birincisi, halkın oluşturduğu Kuvâ-yı Millîye birlikleri mücadele etti.', pauseAfterSec: 0.3 },
      { id: 's20-2', text: "İkincisi, Maraş, Urfa ve Antep'te yerel önderler direnişe öncülük etti.", pauseAfterSec: 0.3 },
      { id: 's20-3', text: "Üçüncüsü, 20 Ekim 1921 tarihli Ankara Antlaşması'yla Güney Cephesi resmen kapandı.", pauseAfterSec: 0.5 },
    ],
    visualTransformation: {
      initialState: 'Güney Anadolu haritası.',
      action: 'Kuvâ-yı Millîye, üç şehir önderleri ve Ankara Antlaşması sırasıyla açılır.',
      finalState: "Güney Cephesi'nin temel kavramları bir bütün hâlinde görünür.",
      physicalMovement: 'Haritada şehirlerin aydınlanması ve Ankara Antlaşması belgesinin açılması.',
      educationalMeaning: "Güney Cephesi'nin askerî ve diplomatik sonuçlarını özetlemek.",
    },
    cueBeats: [
      { id: 'c20-1', phrase: 'Kuvâ-yı Millîye birlikleri', visualAction: 'Kuvâ-yı Millîye fotoğrafı açılır.', animationId: 'sum-s-1', learningPurpose: 'Halk direnişini tekrar etmek.' },
      { id: 'c20-2', phrase: "Maraş, Urfa ve Antep'te", visualAction: 'Üç şehir haritada vurgulanır.', animationId: 'sum-s-2', learningPurpose: 'Üç şehri hatırlatmak.' },
      { id: 'c20-3', phrase: 'yerel önderler direnişe öncülük etti', visualAction: 'Önderler özet kartı açılır.', animationId: 'sum-s-3', learningPurpose: 'Önderleri pekiştirmek.' },
      { id: 'c20-4', phrase: '20 Ekim 1921 tarihli Ankara Antlaşması', visualAction: 'Ankara Antlaşması belgesi açılır.', animationId: 'sum-s-4', learningPurpose: 'Kapanış antlaşmasını pekiştirmek.' },
    ],
    typography: 'KUVÂ-YI MİLLÎYE • ÜÇ ŞEHİR • ANKARA',
    soundDesign: 'Hafif ritmik geçişler.',
  },
  {
    sceneId: 'scene-21-kontrol-sorusu-1',
    title: 'Kontrol Sorusu 1',
    learningObjective: "Doğu Cephesi'ndeki askerî komutanı ve birliği hatırlamak.",
    archetype: 'knowledge-challenge',
    narrationScript:
      "Doğu Cephesi'nde mücadele eden düzenli ordu birliği hangisiydi? Cevabını düşünmek için birkaç saniyen var. Doğru cevap B seçeneği, 15. Kolordu. Çünkü Doğu Cephesi'nde Büyük Millet Meclisi, Kâzım Karabekir Paşa komutasındaki düzenli ordu birliklerini görevlendirmişti. Kuvâ-yı Millîye ise özellikle Güney Cephesi'ndeki halk direnişiyle ilişkilidir.",
    narrationSegments: [
      { id: 's21-1', text: "Doğu Cephesi'nde mücadele eden düzenli ordu birliği hangisiydi?", pauseAfterSec: 0.3 },
      { id: 's21-2', text: 'Cevabını düşünmek için birkaç saniyen var.', pauseAfterSec: 4 },
      { id: 's21-3', text: 'Doğru cevap B seçeneği, 15. Kolordu.', pauseAfterSec: 0.3 },
      { id: 's21-4', text: "Çünkü Doğu Cephesi'nde Büyük Millet Meclisi, Kâzım Karabekir Paşa komutasındaki düzenli ordu birliklerini görevlendirmişti.", pauseAfterSec: 0.3 },
      { id: 's21-5', text: "Kuvâ-yı Millîye ise özellikle Güney Cephesi'ndeki halk direnişiyle ilişkilidir.", pauseAfterSec: 0.4 },
    ],
    visualTransformation: {
      initialState: 'Soru ve dört seçenek görünür.',
      action: 'Düşünme sayacı ilerler; süre bitiminde B seçeneği vurgulanır ve Kâzım Karabekir Paşa görseli açılır.',
      finalState: 'B seçeneği doğru cevap olarak netleşir.',
      physicalMovement: 'Geri sayım ilerlemesi ve doğru cevap vurgusu ile komutan portresinin açılması.',
      educationalMeaning: '15. Kolordu bilgisini hatırlatmak.',
    },
    cueBeats: [
      { id: 'c21-1', phrase: 'düzenli ordu birliği', visualAction: 'Soru ve seçenekler netleşir.', animationId: 'q1-show', learningPurpose: 'Soruyu sunmak.' },
      { id: 'c21-2', phrase: 'birkaç saniyen var', visualAction: 'Düşünme geri sayımı başlar.', animationId: 'q1-timer', learningPurpose: 'Düşünme süresi tanımak.' },
      { id: 'c21-3', phrase: 'Doğru cevap B seçeneği', visualAction: 'B seçeneği doğru cevap olarak vurgulanır.', animationId: 'q1-answer', learningPurpose: 'Doğru cevabı açıklamak.' },
      { id: 'c21-4', phrase: 'Kâzım Karabekir Paşa', visualAction: 'Kâzım Karabekir Paşa portresi açılır.', animationId: 'q1-proof', learningPurpose: 'Gerekçeyi görselleştirmek.' },
    ],
    typography: 'DOĞRU CEVAP: B • 15. KOLORDU',
    soundDesign: 'Düşünme süresinde hafif saat sesi, cevapta yumuşak doğru cevap vurgusu.',
  },
  {
    sceneId: 'scene-22-kontrol-sorusu-2',
    title: 'Kontrol Sorusu 2',
    learningObjective: "Gümrü Antlaşması'nın önemini anlamak.",
    archetype: 'knowledge-challenge',
    narrationScript:
      "Gümrü Antlaşması'nın Millî Mücadele açısından en önemli özelliği neydi? Antlaşmanın hangi cephede ve hangi devletle yapıldığını hatırla. Doğru cevap B seçeneği. Gümrü Antlaşması, BMM Hükûmetinin uluslararası alandaki ilk askerî ve siyasi başarısıdır. Güney Cephesi ise Fransa ile imzalanan Ankara Antlaşması'yla kapanmıştır.",
    narrationSegments: [
      { id: 's22-1', text: "Gümrü Antlaşması'nın Millî Mücadele açısından en önemli özelliği neydi?", pauseAfterSec: 0.4 },
      { id: 's22-2', text: 'Antlaşmanın hangi cephede ve hangi devletle yapıldığını hatırla.', pauseAfterSec: 4 },
      { id: 's22-3', text: 'Doğru cevap B seçeneği.', pauseAfterSec: 0.3 },
      { id: 's22-4', text: "Gümrü Antlaşması, BMM Hükûmetinin uluslararası alandaki ilk askerî ve siyasi başarısıdır.", pauseAfterSec: 0.3 },
      { id: 's22-5', text: "Güney Cephesi ise Fransa ile imzalanan Ankara Antlaşması'yla kapanmıştır.", pauseAfterSec: 0.4 },
    ],
    visualTransformation: {
      initialState: 'Soru, seçenekler ve Gümrü Antlaşması haritası.',
      action: 'Düşünme süresi tamamlanınca B seçeneği vurgulanır ve Doğu Cephesi kazanımı gösterilir.',
      finalState: 'Gümrü Antlaşması görseli ve doğru cevap birlikte görünür.',
      physicalMovement: 'Geri sayım ilerlemesi ve doğru seçeneğin aydınlanması.',
      educationalMeaning: "Gümrü Antlaşması'nın ilk askerî ve siyasi başarı olduğunu pekiştirmek.",
    },
    cueBeats: [
      { id: 'c22-1', phrase: 'en önemli özelliği', visualAction: 'Soru seçenekleri ve Gümrü görseli görünür.', animationId: 'q2-show', learningPurpose: 'Soruyu sunmak.' },
      { id: 'c22-2', phrase: 'hangi devletle yapıldığını hatırla', visualAction: 'Düşünme geri sayımı başlar.', animationId: 'q2-timer', learningPurpose: 'Düşünme süresi tanımak.' },
      { id: 'c22-3', phrase: 'Doğru cevap B seçeneği', visualAction: 'B seçeneği vurgulanır.', animationId: 'q2-answer', learningPurpose: 'Doğru cevabı göstermek.' },
      { id: 'c22-4', phrase: 'ilk askerî ve siyasi başarısıdır', visualAction: 'Gümrü sonucu özeti açılır.', animationId: 'q2-proof', learningPurpose: 'Gerekçeyi pekiştirmek.' },
    ],
    typography: 'DOĞRU CEVAP: B • İLK ZAFER',
    soundDesign: 'Düşünme süresi, ardından hafif doğru cevap sesi.',
  },
  {
    sceneId: 'scene-23-kontrol-sorusu-3',
    title: 'Kontrol Sorusu 3',
    learningObjective: 'Doğu ve Güney cepheleri arasındaki temel farkı belirlemek.',
    archetype: 'knowledge-challenge',
    narrationScript:
      "Güney Cephesi'ni Doğu Cephesi'nden ayıran en önemli özellik neydi? Bir tarafta düzenli ordu, diğer tarafta halkın oluşturduğu birlikler vardı. Doğru seçeneği bul. Doğru cevap B seçeneği. Doğu Cephesi'nde 15. Kolordu gibi düzenli ordu birlikleri mücadele ederken Güney Cephesi'nde halkın kendi imkânlarıyla oluşturduğu Kuvâ-yı Millîye birlikleri savunmayı üstlenmiştir.",
    narrationSegments: [
      { id: 's23-1', text: "Güney Cephesi'ni Doğu Cephesi'nden ayıran en önemli özellik neydi?", pauseAfterSec: 0.4 },
      { id: 's23-2', text: 'Bir tarafta düzenli ordu, diğer tarafta halkın oluşturduğu birlikler vardı.', pauseAfterSec: 0.4 },
      { id: 's23-3', text: 'Doğru seçeneği bul.', pauseAfterSec: 4 },
      { id: 's23-4', text: 'Doğru cevap B seçeneği.', pauseAfterSec: 0.3 },
      { id: 's23-5', text: "Doğu Cephesi'nde 15. Kolordu gibi düzenli ordu birlikleri mücadele ederken Güney Cephesi'nde halkın kendi imkânlarıyla oluşturduğu Kuvâ-yı Millîye birlikleri savunmayı üstlenmiştir.", pauseAfterSec: 0.5 },
    ],
    visualTransformation: {
      initialState: 'Soru, seçenekler ve iki cephe karşılaştırma ipucu.',
      action: 'Düşünme süresinden sonra B seçeneği vurgulanır ve Kuvâ-yı Millîye fotoğrafı açılır.',
      finalState: 'B seçeneği doğru cevap olarak vurgulanır.',
      physicalMovement: 'Geri sayım ilerlemesi ve doğru cevapla fotoğraf eşleşmesi.',
      educationalMeaning: 'İki cephenin askerî örgütlenme farkını pekiştirmek.',
    },
    cueBeats: [
      { id: 'c23-1', phrase: 'düzenli ordu', visualAction: '15. Kolordu referansı görünür.', animationId: 'q3-east', learningPurpose: 'Doğu Cephesi farkını hatırlatmak.' },
      { id: 'c23-2', phrase: 'Doğru seçeneği bul', visualAction: 'Düşünme sayacı başlar.', animationId: 'q3-timer', learningPurpose: 'Düşünme süresi tanımak.' },
      { id: 'c23-3', phrase: 'Doğru cevap B seçeneği', visualAction: 'B seçeneği netleşir.', animationId: 'q3-answer', learningPurpose: 'Doğru cevabı açıklamak.' },
      { id: 'c23-4', phrase: 'Kuvâ-yı Millîye birlikleri savunmayı üstlenmiştir', visualAction: 'Kuvâ-yı Millîye fotoğrafı vurgulanır.', animationId: 'q3-proof', learningPurpose: 'Halk direnişini pekiştirmek.' },
    ],
    typography: 'DOĞRU CEVAP: B • HALK DİRENİŞİ',
    soundDesign: 'Karşılaştırma geçişi ve doğru cevap vurgusu.',
  },
  {
    sceneId: 'scene-24-dusun-ve-yorumla',
    title: 'Düşün ve Yorumla: Direnişin Gücü',
    learningObjective: "Halk dayanışması ve yerel örgütlenmenin Millî Mücadele'deki rolü üzerine çıkarım yapmak.",
    archetype: 'knowledge-challenge',
    narrationScript:
      "Güney Cephesi'nde düzenli ordu olmadan halkın büyük devletlere karşı başarı kazanmasını sağlayan temel etken sence neydi? Yerel önderleri, dayanışmayı ve ortak mücadele iradesini hatırla. Bu cephede başarının temelinde halkın birlikte hareket etmesi ve Kuvâ-yı Millîye ruhu vardı.",
    narrationSegments: [
      { id: 's24-1', text: "Güney Cephesi'nde düzenli ordu olmadan halkın büyük devletlere karşı başarı kazanmasını sağlayan temel etken sence neydi?", pauseAfterSec: 5 },
      { id: 's24-2', text: 'Yerel önderleri, dayanışmayı ve ortak mücadele iradesini hatırla.', pauseAfterSec: 0.5 },
      { id: 's24-3', text: 'Bu cephede başarının temelinde halkın birlikte hareket etmesi ve Kuvâ-yı Millîye ruhu vardı.', pauseAfterSec: 0.5 },
    ],
    visualTransformation: {
      initialState: 'Güney Anadolu haritasında Maraş, Urfa ve Antep işaretçileri tam net görünür.',
      action: 'Düşünme sayacından sonra yerel önderler, şehir bağlantıları ve Kuvâ-yı Millîye ruhu sırayla açılır.',
      finalState: 'Üç şehir tek bir ortak direniş haritası üzerinde birleşir.',
      physicalMovement: 'Şehirler arası bağlantı çizgilerinin hareketi ve Kuvâ-yı Millîye fotoğrafının açılması.',
      educationalMeaning: 'Ortak mücadele, dayanışma ve yerel örgütlenme kavramlarını sentezlemek.',
    },
    cueBeats: [
      { id: 'c24-1', phrase: 'temel etken sence neydi', visualAction: 'Düşünme sorusu ve 5 saniyelik geri sayım başlar.', animationId: 'think-prompt', learningPurpose: 'Yorumlama sürecini başlatmak.' },
      { id: 'c24-2', phrase: 'Yerel önderleri', visualAction: 'Yerel önderler kartı açılır.', animationId: 'think-leaders', learningPurpose: 'Önderliği hatırlatmak.' },
      { id: 'c24-3', phrase: 'dayanışmayı', visualAction: 'Şehirler arasında dayanışma bağlantıları çizilir.', animationId: 'think-solidarity', learningPurpose: 'Dayanışmayı görselleştirmek.' },
      { id: 'c24-4', phrase: 'Kuvâ-yı Millîye ruhu', visualAction: 'Kuvâ-yı Millîye fotoğrafı ve kapanış mesajı açılır.', animationId: 'think-kuva', learningPurpose: 'Millî iradeyi sentezlemek.' },
    ],
    typography: 'DAYANIŞMA • ÖRGÜTLENME • MİLLÎ İRADE',
    soundDesign: 'Düşünme süresinde sakin müzik, sonunda güçlü ve sakin kapanış.',
  },
];

const SCENE_META: Array<{
  subtitle: string;
  badge: string;
  phase: PreviewSceneDefinition['phase'];
  transition?: PreviewSceneDefinition['transition'];
}> = [
  { subtitle: 'Millî Mücadele’de İki Cephe', badge: 'Açılış', phase: 'merak-uyandirma', transition: 'crossfade' },
  { subtitle: 'Mondros 24. Madde ve Sevr', badge: 'Doğu Cephesi', phase: 'konu-anlatimi', transition: 'slide-left' },
  { subtitle: 'Komutan ve Düzenli Ordu', badge: '15. Kolordu', phase: 'konu-anlatimi', transition: 'crossfade' },
  { subtitle: '28 Eylül 1920 Harekâtı', badge: 'Taarruz', phase: 'konu-anlatimi', transition: 'slide-left' },
  { subtitle: 'Sarıkamış • Kars • Gümrü', badge: 'Askerî Başarı', phase: 'konu-anlatimi', transition: 'crossfade' },
  { subtitle: 'Uluslararası Nüfus İncelemesi', badge: 'Diplomatik Belge', phase: 'derinlestirme', transition: 'crossfade' },
  { subtitle: '3 Aralık 1920 Antlaşması', badge: 'Diplomatik Zafer', phase: 'konu-anlatimi', transition: 'slide-left' },
  { subtitle: 'Askerî ve Siyasi Sonuçlar', badge: 'Tarihî Önemi', phase: 'karsilastirma', transition: 'crossfade' },
  { subtitle: 'Antep, Maraş ve Urfa İşgali', badge: 'Güney Cephesi', phase: 'konu-anlatimi', transition: 'slide-left' },
  { subtitle: 'Halkın Kendi İmkânlarıyla Savunması', badge: 'Kuvâ-yı Millîye', phase: 'kavram-ayrimi', transition: 'crossfade' },
  { subtitle: 'Sütçü İmam ve Rıdvan Hoca', badge: 'Maraş • 22 Gün', phase: 'konu-anlatimi', transition: 'slide-left' },
  { subtitle: 'Ali Saip Bey ve Onikiler', badge: 'Urfa Direnişi', phase: 'konu-anlatimi', transition: 'crossfade' },
  { subtitle: 'Antep-Kilis Yolu Savunması', badge: 'Şahin Bey', phase: 'konu-anlatimi', transition: 'slide-left' },
  { subtitle: '11 Aylık Şehir Savunması', badge: 'Antep Direnişi', phase: 'derinlestirme', transition: 'crossfade' },
  { subtitle: 'Üç Şehirde Yerel Önderler', badge: 'Ortak Direniş', phase: 'konu-anlatimi', transition: 'crossfade' },
  { subtitle: '20 Ekim 1921 • Cephenin Kapanışı', badge: 'Ankara Antlaşması', phase: 'konu-anlatimi', transition: 'slide-left' },
  { subtitle: 'Kahraman • Şanlı • Gazi', badge: 'İstiklal Madalyası', phase: 'pekiştirme', transition: 'crossfade' },
  { subtitle: 'Düzenli Ordu ve Halk Direnişi', badge: 'Karşılaştırma', phase: 'karsilastirma', transition: 'crossfade' },
  { subtitle: 'Doğu Cephesi Tekrarı', badge: 'Hızlı Özet 1', phase: 'konu-ozeti', transition: 'slide-left' },
  { subtitle: 'Güney Cephesi Tekrarı', badge: 'Hızlı Özet 2', phase: 'konu-ozeti', transition: 'slide-left' },
  { subtitle: 'Çözümlü Kontrol Sorusu 1', badge: 'Soru 1', phase: 'degerlendirme', transition: 'crossfade' },
  { subtitle: 'Çözümlü Kontrol Sorusu 2', badge: 'Soru 2', phase: 'degerlendirme', transition: 'crossfade' },
  { subtitle: 'Çözümlü Kontrol Sorusu 3', badge: 'Soru 3', phase: 'degerlendirme', transition: 'crossfade' },
  { subtitle: 'Düşün ve Yorumla Etkinliği', badge: 'Sentez', phase: 'dusunme-ve-degerlendirme', transition: 'crossfade' },
];

export const DOGU_VE_GUNEY_CEPHELERI_SCENES: PreviewSceneDefinition[] = DOGU_VE_GUNEY_CEPHELERI_PLANS.map(
  (plan, i) =>
    buildSceneDef(
      plan,
      i + 1,
      SCENE_META[i].subtitle,
      SCENE_META[i].badge,
      SCENE_META[i].phase,
      SCENE_META[i].transition
    )
);

export const doguVeGuneyCepheleriProject: PreviewLessonProject = {
  id: 'preview-dogu-ve-guney-cepheleri',
  slug: DOGU_VE_GUNEY_CEPHELERI_SLUG,
  gradeLabel: '8. Sınıf',
  subjectLabel: 'T.C. İnkılap Tarihi ve Atatürkçülük',
  unitLabel: 'Millî Bir Destan: Ya İstiklal Ya Ölüm!',
  topicTitle: 'Doğu ve Güney Cepheleri',
  sourceRoute: DOGU_VE_GUNEY_CEPHELERI_TOPIC_ROUTE,
  outcomes: [
    'İTA.8.3.1 — Millî Mücadele Dönemi’nde Doğu Cephesi ve Güney Cephesi’nde meydana gelen gelişmeleri kavrar.',
  ],
  scenes: DOGU_VE_GUNEY_CEPHELERI_SCENES,
  chapters: [
    {
      id: 'ch-1-dogu-cephesi',
      title: '1. Bölüm: Doğu Cephesi',
      subtitle: '15. Kolordu, Harbord Raporu ve Gümrü Antlaşması',
      sceneIds: DOGU_VE_GUNEY_CEPHELERI_SCENES.slice(0, 8).map((s) => s.id),
    },
    {
      id: 'ch-2-guney-cephesi',
      title: '2. Bölüm: Güney Cephesi',
      subtitle: 'Kuvâ-yı Millîye, Maraş, Urfa, Antep ve Ankara Antlaşması',
      sceneIds: DOGU_VE_GUNEY_CEPHELERI_SCENES.slice(8, 17).map((s) => s.id),
    },
    {
      id: 'ch-3-karsilastirma-ozet',
      title: '3. Bölüm: Karşılaştırma ve Özet',
      subtitle: 'İki cephenin temel farkları ve hızlı tekrar',
      sceneIds: DOGU_VE_GUNEY_CEPHELERI_SCENES.slice(17, 20).map((s) => s.id),
    },
    {
      id: 'ch-4-degerlendirme',
      title: '4. Bölüm: Kontrol Soruları ve Yorum',
      subtitle: '3 çözümlü soru ve düşünme etkinliği',
      sceneIds: DOGU_VE_GUNEY_CEPHELERI_SCENES.slice(20, 24).map((s) => s.id),
    },
  ],
};
