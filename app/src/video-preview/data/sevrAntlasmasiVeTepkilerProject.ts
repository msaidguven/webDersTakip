import type { PreviewLessonProject, PreviewNarrationSegment, PreviewSceneDefinition } from '../types';

export const SEVR_ANTLASMASI_SLUG = 'sevr-antlasmasi-ve-tepkiler';

export const SEVR_ANTLASMASI_TOPIC_ROUTE =
  '/8-sinif/t-c-inkilap-tarihi-ve-ataturkculuk/milli-uyanis-bagimsizlik-yolunda-atilan-adimlar/sevr-antlasmasi-ve-tepkiler';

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
  return Math.max(15, Math.ceil(totalChars / 13.5 + totalPause + 1));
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
    curriculumOutcome: 'İTA.8.2.8',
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

export const SEVR_ANTLASMASI_PLANS: SceneVisualPlan[] = [
  {
    sceneId: 'sevr-opening-question',
    title: 'Bir Antlaşma Bir Devleti Nasıl Yok Edebilir?',
    learningObjective:
      "Sevr Antlaşması'nın Osmanlı Devleti'nin bağımsızlığını tehdit eden niteliğini merak uyandırıcı bir problem üzerinden fark etmek.",
    archetype: 'knowledge-challenge',
    narrationScript:
      "Bir ülkenin ordusunu başkaları belirlese, topraklarını başka devletler paylaşsa ve bütçesini yabancı bir komisyon denetlese geriye nasıl bir bağımsızlık kalırdı? İşte 1920 yılında Osmanlı Devleti tam da böyle bir antlaşmayla karşı karşıya kaldı. Bu antlaşmanın adı Sevr'di.",
    narrationSegments: [
      { id: 's01-1', text: 'Bir ülkenin ordusunu başkaları belirlese, topraklarını başka devletler paylaşsa...' },
      { id: 's01-2', text: 'Ve bütçesini yabancı bir komisyon denetlese geriye nasıl bir bağımsızlık kalırdı?', pauseAfterSec: 3 },
      { id: 's01-3', text: 'İşte 1920 yılında Osmanlı Devleti tam da böyle bir antlaşmayla karşı karşıya kaldı.' },
      { id: 's01-4', text: "Bu antlaşmanın adı Sevr'di." },
    ],
    visualTransformation: {
      initialState: 'Açık renkli Anadolu haritası tam görünür.',
      action: 'Ordu, toprak ve bütçe kısıtlamalarını gösteren üç görsel kart sırayla belirir; ardından 1920 Sevr Antlaşması başlığı açılır.',
      finalState: 'Harita üzerinde Sevr Antlaşması başlığı ve 1920 tarihi görünür.',
      physicalMovement: 'Harita yakınlaşması, üç egemenlik kartının sırayla açılması ve Sevr başlığının belirginleşmesi.',
      educationalMeaning: 'Öğrenci, antlaşmanın sıradan bir barış anlaşması olmadığını sezerek konuya girer.',
    },
    cueBeats: [
      { id: 'c01-1', phrase: 'ordusunu başkaları belirlese', visualAction: 'Askerî kısıtlama kartı açılır.', animationId: 'a01-1', learningPurpose: 'Askerî bağımsızlık kaybı' },
      { id: 'c01-2', phrase: 'topraklarını başka devletler paylaşsa', visualAction: 'Haritada bölgesel sınırlar belirginleşir.', animationId: 'a01-2', learningPurpose: 'Toprak bütünlüğü tehdidi' },
      { id: 'c01-3', phrase: 'bütçesini yabancı bir komisyon denetlese', visualAction: 'Mali denetim kartı açılır.', animationId: 'a01-3', learningPurpose: 'Ekonomik bağımsızlık kaybı' },
      { id: 'c01-4', phrase: "antlaşmanın adı Sevr'di", visualAction: 'Sevr Antlaşması 1920 başlığı açılır.', animationId: 'a01-4', learningPurpose: 'Konuya giriş' },
    ],
    typography: 'Bağımsızlık ne kadar kalırdı? • SEVR ANTLAŞMASI (1920)',
    soundDesign: 'Açılışta hafif geçiş, kartlarda yumuşak vurgu.',
  },
  {
    sceneId: 'san-remo-conference',
    title: 'San Remo Konferansı',
    learningObjective: "Sevr taslağının San Remo Konferansı'nda hazırlandığını öğrenmek.",
    archetype: 'timeline-map',
    narrationScript:
      "İtilaf Devletleri, Osmanlı Devleti ile yapacakları barış antlaşmasının şartlarını belirlemek için İtalya'da San Remo Konferansı'nı topladı. Konferans 18 Nisan'da başladı ve 26 Nisan 1920'ye kadar sürdü. Burada Sevr Antlaşması'nın taslağı hazırlandı.",
    narrationSegments: [
      { id: 's02-1', text: "İtilaf Devletleri, Osmanlı Devleti ile yapacakları barış antlaşmasının şartlarını belirlemek için İtalya'da San Remo Konferansı'nı topladı." },
      { id: 's02-2', text: "Konferans 18 Nisan'da başladı." },
      { id: 's02-3', text: "26 Nisan 1920'ye kadar sürdü." },
      { id: 's02-4', text: "Burada Sevr Antlaşması'nın taslağı hazırlandı." },
    ],
    visualTransformation: {
      initialState: 'Avrupa haritası üzerinde İtalya belirgin.',
      action: 'Harita İtalya ve San Remo konumuna yaklaşır; 18 Nisan ve 26 Nisan 1920 tarih noktaları ile konferans fotoğrafı açılır.',
      finalState: 'San Remo Konferansı → Sevr taslağı ilişkisi görünür.',
      physicalMovement: 'Harita yakınlaşması, zaman çizgisinin ilerlemesi ve konferans fotoğrafının açılması.',
      educationalMeaning: 'Antlaşma taslağının İtilaf Devletleri tarafından hazırlandığını kavratmak.',
    },
    cueBeats: [
      { id: 'c02-1', phrase: "İtalya'da San Remo Konferansı'nı", visualAction: 'Harita İtalya ve San Remo’ya yaklaşır.', animationId: 'a02-1', learningPurpose: 'Konferansın yeri' },
      { id: 'c02-2', phrase: "18 Nisan'da başladı", visualAction: '18 Nisan tarih noktası açılır.', animationId: 'a02-2', learningPurpose: 'Başlangıç tarihi' },
      { id: 'c02-3', phrase: "26 Nisan 1920'ye kadar sürdü", visualAction: '26 Nisan 1920 tarih noktası açılır.', animationId: 'a02-3', learningPurpose: 'Bitiş tarihi' },
      { id: 'c02-4', phrase: 'taslağı hazırlandı', visualAction: 'Sevr taslağı kartı açılır.', animationId: 'a02-4', learningPurpose: 'Konferans sonucu' },
    ],
    typography: 'San Remo | 18–26 Nisan 1920',
    soundDesign: 'Harita hareketinde hafif geçiş, tarihlerde yumuşak tıklamalar.',
  },
  {
    sceneId: 'tevfik-pasha-rejection',
    title: "Tevfik Paşa'nın Reddi",
    learningObjective: "Tevfik Paşa'nın bağımsızlığa aykırı ağır şartları kabul etmediğini öğrenmek.",
    archetype: 'before-after',
    narrationScript:
      "San Remo'da hazırlanan taslak, Tevfik Paşa başkanlığındaki Osmanlı heyetine sunuldu. Ancak Tevfik Paşa, Osmanlı Devleti'nin bağımsızlığına aykırı bu ağır şartları kabul etmedi. İtilaf Devletleri ise isteklerini kabul ettirmek için baskıyı artırdı.",
    narrationSegments: [
      { id: 's03-1', text: 'Taslak, Tevfik Paşa başkanlığındaki Osmanlı heyetine sunuldu.' },
      { id: 's03-2', text: "Ancak Tevfik Paşa, Osmanlı Devleti'nin bağımsızlığına aykırı bu ağır şartları kabul etmedi." },
      { id: 's03-3', text: 'İtilaf Devletleri ise baskıyı artırdı.' },
    ],
    visualTransformation: {
      initialState: 'Tevfik Paşa portresi ve sunulan antlaşma taslağı tam görünür.',
      action: 'Bağımsızlık kısıtlamaları ve RET vurgusu belirir, ardından İtilaf baskısı kartı açılır.',
      finalState: 'Tevfik Paşa’nın reddi ile İtilaf baskısı arasındaki ilişki görünür.',
      physicalMovement: 'Taslak kartının açılması, ret mührü vurgusu ve baskı kartına geçiş.',
      educationalMeaning: 'Osmanlı heyetinin başlangıçta antlaşmayı kabul etmediğini öğretmek.',
    },
    cueBeats: [
      { id: 'c03-1', phrase: 'Tevfik Paşa başkanlığındaki', visualAction: 'Tevfik Paşa portresi vurgulanır.', animationId: 'a03-1', learningPurpose: 'Heyet başkanı' },
      { id: 'c03-2', phrase: 'bağımsızlığına aykırı', visualAction: 'Ağır şartlar belgesi açılır.', animationId: 'a03-2', learningPurpose: 'Reddin gerekçesi' },
      { id: 'c03-3', phrase: 'kabul etmedi', visualAction: 'Belge üzerinde RET vurgusu görünür.', animationId: 'a03-3', learningPurpose: 'Reddetme kararı' },
      { id: 'c03-4', phrase: 'baskıyı artırdı', visualAction: 'İtilaf baskısı kartı açılır.', animationId: 'a03-4', learningPurpose: 'İşgal baskısına geçiş' },
    ],
    typography: 'Tevfik Paşa: Ağır şartlara ret',
    soundDesign: 'Belge açılma ve ret vurgusu.',
  },
  {
    sceneId: 'milne-line-occupation',
    title: 'Milne Hattı ve İşgal Baskısı',
    learningObjective: 'Yunan ordusunun saldırısı ve işgallerin antlaşmayı kabul ettirmek amacıyla baskı aracı olarak kullanıldığını kavramak.',
    archetype: 'timeline-map',
    narrationScript:
      "Tevfik Paşa'nın reddinin ardından İtilaf Devletleri üzerindeki baskıyı artırdı. Yunan ordusu 22 Haziran 1920'de Milne Hattı'ndan saldırıya geçti. Nazilli, Balıkesir, Bursa, Uşak, Alaşehir ve Edirne işgal edildi. İngilizler de Mudanya ve Bandırma'ya asker çıkardı. Böylece Osmanlı yönetimi ağır bir askerî baskıyla karşı karşıya kaldı.",
    narrationSegments: [
      { id: 's04-1', text: "Yunan ordusu 22 Haziran 1920'de Milne Hattı'ndan saldırıya geçti." },
      { id: 's04-2', text: 'Nazilli işgal edildi.' },
      { id: 's04-3', text: 'Balıkesir ve Bursa işgal edildi.' },
      { id: 's04-4', text: 'Uşak ve Alaşehir işgal edildi.' },
      { id: 's04-5', text: 'Edirne de işgal edilen şehirler arasındaydı.' },
      { id: 's04-6', text: "İngilizler Mudanya ve Bandırma'ya asker çıkardı." },
      { id: 's04-7', text: 'Osmanlı yönetimi ağır bir askerî baskıyla karşı karşıya kaldı.' },
    ],
    visualTransformation: {
      initialState: 'Batı Anadolu ve Trakya haritası tam görünür.',
      action: '22 Haziran 1920 tarihi ve Milne Hattı belirir; şehirler seslendirme sırasına göre işaretlenir.',
      finalState: 'İşgal baskısının yayıldığı harita görünür.',
      physicalMovement: 'Haritada Milne Hattı çizgisi ve şehir işaretçilerinin sırayla açılması.',
      educationalMeaning: 'Antlaşmanın kabul ettirilmesinde askerî baskının rolünü kavratmak.',
    },
    cueBeats: [
      { id: 'c04-1', phrase: "22 Haziran 1920'de", visualAction: 'Tarih rozeti açılır.', animationId: 'a04-1', learningPurpose: 'Saldırı tarihi' },
      { id: 'c04-2', phrase: "Milne Hattı'ndan saldırıya geçti", visualAction: 'Milne Hattı haritada çizilir.', animationId: 'a04-2', learningPurpose: 'Saldırı başlangıcı' },
      { id: 'c04-3', phrase: 'Nazilli', visualAction: 'Nazilli işaretlenir.', animationId: 'a04-3', learningPurpose: 'İşgal edilen şehir' },
      { id: 'c04-4', phrase: 'Balıkesir ve Bursa', visualAction: 'Balıkesir ve Bursa işaretlenir.', animationId: 'a04-4', learningPurpose: 'İşgal edilen şehirler' },
      { id: 'c04-5', phrase: 'Uşak ve Alaşehir', visualAction: 'Uşak ve Alaşehir işaretlenir.', animationId: 'a04-5', learningPurpose: 'İşgal edilen şehirler' },
      { id: 'c04-6', phrase: 'Edirne', visualAction: 'Edirne işaretlenir.', animationId: 'a04-6', learningPurpose: 'Trakya işgali' },
      { id: 'c04-7', phrase: "Mudanya ve Bandırma'ya", visualAction: 'Mudanya ve Bandırma çıkarmaları gösterilir.', animationId: 'a04-7', learningPurpose: 'İngiliz çıkarması' },
    ],
    typography: '22 Haziran 1920 • Milne Hattı',
    soundDesign: 'Harita noktalarında yumuşak işaretleme sesleri.',
  },
  {
    sceneId: 'saltanat-surasi',
    title: 'Saltanat Şurası Toplanıyor',
    learningObjective: "Saltanat Şurası'nın padişah başkanlığında toplandığını ve antlaşma taslağını kabul ettiğini öğrenmek.",
    archetype: 'macro-focus',
    narrationScript:
      'İşgaller ilerleyince İstanbul’daki yönetim, antlaşma taslağını değerlendirmek için padişah başkanlığında Saltanat Şurası’nı topladı. Bu kurulda Topçu Feriki Rıza Paşa dışında kalan üyeler antlaşmanın kabul edilmesi yönünde oy kullandı. Rıza Paşa, kuruldaki tek ret oyunun sahibiydi.',
    narrationSegments: [
      { id: 's05-1', text: 'Padişah başkanlığında Saltanat Şurası toplandı.' },
      { id: 's05-2', text: 'Topçu Feriki Rıza Paşa dışında kalan üyeler antlaşmanın kabul edilmesi yönünde oy kullandı.' },
      { id: 's05-3', text: 'Rıza Paşa, kuruldaki tek ret oyunun sahibiydi.' },
    ],
    visualTransformation: {
      initialState: 'Saltanat Şurası toplantı şeması ve Mebusan/İstanbul arka plan görseli görünür.',
      action: 'Kurul üyelerinin kabul oyları ile Topçu Feriki Rıza Paşa’nın tek ret oyu ayrışır.',
      finalState: 'Tek ret oyu ile kabul oylarının ayrıştığı kurul şeması.',
      physicalMovement: 'Oy dağılımı göstergesinin dolması ve Rıza Paşa kartının ayrışması.',
      educationalMeaning: 'Saltanat Şurası kararını ve Rıza Paşa’nın istisnai tutumunu kavratmak.',
    },
    cueBeats: [
      { id: 'c05-1', phrase: 'Saltanat Şurası toplandı', visualAction: 'Kurul şeması vurgulanır.', animationId: 'a05-1', learningPurpose: 'Kurulun toplanması' },
      { id: 'c05-2', phrase: 'Topçu Feriki Rıza Paşa dışında', visualAction: 'Rıza Paşa ismi ayrılır.', animationId: 'a05-2', learningPurpose: 'İstisnai üye' },
      { id: 'c05-3', phrase: 'kabul edilmesi yönünde oy kullandı', visualAction: 'Kabul oyları belirir.', animationId: 'a05-3', learningPurpose: 'Çoğunluk kararı' },
      { id: 'c05-4', phrase: 'tek ret oyunun sahibiydi', visualAction: 'Tek ret oyu vurgulanır.', animationId: 'a05-4', learningPurpose: 'Rıza Paşa tutumu' },
    ],
    typography: 'Tek ret oyu: Topçu Feriki Rıza Paşa',
    soundDesign: 'Oy işaretlerinde yumuşak ses.',
  },
  {
    sceneId: 'sevr-signing',
    title: 'Sevr Antlaşması İmzalanıyor',
    learningObjective: "Sevr Antlaşması'nın imzalanma tarihi, yeri, heyeti ve madde sayısını öğrenmek.",
    archetype: 'macro-focus',
    narrationScript:
      "10 Ağustos 1920'de Osmanlı heyeti, Paris yakınlarındaki Versay Sarayı'nda Sevr Antlaşması'nı imzaladı. İmza heyetinde Hâdi Paşa, Rıza Tevfik ve Reşat Halis bulunuyordu. Antlaşma tam 433 maddeden oluşuyordu. Ancak bu imza, antlaşmanın hukuken yürürlüğe girdiği anlamına gelmiyordu.",
    narrationSegments: [
      { id: 's06-1', text: "10 Ağustos 1920'de Osmanlı heyeti Sevr Antlaşması'nı imzaladı." },
      { id: 's06-2', text: "İmza yeri Paris yakınlarındaki Versay Sarayı'ydı." },
      { id: 's06-3', text: 'Heyette Hâdi Paşa bulunuyordu.' },
      { id: 's06-4', text: 'Rıza Tevfik de heyetteydi.' },
      { id: 's06-5', text: "Üçüncü isim Reşat Halis'ti." },
      { id: 's06-6', text: 'Antlaşma tam 433 maddeden oluşuyordu.' },
      { id: 's06-7', text: 'Ancak imzalanması, hukuken yürürlüğe girdiği anlamına gelmiyordu.' },
    ],
    visualTransformation: {
      initialState: 'Versay Sarayı fotoğrafı tam görünür.',
      action: 'Sevr imza belgesi, üç imzacı portresi (Hâdi Paşa, Rıza Tevfik, Reşat Halis) ve 433 madde göstergesi sırayla açılır.',
      finalState: 'Sevr Antlaşması imza bilgileri ve hukuki geçerlilik sorusu görünür.',
      physicalMovement: 'Fotoğraftan imza heyeti portrelerine geçiş ve 433 madde sayacı.',
      educationalMeaning: 'İmza tarihi, yer, heyet üyeleri ve madde sayısını doğru öğrenmek.',
    },
    cueBeats: [
      { id: 'c06-1', phrase: "10 Ağustos 1920'de", visualAction: 'Tarih rozeti belirir.', animationId: 'a06-1', learningPurpose: 'İmza tarihi' },
      { id: 'c06-2', phrase: "Versay Sarayı'ydı", visualAction: 'Versay Sarayı ve imza belgesi vurgulanır.', animationId: 'a06-2', learningPurpose: 'İmza yeri' },
      { id: 'c06-3', phrase: 'Hâdi Paşa', visualAction: 'Hâdi Paşa portresi açılır.', animationId: 'a06-3', learningPurpose: 'Heyet üyesi 1' },
      { id: 'c06-4', phrase: 'Rıza Tevfik', visualAction: 'Rıza Tevfik portresi açılır.', animationId: 'a06-4', learningPurpose: 'Heyet üyesi 2' },
      { id: 'c06-5', phrase: 'Reşat Halis', visualAction: 'Reşat Halis portresi açılır.', animationId: 'a06-5', learningPurpose: 'Heyet üyesi 3' },
      { id: 'c06-6', phrase: '433 maddeden', visualAction: '433 Madde vurgusu açılır.', animationId: 'a06-6', learningPurpose: 'Madde sayısı' },
      { id: 'c06-7', phrase: 'hukuken yürürlüğe girdiği anlamına gelmiyordu', visualAction: 'Hukuki geçerlilik uyarı rozeti açılır.', animationId: 'a06-7', learningPurpose: 'Sonraki bölüme köprü' },
    ],
    typography: '10 Ağustos 1920 | 433 Madde',
    soundDesign: 'Belge açılma, portrelerde hafif vurgu, 433 sayısında kısa vurgu.',
  },
  {
    sceneId: 'sevr-territorial-partition',
    title: 'Sevr ile Toprakların Paylaşılması',
    learningObjective: "Sevr Antlaşması'nın Osmanlı topraklarını farklı devletlere bırakmayı öngördüğünü kavramak.",
    archetype: 'spatial-transformation',
    narrationScript:
      "Sevr Antlaşması, Osmanlı Devleti'nin toprak bütünlüğünü büyük ölçüde ortadan kaldırıyordu. Antalya ve Konya İtalya'ya bırakılıyordu. İzmir ve Doğu Trakya Yunanistan'a veriliyordu. Çukurova ve Suriye Fransa'ya bırakılıyordu. Doğu Anadolu'da ise iki yeni devlet kurulması kararlaştırılıyordu. Osmanlı Devleti'ne İstanbul ve çevresiyle Anadolu'nun küçük bir bölümü kalıyordu.",
    narrationSegments: [
      { id: 's07-1', text: "Antalya ve Konya İtalya'ya bırakılıyordu." },
      { id: 's07-2', text: "İzmir ve Doğu Trakya Yunanistan'a veriliyordu." },
      { id: 's07-3', text: "Çukurova ve Suriye Fransa'ya bırakılıyordu." },
      { id: 's07-4', text: "Doğu Anadolu'da iki yeni devlet kurulması kararlaştırılıyordu." },
      { id: 's07-5', text: "Osmanlı Devleti'ne İstanbul ve çevresiyle Anadolu'nun küçük bir bölümü kalıyordu." },
    ],
    visualTransformation: {
      initialState: 'Anadolu haritası ve tarihî Sevr haritası referansı görünür.',
      action: 'Antalya-Konya, İzmir-Doğu Trakya, Çukurova-Suriye, Doğu Anadolu ve kalan Osmanlı bölgesi sırayla işaretlenir.',
      finalState: 'Antlaşmada öngörülen toprak paylaşımı harita üzerinde görünür.',
      physicalMovement: 'Bölgelerin sırayla aydınlanması ve etiketlenmesi.',
      educationalMeaning: 'Osmanlı toprak bütünlüğünün nasıl parçalanmak istendiğini öğretmek.',
    },
    cueBeats: [
      { id: 'c07-1', phrase: 'Antalya ve Konya', visualAction: 'Antalya ve Konya İtalya bölgesi açılır.', animationId: 'a07-1', learningPurpose: 'İtalya etki alanı' },
      { id: 'c07-2', phrase: 'İzmir ve Doğu Trakya', visualAction: 'İzmir ve Doğu Trakya Yunanistan bölgesi açılır.', animationId: 'a07-2', learningPurpose: 'Yunanistan bölgesi' },
      { id: 'c07-3', phrase: 'Çukurova ve Suriye', visualAction: 'Çukurova ve Suriye Fransa bölgesi açılır.', animationId: 'a07-3', learningPurpose: 'Fransa bölgesi' },
      { id: 'c07-4', phrase: "Doğu Anadolu'da iki yeni devlet", visualAction: 'Doğu Anadolu bölgesi işaretlenir.', animationId: 'a07-4', learningPurpose: 'Doğu Anadolu hükmü' },
      { id: 'c07-5', phrase: "İstanbul ve çevresiyle Anadolu'nun küçük bir bölümü", visualAction: 'Osmanlı’ya bırakılan küçük alan vurgulanır.', animationId: 'a07-5', learningPurpose: 'Kalan dar alan' },
    ],
    typography: 'Toprak bütünlüğü parçalanıyordu',
    soundDesign: 'Bölge geçişlerinde hafif harita sesleri.',
  },
  {
    sceneId: 'sevr-straits-control',
    title: 'Boğazların Kontrolü',
    learningObjective: 'Boğazların Türk üyesi bulunmayan uluslararası bir komisyona bırakılmasını öğrenmek.',
    archetype: 'before-after',
    narrationScript:
      "Sevr'e göre İstanbul ve çevresi Osmanlı Devleti'ne bırakılmış olsa da Boğazlar üzerinde Osmanlı'nın egemenliği büyük ölçüde ortadan kaldırılıyordu. Boğazlar, içinde Türk üye bulunmayan uluslararası bir komisyon tarafından yönetilecekti. Yani ülkenin en önemli geçiş noktalarından biri yabancı denetime bırakılıyordu.",
    narrationSegments: [
      { id: 's08-1', text: "İstanbul ve çevresi Osmanlı Devleti'ne bırakılmış olsa da..." },
      { id: 's08-2', text: "Boğazlar üzerinde Osmanlı'nın egemenliği büyük ölçüde ortadan kaldırılıyordu." },
      { id: 's08-3', text: 'Boğazlar, içinde Türk üye bulunmayan uluslararası bir komisyon tarafından yönetilecekti.' },
      { id: 's08-4', text: 'En önemli geçiş noktalarından biri yabancı denetime bırakılıyordu.' },
    ],
    visualTransformation: {
      initialState: 'İstanbul ve Boğazlar coğrafi haritası tam görünür.',
      action: 'Harita Boğazlar’a yakınlaşır ve Osmanlı egemenliğinden Uluslararası Komisyon denetimine geçiş gösterilir.',
      finalState: 'Boğazların uluslararası komisyon yönetiminde olduğunu gösteren harita.',
      physicalMovement: 'Boğazlara yakınlaşma ve yönetim katmanının dönüşümü.',
      educationalMeaning: 'Egemenliğin yalnızca toprak sahibi olmakla sınırlı olmadığını anlamak.',
    },
    cueBeats: [
      { id: 'c08-1', phrase: 'İstanbul ve çevresi', visualAction: 'İstanbul işaretlenir.', animationId: 'a08-1', learningPurpose: 'Coğrafi konum' },
      { id: 'c08-2', phrase: 'Boğazlar üzerinde', visualAction: 'Çanakkale ve İstanbul Boğazları vurgulanır.', animationId: 'a08-2', learningPurpose: 'Boğazların önemi' },
      { id: 'c08-3', phrase: 'Türk üye bulunmayan uluslararası bir komisyon', visualAction: 'Komisyon şeması açılır.', animationId: 'a08-3', learningPurpose: 'Komisyon yapısı' },
      { id: 'c08-4', phrase: 'yabancı denetime bırakılıyordu', visualAction: 'Yabancı denetim dönüşümü tamamlanır.', animationId: 'a08-4', learningPurpose: 'Egemenlik kaybı' },
    ],
    typography: 'Boğazlar: Uluslararası Komisyon',
    soundDesign: 'Harita yakınlaşması ve yumuşak mekanik geçiş.',
  },
  {
    sceneId: 'sevr-army-finance',
    title: 'Ordu ve Mali Bağımsızlığın Sınırlandırılması',
    learningObjective: 'Ordunun 50.700 kişiyle sınırlandırılması ve bütçenin yabancı denetimine bırakılmasının bağımsızlığa etkisini değerlendirmek.',
    archetype: 'data-visualization',
    narrationScript:
      "Sevr Antlaşması, Osmanlı Devleti'nin askerî gücünü de sınırlandırıyordu. Jandarma dâhil toplam asker sayısı 50 bin 700 kişiyle sınırlandırılmıştı. Üstelik Osmanlı bütçesi, İtilaf Devletleri kontrolündeki bir mali komisyon tarafından denetlenecekti. Kendi ordusunu ve bütçesini özgürce yönetemeyen bir devletin bağımsızlığı nasıl korunabilirdi?",
    narrationSegments: [
      { id: 's09-1', text: "Osmanlı Devleti'nin askerî gücü sınırlandırılıyordu." },
      { id: 's09-2', text: 'Jandarma dâhil toplam asker sayısı 50 bin 700 kişiyle sınırlandırılmıştı.' },
      { id: 's09-3', text: 'Osmanlı bütçesi, İtilaf Devletleri kontrolündeki bir mali komisyon tarafından denetlenecekti.' },
      { id: 's09-4', text: 'Kendi ordusunu ve bütçesini özgürce yönetemeyen bir devletin bağımsızlığı nasıl korunabilirdi?', pauseAfterSec: 3 },
    ],
    visualTransformation: {
      initialState: 'Askerî güç göstergesi ve bütçe paneli görünür.',
      action: 'Sayısal gösterge 50.700’e iner; bütçe paneli mali komisyon denetimine geçer; düşünme sorusu açılır.',
      finalState: 'Askerî ve mali bağımsızlığın iki kısıtlaması görünür.',
      physicalMovement: 'Sayısal çubuğun daralması, bütçe kilidinin kapanması ve düşünme sayacı.',
      educationalMeaning: 'Egemenliğin askerî ve ekonomik boyutlarını değerlendirmek.',
    },
    cueBeats: [
      { id: 'c09-1', phrase: 'askerî gücü sınırlandırılıyordu', visualAction: 'Askerî güç barı görünür.', animationId: 'a09-1', learningPurpose: 'Askerî kısıtlama' },
      { id: 'c09-2', phrase: '50 bin 700 kişiyle', visualAction: '50.700 sayısı vurgulanır.', animationId: 'a09-2', learningPurpose: 'Sayısal sınır' },
      { id: 'c09-3', phrase: 'Osmanlı bütçesi', visualAction: 'Bütçe paneli açılır.', animationId: 'a09-3', learningPurpose: 'Mali alan' },
      { id: 'c09-4', phrase: 'mali komisyon tarafından denetlenecekti', visualAction: 'Mali denetim katmanı kapanır.', animationId: 'a09-4', learningPurpose: 'Ekonomik denetim' },
      { id: 'c09-5', phrase: 'bağımsızlığı nasıl korunabilirdi', visualAction: 'Düşünme sorusu vurgulanır.', animationId: 'a09-5', learningPurpose: 'Eleştirel değerlendirme' },
    ],
    typography: '50.700 asker | Mali denetim',
    soundDesign: 'Sayı vurgu, belge sesi ve soruda hafifleyen fon.',
  },
  {
    sceneId: 'sevr-capitulations',
    title: 'Kapitülasyonların Genişletilmesi',
    learningObjective: 'Kapitülasyonların İtilaf Devletleri lehine genişletilmesinin egemenlik üzerindeki etkisini kavramak.',
    archetype: 'process-flow',
    narrationScript:
      "Sevr Antlaşması'yla kapitülasyonlar da İtilaf Devletleri lehine genişletiliyordu. Böylece yabancı devletlerin Osmanlı topraklarındaki ayrıcalıkları artırılıyordu. Bu durum Osmanlı Devleti'nin ekonomik ve hukuki bağımsızlığını daha da zayıflatıyordu.",
    narrationSegments: [
      { id: 's10-1', text: 'Kapitülasyonlar İtilaf Devletleri lehine genişletiliyordu.' },
      { id: 's10-2', text: 'Yabancı devletlerin ayrıcalıkları artırılıyordu.' },
      { id: 's10-3', text: "Osmanlı Devleti'nin ekonomik ve hukuki bağımsızlığı zayıflıyordu." },
    ],
    visualTransformation: {
      initialState: 'Kapitülasyonlar ve Osmanlı egemenlik alanı dengede görünür.',
      action: 'Yabancı ayrıcalıklar alanı genişledikçe Osmanlı’nın ekonomik ve hukuki kontrol alanı daralır.',
      finalState: 'Ekonomik ve hukuki bağımsızlığın zayıflamasını gösteren alan dönüşümü.',
      physicalMovement: 'İki alanın karşılıklı büyüyüp küçülmesi.',
      educationalMeaning: 'Kapitülasyonların bağımsızlıkla ilişkisini anlamak.',
    },
    cueBeats: [
      { id: 'c10-1', phrase: 'Kapitülasyonlar', visualAction: 'Kapitülasyon alanı açılır.', animationId: 'a10-1', learningPurpose: 'Kavram tanımı' },
      { id: 'c10-2', phrase: 'ayrıcalıkları artırılıyordu', visualAction: 'Yabancı ayrıcalık alanı genişler.', animationId: 'a10-2', learningPurpose: 'Ayrıcalık artışı' },
      { id: 'c10-3', phrase: 'ekonomik ve hukuki bağımsızlığı zayıflıyordu', visualAction: 'Osmanlı kontrol alanı daralır.', animationId: 'a10-3', learningPurpose: 'Egemenlik sonucu' },
    ],
    typography: 'Kapitülasyonlar genişletildi',
    soundDesign: 'Kontrollü alan dönüşümü sesi.',
  },
  {
    sceneId: 'sevr-sovereignty-evaluation',
    title: "Sevr'in Ağırlığını Değerlendir",
    learningObjective: "Sevr'in askerî, ekonomik ve siyasi bağımsızlığı ortadan kaldıran niteliğini değerlendirmek.",
    archetype: 'knowledge-challenge',
    narrationScript:
      "Şimdi Sevr'in hükümlerini birlikte değerlendirelim. Topraklar paylaşılmak isteniyor, Boğazlar yabancı bir komisyona bırakılıyor, ordu sınırlandırılıyor ve bütçe denetleniyordu. Bunların hepsi bir devletin egemenliğini doğrudan etkileyen kararlardı. Bu nedenle Sevr, kâğıt üzerinde bir barış antlaşması olsa da Osmanlı Devleti'ni fiilen sona erdirme amacı taşıyordu.",
    narrationSegments: [
      { id: 's11-1', text: 'Topraklar paylaşılmak isteniyordu.' },
      { id: 's11-2', text: 'Boğazlar yabancı bir komisyona bırakılıyordu.' },
      { id: 's11-3', text: 'Ordu sınırlandırılıyordu.' },
      { id: 's11-4', text: 'Bütçe denetleniyordu.' },
      { id: 's11-5', text: 'Bunların hepsi bir devletin egemenliğini doğrudan etkileyen kararlardı.' },
      { id: 's11-6', text: "Sevr, Osmanlı Devleti'ni fiilen sona erdirme amacı taşıyordu." },
    ],
    visualTransformation: {
      initialState: 'Anadolu haritası tam görünür.',
      action: 'Dört kısıtlama maddesi sırayla haritanın çevresinde belirir ve merkezde egemenlik sentezi oluşur.',
      finalState: 'Sevr’in egemenlik üzerindeki genel etkisi görünür.',
      physicalMovement: 'Dört hükmün sırayla merkeze bağlanması.',
      educationalMeaning: 'Önceki bilgileri sentezleyerek Sevr’in niteliğini yorumlamak.',
    },
    cueBeats: [
      { id: 'c11-1', phrase: 'Topraklar paylaşılmak', visualAction: 'Toprak paylaşımı maddesi açılır.', animationId: 'a11-1', learningPurpose: 'Siyasi boyut' },
      { id: 'c11-2', phrase: 'Boğazlar yabancı bir komisyona', visualAction: 'Boğazlar maddesi açılır.', animationId: 'a11-2', learningPurpose: 'Stratejik boyut' },
      { id: 'c11-3', phrase: 'Ordu sınırlandırılıyordu', visualAction: 'Ordu maddesi açılır.', animationId: 'a11-3', learningPurpose: 'Askerî boyut' },
      { id: 'c11-4', phrase: 'Bütçe denetleniyordu', visualAction: 'Bütçe maddesi açılır.', animationId: 'a11-4', learningPurpose: 'Ekonomik boyut' },
      { id: 'c11-5', phrase: 'egemenliğini doğrudan etkileyen', visualAction: 'Sentez halkası birleşir.', animationId: 'a11-5', learningPurpose: 'Egemenlik sentezi' },
      { id: 'c11-6', phrase: 'fiilen sona erdirme amacı taşıyordu', visualAction: 'Sonuç bandı açılır.', animationId: 'a11-6', learningPurpose: 'Ana çıkarım' },
    ],
    typography: 'Sevr = Egemenliğe ağır darbe',
    soundDesign: 'Her hükümde yumuşak geçiş.',
  },
  {
    sceneId: 'legal-validity-introduction',
    title: 'Hukuki Geçersizliğin Anahtarı',
    learningObjective: 'Bir uluslararası antlaşmanın Osmanlı hukukuna göre Mebusan Meclisi onayına ihtiyaç duyduğunu öğrenmek.',
    archetype: 'macro-focus',
    narrationScript:
      "Sevr Antlaşması imzalanmıştı. Peki, imzalanan her antlaşma otomatik olarak yürürlüğe girer miydi? Osmanlı Anayasası olan Kanun-ı Esasi'ye göre devlet adına imzalanan uluslararası antlaşmaların Mebusan Meclisi tarafından onaylanması gerekiyordu. İşte Sevr'in hukuki geçerliliği açısından en önemli nokta buydu.",
    narrationSegments: [
      { id: 's12-1', text: 'Sevr Antlaşması imzalanmıştı.' },
      { id: 's12-2', text: 'Peki, imzalanan her antlaşma otomatik olarak yürürlüğe girer miydi?', pauseAfterSec: 2 },
      { id: 's12-3', text: "Osmanlı Anayasası olan Kanun-ı Esasi'ye göre..." },
      { id: 's12-4', text: 'Uluslararası antlaşmaların Mebusan Meclisi tarafından onaylanması gerekiyordu.' },
      { id: 's12-5', text: 'En önemli nokta buydu.' },
    ],
    visualTransformation: {
      initialState: 'Sevr imza belgesi fotoğrafı ve hukuki soru kartı görünür.',
      action: 'Düşünme süresi sonrası Kanun-ı Esasi belgesi ve Mebusan Meclisi fotoğrafı sırayla açılır.',
      finalState: 'Antlaşma belgesi → Anayasa → Meclis onayı ilişkisi.',
      physicalMovement: 'Belge yakınlaşması, anayasa ve meclis görsellerinin açılması.',
      educationalMeaning: 'Hukuki geçerliliğin imzadan ibaret olmadığını öğretmek.',
    },
    cueBeats: [
      { id: 'c12-1', phrase: 'Sevr Antlaşması imzalanmıştı', visualAction: 'Sevr belgesi vurgulanır.', animationId: 'a12-1', learningPurpose: 'Başlangıç durumu' },
      { id: 'c12-2', phrase: 'otomatik olarak yürürlüğe girer miydi', visualAction: 'Soru vurgulanır.', animationId: 'a12-2', learningPurpose: 'Merak sorusu' },
      { id: 'c12-3', phrase: "Kanun-ı Esasi'ye göre", visualAction: 'Kanun-ı Esasi görüntüsü açılır.', animationId: 'a12-3', learningPurpose: 'Anayasal kural' },
      { id: 'c12-4', phrase: 'Mebusan Meclisi tarafından onaylanması', visualAction: 'Mebusan Meclisi fotoğrafı açılır.', animationId: 'a12-4', learningPurpose: 'Meclis onayı şartı' },
    ],
    typography: 'İmza ≠ Meclis onayı',
    soundDesign: 'Belge sayfası sesi.',
  },
  {
    sceneId: 'mebusan-closure',
    title: 'Mebusan Meclisi Kapatıldı',
    learningObjective: "İstanbul'un işgali nedeniyle Mebusan Meclisinin kapatılmasının Sevr'in onaylanamamasına yol açtığını kavramak.",
    archetype: 'timeline-map',
    narrationScript:
      "16 Mart 1920'de İstanbul resmen işgal edildi. Bu işgalin ardından Osmanlı Mebusan Meclisi kapatıldı. Böylece Sevr Antlaşması'nın onaylanması için gerekli olan meclis onayı alınamadı. Antlaşmanın hukuki geçerliliği açısından belirleyici engel buydu.",
    narrationSegments: [
      { id: 's13-1', text: "16 Mart 1920'de İstanbul resmen işgal edildi." },
      { id: 's13-2', text: 'Osmanlı Mebusan Meclisi kapatıldı.' },
      { id: 's13-3', text: 'Sevr Antlaşması için gerekli meclis onayı alınamadı.' },
      { id: 's13-4', text: 'Hukuki geçerlilik açısından belirleyici engel buydu.' },
    ],
    visualTransformation: {
      initialState: 'İstanbul işgali fotoğrafı ve 16 Mart 1920 tarihi görünür.',
      action: 'Mebusan Meclisi fotoğrafı açılır ve onay akışının kapandığı gösterilir.',
      finalState: 'Meclis onayının alınamadığını gösteren şema.',
      physicalMovement: 'Tarih çizgisinin ilerlemesi ve meclis onayının durması.',
      educationalMeaning: 'Hukuki sürecin neden tamamlanamadığını öğretmek.',
    },
    cueBeats: [
      { id: 'c13-1', phrase: "16 Mart 1920'de", visualAction: '16 Mart 1920 tarihi vurgulanır.', animationId: 'a13-1', learningPurpose: 'İşgal tarihi' },
      { id: 'c13-2', phrase: 'İstanbul resmen işgal edildi', visualAction: 'İstanbul işgali fotoğrafı vurgulanır.', animationId: 'a13-2', learningPurpose: 'İşgal olayı' },
      { id: 'c13-3', phrase: 'Mebusan Meclisi kapatıldı', visualAction: 'Mebusan Meclisi ve kapanma işareti açılır.', animationId: 'a13-3', learningPurpose: 'Meclisin kapatılması' },
      { id: 'c13-4', phrase: 'meclis onayı alınamadı', visualAction: 'Onay akışı durdurulur.', animationId: 'a13-4', learningPurpose: 'Hukuki engel' },
    ],
    typography: '16 Mart 1920 | Meclis kapatıldı',
    soundDesign: 'Tarih geçişi ve kapanma anında ciddi vurgu.',
  },
  {
    sceneId: 'sevr-legal-invalidity',
    title: 'Sevr Hukuken Yürürlüğe Giremedi',
    learningObjective: "Mebusan Meclisi onayından geçmeyen Sevr Antlaşması'nın hukuken yürürlüğe giremediğini öğrenmek.",
    archetype: 'process-flow',
    narrationScript:
      "Şimdi süreci birleştirelim. Önce Sevr Antlaşması imzalandı. Ancak Osmanlı hukukuna göre meclis onayı gerekiyordu. Mebusan Meclisi kapatıldığı için bu onay alınamadı. Bu nedenle Sevr Antlaşması hukuken yürürlüğe giremedi ve tarihî süreçte ölü doğmuş bir antlaşma olarak kaldı.",
    narrationSegments: [
      { id: 's14-1', text: 'Önce Sevr Antlaşması imzalandı.' },
      { id: 's14-2', text: 'Ancak meclis onayı gerekiyordu.' },
      { id: 's14-3', text: 'Mebusan Meclisi kapatıldığı için bu onay alınamadı.' },
      { id: 's14-4', text: 'Sevr Antlaşması hukuken yürürlüğe giremedi.' },
      { id: 's14-5', text: 'Ölü doğmuş bir antlaşma olarak kaldı.' },
    ],
    visualTransformation: {
      initialState: 'İmzalanmış Sevr adımı görünür.',
      action: 'Süreç hattı meclis onayı adımına ilerler, onay adımında durur ve hukuki geçersizlik sonucu açılır.',
      finalState: 'İmzalanmış fakat hukuken yürürlüğe girmemiş antlaşma.',
      physicalMovement: 'Süreç çizgisinin ilerlemesi ve onay aşamasında durması.',
      educationalMeaning: 'İmzalanma ile hukuken yürürlüğe girme arasındaki farkı öğrenmek.',
    },
    cueBeats: [
      { id: 'c14-1', phrase: 'imzalandı', visualAction: '1. adım (İmzalandı) açılır.', animationId: 'a14-1', learningPurpose: 'İmza aşaması' },
      { id: 'c14-2', phrase: 'meclis onayı gerekiyordu', visualAction: '2. adım (Meclis onayı şartı) açılır.', animationId: 'a14-2', learningPurpose: 'Anayasal şart' },
      { id: 'c14-3', phrase: 'onay alınamadı', visualAction: '3. adımda akış durur.', animationId: 'a14-3', learningPurpose: 'Engel noktası' },
      { id: 'c14-4', phrase: 'hukuken yürürlüğe giremedi', visualAction: '4. adım (Yürürlüğe giremedi) açılır.', animationId: 'a14-4', learningPurpose: 'Hukuki sonuç' },
      { id: 'c14-5', phrase: 'Ölü doğmuş bir antlaşma', visualAction: 'Ölü doğmuş antlaşma damgası vurgulanır.', animationId: 'a14-5', learningPurpose: 'Tarihî nitelik' },
    ],
    typography: 'İmzalandı ama yürürlüğe girmedi',
    soundDesign: 'Süreç ilerleme ve durma sesi.',
  },
  {
    sceneId: 'tbmm-rejection',
    title: 'Büyük Millet Meclisinin Tepkisi',
    learningObjective: "Büyük Millet Meclisinin Sevr Antlaşması'nı kesin olarak reddettiğini öğrenmek.",
    archetype: 'macro-focus',
    narrationScript:
      "Ankara'da açılan Büyük Millet Meclisi, Türk milletinin varlığını ve bağımsızlığını yok sayan Sevr Antlaşması'nı kesinlikle reddetti. Meclis üyeleri, bu antlaşmanın Türk milletinin iradesini temsil etmediğini açıkça ortaya koydu. Bu tepki, Millî Mücadele'nin siyasi kararlılığını güçlendirdi.",
    narrationSegments: [
      { id: 's15-1', text: "Ankara'da açılan Büyük Millet Meclisi..." },
      { id: 's15-2', text: "Sevr Antlaşması'nı kesinlikle reddetti." },
      { id: 's15-3', text: 'Antlaşmanın Türk milletinin iradesini temsil etmediğini ortaya koydu.' },
      { id: 's15-4', text: "Millî Mücadele'nin siyasi kararlılığını güçlendirdi." },
    ],
    visualTransformation: {
      initialState: 'Birinci TBMM binası fotoğrafı tam görünür.',
      action: 'Meclis toplantı fotoğrafı ve TBMM’nin Sevr’e kesin ret kararı kartları sırayla açılır.',
      finalState: 'TBMM’nin Sevr’i reddeden siyasi iradesi.',
      physicalMovement: 'Meclis binasından iç toplantı görüntüsüne ve ret kararına geçiş.',
      educationalMeaning: 'Millî Mücadele’nin siyasi temsil gücünü anlamak.',
    },
    cueBeats: [
      { id: 'c15-1', phrase: 'Büyük Millet Meclisi', visualAction: 'TBMM binası vurgulanır.', animationId: 'a15-1', learningPurpose: 'Meclisin konumu' },
      { id: 'c15-2', phrase: 'kesinlikle reddetti', visualAction: 'Kesin ret kararı vurgulanır.', animationId: 'a15-2', learningPurpose: 'Siyasi ret' },
      { id: 'c15-3', phrase: 'Türk milletinin iradesini', visualAction: 'Meclis toplantı fotoğrafı açılır.', animationId: 'a15-3', learningPurpose: 'Millî irade' },
      { id: 'c15-4', phrase: 'siyasi kararlılığını güçlendirdi', visualAction: 'Kararlılık sonuç kartı açılır.', animationId: 'a15-4', learningPurpose: 'Siyasi etki' },
    ],
    typography: "TBMM: Sevr'e kesin ret",
    soundDesign: 'Ret kararında ciddi vurgu.',
  },
  {
    sceneId: 'tbmm-traitor-resolution',
    title: '19 Ağustos 1920 Kararı',
    learningObjective: "TBMM'nin 19 Ağustos 1920'de Sevr'i imzalayan ve onaylayanları vatan haini ilan ettiğini öğrenmek.",
    archetype: 'timeline-map',
    narrationScript:
      "Büyük Millet Meclisi, 19 Ağustos 1920 tarihinde önemli bir karar aldı. Sevr Antlaşması'nı imzalayan heyet üyeleri ve antlaşmayı onaylayan Saltanat Şurası mensupları vatan haini ilan edildi. Bu kararla TBMM, antlaşmayı ve onu kabul edenleri tanımadığını açıkça gösterdi.",
    narrationSegments: [
      { id: 's16-1', text: 'Büyük Millet Meclisi, 19 Ağustos 1920 tarihinde önemli bir karar aldı.' },
      { id: 's16-2', text: "Sevr Antlaşması'nı imzalayan heyet üyeleri vatan haini ilan edildi." },
      { id: 's16-3', text: 'Antlaşmayı onaylayan Saltanat Şurası mensupları da bu kararın kapsamındaydı.' },
      { id: 's16-4', text: 'TBMM, antlaşmayı tanımadığını açıkça gösterdi.' },
    ],
    visualTransformation: {
      initialState: 'TBMM fotoğrafı ve 19 Ağustos 1920 tarihi tam görünür.',
      action: 'Kararın kapsamı iki aşamada açılır: imza heyeti üyeleri ve Saltanat Şurası mensupları.',
      finalState: '19 Ağustos 1920 TBMM kararı görünür.',
      physicalMovement: 'Tarih çizgisinin ilerlemesi ve iki kapsam kartının açılması.',
      educationalMeaning: 'TBMM’nin Sevr karşısındaki hukuki ve siyasi tavrını öğretmek.',
    },
    cueBeats: [
      { id: 'c16-1', phrase: '19 Ağustos 1920', visualAction: '19 Ağustos 1920 tarihi vurgulanır.', animationId: 'a16-1', learningPurpose: 'Karar tarihi' },
      { id: 'c16-2', phrase: 'imzalayan heyet üyeleri', visualAction: 'İmza heyeti kapsam kartı açılır.', animationId: 'a16-2', learningPurpose: 'Karar kapsamı 1' },
      { id: 'c16-3', phrase: 'Saltanat Şurası mensupları', visualAction: 'Saltanat Şurası kapsam kartı açılır.', animationId: 'a16-3', learningPurpose: 'Karar kapsamı 2' },
      { id: 'c16-4', phrase: 'tanımadığını açıkça gösterdi', visualAction: 'Kesin tanımama bandı açılır.', animationId: 'a16-4', learningPurpose: 'Kararın anlamı' },
    ],
    typography: '19 Ağustos 1920 | Vatan Hainliği Kararı',
    soundDesign: 'Tarih vurgusu ve final vurgu.',
  },
  {
    sceneId: 'rasih-efendi-reaction',
    title: "Rasih Efendi'nin Meclis Tepkisi",
    learningObjective: "Antalya Mebusu Rasih Efendi'nin TBMM kürsüsünde Sevr'e sert tepki gösterdiğini öğrenmek.",
    archetype: 'macro-focus',
    narrationScript:
      "Sevr'e karşı tepkiler yalnızca alınan kararlardan ibaret değildi. Antalya Mebusu Rasih Efendi gibi milletvekilleri de meclis kürsüsünden sert tepkilerini dile getirdi. Böylece Sevr'e karşı millî iradenin kararlı tutumu mecliste açıkça ortaya konuldu.",
    narrationSegments: [
      { id: 's17-1', text: "Sevr'e karşı tepkiler yalnızca alınan kararlardan ibaret değildi." },
      { id: 's17-2', text: 'Antalya Mebusu Rasih Efendi gibi milletvekilleri...' },
      { id: 's17-3', text: 'Meclis kürsüsünden sert tepkilerini dile getirdi.' },
      { id: 's17-4', text: 'Millî iradenin kararlı tutumu açıkça ortaya konuldu.' },
    ],
    visualTransformation: {
      initialState: 'Birinci TBMM toplantı salonu tarihî fotoğrafı tam görünür.',
      action: 'Fotoğraf kürsüye doğru hafifçe yakınlaşır; Antalya Mebusu Rasih Efendi ve kürsü tepkisi kartları açılır.',
      finalState: 'Meclis kürsüsünde Sevr’e karşı gösterilen siyasi tepki.',
      physicalMovement: 'Meclis salonuna kontrollü yakınlaşma ve tepki kartlarının açılması.',
      educationalMeaning: 'Milletvekillerinin de mecliste aktif tepki gösterdiğini öğretmek.',
    },
    cueBeats: [
      { id: 'c17-1', phrase: 'Rasih Efendi', visualAction: 'Antalya Mebusu Rasih Efendi kartı açılır.', animationId: 'a17-1', learningPurpose: 'Milletvekili kimliği' },
      { id: 'c17-2', phrase: 'Meclis kürsüsünden', visualAction: 'TBMM salonu kürsüye yakınlaşır.', animationId: 'a17-2', learningPurpose: 'Kürsü tepkisi' },
      { id: 'c17-3', phrase: 'sert tepkilerini dile getirdi', visualAction: 'Tepki vurgusu açılır.', animationId: 'a17-3', learningPurpose: 'Meclis tepkisi' },
      { id: 'c17-4', phrase: 'Millî iradenin kararlı tutumu', visualAction: 'Millî irade bandı açılır.', animationId: 'a17-4', learningPurpose: 'Siyasi tutum' },
    ],
    typography: 'Antalya Mebusu Rasih Efendi',
    soundDesign: 'Sade kürsü geçişi.',
  },
  {
    sceneId: 'mustafa-kemal-national-reaction',
    title: 'Mustafa Kemal ve Türk Milletinin Tepkisi',
    learningObjective: "Mustafa Kemal ve Türk milletinin Sevr'i tanımayarak Millî Mücadele'yi sürdürdüğünü kavramak.",
    archetype: 'before-after',
    narrationScript:
      "Mustafa Kemal Paşa ve Türk milleti, Sevr Antlaşması'nı kabul etmedi. Antlaşmayı tanımadıklarını ilan ederek Misakımillî hedeflerinden vazgeçmediler. Türk milleti, bağımsızlığını korumak için Millî Mücadele'yi kararlılıkla sürdürdü. Böylece Sevr'e karşı verilen mücadele, bağımsızlık iradesinin güçlü bir göstergesi hâline geldi.",
    narrationSegments: [
      { id: 's18-1', text: "Mustafa Kemal Paşa ve Türk milleti Sevr Antlaşması'nı kabul etmedi." },
      { id: 's18-2', text: 'Antlaşmayı tanımadıklarını ilan ettiler.' },
      { id: 's18-3', text: 'Misakımillî hedeflerinden vazgeçmediler.' },
      { id: 's18-4', text: "Bağımsızlık için Millî Mücadele'yi kararlılıkla sürdürdüler." },
      { id: 's18-5', text: "Sevr'e karşı verilen mücadele bağımsızlık iradesinin göstergesi hâline geldi." },
    ],
    visualTransformation: {
      initialState: 'Mustafa Kemal Paşa’nın 1920 tarihli fotoğrafı tam görünür.',
      action: 'Anadolu haritası üzerinde Misakımillî ve Millî Mücadele kararlılığı açılır.',
      finalState: 'Mustafa Kemal, millî irade ve bağımsızlık hedefi arasındaki ilişki.',
      physicalMovement: 'Fotoğraftan Anadolu haritasına geçiş ve kararlılık vurgusu.',
      educationalMeaning: 'Mustafa Kemal liderliğinde Türk milletinin Sevr’e karşı mücadelesini değerlendirmek.',
    },
    cueBeats: [
      { id: 'c18-1', phrase: 'Mustafa Kemal Paşa', visualAction: 'Mustafa Kemal Paşa fotoğrafı vurgulanır.', animationId: 'a18-1', learningPurpose: 'Liderlik' },
      { id: 'c18-2', phrase: 'tanımadıklarını ilan ettiler', visualAction: 'Sevr’i tanımama kartı açılır.', animationId: 'a18-2', learningPurpose: 'Kesin ret' },
      { id: 'c18-3', phrase: 'Misakımillî hedeflerinden', visualAction: 'Misakımillî hedefi haritada belirir.', animationId: 'a18-3', learningPurpose: 'Hedef bağlılığı' },
      { id: 'c18-4', phrase: "Millî Mücadele'yi kararlılıkla sürdürdüler", visualAction: 'Anadolu direniş hattı aydınlanır.', animationId: 'a18-4', learningPurpose: 'Mücadele kararlılığı' },
      { id: 'c18-5', phrase: 'bağımsızlık iradesinin göstergesi', visualAction: 'Sonuç vurgusu açılır.', animationId: 'a18-5', learningPurpose: 'Bağımsızlık iradesi' },
    ],
    typography: "Sevr'e hayır | Bağımsızlığa evet",
    soundDesign: 'Harita geçişinde ölçülü yükselen vurgu.',
  },
  {
    sceneId: 'sevr-national-struggle-impact',
    title: "Sevr Millî Mücadele'yi Nasıl Etkiledi?",
    learningObjective: "Sevr'in Türk halkının İstanbul Hükûmetine olan güvenini sarstığını ve Millî Mücadele azmini güçlendirdiğini kavramak.",
    archetype: 'process-flow',
    narrationScript:
      "Sevr Antlaşması'nın ağır hükümleri, Türk halkının İstanbul Hükûmetine olan son inancını da sarstı. Halk, bağımsızlığın ancak millî iradeyle korunabileceğini daha güçlü biçimde hissetti. Bu durum Anadolu'daki kurtuluş azmini artırdı ve Millî Mücadele'ye bağlılığı güçlendirdi.",
    narrationSegments: [
      { id: 's19-1', text: "Sevr Antlaşması'nın ağır hükümleri..." },
      { id: 's19-2', text: 'İstanbul Hükûmetine olan son inancı sarstı.' },
      { id: 's19-3', text: 'Bağımsızlığın millî iradeyle korunabileceği düşüncesi güçlendi.' },
      { id: 's19-4', text: "Anadolu'daki kurtuluş azmi arttı." },
      { id: 's19-5', text: "Millî Mücadele'ye bağlılık güçlendi." },
    ],
    visualTransformation: {
      initialState: 'Sevr hükümleri ve İstanbul Hükûmeti güven kaybı kartı görünür.',
      action: 'Akış Anadolu haritasına ve TBMM millî irade merkezine yönelir; kurtuluş azmi güçlenir.',
      finalState: 'Anadolu’da millî direniş iradesini temsil eden harita.',
      physicalMovement: 'İstanbul’dan Ankara/Anadolu’ya yönelen güven ve azim akışı.',
      educationalMeaning: 'Sevr’in Millî Mücadele üzerindeki toplumsal etkisini anlamak.',
    },
    cueBeats: [
      { id: 'c19-1', phrase: 'ağır hükümleri', visualAction: 'Sevr hükümleri adımı vurgulanır.', animationId: 'a19-1', learningPurpose: 'Etken faktör' },
      { id: 'c19-2', phrase: 'İstanbul Hükûmetine olan son inancı sarstı', visualAction: 'İstanbul Hükûmeti güven kaybı gösterilir.', animationId: 'a19-2', learningPurpose: 'Güven sarsılması' },
      { id: 'c19-3', phrase: 'millî iradeyle korunabileceği', visualAction: 'TBMM ve millî irade bağlantısı kurulur.', animationId: 'a19-3', learningPurpose: 'Millî irade bilinci' },
      { id: 'c19-4', phrase: "Anadolu'daki kurtuluş azmi arttı", visualAction: 'Anadolu haritası aydınlanır.', animationId: 'a19-4', learningPurpose: 'Toplumsal azim' },
      { id: 'c19-5', phrase: "Millî Mücadele'ye bağlılık güçlendi", visualAction: 'Sonuç kartı açılır.', animationId: 'a19-5', learningPurpose: 'Mücadeleye katılım' },
    ],
    typography: 'Sevr, direniş azmini güçlendirdi',
    soundDesign: 'Anadolu haritasında hafif yükselen fon.',
  },
  {
    sceneId: 'summary-preparation-signing',
    title: "Konu Özeti: Sevr'in Hazırlanması ve İmzalanması",
    learningObjective: 'San Remo, Milne Hattı, Saltanat Şurası ve imza sürecini kronolojik olarak hatırlamak.',
    archetype: 'timeline-map',
    narrationScript:
      "Şimdi ilk bölümün önemli tarihlerini hatırlayalım. 18 ile 26 Nisan 1920 arasında San Remo Konferansı'nda taslak hazırlandı. 22 Haziran 1920'de Yunan ordusu Milne Hattı'ndan saldırıya geçti. Ardından Saltanat Şurası taslağı kabul etti. Son olarak 10 Ağustos 1920'de Sevr Antlaşması imzalandı.",
    narrationSegments: [
      { id: 's20-1', text: "18 ile 26 Nisan 1920 arasında San Remo Konferansı'nda taslak hazırlandı." },
      { id: 's20-2', text: "22 Haziran 1920'de Yunan ordusu Milne Hattı'ndan saldırıya geçti." },
      { id: 's20-3', text: 'Ardından Saltanat Şurası taslağı kabul etti.' },
      { id: 's20-4', text: "10 Ağustos 1920'de Sevr Antlaşması imzalandı." },
    ],
    visualTransformation: {
      initialState: '4 adımlı kronolojik çizgi ve ilk kart (San Remo) görünür.',
      action: 'Milne Hattı, Saltanat Şurası ve 10 Ağustos 1920 imza kartları tarihî görselleriyle sırayla açılır.',
      finalState: 'Dört aşamalı kronolojik özet çizgisi.',
      physicalMovement: 'Zaman çizgisi ilerleme çubuğu ve kartların sırayla açılması.',
      educationalMeaning: 'Hazırlanma ve imzalanma sürecini kronolojik olarak pekiştirmek.',
    },
    cueBeats: [
      { id: 'c20-1', phrase: '18 ile 26 Nisan 1920', visualAction: 'San Remo kartı vurgulanır.', animationId: 'a20-1', learningPurpose: '1. aşama' },
      { id: 'c20-2', phrase: '22 Haziran 1920', visualAction: 'Milne Hattı kartı açılır.', animationId: 'a20-2', learningPurpose: '2. aşama' },
      { id: 'c20-3', phrase: 'Saltanat Şurası', visualAction: 'Saltanat Şurası kartı açılır.', animationId: 'a20-3', learningPurpose: '3. aşama' },
      { id: 'c20-4', phrase: '10 Ağustos 1920', visualAction: 'Sevr imza kartı açılır.', animationId: 'a20-4', learningPurpose: '4. aşama' },
    ],
    typography: 'San Remo → İşgaller → Şura → İmza',
    soundDesign: 'Tarih noktalarında yumuşak tıklamalar.',
  },
  {
    sceneId: 'summary-legal-reactions',
    title: 'Konu Özeti: Hukuki Durum ve Tepkiler',
    learningObjective: "Sevr'in hukuki geçersizliğini, TBMM kararını ve millî tepkiyi bütünleştirmek.",
    archetype: 'process-flow',
    narrationScript:
      "Sevr imzalandı ama Mebusan Meclisi onayından geçemedi. Çünkü İstanbul'un işgali sonrasında meclis kapatılmıştı. Bu nedenle antlaşma hukuken yürürlüğe giremedi. Büyük Millet Meclisi 19 Ağustos 1920'de imzalayanları ve onaylayanları vatan haini ilan etti. Mustafa Kemal ve Türk milleti ise Sevr'i tanımayarak bağımsızlık mücadelesini sürdürdü.",
    narrationSegments: [
      { id: 's21-1', text: 'Sevr imzalandı ama Mebusan Meclisi onayından geçemedi.' },
      { id: 's21-2', text: "İstanbul'un işgali sonrasında meclis kapatılmıştı." },
      { id: 's21-3', text: 'Antlaşma hukuken yürürlüğe giremedi.' },
      { id: 's21-4', text: "Büyük Millet Meclisi 19 Ağustos 1920'de karar aldı." },
      { id: 's21-5', text: 'İmzalayanları ve onaylayanları vatan haini ilan etti.' },
      { id: 's21-6', text: "Mustafa Kemal ve Türk milleti Sevr'i tanımadı." },
      { id: 's21-7', text: 'Bağımsızlık mücadelesini sürdürdü.' },
    ],
    visualTransformation: {
      initialState: 'Hukuki süreç ve millî tepki akışının ilk adımı görünür.',
      action: 'Meclis kapanışı → hukuki geçersizlik → 19 Ağustos TBMM kararı → Millî Mücadele adımları sırayla bağlanır.',
      finalState: 'Hukuki geçersizlik ve millî tepkiyi birleştiren özet.',
      physicalMovement: 'Neden-sonuç bağlantılarının sırayla kurulması.',
      educationalMeaning: 'Konunun temel neden-sonuç ilişkisini pekiştirmek.',
    },
    cueBeats: [
      { id: 'c21-1', phrase: 'Mebusan Meclisi onayından geçemedi', visualAction: '1. kutu vurgulanır.', animationId: 'a21-1', learningPurpose: 'Onay eksikliği' },
      { id: 'c21-2', phrase: 'meclis kapatılmıştı', visualAction: 'İşgal ve kapanma detayı açılır.', animationId: 'a21-2', learningPurpose: 'Kapanma nedeni' },
      { id: 'c21-3', phrase: 'hukuken yürürlüğe giremedi', visualAction: 'Hukuki geçersizlik kutusu açılır.', animationId: 'a21-3', learningPurpose: 'Hukuki sonuç' },
      { id: 'c21-4', phrase: "19 Ağustos 1920'de", visualAction: 'TBMM kararı kutusu açılır.', animationId: 'a21-4', learningPurpose: 'Meclis kararı' },
      { id: 'c21-5', phrase: 'vatan haini ilan etti', visualAction: 'Karar içeriği vurgulanır.', animationId: 'a21-5', learningPurpose: 'Yaptırım' },
      { id: 'c21-6', phrase: "Sevr'i tanımadı", visualAction: 'Millî tepki kutusu açılır.', animationId: 'a21-6', learningPurpose: 'Siyasi ret' },
      { id: 'c21-7', phrase: 'Bağımsızlık mücadelesini sürdürdü', visualAction: 'Bağımsızlık sonucu vurgulanır.', animationId: 'a21-7', learningPurpose: 'Millî Mücadele' },
    ],
    typography: 'İmza var, hukuki yürürlük yok',
    soundDesign: 'Her aşamada hafif geçiş.',
  },
  {
    sceneId: 'solved-question-sevr',
    title: 'Adım Adım Çözümlü Kontrol Sorusu',
    learningObjective: "Sevr Antlaşması'nın hukuken neden geçersiz kaldığını analiz etmek.",
    archetype: 'interface-simulation',
    narrationScript:
      "Şimdi öğrendiklerimizi bir soruyla kontrol edelim. Sevr Antlaşması'nın hukuken yürürlüğe girememesinin temel nedeni hangisidir? Önce seçenekleri inceleyelim. Saltanat Şurası toplanmıştı, bu nedenle A seçeneği doğru değil. San Remo Konferansı yapılmıştı; dolayısıyla C de doğru değil. Antlaşmanın 433 maddeden oluşması hukuki geçersizliğin nedeni değildir. Asıl neden Mebusan Meclisinin antlaşmayı onaylamamış olmasıdır. Doğru cevap B seçeneği.",
    narrationSegments: [
      { id: 's22-1', text: "Sevr Antlaşması'nın hukuken yürürlüğe girememesinin temel nedeni hangisidir?", pauseAfterSec: 3 },
      { id: 's22-2', text: 'Önce seçenekleri inceleyelim.' },
      { id: 's22-3', text: 'Saltanat Şurası toplanmıştı, bu nedenle A seçeneği doğru değil.' },
      { id: 's22-4', text: 'San Remo Konferansı yapılmıştı; dolayısıyla C de doğru değil.' },
      { id: 's22-5', text: 'Antlaşmanın 433 maddeden oluşması hukuki geçersizliğin nedeni değildir.' },
      { id: 's22-6', text: 'Asıl neden Mebusan Meclisinin antlaşmayı onaylamamış olmasıdır.' },
      { id: 's22-7', text: 'Doğru cevap B seçeneği.' },
    ],
    visualTransformation: {
      initialState: 'Soru metni ve 4 seçenek tam görünür.',
      action: 'Düşünme süresi sonrası imleç sırayla A, C, D seçeneklerini eler; ardından B seçeneği doğru cevap olarak vurgulanır.',
      finalState: 'B seçeneği ve doğru cevap açıklaması.',
      physicalMovement: 'İmleç hareketi ve seçeneklerin sırayla değerlendirilmesi.',
      educationalMeaning: 'Ezber yerine hukuki neden-sonuç ilişkisini kurdurmak.',
    },
    cueBeats: [
      { id: 'c22-1', phrase: 'temel nedeni hangisidir', visualAction: 'Soru vurgulanır.', animationId: 'a22-1', learningPurpose: 'Soru odağı' },
      { id: 'c22-2', phrase: 'A seçeneği doğru değil', visualAction: 'A seçeneği elenir.', animationId: 'a22-2', learningPurpose: 'Çeldirici eleme 1' },
      { id: 'c22-3', phrase: 'C de doğru değil', visualAction: 'C seçeneği elenir.', animationId: 'a22-3', learningPurpose: 'Çeldirici eleme 2' },
      { id: 'c22-4', phrase: '433 maddeden oluşması', visualAction: 'D seçeneği elenir.', animationId: 'a22-4', learningPurpose: 'Çeldirici eleme 3' },
      { id: 'c22-5', phrase: 'Mebusan Meclisinin antlaşmayı onaylamamış olmasıdır', visualAction: 'B seçeneği vurgulanır.', animationId: 'a22-5', learningPurpose: 'Doğru gerekçe' },
      { id: 'c22-6', phrase: 'Doğru cevap B', visualAction: 'Doğru cevap onay rozeti açılır.', animationId: 'a22-6', learningPurpose: 'Sonuç onayı' },
    ],
    typography: 'Sevr neden yürürlüğe giremedi?',
    soundDesign: 'Soru başında hafif vurgu, doğru cevapta sade başarı sesi.',
  },
  {
    sceneId: 'closing-reflection',
    title: 'Kapanış: Sevr Türk Milletini Nasıl Etkiledi?',
    learningObjective: "Sevr'in Türk milletinin bağımsızlık mücadelesini nasıl etkilediğini yorumlamak ve ana kazanımı tamamlamak.",
    archetype: 'knowledge-challenge',
    narrationScript:
      "Son bir soru: Sevr Antlaşması'nın Türk milleti üzerinde uygulanmak istenmesi, kurtuluş mücadelesine katılımı ve bağımsızlık azmini nasıl etkilemiş olabilir? Biraz düşün. Sevr'in ağır şartları, halkın bağımsızlık isteğini ortadan kaldırmadı. Tam tersine, millî birlik ve beraberlik duygusunu güçlendirerek Millî Mücadele'ye olan kararlılığı artırdı. Unutma: Bir milletin bağımsızlık iradesi, bir antlaşmayla ortadan kaldırılamaz.",
    narrationSegments: [
      { id: 's23-1', text: "Sevr Antlaşması'nın Türk milleti üzerinde uygulanmak istenmesi, kurtuluş mücadelesine katılımı ve bağımsızlık azmini nasıl etkilemiş olabilir?", pauseAfterSec: 4 },
      { id: 's23-2', text: "Sevr'in ağır şartları, halkın bağımsızlık isteğini ortadan kaldırmadı." },
      { id: 's23-3', text: 'Millî birlik ve beraberlik duygusunu güçlendirdi.' },
      { id: 's23-4', text: "Millî Mücadele'ye olan kararlılığı artırdı." },
      { id: 's23-5', text: 'Bir milletin bağımsızlık iradesi, bir antlaşmayla ortadan kaldırılamaz.' },
    ],
    visualTransformation: {
      initialState: 'Anadolu haritası ve Mustafa Kemal’in tarihî fotoğrafı görünür.',
      action: 'Düşünme süresi sonrası millî birlik ve bağımsızlık iradesi kartları sırayla açılır.',
      finalState: 'Anadolu haritası ve "Bağımsızlık iradesi teslim alınamaz" kapanış vurgusu.',
      physicalMovement: 'Haritada kontrollü yakınlaşma ve kapanış başlığının açılması.',
      educationalMeaning: 'Öğrencinin antlaşmanın Millî Mücadele’ye etkisini değerlendirmesini sağlamak.',
    },
    cueBeats: [
      { id: 'c23-1', phrase: 'nasıl etkilemiş olabilir', visualAction: 'Düşünme sorusu vurgulanır.', animationId: 'a23-1', learningPurpose: 'Yansıtıcı soru' },
      { id: 'c23-2', phrase: 'bağımsızlık isteğini ortadan kaldırmadı', visualAction: 'İlk değerlendirme kartı açılır.', animationId: 'a23-2', learningPurpose: 'Etki değerlendirmesi 1' },
      { id: 'c23-3', phrase: 'Millî birlik ve beraberlik', visualAction: 'Millî birlik kartı açılır.', animationId: 'a23-3', learningPurpose: 'Etki değerlendirmesi 2' },
      { id: 'c23-4', phrase: 'kararlılığı artırdı', visualAction: 'Anadolu haritası vurgulanır.', animationId: 'a23-4', learningPurpose: 'Mücadele kararlılığı' },
      { id: 'c23-5', phrase: 'bağımsızlık iradesi', visualAction: 'Kapanış başlığı açılır.', animationId: 'a23-5', learningPurpose: 'Ana mesaj' },
    ],
    typography: 'Bağımsızlık iradesi teslim alınamaz',
    soundDesign: 'Düşünme anında hafif fon, kapanışta ölçülü yükseliş.',
  },
];

function mapPhase(archetype: SceneArchetype, index: number): PreviewSceneDefinition['phase'] {
  if (index === 0) return 'merak-uyandirma';
  if (archetype === 'knowledge-challenge') return 'dusunme-ve-degerlendirme';
  if (archetype === 'interface-simulation') return 'degerlendirme';
  if (index === 19 || index === 20) return 'konu-ozeti';
  if (index === 22) return 'kapanis';
  return 'konu-anlatimi';
}

export const sevrAntlasmasiVeTepkilerProject: PreviewLessonProject = {
  id: `preview-${SEVR_ANTLASMASI_SLUG}`,
  slug: SEVR_ANTLASMASI_SLUG,
  gradeLabel: '8. Sınıf',
  subjectLabel: 'T.C. İnkılap Tarihi ve Atatürkçülük',
  unitLabel: 'Millî Uyanış: Bağımsızlık Yolunda Atılan Adımlar',
  topicTitle: 'Sevr Antlaşması ve Tepkiler',
  sourceRoute: `https://www.derstakip.net${SEVR_ANTLASMASI_TOPIC_ROUTE}`,
  outcomes: [
    'İTA.8.2.8 — Mustafa Kemal’in ve Türk milletinin Sevr Antlaşması’na karşı tepkilerini değerlendirir.',
  ],
  chapters: [
    {
      id: 'ch-1-hazirlik-ve-imza',
      title: '1. Hazırlık, Baskı ve İmza Süreci',
      subtitle: 'San Remo’dan 10 Ağustos 1920’ye',
      sceneIds: [
        'sevr-opening-question',
        'san-remo-conference',
        'tevfik-pasha-rejection',
        'milne-line-occupation',
        'saltanat-surasi',
        'sevr-signing',
      ],
    },
    {
      id: 'ch-2-hukumler',
      title: '2. Sevr Antlaşması’nın Ağır Hükümleri',
      subtitle: 'Toprak, Boğazlar, ordu ve ekonomi',
      sceneIds: [
        'sevr-territorial-partition',
        'sevr-straits-control',
        'sevr-army-finance',
        'sevr-capitulations',
        'sevr-sovereignty-evaluation',
      ],
    },
    {
      id: 'ch-3-hukuki-gecersizlik',
      title: '3. Hukuki Geçersizlik',
      subtitle: 'Kanun-ı Esasi ve Mebusan Meclisi',
      sceneIds: [
        'legal-validity-introduction',
        'mebusan-closure',
        'sevr-legal-invalidity',
      ],
    },
    {
      id: 'ch-4-tepkiler',
      title: '4. TBMM ve Türk Milletinin Tepkisi',
      subtitle: '19 Ağustos 1920 kararı ve Millî Mücadele',
      sceneIds: [
        'tbmm-rejection',
        'tbmm-traitor-resolution',
        'rasih-efendi-reaction',
        'mustafa-kemal-national-reaction',
        'sevr-national-struggle-impact',
      ],
    },
    {
      id: 'ch-5-ozet-ve-degerlendirme',
      title: '5. Özet ve Kontrol Sorusu',
      subtitle: 'Kronoloji, hukuki durum ve kapanış',
      sceneIds: [
        'summary-preparation-signing',
        'summary-legal-reactions',
        'solved-question-sevr',
        'closing-reflection',
      ],
    },
  ],
  scenes: SEVR_ANTLASMASI_PLANS.map((plan, idx) =>
    buildSceneDef(
      plan,
      idx + 1,
      plan.typography,
      `${String(idx + 1).padStart(2, '0')} • ${plan.title}`,
      mapPhase(plan.archetype, idx),
      idx === 0 ? 'fade' : 'crossfade'
    )
  ),
};
