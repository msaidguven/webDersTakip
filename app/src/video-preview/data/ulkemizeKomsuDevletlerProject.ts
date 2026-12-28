import type { PreviewLessonProject, PreviewNarrationSegment, PreviewSceneDefinition } from '../types';

export const ULKEMIZE_KOMSU_DEVLETLER_SLUG = 'ulkemize-komsu-devletler';

export const ULKEMIZE_KOMSU_DEVLETLER_TOPIC_ROUTE =
  '/5-sinif/sosyal-bilgiler/evimiz-dunya/ulkemize-komsu-devletler';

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
  return Math.max(11, Math.ceil(totalChars / 13.5 + totalPause + 1));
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
    curriculumOutcome: 'SB.5.2.4',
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

export const ULKEMIZE_KOMSU_DEVLETLER_PLANS: SceneVisualPlan[] = [
  {
    sceneId: 's01-opening-map',
    title: 'Sekiz Komşu, Tek Ülke',
    learningObjective: "Öğrenci Türkiye'nin birden fazla kara sınır komşusu olduğunu fark eder ve konuyu merak eder.",
    archetype: 'timeline-map',
    narrationScript:
      "Bir haritanın tam ortasında Türkiye var. Peki, kara yoluyla ülkemizden başka hangi ülkelere geçebiliriz? Haritada Türkiye'nin çevresine dikkatlice bakalım. Farklı yönlerde birçok komşu ülke göreceğiz.",
    narrationSegments: [
      { id: 's01-1', text: 'Bir haritanın tam ortasında Türkiye var.', pauseAfterSec: 0 },
      { id: 's01-2', text: 'Peki, kara yoluyla ülkemizden başka hangi ülkelere geçebiliriz?', pauseAfterSec: 2 },
      { id: 's01-3', text: "Haritada Türkiye'nin çevresine dikkatlice bakalım." },
      { id: 's01-4', text: 'Farklı yönlerde birçok komşu ülke göreceğiz.' },
    ],
    visualTransformation: {
      initialState: 'Türkiye haritası sade biçimde görünür; ülke tam net ve merkezî odaktadır.',
      action: 'Kamera Türkiye’ye yaklaşır; sınır komşuları yönlerine göre sırayla belirir.',
      finalState: 'Türkiye ve çevresindeki kara komşularını gösteren sade harita.',
      physicalMovement: 'Harita üzerinde kontrollü yakınlaşma; sınır çizgilerinin ve yönlerin sırayla vurgulanması.',
      educationalMeaning: 'Öğrenci Türkiye’nin coğrafi konumunu ve komşu devletler konusunun kapsamını kavrar.',
    },
    cueBeats: [
      { id: 's01-c1', phrase: 'haritanın tam ortasında Türkiye var', visualAction: 'Türkiye haritası merkezde belirginleşir.', animationId: 'a01-1', learningPurpose: 'Merkez konum' },
      { id: 's01-c2', phrase: 'kara yoluyla ülkemizden başka', visualAction: 'Kara sınırı hattı kısa süreli vurgulanır.', animationId: 'a01-2', learningPurpose: 'Kara sınırı merakı' },
      { id: 's01-c3', phrase: 'Farklı yönlerde birçok komşu ülke göreceğiz', visualAction: 'Komşu yönler sırayla aydınlanır.', animationId: 'a01-3', learningPurpose: 'Çoklu komşu farkındalığı' },
    ],
    typography: 'Ülkemize Komşu Devletler',
    soundDesign: 'Sakin ve merak uyandıran açılış; harita yakınlaşmasında hafif geçiş sesi.',
  },
  {
    sceneId: 's02-land-neighbor',
    title: 'Komşu Devlet Ne Demektir?',
    learningObjective: 'Komşu devlet ve kara sınırı kavramlarını ayırt eder.',
    archetype: 'spatial-transformation',
    narrationScript:
      'Komşu devlet, başka bir ülkeyle doğrudan sınır paylaşan devlettir. Biz bu derste özellikle kara komşularımızı inceliyoruz. Kara sınırı, iki ülkenin topraklarını birbirinden ayıran resmî çizgidir.',
    narrationSegments: [
      { id: 's02-1', text: 'Komşu devlet, başka bir ülkeyle doğrudan sınır paylaşan devlettir.' },
      { id: 's02-2', text: 'Biz bu derste özellikle kara komşularımızı inceliyoruz.' },
      { id: 's02-3', text: 'Kara sınırı, iki ülkenin topraklarını birbirinden ayıran resmî çizgidir.' },
    ],
    visualTransformation: {
      initialState: 'Yan yana duran iki ülke alanı ve aralarında henüz vurgulanmamış ortak sınır.',
      action: 'İki alanın birleştiği hat belirginleşir; kamera sınır çizgisine yaklaşır.',
      finalState: 'İki ülke toprağını ayıran tek bir kara sınırı çizgisi.',
      physicalMovement: 'Harita yüzeyinde sınır hattının çizilmesi; iki ülke alanının farklı tonlarla ayrılması.',
      educationalMeaning: 'Sınırın toprakları ayıran resmî hat olduğu anlaşılır.',
    },
    cueBeats: [
      { id: 's02-c1', phrase: 'doğrudan sınır paylaşan devlettir', visualAction: 'İki ülke alanı yan yana belirginleşir.', animationId: 'a02-1', learningPurpose: 'Komşuluk tanımı' },
      { id: 's02-c2', phrase: 'kara komşularımızı inceliyoruz', visualAction: 'Deniz alanları geri çekilir, kara alanı vurgulanır.', animationId: 'a02-2', learningPurpose: 'Kara sınırı odağı' },
      { id: 's02-c3', phrase: 'topraklarını birbirinden ayıran resmî çizgidir', visualAction: 'Ortak sınır çizgisi çizilir.', animationId: 'a02-3', learningPurpose: 'Resmî sınır çizgisi' },
    ],
    typography: 'Komşu devlet • Kara sınırı',
    soundDesign: 'Sınır çizgisi oluşurken hafif çizim sesi.',
  },
  {
    sceneId: 's03-research-sources',
    title: 'Araştırma Kaynaklarını Seç',
    learningObjective: 'Araştırma öncesinde çalışma planı hazırlama ve kaynak belirleme basamağını açıklar.',
    archetype: 'interface-simulation',
    narrationScript:
      'Bir komşu ülkeyi araştırmaya başlamadan önce çalışma planı hazırlarız. Önce hangi bilgilere ulaşacağımıza, sonra hangi kaynaklardan yararlanacağımıza karar veririz. Harita, atlas, ansiklopedi, ders kitabı ve resmî internet siteleri bize yardımcı olabilir.',
    narrationSegments: [
      { id: 's03-1', text: 'Bir komşu ülkeyi araştırmaya başlamadan önce çalışma planı hazırlarız.' },
      { id: 's03-2', text: 'Önce hangi bilgilere ulaşacağımıza karar veririz.' },
      { id: 's03-3', text: 'Sonra hangi kaynaklardan yararlanacağımızı belirleriz.' },
      { id: 's03-4', text: 'Harita, atlas, ansiklopedi, ders kitabı ve resmî internet siteleri bize yardımcı olabilir.' },
    ],
    visualTransformation: {
      initialState: 'Araştırma çalışma alanı; ana odakta Araştırma Planı başlığı.',
      action: 'İmleç önce araştırma sorusunu seçer; ardından kaynaklar tek tek çalışma alanına eklenir.',
      finalState: 'Kaynakların seçildiği düzenli bir araştırma planı.',
      physicalMovement: 'Arayüz simülasyonu; imleç hareketi, seçim ve kaynakların sırayla çalışma alanına eklenmesi.',
      educationalMeaning: 'Bilgi aramadan önce plan ve kaynak seçiminin gerekli olduğu görülür.',
    },
    cueBeats: [
      { id: 's03-c1', phrase: 'çalışma planı hazırlarız', visualAction: 'Plan sayfası açılır.', animationId: 'a03-1', learningPurpose: 'Planlama' },
      { id: 's03-c2', phrase: 'hangi bilgilere ulaşacağımıza', visualAction: 'Araştırma sorusu satırı belirir.', animationId: 'a03-2', learningPurpose: 'Hedef belirleme' },
      { id: 's03-c3', phrase: 'hangi kaynaklardan yararlanacağımızı', visualAction: 'Kaynak seçimi alanı açılır.', animationId: 'a03-3', learningPurpose: 'Kaynak seçimi' },
      { id: 's03-c4', phrase: 'Harita, atlas, ansiklopedi, ders kitabı ve resmî internet siteleri', visualAction: 'Kaynak öğeleri sırayla çalışma alanına eklenir.', animationId: 'a03-4', learningPurpose: 'Güvenilir kaynak türleri' },
    ],
    typography: 'Planla • Kaynak seç',
    soundDesign: 'Her kaynak seçildiğinde yumuşak arayüz tıklama sesi.',
  },
  {
    sceneId: 's04-verify-record',
    title: 'Bilgiyi Doğrula, Sonra Kaydet',
    learningObjective: 'Bilgiyi birden fazla kaynakla doğrulama, not alma ve kaynakça ekleme adımlarını açıklar.',
    archetype: 'process-flow',
    narrationScript:
      'Bir internet sayfasında gördüğümüz bilgi hemen doğru kabul edilmez. Aynı bilgiyi başka güvenilir kaynaklarla karşılaştırırız. Çelişki varsa resmî kurumların bilgilerini kontrol ederiz. Doğruladığımız verileri not eder, çalışmanın sonuna yararlandığımız kaynakları kaynakça olarak ekleriz.',
    narrationSegments: [
      { id: 's04-1', text: 'Bir internet sayfasında gördüğümüz bilgi hemen doğru kabul edilmez.' },
      { id: 's04-2', text: 'Aynı bilgiyi başka güvenilir kaynaklarla karşılaştırırız.' },
      { id: 's04-3', text: 'Çelişki varsa resmî kurumların bilgilerini kontrol ederiz.' },
      { id: 's04-4', text: 'Doğruladığımız verileri not ederiz.' },
      { id: 's04-5', text: 'Çalışmanın sonuna yararlandığımız kaynakları kaynakça olarak ekleriz.' },
    ],
    visualTransformation: {
      initialState: 'Tek bir bilgi kaydı ve yanında Kontrol edilmedi durumu.',
      action: 'İkinci güvenilir kaynakla karşılaştırılır, resmî kaynak kontrolü yapılır, not defterine aktarılır ve kaynakça eklenir.',
      finalState: 'Kaynağı belirtilmiş, doğrulanmış ve düzenli kaydedilmiş bilgi.',
      physicalMovement: 'Kaynak sayfaları yan yana gelir; eşleşen bilgi vurgulanır; not defterine aktarım olur.',
      educationalMeaning: 'Bilgi doğrulama ve kaynak gösterme sorumluluğu anlaşılır.',
    },
    cueBeats: [
      { id: 's04-c1', phrase: 'hemen doğru kabul edilmez', visualAction: 'Tek kaynağın yanına soru işareti gelir.', animationId: 'a04-1', learningPurpose: 'Eleştirel bakış' },
      { id: 's04-c2', phrase: 'başka güvenilir kaynaklarla karşılaştırırız', visualAction: 'İkinci kaynak açılır ve bilgiler karşılaştırılır.', animationId: 'a04-2', learningPurpose: 'Çapraz kontrol' },
      { id: 's04-c3', phrase: 'resmî kurumların bilgilerini kontrol ederiz', visualAction: 'Resmî kaynak vurgulanır.', animationId: 'a04-3', learningPurpose: 'Resmî doğrulama' },
      { id: 's04-c4', phrase: 'verileri not ederiz', visualAction: 'Doğrulanmış bilgi not defterine yazılır.', animationId: 'a04-4', learningPurpose: 'Not alma' },
      { id: 's04-c5', phrase: 'kaynakça olarak ekleriz', visualAction: 'Kaynakça satırı görünür.', animationId: 'a04-5', learningPurpose: 'Kaynakça bilinci' },
    ],
    typography: 'Karşılaştır • Doğrula • Kaydet',
    soundDesign: 'Kaynaklar karşılaştırılırken hafif geçiş; doğrulama anında sade onay tonu.',
  },
  {
    sceneId: 's05-knowledge-check-sources',
    title: 'Hangi Bilgiye Güvenmeliyiz?',
    learningObjective: 'Çelişkili bilgi karşısında güvenilir ve resmî kaynaklara başvurma yolunu seçer.',
    archetype: 'knowledge-challenge',
    narrationScript:
      'Diyelim ki bir komşu ülkenin para birimini araştırıyorsun. İki internet sayfasında birbirinden farklı bilgiler buldun. Sence hangisinin doğru olduğunu nasıl anlarsın? Biraz düşün. Önce o ülkenin merkez bankası veya Türkiye Cumhuriyeti Dışişleri Bakanlığı gibi resmî kurumların bilgilerini kontrol ederiz. Sonra güvenilir atlas ve ansiklopedilerle karşılaştırırız.',
    narrationSegments: [
      { id: 's05-1', text: 'Diyelim ki bir komşu ülkenin para birimini araştırıyorsun.' },
      { id: 's05-2', text: 'İki internet sayfasında birbirinden farklı bilgiler buldun.' },
      { id: 's05-3', text: 'Sence hangisinin doğru olduğunu nasıl anlarsın?', pauseAfterSec: 3 },
      { id: 's05-4', text: 'Önce merkez bankası veya Türkiye Cumhuriyeti Dışişleri Bakanlığı gibi resmî kurumların bilgilerini kontrol ederiz.' },
      { id: 's05-5', text: 'Sonra güvenilir atlas ve ansiklopedilerle karşılaştırırız.' },
    ],
    visualTransformation: {
      initialState: 'İki farklı para birimi bilgisi gösteren iki genel ağ sonucu.',
      action: 'Ekran düşünme süresi için bekler; ardından resmî kurum kaynağı ve basılı kaynak açılır.',
      finalState: 'Resmî ve güvenilir kaynaklarla doğrulama yolunu gösteren tek araştırma akışı.',
      physicalMovement: 'İki sonuç yan yana gelir; kısa düşünme duraklaması; ardından resmî kaynak ve atlas açılır.',
      educationalMeaning: 'Farklı bilgiyle karşılaşıldığında doğrulama yapılması gerektiği öğrenilir.',
    },
    cueBeats: [
      { id: 's05-c1', phrase: 'birbirinden farklı bilgiler buldun', visualAction: 'İki farklı sonuç yan yana görünür.', animationId: 'a05-1', learningPurpose: 'Çelişki fark etme' },
      { id: 's05-c2', phrase: 'nasıl anlarsın?', visualAction: 'Düşünme sayacı başlar.', animationId: 'a05-2', learningPurpose: 'Düşünme süresi' },
      { id: 's05-c3', phrase: 'resmî kurumların bilgilerini kontrol ederiz', visualAction: 'Resmî kaynak görünür.', animationId: 'a05-3', learningPurpose: 'Resmî kaynak' },
      { id: 's05-c4', phrase: 'atlas ve ansiklopedilerle karşılaştırırız', visualAction: 'Basılı kaynaklar açılır.', animationId: 'a05-4', learningPurpose: 'Çapraz doğrulama' },
    ],
    typography: 'Önce doğrula!',
    soundDesign: 'Düşünme sırasında sessizlik; çözümde sakin geçiş.',
  },
  {
    sceneId: 's06-west-neighbors-map',
    title: 'Batıdaki Komşularımız',
    learningObjective: "Bulgaristan ve Yunanistan'ın Türkiye'ye göre konumlarını haritada bulur.",
    archetype: 'spatial-transformation',
    narrationScript:
      "Türkiye'nin kuzeybatısında Bulgaristan, batısında ise Yunanistan bulunur. Haritada bu iki ülkeyi Türkiye'nin batı tarafında görebilirsin. Edirne ilimiz her iki ülkeyle de kara sınırına sahiptir.",
    narrationSegments: [
      { id: 's06-1', text: "Türkiye'nin kuzeybatısında Bulgaristan bulunur." },
      { id: 's06-2', text: 'Batısında ise Yunanistan bulunur.' },
      { id: 's06-3', text: 'Edirne ilimiz her iki ülkeyle de kara sınırına sahiptir.' },
    ],
    visualTransformation: {
      initialState: 'Türkiye haritası ve batı sınır bölgesi.',
      action: 'Önce Bulgaristan alanı, sonra Yunanistan alanı vurgulanır; en son Edirne konumu işaretlenir.',
      finalState: "Bulgaristan, Yunanistan ve Edirne'nin konumlarını gösteren sade harita.",
      physicalMovement: 'EurasiaAtlasMap üzerinde kamera batı sınırına kayar; ülke alanları sırayla vurgulanır.',
      educationalMeaning: "Ülkelerin konumları ve Edirne'nin ortak sınırı harita üzerinde öğrenilir.",
    },
    cueBeats: [
      { id: 's06-c1', phrase: 'kuzeybatısında Bulgaristan', visualAction: 'Yalnızca Bulgaristan vurgulanır.', animationId: 'a06-1', learningPurpose: 'Kuzeybatı konumu' },
      { id: 's06-c2', phrase: 'Batısında ise Yunanistan', visualAction: 'Vurgu Yunanistan’a geçer.', animationId: 'a06-2', learningPurpose: 'Batı konumu' },
      { id: 's06-c3', phrase: 'Edirne ilimiz', visualAction: 'Edirne noktası belirir.', animationId: 'a06-3', learningPurpose: 'Ortak sınır ili' },
    ],
    typography: 'Bulgaristan • Yunanistan',
    soundDesign: 'Harita üzerinde yön değişimlerinde hafif mekânsal geçiş.',
  },
  {
    sceneId: 's07-bulgaria',
    title: "Bulgaristan'ı Tanıyalım",
    learningObjective: "Bulgaristan'ın başkentini, yönetim biçimini, dilini, para birimini, bayrağını ve sınır türlerini öğrenir.",
    archetype: 'macro-focus',
    narrationScript:
      "Kuzeybatı komşumuz Bulgaristan'ın başkenti Sofya'dır. Bulgaristan cumhuriyetle yönetilir ve resmî dili Bulgarcadır. Para birimi Leva'dır. Bayrağı yukarıdan aşağıya beyaz, yeşil ve kırmızı yatay şeritlerden oluşur. Türkiye ile kara sınırı paylaşır; ayrıca Karadeniz üzerinden deniz komşuluğumuz da vardır.",
    narrationSegments: [
      { id: 's07-1', text: "Kuzeybatı komşumuz Bulgaristan'ın başkenti Sofya'dır." },
      { id: 's07-2', text: 'Bulgaristan cumhuriyetle yönetilir ve resmî dili Bulgarcadır.' },
      { id: 's07-3', text: "Para birimi Leva'dır." },
      { id: 's07-4', text: 'Bayrağı yukarıdan aşağıya beyaz, yeşil ve kırmızı yatay şeritlerden oluşur.' },
      { id: 's07-5', text: 'Türkiye ile kara sınırı paylaşır; ayrıca Karadeniz üzerinden deniz komşuluğumuz da vardır.' },
    ],
    visualTransformation: {
      initialState: 'Bulgaristan bayrağı tam net; haritada konumu hazır.',
      action: 'Sofya fotoğrafı, dil ve para birimi sırayla belirir; bayrak şeritleri ve Karadeniz bağlantısı vurgulanır.',
      finalState: 'Bulgaristan bayrağı, Sofya fotoğrafı ve kısa ülke bilgileri.',
      physicalMovement: 'Bayrağa makro yakınlaşma; şehir fotoğrafına yumuşak geçiş; haritada sınır ve kıyı vurgusu.',
      educationalMeaning: 'Bulgaristan’ın temel ülke bilgileri ve komşuluk türleri ilişkilendirilir.',
    },
    cueBeats: [
      { id: 's07-c1', phrase: "başkenti Sofya'dır", visualAction: 'Sofya fotoğrafı ve adı belirir.', animationId: 'a07-1', learningPurpose: 'Başkent Sofya' },
      { id: 's07-c2', phrase: 'resmî dili Bulgarcadır', visualAction: 'Dil ve yönetim bilgisi açılır.', animationId: 'a07-2', learningPurpose: 'Dil ve yönetim' },
      { id: 's07-c3', phrase: "Para birimi Leva'dır", visualAction: 'Leva bilgisi açılır.', animationId: 'a07-3', learningPurpose: 'Para birimi' },
      { id: 's07-c4', phrase: 'beyaz, yeşil ve kırmızı', visualAction: 'Bayrağın şeritleri vurgulanır.', animationId: 'a07-4', learningPurpose: 'Bayrak renkleri' },
      { id: 's07-c5', phrase: 'Karadeniz üzerinden deniz komşuluğumuz', visualAction: 'Kara sınırı ve Karadeniz kıyısı vurgulanır.', animationId: 'a07-5', learningPurpose: 'Kara ve deniz komşuluğu' },
    ],
    typography: 'Sofya • Bulgarca • Leva',
    soundDesign: 'Şehir fotoğrafında sakin geçiş.',
  },
  {
    sceneId: 's08-greece',
    title: "Yunanistan'ı Tanıyalım",
    learningObjective: "Yunanistan'ın başkentini, yönetim biçimini, dilini, para birimini, bayrağını ve sınır türlerini öğrenir.",
    archetype: 'before-after',
    narrationScript:
      "Batı komşumuz Yunanistan'ın başkenti Atina'dır. Yunanistan cumhuriyetle yönetilir ve resmî dili Yunancadır. Para birimi Avro'dur. Bayrağı mavi ve beyaz çizgilidir; sol üst köşesinde haç sembolü bulunur. Türkiye ile Edirne üzerinden kara sınırı, Ege Denizi üzerinden de deniz komşuluğu vardır.",
    narrationSegments: [
      { id: 's08-1', text: "Batı komşumuz Yunanistan'ın başkenti Atina'dır." },
      { id: 's08-2', text: 'Yunanistan cumhuriyetle yönetilir ve resmî dili Yunancadır.' },
      { id: 's08-3', text: "Para birimi Avro'dur." },
      { id: 's08-4', text: 'Bayrağı mavi ve beyaz çizgilidir; sol üst köşesinde haç sembolü bulunur.' },
      { id: 's08-5', text: 'Türkiye ile Edirne üzerinden kara sınırı, Ege Denizi üzerinden de deniz komşuluğu vardır.' },
    ],
    visualTransformation: {
      initialState: 'Yunanistan bayrağı tam net; sağ taraf bilgi alanı sırasıyla açılır.',
      action: 'Atina fotoğrafı, dil ve Avro bilgisi açılır; bayrak detayı yakınlaşır; Edirne ve Ege Denizi gösterilir.',
      finalState: 'Yunanistan temel bilgileri ve sınır bağlantısı.',
      physicalMovement: 'Bayrak ayrıntısına yakınlaşma; Atina fotoğrafı; haritada Edirne ve Ege vurgusu.',
      educationalMeaning: 'Yunanistan’ın temel özellikleri ve sınır bağlantıları öğrenilir.',
    },
    cueBeats: [
      { id: 's08-c1', phrase: "başkenti Atina'dır", visualAction: 'Atina fotoğrafı belirir.', animationId: 'a08-1', learningPurpose: 'Başkent Atina' },
      { id: 's08-c2', phrase: 'resmî dili Yunancadır', visualAction: 'Dil bilgisi açılır.', animationId: 'a08-2', learningPurpose: 'Dil ve yönetim' },
      { id: 's08-c3', phrase: "Para birimi Avro'dur", visualAction: 'Avro bilgisi açılır.', animationId: 'a08-3', learningPurpose: 'Para birimi' },
      { id: 's08-c4', phrase: 'mavi ve beyaz çizgilidir', visualAction: 'Bayrak yakınlaşır.', animationId: 'a08-4', learningPurpose: 'Bayrak tasarımı' },
      { id: 's08-c5', phrase: 'Ege Denizi üzerinden', visualAction: 'Edirne kara hattı ve Ege kıyısı vurgulanır.', animationId: 'a08-5', learningPurpose: 'Kara ve deniz komşuluğu' },
    ],
    typography: 'Atina • Yunanca • Avro',
    soundDesign: 'Bayrak ve harita geçişlerinde yumuşak ses.',
  },
  {
    sceneId: 's09-west-comparison',
    title: 'İki Batı Komşusunu Karşılaştıralım',
    learningObjective: "Bulgaristan ve Yunanistan'ın para birimleri, bayrakları ve sınır türlerini karşılaştırır.",
    archetype: 'data-visualization',
    narrationScript:
      "Şimdi iki batı komşumuzu karşılaştıralım. Bulgaristan'ın para birimi Leva, Yunanistan'ın para birimi Avro'dur. Bayraklarının renkleri ve tasarımları farklıdır. İki ülkeyle de hem kara hem deniz komşuluğumuz bulunur.",
    narrationSegments: [
      { id: 's09-1', text: 'Şimdi iki batı komşumuzu karşılaştıralım.' },
      { id: 's09-2', text: "Bulgaristan'ın para birimi Leva'dır." },
      { id: 's09-3', text: "Yunanistan'ın para birimi Avro'dur." },
      { id: 's09-4', text: 'Bayraklarının renkleri ve tasarımları farklıdır.' },
      { id: 's09-5', text: 'İki ülkeyle de hem kara hem deniz komşuluğumuz bulunur.' },
    ],
    visualTransformation: {
      initialState: 'Bulgaristan bayrağı ve adı tam net; Yunanistan alanı düşük opaklıkta önizlemede.',
      action: 'Yunanistan netleşir; para birimleri ayrı açılır; ortak kara ve deniz komşuluğu vurgulanır.',
      finalState: 'İki ülkenin karşılaştırma eksenlerini gösteren sade düzen.',
      physicalMovement: 'İki bayrak yan yana gelir; para birimi etiketleri sırayla açılır.',
      educationalMeaning: 'Benzerlik ve farklılıklar tek karşılaştırma üzerinden ayırt edilir.',
    },
    cueBeats: [
      { id: 's09-c1', phrase: "para birimi Leva'dır", visualAction: 'Yalnızca Leva etiketi açılır.', animationId: 'a09-1', learningPurpose: 'Bulgaristan para birimi' },
      { id: 's09-c2', phrase: "para birimi Avro'dur", visualAction: 'Avro etiketi açılır.', animationId: 'a09-2', learningPurpose: 'Yunanistan para birimi' },
      { id: 's09-c3', phrase: 'renkleri ve tasarımları farklıdır', visualAction: 'İki bayrak tam net yan yana vurgulanır.', animationId: 'a09-3', learningPurpose: 'Bayrak farkı' },
      { id: 's09-c4', phrase: 'hem kara hem deniz komşuluğumuz', visualAction: 'Ortak sınır özellikleri vurgulanır.', animationId: 'a09-4', learningPurpose: 'Ortak özellik' },
    ],
    typography: 'Leva ≠ Avro',
    soundDesign: 'Karşılaştırma geçişlerinde hafif ton.',
  },
  {
    sceneId: 's10-edirne-gates',
    title: "Edirne'nin Sınır Bağlantısı",
    learningObjective: "Edirne'nin Bulgaristan ve Yunanistan ile sınırını ve Avrupa bağlantısındaki rolünü öğrenir.",
    archetype: 'macro-focus',
    narrationScript:
      "Edirne, hem Bulgaristan hem de Yunanistan ile sınırı bulunan ilimizdir. Avrupa'ya kara ve demir yolu bağlantımızda önemli bir konuma sahiptir. Edirne il sınırları içinde ülkemizin Avrupa kıtasına bağlantısını sağlayan beş sınır kapısı bulunur.",
    narrationSegments: [
      { id: 's10-1', text: 'Edirne, hem Bulgaristan hem de Yunanistan ile sınırı bulunan ilimizdir.' },
      { id: 's10-2', text: "Avrupa'ya kara ve demir yolu bağlantımızda önemli bir konuma sahiptir." },
      { id: 's10-3', text: 'Edirne il sınırları içinde beş sınır kapısı bulunur.' },
    ],
    visualTransformation: {
      initialState: "Edirne'nin haritadaki konumu tam net.",
      action: 'Bulgaristan ve Yunanistan yönündeki sınır hatları çizilir; Kapıkule fotoğrafı açılır; 5 sınır kapısı sayısı belirir.',
      finalState: "Edirne'nin iki komşu ülkeyle sınırı ve Avrupa bağlantısı.",
      physicalMovement: 'Haritada Edirne’ye yakınlaşma; iki sınır yönünün çizilmesi; sınır kapısı fotoğrafına geçiş.',
      educationalMeaning: 'Sınır ili ve sınır kapısının işlevi somutlaştırılır.',
    },
    cueBeats: [
      { id: 's10-c1', phrase: 'hem Bulgaristan hem de Yunanistan', visualAction: 'İki sınır hattı sırayla vurgulanır.', animationId: 'a10-1', learningPurpose: 'İki komşulu il' },
      { id: 's10-c2', phrase: 'kara ve demir yolu bağlantımızda', visualAction: 'Kapıkule geçiş fotoğrafı belirir.', animationId: 'a10-2', learningPurpose: 'Ulaşım bağlantısı' },
      { id: 's10-c3', phrase: 'beş sınır kapısı', visualAction: '5 sınır kapısı sayısı vurgulanır.', animationId: 'a10-3', learningPurpose: 'Sayısal bilgi' },
    ],
    typography: 'Edirne • 5 sınır kapısı',
    soundDesign: 'Harita yakınlaşması ve fotoğraf geçişi için hafif ambiyans.',
  },
  {
    sceneId: 's11-georgia',
    title: "Gürcistan'ı Tanıyalım",
    learningObjective: "Gürcistan'ın konumunu, başkentini, dilini, para birimini, bayrağını ve deniz komşuluğunu öğrenir.",
    archetype: 'timeline-map',
    narrationScript:
      "Türkiye'nin kuzeydoğusunda Gürcistan bulunur. Başkenti Tiflis'tir. Resmî dili Gürcüce, para birimi Laridir. Beyaz bayrağının üzerinde kırmızı haçlar bulunur. Gürcistan ile kara sınırımız vardır; ayrıca Karadeniz kıyısında deniz komşuluğumuz da bulunur.",
    narrationSegments: [
      { id: 's11-1', text: "Türkiye'nin kuzeydoğusunda Gürcistan bulunur." },
      { id: 's11-2', text: "Başkenti Tiflis'tir." },
      { id: 's11-3', text: 'Resmî dili Gürcüce, para birimi Laridir.' },
      { id: 's11-4', text: 'Beyaz bayrağının üzerinde kırmızı haçlar bulunur.' },
      { id: 's11-5', text: 'Gürcistan ile kara sınırımız vardır; ayrıca Karadeniz kıyısında deniz komşuluğumuz da bulunur.' },
    ],
    visualTransformation: {
      initialState: 'Türkiye’nin kuzeydoğu sınır bölgesi tam net.',
      action: 'Gürcistan vurgulanır; Tiflis fotoğrafı, Gürcüce ve Lari açılır; bayrak ve Karadeniz kıyısı gösterilir.',
      finalState: 'Gürcistan’ın konumu ve temel ülke bilgileri.',
      physicalMovement: 'Haritada kuzeydoğuya kayma; şehir fotoğrafı ve bayrak vurgusu.',
      educationalMeaning: 'Gürcistan’ın Türkiye’ye göre konumu ve temel özellikleri öğrenilir.',
    },
    cueBeats: [
      { id: 's11-c1', phrase: 'kuzeydoğusunda Gürcistan', visualAction: 'Gürcistan alanı vurgulanır.', animationId: 'a11-1', learningPurpose: 'Kuzeydoğu konumu' },
      { id: 's11-c2', phrase: "Başkenti Tiflis'tir", visualAction: 'Tiflis fotoğrafı belirir.', animationId: 'a11-2', learningPurpose: 'Başkent Tiflis' },
      { id: 's11-c3', phrase: 'Gürcüce, para birimi Laridir', visualAction: 'Dil ve Lari bilgisi açılır.', animationId: 'a11-3', learningPurpose: 'Dil ve para birimi' },
      { id: 's11-c4', phrase: 'kırmızı haçlar', visualAction: 'Bayrak vurgulanır.', animationId: 'a11-4', learningPurpose: 'Bayrak tasarımı' },
      { id: 's11-c5', phrase: 'Karadeniz kıyısında', visualAction: 'Karadeniz kıyısı çizgisi vurgulanır.', animationId: 'a11-5', learningPurpose: 'Deniz komşuluğu' },
    ],
    typography: 'Tiflis • Gürcüce • Lari',
    soundDesign: 'Harita ve fotoğraf geçişlerinde sakin ses.',
  },
  {
    sceneId: 's12-armenia',
    title: "Ermenistan'ı Tanıyalım",
    learningObjective: "Ermenistan'ın başkentini, bayrağını, dilini ve para birimini öğrenir.",
    archetype: 'macro-focus',
    narrationScript:
      "Türkiye'nin doğu komşularından Ermenistan'ın başkenti Erivan'dır. Resmî dili Ermenice, para birimi Dramdır. Bayrağı yukarıdan aşağıya kırmızı, mavi ve turuncu olmak üzere üç yatay şeritten oluşur.",
    narrationSegments: [
      { id: 's12-1', text: "Türkiye'nin doğu komşularından Ermenistan'ın başkenti Erivan'dır." },
      { id: 's12-2', text: 'Resmî dili Ermenice, para birimi Dramdır.' },
      { id: 's12-3', text: 'Bayrağı yukarıdan aşağıya kırmızı, mavi ve turuncu olmak üzere üç yatay şeritten oluşur.' },
    ],
    visualTransformation: {
      initialState: 'Ermenistan haritadaki konumu ve gerçek bayrağı tam net.',
      action: 'Erivan fotoğrafı, Ermenice ve Dram bilgileri sırayla açılır; bayrağın üç şeridi vurgulanır.',
      finalState: 'Ermenistan’ın konumu, başkenti ve bayrak özellikleri.',
      physicalMovement: 'Harita yakınlaşması; şehir fotoğrafı; bayrak şeritlerinde tarama vurgusu.',
      educationalMeaning: 'Ermenistan’ın temel ülke bilgileri görsel ve işitsel olarak eşleştirilir.',
    },
    cueBeats: [
      { id: 's12-c1', phrase: "başkenti Erivan'dır", visualAction: 'Erivan fotoğrafı belirir.', animationId: 'a12-1', learningPurpose: 'Başkent Erivan' },
      { id: 's12-c2', phrase: 'Ermenice', visualAction: 'Dil bilgisi açılır.', animationId: 'a12-2', learningPurpose: 'Resmî dil' },
      { id: 's12-c3', phrase: 'para birimi Dramdır', visualAction: 'Dram bilgisi açılır.', animationId: 'a12-3', learningPurpose: 'Para birimi' },
      { id: 's12-c4', phrase: 'kırmızı, mavi ve turuncu', visualAction: 'Üç yatay şerit vurgulanır.', animationId: 'a12-4', learningPurpose: 'Bayrak renkleri' },
    ],
    typography: 'Erivan • Ermenice • Dram',
    soundDesign: 'Bayrak şeritleri vurgulanırken hafif geçiş.',
  },
  {
    sceneId: 's13-nakhchivan',
    title: 'Nahçıvan ile En Kısa Sınırımız',
    learningObjective: "Nahçıvan Özerk Cumhuriyeti'nin Azerbaycan'a bağlı olduğunu, temel bilgilerini ve en kısa kara sınırı olduğunu öğrenir.",
    archetype: 'spatial-transformation',
    narrationScript:
      "Türkiye'nin doğusunda, Azerbaycan'a bağlı Nahçıvan Özerk Cumhuriyeti ile kısa bir kara sınırımız vardır. Azerbaycan'ın başkenti Bakü, Nahçıvan'ın başkenti ise Nahçıvan şehridir. Nahçıvan'da kullanılan para birimi Manat, resmî dil Türkçedir. Azerbaycan bayrağında mavi, kırmızı ve yeşil şeritler; hilal ve sekiz köşeli yıldız bulunur. Türkiye'nin en kısa kara sınırı Nahçıvan iledir.",
    narrationSegments: [
      { id: 's13-1', text: "Azerbaycan'a bağlı Nahçıvan Özerk Cumhuriyeti ile kısa bir kara sınırımız vardır." },
      { id: 's13-2', text: "Azerbaycan'ın başkenti Bakü'dür." },
      { id: 's13-3', text: "Nahçıvan'ın başkenti Nahçıvan şehridir." },
      { id: 's13-4', text: "Nahçıvan'da kullanılan para birimi Manat, resmî dil Türkçedir." },
      { id: 's13-5', text: 'Azerbaycan bayrağında mavi, kırmızı ve yeşil şeritler; hilal ve sekiz köşeli yıldız bulunur.' },
      { id: 's13-6', text: "Türkiye'nin en kısa kara sınırı Nahçıvan iledir." },
    ],
    visualTransformation: {
      initialState: 'Türkiye-Nahçıvan bağlantısı EurasiaAtlasMap üzerinde tam net.',
      action: 'Bakü ve Nahçıvan şehir görselleri ayrı zamanlarda açılır; Manat ve Türkçe bilgisi eklenir; bayrak ve en kısa sınır vurgulanır.',
      finalState: 'Nahçıvan’ın konumu ve en kısa sınır bilgisi.',
      physicalMovement: 'Haritada kontrollü yakınlaşma; küçük sınır hattının çizilmesi; bayrak sembollerine odak.',
      educationalMeaning: 'Nahçıvan’ın Azerbaycan’a bağlı özerk cumhuriyet olduğu ve en kısa kara sınırı olduğu anlaşılır.',
    },
    cueBeats: [
      { id: 's13-c1', phrase: 'Nahçıvan Özerk Cumhuriyeti', visualAction: 'Nahçıvan alanı vurgulanır.', animationId: 'a13-1', learningPurpose: 'Özerk konum' },
      { id: 's13-c2', phrase: "Azerbaycan'ın başkenti Bakü'dür", visualAction: 'Bakü fotoğrafı belirir.', animationId: 'a13-2', learningPurpose: 'Azerbaycan başkenti' },
      { id: 's13-c3', phrase: "Nahçıvan'ın başkenti Nahçıvan şehridir", visualAction: 'Nahçıvan fotoğrafı belirir.', animationId: 'a13-3', learningPurpose: 'Nahçıvan başkenti' },
      { id: 's13-c4', phrase: 'para birimi Manat', visualAction: 'Manat ve Türkçe bilgisi açılır.', animationId: 'a13-4', learningPurpose: 'Dil ve para birimi' },
      { id: 's13-c5', phrase: 'hilal ve sekiz köşeli yıldız', visualAction: 'Azerbaycan bayrağı yakınlaşır.', animationId: 'a13-5', learningPurpose: 'Bayrak sembolleri' },
      { id: 's13-c6', phrase: 'en kısa kara sınırı', visualAction: 'Kısa sınır hattı belirginleşir.', animationId: 'a13-6', learningPurpose: 'En kısa sınır' },
    ],
    typography: 'Nahçıvan • Manat • En kısa sınır',
    soundDesign: 'Harita yakınlaşması ve sembol vurgularında sade ses.',
  },
  {
    sceneId: 's14-iran',
    title: "İran'ı Tanıyalım",
    learningObjective: "İran'ın başkentini, yönetim biçimini, dilini, para birimini, bayrağını ve Gürbulak Sınır Kapısı'nı öğrenir.",
    archetype: 'before-after',
    narrationScript:
      "Doğu komşularımızdan İran'ın başkenti Tahran'dır. İran, İslam Cumhuriyeti yönetim biçimine sahiptir. Resmî dili Farsça, para birimi Riyaldir. Bayrağı yeşil, beyaz ve kırmızı yatay şeritlerden oluşur; ortasında devlet amblemi bulunur. Ağrı ilindeki Gürbulak Sınır Kapısı, İran ile kara yolu bağlantımızı sağlar.",
    narrationSegments: [
      { id: 's14-1', text: "İran'ın başkenti Tahran'dır." },
      { id: 's14-2', text: 'İran, İslam Cumhuriyeti yönetim biçimine sahiptir.' },
      { id: 's14-3', text: 'Resmî dili Farsça, para birimi Riyaldir.' },
      { id: 's14-4', text: 'Bayrağı yeşil, beyaz ve kırmızı yatay şeritlerden oluşur.' },
      { id: 's14-5', text: 'Ortada devlet amblemi bulunur.' },
      { id: 's14-6', text: 'Ağrı ilindeki Gürbulak Sınır Kapısı, İran ile kara yolu bağlantımızı sağlar.' },
    ],
    visualTransformation: {
      initialState: 'İran bayrağı tam net; haritada doğu sınır bölgesi hazır.',
      action: 'Tahran fotoğrafı, yönetim biçimi, Farsça ve Riyal açılır; bayrak ve Gürbulak Sınır Kapısı fotoğrafı gösterilir.',
      finalState: 'İran’ın temel bilgileri ve Gürbulak geçişinin konumu.',
      physicalMovement: 'Bayrak makro yakınlaşması; doğu sınırına kayma; sınır kapısı fotoğrafına geçiş.',
      educationalMeaning: 'İran’ın temel özellikleri ve Türkiye ile kara yolu bağlantısı öğrenilir.',
    },
    cueBeats: [
      { id: 's14-c1', phrase: "başkenti Tahran'dır", visualAction: 'Tahran fotoğrafı belirir.', animationId: 'a14-1', learningPurpose: 'Başkent Tahran' },
      { id: 's14-c2', phrase: 'İslam Cumhuriyeti', visualAction: 'Yönetim biçimi açılır.', animationId: 'a14-2', learningPurpose: 'Yönetim biçimi' },
      { id: 's14-c3', phrase: 'Farsça', visualAction: 'Dil bilgisi açılır.', animationId: 'a14-3', learningPurpose: 'Resmî dil' },
      { id: 's14-c4', phrase: 'para birimi Riyaldir', visualAction: 'Riyal bilgisi açılır.', animationId: 'a14-4', learningPurpose: 'Para birimi' },
      { id: 's14-c5', phrase: 'devlet amblemi', visualAction: 'Bayrak amblemi yakınlaşır.', animationId: 'a14-5', learningPurpose: 'Bayrak detayı' },
      { id: 's14-c6', phrase: 'Gürbulak Sınır Kapısı', visualAction: 'Gürbulak fotoğrafı ve harita noktası belirir.', animationId: 'a14-6', learningPurpose: 'Sınır kapısı' },
    ],
    typography: 'Tahran • Farsça • Riyal',
    soundDesign: 'Bayrak ve sınır kapısı geçişlerinde sakin ses.',
  },
  {
    sceneId: 's15-igdir-three-neighbors',
    title: "Iğdır'ın Üç Komşusu",
    learningObjective: "Iğdır'ın Ermenistan, Nahçıvan ve İran ile sınırı olan tek il olduğunu öğrenir.",
    archetype: 'spatial-transformation',
    narrationScript:
      "Iğdır, Türkiye'de üç farklı komşuyla sınırı bulunan özel bir konuma sahiptir. Bu komşular Ermenistan, Nahçıvan ve İran'dır. Haritada Iğdır'ın çevresindeki bu üç sınır yönünü tek tek inceleyelim.",
    narrationSegments: [
      { id: 's15-1', text: "Iğdır, Türkiye'de üç farklı komşuyla sınırı bulunan özel bir konuma sahiptir." },
      { id: 's15-2', text: "Bu komşular Ermenistan'dır." },
      { id: 's15-3', text: "Bir diğeri Nahçıvan'dır." },
      { id: 's15-4', text: "Üçüncü komşusu ise İran'dır." },
    ],
    visualTransformation: {
      initialState: 'Iğdır ve çevresini gösteren harita yakın planı.',
      action: 'Ermenistan yönü, ardından Nahçıvan yönü, sonra İran yönü ayrı ayrı vurgulanır.',
      finalState: 'Iğdır’dan üç komşuya uzanan üç ayrı sınır yönü.',
      physicalMovement: 'EurasiaAtlasMap üzerinde üç farklı yöne sırayla ok ve nokta çizimi.',
      educationalMeaning: 'Iğdır’ın üç farklı komşuyla sınır ilişkisi harita üzerinden yerleşir.',
    },
    cueBeats: [
      { id: 's15-c1', phrase: 'Iğdır', visualAction: 'İl konumu belirir.', animationId: 'a15-1', learningPurpose: 'İl konumu' },
      { id: 's15-c2', phrase: "Ermenistan'dır", visualAction: 'Ermenistan yönü vurgulanır.', animationId: 'a15-2', learningPurpose: '1. komşu' },
      { id: 's15-c3', phrase: "Nahçıvan'dır", visualAction: 'Nahçıvan yönü vurgulanır.', animationId: 'a15-3', learningPurpose: '2. komşu' },
      { id: 's15-c4', phrase: "İran'dır", visualAction: 'İran yönü vurgulanır.', animationId: 'a15-4', learningPurpose: '3. komşu' },
    ],
    typography: 'Iğdır • 3 komşu',
    soundDesign: 'Her yön değişiminde hafif mekânsal geçiş.',
  },
  {
    sceneId: 's16-iraq',
    title: "Irak'ı Tanıyalım",
    learningObjective: "Irak'ın başkentini, yönetim biçimini, dillerini, para birimini, bayrağını ve Hakkâri'nin sınır ilişkisini öğrenir.",
    archetype: 'macro-focus',
    narrationScript:
      "Güney komşularımızdan Irak'ın başkenti Bağdat'tır. Irak cumhuriyet sistemiyle yönetilir. Resmî dilleri Arapça ve Kürtçedir; para birimi Dinardır. Bayrağı kırmızı, beyaz ve siyah yatay şeritlerden oluşur. Beyaz şeridinde Kufi yazıyla Allahu Ekber ifadesi bulunur. Hakkâri ilimiz hem Irak hem de İran ile sınır komşusudur.",
    narrationSegments: [
      { id: 's16-1', text: "Irak'ın başkenti Bağdat'tır." },
      { id: 's16-2', text: 'Irak cumhuriyet sistemiyle yönetilir.' },
      { id: 's16-3', text: 'Resmî dilleri Arapça ve Kürtçedir.' },
      { id: 's16-4', text: 'Para birimi Dinardır.' },
      { id: 's16-5', text: 'Bayrağı kırmızı, beyaz ve siyah yatay şeritlerden oluşur.' },
      { id: 's16-6', text: 'Beyaz şeridinde Kufi yazıyla Allahu Ekber ifadesi bulunur.' },
      { id: 's16-7', text: 'Hakkâri ilimiz hem Irak hem de İran ile sınır komşusudur.' },
    ],
    visualTransformation: {
      initialState: 'Irak’ın gerçek bayrağı ve güneydoğu sınır bölgesi.',
      action: 'Bağdat fotoğrafı, yönetim, diller ve Dinar açılır; bayrak detayı yakınlaşır; Hakkâri haritada vurgulanır.',
      finalState: 'Irak temel bilgileri ve Hakkâri’nin iki komşu yönü.',
      physicalMovement: 'Bayrağa makro yaklaşma; haritada Hakkâri’ye kayma.',
      educationalMeaning: 'Irak’ın temel özellikleri ve Hakkâri’nin sınır ilişkisi öğrenilir.',
    },
    cueBeats: [
      { id: 's16-c1', phrase: "başkenti Bağdat'tır", visualAction: 'Bağdat fotoğrafı belirir.', animationId: 'a16-1', learningPurpose: 'Başkent Bağdat' },
      { id: 's16-c2', phrase: 'cumhuriyet sistemiyle', visualAction: 'Yönetim bilgisi açılır.', animationId: 'a16-2', learningPurpose: 'Yönetim biçimi' },
      { id: 's16-c3', phrase: 'Arapça ve Kürtçedir', visualAction: 'Diller gösterilir.', animationId: 'a16-3', learningPurpose: 'Resmî diller' },
      { id: 's16-c4', phrase: 'Para birimi Dinardır', visualAction: 'Dinar bilgisi açılır.', animationId: 'a16-4', learningPurpose: 'Para birimi' },
      { id: 's16-c5', phrase: 'Kufi yazıyla Allahu Ekber', visualAction: 'Bayrağın beyaz şerit ayrıntısına yaklaşılır.', animationId: 'a16-5', learningPurpose: 'Bayrak detayı' },
      { id: 's16-c6', phrase: 'Hakkâri ilimiz', visualAction: 'Hakkâri ve iki komşu yönü haritada belirir.', animationId: 'a16-6', learningPurpose: 'Sınır ili Hakkâri' },
    ],
    typography: 'Bağdat • Arapça • Kürtçe • Dinar',
    soundDesign: 'Bayrak yakınlaşmasında sade vurgu; harita geçişinde hafif ses.',
  },
  {
    sceneId: 's17-syria-longest-border',
    title: 'En Uzun Kara Sınırımız: Suriye',
    learningObjective: "Suriye'nin başkentini, dilini, para birimini, bayrak tasvirini ve en uzun kara sınırının Suriye ile olduğunu öğrenir.",
    archetype: 'timeline-map',
    narrationScript:
      "Güney komşumuz Suriye'nin başkenti Şam'dır. Resmî dili Arapça, para birimi Suriye Lirasıdır. Suriye bayrağı yeşil, beyaz ve siyah yatay şeritler ile orta bölümündeki üç kırmızı yıldızdan oluşur. Türkiye'nin kara sınırı uzunluğu bakımından en uzun sınırı Suriye iledir. Suriye ile Akdeniz üzerinden deniz komşuluğumuz da bulunur.",
    narrationSegments: [
      { id: 's17-1', text: "Suriye'nin başkenti Şam'dır." },
      { id: 's17-2', text: 'Resmî dili Arapça, para birimi Suriye Lirasıdır.' },
      { id: 's17-3', text: 'Suriye bayrağı yeşil, beyaz ve siyah yatay şeritler ile orta bölümündeki üç kırmızı yıldızdan oluşur.' },
      { id: 's17-4', text: "Türkiye'nin kara sınırı uzunluğu bakımından en uzun sınırı Suriye iledir." },
      { id: 's17-5', text: 'Suriye ile Akdeniz üzerinden deniz komşuluğumuz da bulunur.' },
    ],
    visualTransformation: {
      initialState: 'Türkiye-Suriye güney sınır hattı haritada tam net.',
      action: 'Şam fotoğrafı, Arapça ve Suriye Lirası açılır; ders materyalindeki bayrak yakınlaşır; en uzun sınır hattı ve Akdeniz kıyısı vurgulanır.',
      finalState: 'Suriye temel bilgileri ve en uzun kara sınırı vurgusu.',
      physicalMovement: 'Haritada güney sınırı boyunca kontrollü çizim hareketi; Akdeniz kıyısı vurgusu.',
      educationalMeaning: 'En uzun sınır bilgisinin kapsamı ve Suriye’nin temel özellikleri kavranır.',
    },
    cueBeats: [
      { id: 's17-c1', phrase: "başkenti Şam'dır", visualAction: 'Şam fotoğrafı belirir.', animationId: 'a17-1', learningPurpose: 'Başkent Şam' },
      { id: 's17-c2', phrase: 'Suriye Lirasıdır', visualAction: 'Dil ve para birimi açılır.', animationId: 'a17-2', learningPurpose: 'Dil ve para birimi' },
      { id: 's17-c3', phrase: 'üç kırmızı yıldızdan', visualAction: 'Güncel Suriye bayrağı ayrıntısı vurgulanır.', animationId: 'a17-3', learningPurpose: 'Bayrak tasviri' },
      { id: 's17-c4', phrase: 'en uzun sınırı Suriye iledir', visualAction: 'Güney sınır hattı boyunca çizgi ilerler.', animationId: 'a17-4', learningPurpose: 'En uzun sınır' },
      { id: 's17-c5', phrase: 'Akdeniz üzerinden deniz komşuluğumuz', visualAction: 'Akdeniz kıyısı vurgulanır.', animationId: 'a17-5', learningPurpose: 'Deniz komşuluğu' },
    ],
    typography: 'Şam • Suriye Lirası • En uzun sınır',
    soundDesign: 'Uzun sınır hattı izlenirken düşük seviyeli akış sesi.',
  },
  {
    sceneId: 's18-eight-neighbors-overview',
    title: 'Sekiz Kara Komşumuzu Bulalım',
    learningObjective: "Türkiye'nin sekiz kara sınır komşusunu harita üzerinde tanır ve adlandırır.",
    archetype: 'data-visualization',
    narrationScript:
      "Şimdi öğrendiklerimizi haritada bir araya getirelim. Kuzeybatıda Bulgaristan, batıda Yunanistan; kuzeydoğuda Gürcistan; doğuda Ermenistan, Nahçıvan ve İran; güneyde Irak ve Suriye bulunur. Böylece Türkiye'nin sekiz kara sınır komşusunu tamamlamış olduk.",
    narrationSegments: [
      { id: 's18-1', text: 'Kuzeybatıda Bulgaristan.' },
      { id: 's18-2', text: 'Batıda Yunanistan.' },
      { id: 's18-3', text: 'Kuzeydoğuda Gürcistan.' },
      { id: 's18-4', text: 'Doğuda Ermenistan.' },
      { id: 's18-5', text: 'Doğuda Nahçıvan.' },
      { id: 's18-6', text: 'Doğuda İran.' },
      { id: 's18-7', text: 'Güneyde Irak.' },
      { id: 's18-8', text: 'Güneyde Suriye.' },
      { id: 's18-9', text: "Böylece Türkiye'nin sekiz kara sınır komşusunu tamamlamış olduk." },
    ],
    visualTransformation: {
      initialState: 'Türkiye haritası tam net; komşu etiketleri sırasıyla açılmak üzere hazır.',
      action: 'Her komşu adı söylendikçe haritada ilgili konum vurgulanır.',
      finalState: 'Sekiz komşunun tamamı harita üzerinde okunaklı biçimde işaretlenir.',
      physicalMovement: 'EurasiaAtlasMap üzerinde yönlere göre sırayla nokta ve etiket açılışı.',
      educationalMeaning: 'Ülkelerin adları ve yönleri bir bütün olarak pekişir.',
    },
    cueBeats: [
      { id: 's18-c1', phrase: 'Bulgaristan', visualAction: 'Kuzeybatı vurgusu.', animationId: 'a18-1', learningPurpose: '1. komşu' },
      { id: 's18-c2', phrase: 'Yunanistan', visualAction: 'Batı vurgusu.', animationId: 'a18-2', learningPurpose: '2. komşu' },
      { id: 's18-c3', phrase: 'Gürcistan', visualAction: 'Kuzeydoğu vurgusu.', animationId: 'a18-3', learningPurpose: '3. komşu' },
      { id: 's18-c4', phrase: 'Ermenistan', visualAction: 'Doğu 1 vurgusu.', animationId: 'a18-4', learningPurpose: '4. komşu' },
      { id: 's18-c5', phrase: 'Nahçıvan', visualAction: 'Doğu 2 vurgusu.', animationId: 'a18-5', learningPurpose: '5. komşu' },
      { id: 's18-c6', phrase: 'İran', visualAction: 'Doğu 3 vurgusu.', animationId: 'a18-6', learningPurpose: '6. komşu' },
      { id: 's18-c7', phrase: 'Irak', visualAction: 'Güney 1 vurgusu.', animationId: 'a18-7', learningPurpose: '7. komşu' },
      { id: 's18-c8', phrase: 'Suriye', visualAction: 'Güney 2 vurgusu.', animationId: 'a18-8', learningPurpose: '8. komşu' },
      { id: 's18-c9', phrase: 'sekiz kara sınır komşusunu', visualAction: '8 komşu sayacı tamamlanır.', animationId: 'a18-9', learningPurpose: 'Bütünleştirme' },
    ],
    typography: '8 kara sınır komşusu',
    soundDesign: 'Her ülke vurgusunda hafif ve tutarlı ses.',
  },
  {
    sceneId: 's19-border-features',
    title: 'Sınırlarımızın Özellikleri',
    learningObjective: "En uzun/en kısa kara sınırını, hem kara hem deniz komşularını ve Karadeniz'e kıyısı olan komşuları ayırt eder.",
    archetype: 'before-after',
    narrationScript:
      "Türkiye'nin en uzun kara sınırı Suriye, en kısa kara sınırı ise Nahçıvan iledir. Bulgaristan, Yunanistan, Gürcistan ve Suriye ile hem kara hem deniz komşuluğumuz vardır. Karadeniz'e doğrudan kıyısı olan komşularımız Bulgaristan ve Gürcistan'dır.",
    narrationSegments: [
      { id: 's19-1', text: "Türkiye'nin en uzun kara sınırı Suriye iledir." },
      { id: 's19-2', text: 'En kısa kara sınırı ise Nahçıvan iledir.' },
      { id: 's19-3', text: 'Bulgaristan ile hem kara hem deniz komşuluğumuz vardır.' },
      { id: 's19-4', text: 'Yunanistan ile hem kara hem deniz komşuluğumuz vardır.' },
      { id: 's19-5', text: 'Gürcistan ile hem kara hem deniz komşuluğumuz vardır.' },
      { id: 's19-6', text: 'Suriye ile hem kara hem deniz komşuluğumuz vardır.' },
      { id: 's19-7', text: "Karadeniz'e doğrudan kıyısı olan komşularımız Bulgaristan ve Gürcistan'dır." },
    ],
    visualTransformation: {
      initialState: 'Türkiye haritası; Suriye sınırı ana odak.',
      action: 'Suriye uzun hattı, Nahçıvan kısa hattı, dört kara+deniz komşusu ve Karadeniz kıyısı sırayla vurgulanır.',
      finalState: 'Sınır özelliklerini gösteren sade harita.',
      physicalMovement: 'Uzun/kısa sınır hatları ve deniz kıyı çizgilerinin ayrı ayrı belirginleşmesi.',
      educationalMeaning: 'Sınır uzunluğu ve deniz komşuluğu kavramları karıştırılmadan öğrenilir.',
    },
    cueBeats: [
      { id: 's19-c1', phrase: 'en uzun kara sınırı Suriye', visualAction: 'Suriye sınır hattı vurgulanır.', animationId: 'a19-1', learningPurpose: 'En uzun sınır' },
      { id: 's19-c2', phrase: 'En kısa kara sınırı ise Nahçıvan', visualAction: 'Nahçıvan hattı vurgulanır.', animationId: 'a19-2', learningPurpose: 'En kısa sınır' },
      { id: 's19-c3', phrase: 'Bulgaristan ile hem kara hem deniz', visualAction: 'Bulgaristan kıyısı açılır.', animationId: 'a19-3', learningPurpose: 'Kara+deniz 1' },
      { id: 's19-c4', phrase: 'Yunanistan ile hem kara hem deniz', visualAction: 'Yunanistan kıyısı açılır.', animationId: 'a19-4', learningPurpose: 'Kara+deniz 2' },
      { id: 's19-c5', phrase: 'Gürcistan ile hem kara hem deniz', visualAction: 'Gürcistan kıyısı açılır.', animationId: 'a19-5', learningPurpose: 'Kara+deniz 3' },
      { id: 's19-c6', phrase: 'Suriye ile hem kara hem deniz', visualAction: 'Suriye Akdeniz kıyısı açılır.', animationId: 'a19-6', learningPurpose: 'Kara+deniz 4' },
      { id: 's19-c7', phrase: "Karadeniz'e doğrudan kıyısı", visualAction: 'Karadeniz kıyısı olan iki ülke vurgulanır.', animationId: 'a19-7', learningPurpose: 'Karadeniz kıyısı' },
    ],
    typography: 'En uzun: Suriye • En kısa: Nahçıvan',
    soundDesign: 'Harita üzerinde yumuşak geçiş.',
  },
  {
    sceneId: 's20-hakkari-neighbors',
    title: "Hakkâri'nin İki Sınır Komşusu",
    learningObjective: "Hakkâri'nin İran ve Irak ile sınır komşusu olduğunu öğrenir.",
    archetype: 'spatial-transformation',
    narrationScript:
      "Hakkâri, Türkiye'nin doğu ve güneydoğu sınır bölgesinde yer alır. Bu ilimiz hem İran hem de Irak ile sınır komşusudur. Haritada Hakkâri'nin çevresindeki iki komşu yönünü ayrı ayrı görelim.",
    narrationSegments: [
      { id: 's20-1', text: "Hakkâri, Türkiye'nin doğu ve güneydoğu sınır bölgesinde yer alır." },
      { id: 's20-2', text: 'Bu ilimiz İran ile sınır komşusudur.' },
      { id: 's20-3', text: 'Aynı zamanda Irak ile de sınır komşusudur.' },
    ],
    visualTransformation: {
      initialState: 'Hakkâri konumu haritada tam net.',
      action: 'Önce İran yönü, ardından Irak yönü vurgulanır.',
      finalState: 'Hakkâri ve iki komşu ülke yönünü gösteren harita.',
      physicalMovement: 'Haritada Hakkâri’ye yaklaşma; iki sınır yönünün sırayla çizilmesi.',
      educationalMeaning: 'Hakkâri’nin iki ülkeyle sınır ilişkisi konumsal olarak pekişir.',
    },
    cueBeats: [
      { id: 's20-c1', phrase: 'Hakkâri', visualAction: 'İl noktası belirir.', animationId: 'a20-1', learningPurpose: 'İl konumu' },
      { id: 's20-c2', phrase: 'İran ile sınır komşusudur', visualAction: 'İran yönü vurgulanır.', animationId: 'a20-2', learningPurpose: '1. komşu İran' },
      { id: 's20-c3', phrase: 'Irak ile de sınır komşusudur', visualAction: 'Irak yönü vurgulanır.', animationId: 'a20-3', learningPurpose: '2. komşu Irak' },
    ],
    typography: 'Hakkâri • İran • Irak',
    soundDesign: 'İki yön değişiminde hafif harita geçiş sesi.',
  },
  {
    sceneId: 's21-border-gate',
    title: 'Sınır Kapısının Görevi',
    learningObjective: 'Sınır kapısının insan geçişleri ve ticaret için resmî kontrol noktası olduğunu açıklar.',
    archetype: 'interface-simulation',
    narrationScript:
      'İki ülke arasındaki kara sınırında herkes istediği yerden geçmez. İnsanların ve ticari araçların geçişi resmî sınır kapılarında kontrol edilir. Sınır kapıları, ülkeler arasındaki geçiş ve ticaretin düzenli biçimde yapılmasına yardımcı olur.',
    narrationSegments: [
      { id: 's21-1', text: 'İki ülke arasındaki kara sınırında herkes istediği yerden geçmez.' },
      { id: 's21-2', text: 'İnsanların geçişi resmî sınır kapılarında kontrol edilir.' },
      { id: 's21-3', text: 'Ticari araçların geçişi de kontrol edilir.' },
      { id: 's21-4', text: 'Sınır kapıları, geçiş ve ticaretin düzenli biçimde yapılmasına yardımcı olur.' },
    ],
    visualTransformation: {
      initialState: 'Gerçek sınır kapısı fotoğrafı tam net.',
      action: 'Kontrol noktası, yolcu geçişi ve ticari araç geçişi sırayla vurgulanır.',
      finalState: 'Sınır kapısının resmî geçiş ve kontrol noktası olduğu anlaşılır.',
      physicalMovement: 'Fotoğraf üzerinde kontrollü kamera kayması ve ilgili alanların çerçevelenmesi.',
      educationalMeaning: 'Sınır kapısının işlevi gerçek görseller üzerinden somutlaştırılır.',
    },
    cueBeats: [
      { id: 's21-c1', phrase: 'herkes istediği yerden geçmez', visualAction: 'Sınır kontrol çizgisi vurgulanır.', animationId: 'a21-1', learningPurpose: 'Düzenli geçiş' },
      { id: 's21-c2', phrase: 'İnsanların geçişi', visualAction: 'Yolcu kontrol kartı açılır.', animationId: 'a21-2', learningPurpose: 'Pasaport/yolcu kontrolü' },
      { id: 's21-c3', phrase: 'Ticari araçların geçişi', visualAction: 'Ticari araç kontrol kartı açılır.', animationId: 'a21-3', learningPurpose: 'Gümrük/ticaret' },
      { id: 's21-c4', phrase: 'geçiş ve ticaretin düzenli', visualAction: 'Tüm sınır kapısı fotoğrafı netleşir.', animationId: 'a21-4', learningPurpose: 'Resmî kontrol noktası' },
    ],
    typography: 'Resmî geçiş ve kontrol noktası',
    soundDesign: 'Düşük seviyeli sakin geçiş.',
  },
  {
    sceneId: 's22-record-country-facts',
    title: 'Ülke Bilgilerini Düzenle',
    learningObjective: 'Araştırma sonunda doğrulanan bilgilerin düzenli not veya özet tablo hâlinde kaydedilmesini pekiştirir.',
    archetype: 'process-flow',
    narrationScript:
      'Araştırmamızda bulduğumuz bilgileri dağınık bırakmayız. Ülke adını, başkentini ve para birimini düzenli bir tabloya kaydedebiliriz. Bilgileri hangi kaynaklardan aldığımızı da yazmayı unutmamalıyız.',
    narrationSegments: [
      { id: 's22-1', text: 'Araştırmamızda bulduğumuz bilgileri dağınık bırakmayız.' },
      { id: 's22-2', text: 'Ülke adını tabloya kaydedebiliriz.' },
      { id: 's22-3', text: 'Başkentini kaydedebiliriz.' },
      { id: 's22-4', text: 'Para birimini kaydedebiliriz.' },
      { id: 's22-5', text: 'Bilgileri hangi kaynaklardan aldığımızı da yazmayı unutmamalıyız.' },
    ],
    visualTransformation: {
      initialState: 'Düzenli bir araştırma defteri/çalışma tablosu.',
      action: 'Ülke adı, başkent, para birimi ve kaynakça alanları sırayla doldurulur.',
      finalState: 'Düzenli, kaynak bilgisi bulunan örnek araştırma kaydı.',
      physicalMovement: 'Alanların sırayla doldurulması; kaynakça alanının en son açılması.',
      educationalMeaning: 'Araştırma verilerinin düzenli kaydedilmesi alışkanlığı kazanılır.',
    },
    cueBeats: [
      { id: 's22-c1', phrase: 'dağınık bırakmayız', visualAction: 'Düzenli tablo çerçevesi netleşir.', animationId: 'a22-1', learningPurpose: 'Düzenleme' },
      { id: 's22-c2', phrase: 'Ülke adını', visualAction: 'Ülke sütunu dolar.', animationId: 'a22-2', learningPurpose: 'Ülke kaydı' },
      { id: 's22-c3', phrase: 'Başkentini', visualAction: 'Başkent sütunu dolar.', animationId: 'a22-3', learningPurpose: 'Başkent kaydı' },
      { id: 's22-c4', phrase: 'Para birimini', visualAction: 'Para birimi sütunu dolar.', animationId: 'a22-4', learningPurpose: 'Para birimi kaydı' },
      { id: 's22-c5', phrase: 'hangi kaynaklardan aldığımızı', visualAction: 'Kaynakça satırı açılır.', animationId: 'a22-5', learningPurpose: 'Kaynak belirtme' },
    ],
    typography: 'Bilgiyi düzenli kaydet',
    soundDesign: 'Hafif kayıt sesi.',
  },
  {
    sceneId: 's23-summary',
    title: 'Öğrendiklerimizi Toparlayalım',
    learningObjective: 'Sekiz komşuyu, temel sınır özelliklerini ve araştırma-doğrulama adımlarını sentezler.',
    archetype: 'data-visualization',
    narrationScript:
      "Türkiye'nin sekiz kara sınır komşusu Bulgaristan, Yunanistan, Gürcistan, Ermenistan, Nahçıvan, İran, Irak ve Suriye'dir. En uzun kara sınırımız Suriye, en kısa sınırımız Nahçıvan iledir. Edirne'nin Bulgaristan ve Yunanistan'la, Hakkâri'nin İran ve Irak'la, Iğdır'ın ise Ermenistan, Nahçıvan ve İran'la sınırı vardır. Komşularımızı araştırırken güvenilir kaynak seçer, bilgileri karşılaştırır, doğrular ve kaydederiz.",
    narrationSegments: [
      { id: 's23-1', text: "Türkiye'nin sekiz kara sınır komşusu Bulgaristan, Yunanistan, Gürcistan, Ermenistan, Nahçıvan, İran, Irak ve Suriye'dir." },
      { id: 's23-2', text: 'En uzun kara sınırımız Suriye, en kısa sınırımız Nahçıvan iledir.' },
      { id: 's23-3', text: "Edirne'nin Bulgaristan ve Yunanistan'la sınırı vardır." },
      { id: 's23-4', text: "Hakkâri'nin İran ve Irak'la sınırı vardır." },
      { id: 's23-5', text: "Iğdır'ın Ermenistan, Nahçıvan ve İran'la sınırı vardır." },
      { id: 's23-6', text: 'Komşularımızı araştırırken güvenilir kaynak seçer, bilgileri karşılaştırır, doğrular ve kaydederiz.' },
    ],
    visualTransformation: {
      initialState: 'Türkiye haritası tam net; yanında özet akışı hazır.',
      action: 'Sekiz ülke, uzun/kısa sınır, üç il örneği ve araştırma adımları sırayla açılır.',
      finalState: 'Türkiye haritası üzerinde sekiz komşu ve araştırma akışı.',
      physicalMovement: 'Haritada vurgular ve sağ panelde sıralı özet adımları.',
      educationalMeaning: 'Konunun coğrafi ve araştırma becerisi boyutları bütünleştirilir.',
    },
    cueBeats: [
      { id: 's23-c1', phrase: 'sekiz kara sınır komşusu', visualAction: 'Sekiz ülke haritada belirir.', animationId: 'a23-1', learningPurpose: 'Sekiz komşu' },
      { id: 's23-c2', phrase: 'En uzun kara sınırımız Suriye', visualAction: 'Suriye ve Nahçıvan sınırları vurgulanır.', animationId: 'a23-2', learningPurpose: 'Sınır uzunlukları' },
      { id: 's23-c3', phrase: "Edirne'nin Bulgaristan", visualAction: 'Edirne işareti açılır.', animationId: 'a23-3', learningPurpose: 'Edirne özeti' },
      { id: 's23-c4', phrase: "Hakkâri'nin İran", visualAction: 'Hakkâri işareti açılır.', animationId: 'a23-4', learningPurpose: 'Hakkâri özeti' },
      { id: 's23-c5', phrase: "Iğdır'ın Ermenistan", visualAction: 'Iğdır işareti açılır.', animationId: 'a23-5', learningPurpose: 'Iğdır özeti' },
      { id: 's23-c6', phrase: 'doğrular ve kaydederiz', visualAction: 'Araştırma adımları tamamlanır.', animationId: 'a23-6', learningPurpose: 'Araştırma özeti' },
    ],
    typography: 'Araştır • Doğrula • Kaydet',
    soundDesign: 'Sakin toparlayıcı geçiş.',
  },
  {
    sceneId: 's24-check-neighbor',
    title: 'Haritada Komşuyu Bul',
    learningObjective: 'Harita üzerinden ülke-konum bilgisini kullanarak soruyu adım adım çözer.',
    archetype: 'spatial-transformation',
    narrationScript:
      "İlk sorumuz: Türkiye'nin kuzeybatısında hangi komşu ülke bulunur? Önce haritada Türkiye'nin kuzeybatı yönünü bul. Bu bölgede Bulgaristan yer alır. Doğru cevap Bulgaristan.",
    narrationSegments: [
      { id: 's24-1', text: "İlk sorumuz: Türkiye'nin kuzeybatısında hangi komşu ülke bulunur?" },
      { id: 's24-2', text: "Önce haritada Türkiye'nin kuzeybatı yönünü bul.", pauseAfterSec: 2 },
      { id: 's24-3', text: 'Bu bölgede Bulgaristan yer alır.' },
      { id: 's24-4', text: 'Doğru cevap Bulgaristan.' },
    ],
    visualTransformation: {
      initialState: 'Türkiye haritası tam net, soru ekranda, cevap gizli.',
      action: 'Düşünme süresi sonrası kuzeybatı yönü ve Bulgaristan etiketi açılır.',
      finalState: 'Bulgaristan doğru cevap olarak haritada gösterilir.',
      physicalMovement: 'Haritada kuzeybatı yönüne kamera kayması ve doğru alan vurgusu.',
      educationalMeaning: 'Öğrenci yön bilgisini harita üzerinde kullanarak cevap verir.',
    },
    cueBeats: [
      { id: 's24-c1', phrase: 'hangi komşu ülke bulunur?', visualAction: 'Soru metni görünür.', animationId: 'a24-1', learningPurpose: 'Soru yöneltme' },
      { id: 's24-c2', phrase: 'kuzeybatı yönünü bul', visualAction: 'Düşünme sayacı ve yön oku belirir.', animationId: 'a24-2', learningPurpose: 'Düşünme ve yön' },
      { id: 's24-c3', phrase: 'Bulgaristan yer alır', visualAction: 'Bulgaristan alanı netleşir.', animationId: 'a24-3', learningPurpose: 'Konum doğrulama' },
      { id: 's24-c4', phrase: 'Doğru cevap Bulgaristan', visualAction: 'Cevap etiketi belirir.', animationId: 'a24-4', learningPurpose: 'Doğru cevap' },
    ],
    typography: 'Kuzeybatıdaki komşumuz?',
    soundDesign: 'Düşünme aralığında sessizlik; cevapta yumuşak doğrulama tonu.',
  },
  {
    sceneId: 's25-check-shortest-border',
    title: 'En Kısa Kara Sınırımız Hangisi?',
    learningObjective: 'En kısa kara sınırın Nahçıvan ile olduğunu hatırlar ve haritada bulur.',
    archetype: 'knowledge-challenge',
    narrationScript:
      "İkinci soru: Türkiye'nin en kısa kara sınırı hangi komşusuyla paylaşılır? Biraz düşün. Bu sınır, Azerbaycan'a bağlı Nahçıvan Özerk Cumhuriyeti iledir. Cevabımız Nahçıvan.",
    narrationSegments: [
      { id: 's25-1', text: "İkinci soru: Türkiye'nin en kısa kara sınırı hangi komşusuyla paylaşılır?" },
      { id: 's25-2', text: 'Biraz düşün.', pauseAfterSec: 3 },
      { id: 's25-3', text: "Bu sınır, Azerbaycan'a bağlı Nahçıvan Özerk Cumhuriyeti iledir." },
      { id: 's25-4', text: 'Cevabımız Nahçıvan.' },
    ],
    visualTransformation: {
      initialState: 'Türkiye’nin doğu sınır bölgesi tam net, cevap gizli.',
      action: 'Düşünme süresi bittikten sonra Nahçıvan alanı ve cevabı açılır.',
      finalState: 'Nahçıvan sınır parçası net biçimde vurgulanır.',
      physicalMovement: 'Doğu sınırına kontrollü yakınlaşma; küçük sınır hattının belirginleşmesi.',
      educationalMeaning: 'En kısa sınır bilgisini konumuyla birlikte hatırlar.',
    },
    cueBeats: [
      { id: 's25-c1', phrase: 'en kısa kara sınırı', visualAction: 'Soru metni görünür.', animationId: 'a25-1', learningPurpose: 'Soru' },
      { id: 's25-c2', phrase: 'Biraz düşün', visualAction: 'Düşünme sayacı başlar.', animationId: 'a25-2', learningPurpose: 'Düşünme süresi' },
      { id: 's25-c3', phrase: 'Nahçıvan Özerk Cumhuriyeti', visualAction: 'Nahçıvan alanı belirir.', animationId: 'a25-3', learningPurpose: 'Konum gösterimi' },
      { id: 's25-c4', phrase: 'Cevabımız Nahçıvan', visualAction: 'Cevap etiketi açılır.', animationId: 'a25-4', learningPurpose: 'Doğru cevap' },
    ],
    typography: 'En kısa sınır: Nahçıvan',
    soundDesign: 'Düşünme sırasında sessizlik; cevapta yumuşak doğrulama tonu.',
  },
  {
    sceneId: 's26-check-verification',
    title: 'Bilgiyi Nasıl Doğrularız?',
    learningObjective: 'Çelişkili bilgi karşısında resmî ve birden fazla güvenilir kaynağı karşılaştırma yöntemini uygular.',
    archetype: 'interface-simulation',
    narrationScript:
      'Son sorumuz: Bir ülkenin para birimi hakkında iki farklı bilgi bulursan ne yapmalısın? İlk gördüğün bilgiyi hemen doğru kabul etmezsin. Resmî kurumların bilgilerini kontrol eder, güvenilir atlas ve ansiklopedilerle karşılaştırırsın. Doğruladığın bilgiyi not eder ve kaynağını yazarsın.',
    narrationSegments: [
      { id: 's26-1', text: 'Son sorumuz: Bir ülkenin para birimi hakkında iki farklı bilgi bulursan ne yapmalısın?' },
      { id: 's26-2', text: 'İlk gördüğün bilgiyi hemen doğru kabul etmezsin.', pauseAfterSec: 1 },
      { id: 's26-3', text: 'Resmî kurumların bilgilerini kontrol edersin.' },
      { id: 's26-4', text: 'Güvenilir atlas ve ansiklopedilerle karşılaştırırsın.' },
      { id: 's26-5', text: 'Doğruladığın bilgiyi not eder ve kaynağını yazarsın.' },
    ],
    visualTransformation: {
      initialState: 'İki farklı para birimi bilgisi ve araştırma ekranı.',
      action: 'İlk bilgi onaylanmaz; resmî kaynak, atlas/ansiklopedi karşılaştırması ve kaynakça sırayla açılır.',
      finalState: 'Doğrulanmış ve kaynağı yazılmış bilgi kaydı.',
      physicalMovement: 'İmleçle kaynak açma, karşılaştırma ve not alanına taşıma.',
      educationalMeaning: 'Bilgi doğrulama sürecini adım adım uygular.',
    },
    cueBeats: [
      { id: 's26-c1', phrase: 'iki farklı bilgi bulursan', visualAction: 'İki sonuç yan yana belirir.', animationId: 'a26-1', learningPurpose: 'Problem durumu' },
      { id: 's26-c2', phrase: 'hemen doğru kabul etmezsin', visualAction: 'Otomatik onay geri çekilir.', animationId: 'a26-2', learningPurpose: 'Şüpheci yaklaşım' },
      { id: 's26-c3', phrase: 'Resmî kurumların bilgilerini kontrol', visualAction: 'Resmî kaynak açılır.', animationId: 'a26-3', learningPurpose: 'Resmî doğrulama' },
      { id: 's26-c4', phrase: 'atlas ve ansiklopedilerle karşılaştırırsın', visualAction: 'Basılı kaynaklar görünür.', animationId: 'a26-4', learningPurpose: 'Çapraz kontrol' },
      { id: 's26-c5', phrase: 'not eder ve kaynağını yazarsın', visualAction: 'Not ve kaynakça alanları doldurulur.', animationId: 'a26-5', learningPurpose: 'Kayıt ve kaynakça' },
    ],
    typography: 'Kontrol et • Karşılaştır • Kaydet',
    soundDesign: 'Arayüz tıklama sesleri çok hafif; finalde sade tamamlanma tonu.',
  },
  {
    sceneId: 's27-closing-reflection',
    title: 'Komşularımız Neden Önemlidir?',
    learningObjective: 'Bir ülkenin çok sayıda kara komşusuna sahip olmasının kültürel ve ticari ilişkilere olası katkılarını düşünür.',
    archetype: 'knowledge-challenge',
    narrationScript:
      'Şimdi son bir soru düşünelim. Sence bir ülkenin sekiz farklı devletle kara sınırına sahip olması, komşularıyla kültürel ve ticari ilişkilerine nasıl katkılar sağlar? Farklı ürünlerin taşınması, insanların birbirini tanıması ve kültürlerin paylaşılması üzerine düşünebilirsin. Kendi fikrini bir veya iki cümleyle anlat.',
    narrationSegments: [
      { id: 's27-1', text: 'Şimdi son bir soru düşünelim. Sence bir ülkenin sekiz farklı devletle kara sınırına sahip olması, komşularıyla kültürel ve ticari ilişkilerine nasıl katkılar sağlar?', pauseAfterSec: 5 },
      { id: 's27-2', text: 'Farklı ürünlerin taşınması üzerine düşünebilirsin.', pauseAfterSec: 1 },
      { id: 's27-3', text: 'İnsanların birbirini tanıması ve kültürlerin paylaşılması üzerine de düşünebilirsin.', pauseAfterSec: 2 },
      { id: 's27-4', text: 'Kendi fikrini bir veya iki cümleyle anlat.' },
    ],
    visualTransformation: {
      initialState: 'Türkiye ve komşu ülkeleri gösteren sade harita; ana odak tam net.',
      action: 'Düşünme süresi sonrası ticari taşıma ve kültürel paylaşım örnekleri sırayla gösterilir.',
      finalState: 'Harita üzerinde kültürel paylaşım ve ticaret kavramları.',
      physicalMovement: 'Haritada komşu ülkelere hafif yaklaşma; iki örneğin ayrı ayrı gösterimi.',
      educationalMeaning: 'Öğrenci komşuluğun kültürel ve ticari ilişkilere fırsat sağlayabileceğini düşünür.',
    },
    cueBeats: [
      { id: 's27-c1', phrase: 'sekiz farklı devletle kara sınırına sahip olması', visualAction: 'Sekiz komşu haritada vurgulanır.', animationId: 'a27-1', learningPurpose: 'Soru ve düşünme' },
      { id: 's27-c2', phrase: 'Farklı ürünlerin taşınması', visualAction: 'Ticari taşıma görseli açılır.', animationId: 'a27-2', learningPurpose: 'Ticari katkı' },
      { id: 's27-c3', phrase: 'kültürlerin paylaşılması', visualAction: 'Kültürel paylaşım kartı açılır.', animationId: 'a27-3', learningPurpose: 'Kültürel katkı' },
      { id: 's27-c4', phrase: 'Kendi fikrini', visualAction: 'Kapanış düşünme çağrısı vurgulanır.', animationId: 'a27-4', learningPurpose: 'Öğrenci yorumu' },
    ],
    typography: 'Sen olsan nasıl açıklardın?',
    soundDesign: 'Sakin kapanış; düşünme süresinde sessizlik.',
  },
];

const SCENE_META: Array<{
  subtitle: string;
  badgeLabel: string;
  phase: PreviewSceneDefinition['phase'];
  transition: PreviewSceneDefinition['transition'];
}> = [
  { subtitle: 'Türkiye’nin coğrafi konumu ve komşuları', badgeLabel: 'Açılış • Harita', phase: 'giris', transition: 'crossfade' },
  { subtitle: 'Komşu devlet ve kara sınırı kavramı', badgeLabel: 'Kavram', phase: 'kavram-ayrimi', transition: 'slide-left' },
  { subtitle: 'Araştırma planı ve kaynak seçimi', badgeLabel: 'Araştırma • SB.5.2.4.a', phase: 'bilgi-arama', transition: 'crossfade' },
  { subtitle: 'Karşılaştırma, doğrulama ve kaynakça', badgeLabel: 'Doğrulama • SB.5.2.4.c', phase: 'dogrulama', transition: 'slide-left' },
  { subtitle: 'Çelişkili bilgilerle nasıl başa çıkarız?', badgeLabel: 'Düşün • Kontrol', phase: 'degerlendirme', transition: 'crossfade' },
  { subtitle: 'Bulgaristan ve Yunanistan’ın konumları', badgeLabel: 'Batı Komşuları', phase: 'konu-anlatimi', transition: 'slide-left' },
  { subtitle: 'Başkent Sofya, Bulgarca ve Leva', badgeLabel: 'Bulgaristan', phase: 'konu-anlatimi', transition: 'crossfade' },
  { subtitle: 'Başkent Atina, Yunanca ve Avro', badgeLabel: 'Yunanistan', phase: 'konu-anlatimi', transition: 'slide-left' },
  { subtitle: 'Para birimleri, bayraklar ve sınırlar', badgeLabel: 'Karşılaştırma', phase: 'karsilastirma', transition: 'crossfade' },
  { subtitle: 'Avrupa’ya açılan beş sınır kapısı', badgeLabel: 'Edirne', phase: 'derinlestirme', transition: 'slide-left' },
  { subtitle: 'Başkent Tiflis, Gürcüce ve Lari', badgeLabel: 'Gürcistan', phase: 'konu-anlatimi', transition: 'crossfade' },
  { subtitle: 'Başkent Erivan, Ermenice ve Dram', badgeLabel: 'Ermenistan', phase: 'konu-anlatimi', transition: 'slide-left' },
  { subtitle: 'Azerbaycan’a bağlı özerk cumhuriyet', badgeLabel: 'Nahçıvan', phase: 'konu-anlatimi', transition: 'crossfade' },
  { subtitle: 'Başkent Tahran, Farsça, Riyal ve Gürbulak', badgeLabel: 'İran', phase: 'konu-anlatimi', transition: 'slide-left' },
  { subtitle: 'Üç farklı komşuyla sınırı olan ilimiz', badgeLabel: 'Iğdır', phase: 'derinlestirme', transition: 'crossfade' },
  { subtitle: 'Başkent Bağdat, Arapça, Kürtçe ve Dinar', badgeLabel: 'Irak', phase: 'konu-anlatimi', transition: 'slide-left' },
  { subtitle: 'Başkent Şam, Arapça ve Suriye Lirası', badgeLabel: 'Suriye', phase: 'konu-anlatimi', transition: 'crossfade' },
  { subtitle: 'Haritada sekiz kara komşumuz', badgeLabel: 'Genel Bakış', phase: 'ozet', transition: 'slide-left' },
  { subtitle: 'En uzun/kısa sınırlar ve deniz komşuluğu', badgeLabel: 'Sınır Özellikleri', phase: 'karsilastirma', transition: 'crossfade' },
  { subtitle: 'İran ve Irak ile komşu ilimiz', badgeLabel: 'Hakkâri', phase: 'derinlestirme', transition: 'slide-left' },
  { subtitle: 'İnsan geçişi ve ticaret kontrolü', badgeLabel: 'Sınır Kapıları', phase: 'uygulama', transition: 'crossfade' },
  { subtitle: 'Ülke bilgilerini düzenli kaydetme', badgeLabel: 'Kayıt • SB.5.2.4.ç', phase: 'veri-duzenleme', transition: 'slide-left' },
  { subtitle: 'Sekiz komşu ve araştırma adımları', badgeLabel: 'Konu Özeti', phase: 'konu-ozeti', transition: 'crossfade' },
  { subtitle: 'Haritada kuzeybatı komşumuzu bul', badgeLabel: 'Soru 1', phase: 'degerlendirme', transition: 'slide-left' },
  { subtitle: 'En kısa kara sınırımız hangisi?', badgeLabel: 'Soru 2', phase: 'degerlendirme', transition: 'crossfade' },
  { subtitle: 'Farklı kaynaklar arasında doğrulama', badgeLabel: 'Soru 3', phase: 'degerlendirme', transition: 'slide-left' },
  { subtitle: 'Komşuluk ilişkilerinin katkıları', badgeLabel: 'Düşün ve Yorumla', phase: 'kapanis', transition: 'fade' },
];

export const ulkemizeKomsuDevletlerProject: PreviewLessonProject = {
  id: 'ulkemize-komsu-devletler-v1',
  slug: ULKEMIZE_KOMSU_DEVLETLER_SLUG,
  gradeLabel: '5. Sınıf',
  subjectLabel: 'Sosyal Bilgiler',
  unitLabel: 'Evimiz Dünya',
  topicTitle: 'Ülkemize Komşu Devletler',
  sourceRoute: ULKEMIZE_KOMSU_DEVLETLER_TOPIC_ROUTE,
  outcomes: ['SB.5.2.4 — Ülkemize kara sınırı olan komşu devletler hakkında bilgi toplayabilme.'],
  scenes: ULKEMIZE_KOMSU_DEVLETLER_PLANS.map((plan, index) => {
    const meta = SCENE_META[index];
    return buildSceneDef(plan, index + 1, meta.subtitle, meta.badgeLabel, meta.phase, meta.transition);
  }),
  chapters: [
    {
      id: 'ch-01-giris-arastirma',
      title: '1. Giriş ve Araştırma Yöntemi',
      subtitle: 'Komşu kavramı, kaynak seçimi ve doğrulama',
      sceneIds: ['s01-opening-map', 's02-land-neighbor', 's03-research-sources', 's04-verify-record', 's05-knowledge-check-sources'],
    },
    {
      id: 'ch-02-bati-komsulari',
      title: '2. Batı Komşularımız',
      subtitle: 'Bulgaristan, Yunanistan ve Edirne',
      sceneIds: ['s06-west-neighbors-map', 's07-bulgaria', 's08-greece', 's09-west-comparison', 's10-edirne-gates'],
    },
    {
      id: 'ch-03-dogu-komsulari',
      title: '3. Kuzeydoğu ve Doğu Komşularımız',
      subtitle: 'Gürcistan, Ermenistan, Nahçıvan, İran ve Iğdır',
      sceneIds: ['s11-georgia', 's12-armenia', 's13-nakhchivan', 's14-iran', 's15-igdir-three-neighbors'],
    },
    {
      id: 'ch-04-guney-ve-sinirlar',
      title: '4. Güney Komşularımız ve Sınırlar',
      subtitle: 'Irak, Suriye, Hakkâri ve sınır kapıları',
      sceneIds: ['s16-iraq', 's17-syria-longest-border', 's18-eight-neighbors-overview', 's19-border-features', 's20-hakkari-neighbors', 's21-border-gate'],
    },
    {
      id: 'ch-05-kayit-ozet-kontrol',
      title: '5. Kayıt, Özet ve Kontrol',
      subtitle: 'Bilgi defteri, genel özet ve sorular',
      sceneIds: ['s22-record-country-facts', 's23-summary', 's24-check-neighbor', 's25-check-shortest-border', 's26-check-verification', 's27-closing-reflection'],
    },
  ],
};
