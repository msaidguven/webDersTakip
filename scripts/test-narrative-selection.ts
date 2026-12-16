import {
  analyzeTopicNarrativeLocally,
  analyzeTopicNarrativeWithAI,
} from '../app/studio/engine/narrativeAnalyzer';
import { generateScenePlanLocally } from '../app/studio/engine/sceneGenerator';
import { validateScenePlan } from '../app/studio/schema/scenePlanSchema';

const TEST_TOPICS = [
  {
    grade: 5,
    subject: 'Fen Bilimleri',
    unit: 'Işığın Yayılması',
    topic: 'Işığın Yansıması',
    outcomes: ['FB.5.5.2.1: Işığın düzgün ve pürüzlü yüzeylerdeki yansımasını gözlemler.'],
    sourceText:
      'Bir ışık kaynağına çarpan ışınların geldiği ortama geri dönmesine ışığın yansıması denir. Düzgün ve parlak yüzeylerde (düzlem ayna) paralel gelen ışınlar paralel olarak yansır; buna düzgün yansıma denir. Pürüzlü yüzeylerde ise ışınlar farklı yönlere dağılır; buna dağınık yansıma denir. Gelme açısı ile yansıma açısı her zaman birbirine eşittir ve normal çizgisi yüzeye diktir.',
  },
  {
    grade: 5,
    subject: 'Bilişim Teknolojileri',
    unit: 'Etik ve Güvenlik',
    topic: 'Lisans Türleri',
    outcomes: ['BT.5.2.2.1: Telif hakkı ve yazılım lisans türlerini günlük yaşam örnekleriyle ayırt eder.'],
    sourceText:
      'Yazılım geliştiricilerin eserlerini koruyan telif hakkı farklı lisans türleriyle sunulur. Lisanslı yazılımlar ücret karşılığı kullanım hakkı verir. Açık kaynak yazılımların kaynak kodu herkesçe incelenebilir ve geliştirilebilir. Ücretsiz (Freeware) yazılımlar bedelsiz kullanılırken, deneme sürümü (Shareware) belirli bir süre veya özellik sınırı sunar. Korsan veya crack yazılımlar güvenlik açığı ve virüs riski taşır.',
  },
  {
    grade: 6,
    subject: 'Sosyal Bilgiler',
    unit: 'Ortak Mirasımız',
    topic: 'İlk Türk Devletleri',
    outcomes: ['SB.6.3.1: Türkistan’da kurulan ilk Türk devletlerinin medeniyetimize katkılarını sorgular.'],
    sourceText:
      'Doğuda Kingan Dağları’ndan batıda Hazar Denizi’ne uzanan Türkistan coğrafyasında kurulan Asya Hun Devleti MÖ 220’de Teoman tarafından Ötüken merkezli kuruldu; Mete Han onluk sistemi oluşturdu. I. Göktürk Devleti Bumin Kağan tarafından kuruldu. II. Göktürk Devleti döneminde ilk yazılı belgeler olan Orhun Kitabeleri dikildi. Uygurlar yerleşik hayata geçerek tapınak mimarisi ve matbaa alanında eserler verdi.',
  },
  {
    grade: 7,
    subject: 'Fen Bilimleri',
    unit: 'Hücre ve Bölünmeler',
    topic: 'Hücre Bölünmesi',
    outcomes: ['FB.7.2.2.1: Mitoz ve mayoz bölünmenin evrelerini ve canlılar için önemini karşılaştırır.'],
    sourceText:
      'Canlıların büyümesi, gelişmesi ve yaraların onarılması mitoz bölünme ile sağlanır; mitoz sonucunda kromozom sayısı sabit kalır ve iki özdeş hücre oluşur. Üreme hücrelerinin oluşumunda ise mayoz bölünme gerçekleşir; mayozda kromozom sayısı yarıya iner ve parça değişimi sayesinde genetik çeşitlilik sağlanır. Çekirdek ve organeller bölünme evrelerinde düzenli olarak ayrılır.',
  },
  {
    grade: 8,
    subject: 'T.C. İnkılap Tarihi',
    unit: 'Ya İstiklal Ya Ölüm',
    topic: 'Kurtuluş Savaşı',
    outcomes: ['İTA.8.3.2: Kurtuluş Savaşı’ndaki cepheleri ve kazanılan zaferleri kronolojik olarak analiz eder.'],
    sourceText:
      'Mondros Ateşkesi sonrası başlayan işgallere karşı Mustafa Kemal Paşa liderliğinde Milli Mücadele başlatıldı. Doğu Cephesi’nde Gümrü Antlaşması, Güney Cephesi’nde halk direnişi, Batı Cephesi’nde ise I. ve II. İnönü, Sakarya Meydan Muharebesi ve Büyük Taarruz zaferleri kazanıldı. Ardından Mudanya Ateşkesi ve Lozan Barış Antlaşması ile tam bağımsızlık tescillendi.',
  },
  {
    grade: 5,
    subject: 'Matematik',
    unit: 'Sayılar ve İşlemler',
    topic: 'Kesirler',
    outcomes: ['M.5.1.3.1: Birim kesirleri ve bileşik/tam sayılı kesirleri sayı doğrusu ve modellerle gösterir.'],
    sourceText:
      'Bir bütünün eş parçalarından birini veya birkaçını gösteren sayılara kesir denir. Örneğin bir pastanın 4 eş diliminden 3’ü yenirse 3/4 kesri elde edilir; burada 3 pay, 4 paydadır. Kesirler sayı doğrusu üzerinde 0 ile 1 arasında veya birden büyük bölgelerde konumlandırılabilir. Günlük hayatta tariflerde, saat hesaplamalarında ve paylaşım problemlerinde kesirlerden yararlanırız.',
  },
  {
    grade: 8,
    subject: 'Fen Bilimleri / Coğrafya',
    unit: 'Mevsimler ve İklim',
    topic: 'İklim ve Hava Olayları',
    outcomes: ['FB.8.1.2.1: İklim ve hava olayları arasındaki farkları ve atmosferik nedenlerini açıklar.'],
    sourceText:
      'Hava olayları dar bir bölgede kısa süreli değişen sıcaklık, nem, rüzgar ve yağış durumlarıdır; yüksek ve alçak basınç farkları rüzgarı oluşturur. İklim ise geniş bir bölgede uzun yıllar boyunca gözlenen ortalama hava koşullarıdır. İklim bilimi klimatoloji, hava olaylarını inceleyen bilim dalı ise meteorolojidir.',
  },
];

async function run() {
  const geminiKey =
    process.env.GEMINI_API_KEY ||
    process.env.GOOGLE_AI_API_KEY ||
    process.env.GEMINI_API_KEY_1;

  console.log(`=== KABUL TESTİ (7 KONU) | Gemini Key: ${geminiKey ? 'MEVCUT' : 'YOK (Yerel Analizör)'} ===\n`);

  const primarySet = new Set<string>();
  const archetypeSet = new Set<string>();

  for (const item of TEST_TOPICS) {
    const plan = geminiKey
      ? await analyzeTopicNarrativeWithAI(item, geminiKey)
      : analyzeTopicNarrativeLocally(item);

    const project = generateScenePlanLocally({
      title: `${item.topic} — Test Videosu`,
      grade: item.grade,
      subject: item.subject,
      unit: item.unit,
      topic: item.topic,
      outcomes: item.outcomes,
      sourceText: item.sourceText,
      narrativePlan: plan,
    });

    const validation = validateScenePlan(project);
    if (!validation.success) {
      console.error(`HATA [${item.topic}] Şema doğrulaması başarısız:`, validation.error.issues);
      process.exit(1);
    }

    primarySet.add(plan.primaryNarrative);
    project.scenes.forEach((s) => {
      if (s.compositionArchetype) archetypeSet.add(s.compositionArchetype);
    });

    console.log(`KONU: ${item.topic} (${item.grade}. Sınıf ${item.subject})`);
    console.log(`  Motor: ${plan.generatedBy}`);
    console.log(`  Ana Anlatım: ${plan.primaryNarrative}`);
    console.log(`  Destekleyici: ${plan.supportingNarratives.join(', ')}`);
    console.log(`  Gerekçe: ${plan.selectionRationale}`);
    console.log(`  Görsel Dil: ${plan.visualLanguage}`);
    console.log(`  Animasyon Teknikleri: ${plan.animationTechniques.join(' | ')}`);
    console.log(`  Sahne Sayısı: ${project.scenes.length}`);
    console.log(
      `  Sahne Dağılımı: ${project.scenes
        .map((s) => `[${s.narrativeStyle} / ${s.visualType} / ${s.compositionArchetype}]`)
        .join(' -> ')}`
    );
    console.log('');
  }

  console.log(`Benzersiz Ana Anlatım Sayısı: ${primarySet.size} (${Array.from(primarySet).join(', ')})`);
  console.log(`Benzersiz Görsel Kompozisyon Sayısı: ${archetypeSet.size} (${Array.from(archetypeSet).join(', ')})`);

  if (primarySet.size < 4) {
    console.error('HATA: Farklı konular yeterince farklı ana anlatım stratejileri üretmedi!');
    process.exit(1);
  }
  console.log('\nTÜM KABUL TESTLERİ BAŞARIYLA GEÇTİ.');
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
