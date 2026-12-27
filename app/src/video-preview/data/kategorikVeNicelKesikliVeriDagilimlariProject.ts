import type {
  PreviewLessonProject,
  PreviewNarrationSegment,
  PreviewSceneDefinition,
} from '../types';

const BADGE = '6. Sınıf · Matematik';
const BG = 'linear-gradient(135deg, #F5F7FB 0%, #EEF2F9 60%, #E6ECF7 100%)';

function segs(...items: PreviewNarrationSegment[]): PreviewNarrationSegment[] {
  return items;
}

function makeScene(
  def: Omit<
    PreviewSceneDefinition,
    'badgeLabel' | 'backgroundGradient' | 'narrationScript' | 'accentColor'
  > & {
    accentColor?: string;
    narrationSegments: PreviewNarrationSegment[];
  }
): PreviewSceneDefinition {
  return {
    ...def,
    badgeLabel: BADGE,
    accentColor: def.accentColor ?? '#2563EB',
    backgroundGradient: BG,
    narrationScript: def.narrationSegments.map((s) => s.text).join(' '),
  };
}

export const kategorikVeNicelKesikliVeriDagilimlariProject: PreviewLessonProject = {
  id: 'preview-kategorik-ve-nicel-kesikli-veri-dagilimlari',
  slug: 'kategorik-ve-nicel-kesikli-veri-dagilimlari',
  gradeLabel: '6. Sınıf',
  subjectLabel: 'Matematik',
  unitLabel: 'İstatistiksel Araştırma Süreci · 14. Hafta',
  topicTitle: 'Kategorik ve Nicel (Kesikli) Veri Dağılımları',
  sourceRoute:
    'https://www.derstakip.net/6-sinif/matematik/istatistiksel-arastirma-sureci/kategorik-ve-nicel-kesikli-veri-dagilimlari',
  outcomes: [
    'MAT.6.6.1 — Kategorik veya nicel (kesikli) veri gerektiren durumlarda istatistiksel araştırma sorusu oluşturur, veri toplar, kök-yaprak gösterimiyle düzenler, ortalama/ortanca/tepe değer/açıklık ile yorumlar.',
    'MAT.6.6.2 — Sunulan istatistiksel sonuçları, grafikleri ve iddiaları matematiksel tutarlılık ve yanlılık açısından değerlendirir.',
  ],
  chapters: [
    {
      id: 'bolum-a-veri-turleri',
      title: 'A. Veri Türleri ve Araştırma Sorusu',
      subtitle: 'Kategorik vs. nicel kesikli veri ve karşılaştırma',
      sceneIds: [
        'data-opening',
        'categorical-data',
        'discrete-quantitative-data',
        'data-type-comparison',
        'research-question',
        'research-question-example',
        'comparative-research',
      ],
    },
    {
      id: 'bolum-b-veri-toplama',
      title: 'B. Veri Toplama ve Anket Tasarımı',
      subtitle: 'Planlama, hazır veri, tarafsızlık ve gizlilik',
      sceneIds: [
        'research-planning',
        'official-data-sources',
        'survey-design',
        'biased-survey',
        'data-privacy',
        'data-collection-example',
        'canteen-research',
      ],
    },
    {
      id: 'bolum-c-kok-yaprak',
      title: 'C. Kök-Yaprak Gösterimi',
      subtitle: 'Basamaklara ayırma, sıfır kökü ve tekrarlı veriler',
      sceneIds: [
        'stem-leaf-introduction',
        'stem-leaf-construction',
        'stem-leaf-special-cases',
        'stem-leaf-practice',
      ],
    },
    {
      id: 'bolum-d-veri-ozetleme',
      title: 'D. Verileri Özetleme ve Analiz',
      subtitle: 'Ortalama, ortanca, açıklık, tepe değer ve uç değerler',
      sceneIds: [
        'arithmetic-mean',
        'mean-not-in-data',
        'median',
        'even-median',
        'range',
        'mode',
        'statistical-measure-selection',
        'mean-median-outlier',
      ],
    },
    {
      id: 'bolum-e-grafik-denetimi',
      title: 'E. Sonuçları Değerlendirme ve Özet',
      subtitle: 'Oran kontrolü, eksen/açı hataları ve genel sentez',
      sceneIds: [
        'product-claim',
        'misleading-bar-chart',
        'pie-chart-validation',
        'final-summary',
      ],
    },
    {
      id: 'bolum-f-kontrol-sorulari',
      title: 'F. Çözümlü Kontrol Soruları ve Kapanış',
      subtitle: '7 kontrol sorusu ve kapanış etkinliği',
      sceneIds: [
        'quiz-data-type',
        'quiz-research-question',
        'quiz-stem-leaf',
        'quiz-mean',
        'quiz-median-mode',
        'quiz-range',
        'quiz-chart-error',
        'final-reflection',
      ],
    },
  ],
  scenes: [
    // =========================================================
    // BÖLÜM A – MERAK UYANDIRAN AÇILIŞ VE VERİ TÜRLERİ
    // =========================================================
    makeScene({
      id: 'data-opening',
      order: 1,
      title: 'Herkes aynı cevabı mı verir?',
      subtitle: 'İstatistiksel Araştırma',
      learningObjective:
        'İstatistiksel araştırmanın farklı ve değişebilir verilerle çalıştığını fark ettirmek.',
      curriculumOutcome: 'MAT.6.6.1.a',
      phase: 'merak-uyandirma',
      durationSec: 20,
      transition: 'crossfade',
      visualDescription:
        'Sınıf ortamında öğrencilerin en sevdiği kitap türleri (sözel) ve bir haftada okudukları kitap sayıları (sayısal) iki ayrı veri alanına ayrılır.',
      visualElements: [
        { id: 'classroom-responses', label: 'Öğrenci cevapları', role: 'hero' },
        { id: 'book-genres', label: 'Kitap türleri grubu', role: 'comparison' },
        { id: 'book-counts', label: 'Kitap sayıları', role: 'visualization' },
      ],
      animations: [
        { id: 'a1', target: 'book-genres', type: 'reveal', startRatio: 0, endRatio: 0.35, description: 'Kitap türleri sözel gruplara ayrılır.' },
        { id: 'a2', target: 'book-counts', type: 'transform', startRatio: 0.35, endRatio: 0.65, description: 'Kitap sayıları sayısal değerlere dönüşür.' },
        { id: 'a3', target: 'classroom-responses', type: 'highlight', startRatio: 0.65, endRatio: 1, description: 'İstatistiksel araştırma başlığı belirir.' },
      ],
      onScreenTexts: ['İstatistiksel Araştırma'],
      narrationSegments: segs(
        { text: 'Bir sınıftaki bütün öğrencilerin en sevdiği kitap türü aynı mı?', pauseAfterSec: 1.5 },
        { text: 'Peki, bir haftada okudukları kitap sayısı birbirine eşit mi?', pauseAfterSec: 1 },
        { text: 'Bu soruların cevaplarını bulmak için verileri toplar ve inceleriz.' },
        { text: 'İşte istatistiksel araştırma böyle başlar.' }
      ),
    }),

    makeScene({
      id: 'categorical-data',
      order: 2,
      title: 'Kategorik Veri',
      subtitle: 'Kategorik Veri = Özellik ve Sınıf',
      learningObjective: 'Kategorik verinin niteliksel özellikleri ve sınıfları ifade ettiğini öğretmek.',
      curriculumOutcome: 'MAT.6.6.1.a',
      phase: 'kavram-ogretimi',
      durationSec: 18,
      transition: 'slide-left',
      visualDescription:
        'Üç göz rengi (kahverengi, mavi, yeşil) ve kitap türleri (roman, macera, bilim kurgu) özelliklerine göre sözel gruplara ayrılır.',
      visualElements: [
        { id: 'eye-colors', label: 'Göz renkleri', role: 'example' },
        { id: 'book-types', label: 'Kitap türleri', role: 'example' },
        { id: 'category-bins', label: 'Sözel sınıflar', role: 'concept' },
      ],
      animations: [
        { id: 'a1', target: 'eye-colors', type: 'reveal', startRatio: 0.15, endRatio: 0.45, description: 'Göz renkleri tek tek belirir.' },
        { id: 'a2', target: 'book-types', type: 'move', startRatio: 0.45, endRatio: 0.78, description: 'Kitap türleri sırayla açılır.' },
        { id: 'a3', target: 'category-bins', type: 'highlight', startRatio: 0.78, endRatio: 1, description: 'Kategorik veri etiketi belirir.' },
      ],
      onScreenTexts: ['Kategorik Veri = Özellik ve Sınıf'],
      narrationSegments: segs(
        { text: 'Bazı veriler sayı değil, bir özelliği veya grubu anlatır.' },
        { text: 'Örneğin göz renkleri kahverengi, mavi ve yeşil olabilir.' },
        { text: 'En sevilen kitap türleri de roman, macera veya bilim kurgu şeklinde gruplandırılabilir.' },
        { text: 'Bu tür verilere kategorik veri denir.' }
      ),
    }),

    makeScene({
      id: 'discrete-quantitative-data',
      order: 3,
      title: 'Nicel (Kesikli) Veri',
      subtitle: 'Nicel (Kesikli) Veri = Sayılabilen Değer',
      learningObjective: 'Sayma yoluyla elde edilen nicel veriyi öğretmek.',
      curriculumOutcome: 'MAT.6.6.1.a',
      phase: 'kavram-ogretimi',
      durationSec: 19,
      transition: 'crossfade',
      visualDescription:
        'Evdeki ulaşım araçları, ailedeki çocuk sayısı ve bir haftadaki sefer sayısı sayıldıkça sayısal sayaç artar.',
      visualElements: [
        { id: 'vehicle-count', label: 'Ulaşım araçları sayımı', role: 'example' },
        { id: 'child-count', label: 'Çocuk sayısı sayımı', role: 'example' },
        { id: 'trip-count', label: 'Sefer sayısı sayımı', role: 'visualization' },
      ],
      animations: [
        { id: 'a1', target: 'vehicle-count', type: 'reveal', startRatio: 0.12, endRatio: 0.42, description: 'Araçlar sayılır.' },
        { id: 'a2', target: 'child-count', type: 'reveal', startRatio: 0.42, endRatio: 0.68, description: 'Çocuk sayısı canlanır.' },
        { id: 'a3', target: 'trip-count', type: 'highlight', startRatio: 0.68, endRatio: 1, description: 'Sayaç ilerler ve nicel kesikli veri vurgulanır.' },
      ],
      onScreenTexts: ['Nicel (Kesikli) Veri = Sayılabilen Değer'],
      narrationSegments: segs(
        { text: 'Bazı veriler ise sayılarla ifade edilir.' },
        { text: 'Örneğin bir evdeki ulaşım araçlarının sayısı, ailedeki çocuk sayısı veya bir haftadaki sefer sayısı.' },
        { text: 'Bunlar sayılarak elde edilir. Her biri belirli bir sayısal değer taşır.' },
        { text: 'Bu verilere nicel, yani kesikli veri denir.' }
      ),
    }),

    makeScene({
      id: 'data-type-comparison',
      order: 4,
      title: 'Sözel mi, Sayısal mı?',
      subtitle: 'Kategorik: Sınıf | Nicel: Sayı',
      learningObjective: 'Kategorik ve nicel veriyi birbirinden ayırmak.',
      curriculumOutcome: 'MAT.6.6.1.a',
      phase: 'kavram-ayrimi',
      durationSec: 22,
      transition: 'wipe-up',
      visualDescription:
        'Solda kan grupları (A, B, AB, 0) sözel sınıflar halinde, sağda ise bir günde okunan sayfa sayıları sayı doğrusu üzerinde konumlanır.',
      visualElements: [
        { id: 'blood-groups', label: 'Kan grupları', role: 'comparison' },
        { id: 'page-counts', label: 'Okunan sayfa sayıları', role: 'visualization' },
      ],
      animations: [
        { id: 'a1', target: 'blood-groups', type: 'reveal', startRatio: 0.1, endRatio: 0.42, description: 'Kan grubu etiketleri açılır.' },
        { id: 'a2', target: 'page-counts', type: 'transform', startRatio: 0.45, endRatio: 0.78, description: 'Sayfa sayıları sayı doğrusuna yerleşir.' },
        { id: 'a3', target: 'blood-groups', type: 'compare', startRatio: 0.78, endRatio: 1, description: 'İki veri türünün farkı vurgulanır.' },
      ],
      onScreenTexts: ['Kategorik: Sınıf | Nicel: Sayı'],
      narrationSegments: segs(
        { text: 'Şimdi iki veri türünü karşılaştıralım.' },
        { text: 'Öğrencilerin kan grupları A, B, AB ve 0 gibi sözel sınıflardan oluşur.' },
        { text: 'Bu nedenle kategorik veridir.' },
        { text: 'Bir günde okudukları sayfa sayısı ise sayılarak elde edilir.' },
        { text: 'Bu nedenle nicel kesikli veridir.' },
        { text: 'Önemli olan, verinin bir özelliği mi yoksa sayılabilen bir miktarı mı gösterdiğini anlamaktır.' }
      ),
    }),

    makeScene({
      id: 'research-question',
      order: 5,
      title: 'İyi Bir Araştırma Sorusu',
      subtitle: 'Amaç + Değişken + Değişebilirlik',
      learningObjective:
        'Araştırma sorusunun net amaç, belirlenebilir değişken ve değişebilir veri gerektirdiğini öğretmek.',
      curriculumOutcome: 'MAT.6.6.1.a',
      phase: 'kavram-ogretimi',
      durationSec: 21,
      transition: 'slide-left',
      visualDescription:
        'Araştırma formu arayüzünde "6-A sınıfındaki öğrencilerin bir haftada okuduğu kitap sayısı kaçtır?" sorusu yazılır ve farklı cevaplar oluşur.',
      visualElements: [
        { id: 'survey-form', label: 'Araştırma soru formu', role: 'tool' },
        { id: 'variable-tag', label: 'Kitap sayısı değişkeni', role: 'label' },
        { id: 'student-answers', label: 'Farklı öğrenci cevapları', role: 'output' },
      ],
      animations: [
        { id: 'a1', target: 'survey-form', type: 'reveal', startRatio: 0.1, endRatio: 0.35, description: 'Soru yazılır.' },
        { id: 'a2', target: 'variable-tag', type: 'highlight', startRatio: 0.35, endRatio: 0.6, description: 'Amaç ve değişken vurgulanır.' },
        { id: 'a3', target: 'student-answers', type: 'reveal', startRatio: 0.6, endRatio: 1, description: 'Farklı cevaplar oluşur.' },
      ],
      onScreenTexts: ['Amaç + Değişken + Değişebilirlik'],
      narrationSegments: segs(
        { text: 'İstatistiksel araştırmaya başlarken önce doğru soruyu oluşturmalıyız.' },
        { text: 'Araştırmanın amacı açık olmalı ve hangi değişkeni inceleyeceğimizi bilmeliyiz.' },
        { text: 'Ayrıca cevaplar farklı değerler alabilmelidir.' },
        { text: 'Çünkü bütün cevaplar aynıysa araştırmada veri değişebilirliği oluşmaz.' }
      ),
    }),

    makeScene({
      id: 'research-question-example',
      order: 6,
      title: 'Hangisi Araştırma Sorusu?',
      subtitle: 'Değişebilir Cevap = Araştırma Verisi',
      learningObjective: 'Araştırma sorusu ile tek cevaplı soruyu ayırt etmek.',
      curriculumOutcome: 'MAT.6.6.1.a',
      phase: 'degerlendirme',
      durationSec: 24,
      transition: 'crossfade',
      visualDescription:
        'İki soru karşılaştırılır: Ankara ilçesi sorusu tek sabit cevapta kalırken, 6-A kitap sayısı sorusu çoklu farklı cevaplar üretir.',
      visualElements: [
        { id: 'single-answer-q', label: 'Tek cevaplı soru', role: 'comparison' },
        { id: 'research-q', label: 'Araştırma sorusu', role: 'hero' },
      ],
      animations: [
        { id: 'a1', target: 'single-answer-q', type: 'reveal', startRatio: 0.1, endRatio: 0.45, description: 'İlk soru tek sabit cevapla elenir.' },
        { id: 'a2', target: 'research-q', type: 'highlight', startRatio: 0.5, endRatio: 1, description: 'İkinci soru farklı cevaplarla onaylanır.' },
      ],
      onScreenTexts: ['Değişebilir Cevap = Araştırma Verisi'],
      narrationSegments: segs(
        { text: 'Şimdi iki ifadeyi inceleyelim.' },
        { text: 'Ankara’nın yüz ölçümü en büyük ilçesi hangisidir?' },
        { text: 'Bu sorunun belirli bir cevabı vardır.' },
        { text: 'Dolayısıyla araştırma sorusu değildir.' },
        { text: 'Peki, 6-A sınıfındaki öğrencilerin bir haftada okuduğu kitap sayısı kaçtır?' },
        { text: 'Öğrencilerin cevapları farklı olabileceği için bu bir istatistiksel araştırma sorusudur.' },
        { text: 'Kitap sayıları nicel kesikli veridir.' }
      ),
    }),

    makeScene({
      id: 'comparative-research',
      order: 7,
      title: 'Grupları Karşılaştırmak',
      subtitle: 'Tek Grup veya Birden Fazla Grup',
      learningObjective: 'İki veya daha fazla veri grubunu inceleyen araştırmaları tanıtmak.',
      curriculumOutcome: 'MAT.6.6.1.a',
      phase: 'kavram-ogretimi',
      durationSec: 20,
      transition: 'slide-left',
      visualDescription:
        'Farklı sınıfların proje sayıları ve bir ilin yıllara göre turist sayıları aynı ölçek üzerinde sütun grafiğiyle karşılaştırılır.',
      visualElements: [
        { id: 'class-bars', label: 'Sınıfların proje sayıları', role: 'visualization' },
        { id: 'year-bars', label: 'Yıllara göre turist sayıları', role: 'comparison' },
      ],
      animations: [
        { id: 'a1', target: 'class-bars', type: 'draw', startRatio: 0.15, endRatio: 0.55, description: 'Proje sayıları sütunları yükselir.' },
        { id: 'a2', target: 'year-bars', type: 'draw', startRatio: 0.55, endRatio: 1, description: 'Yıllara göre turist sayıları belirir.' },
      ],
      onScreenTexts: ['Tek Grup veya Birden Fazla Grup'],
      narrationSegments: segs(
        { text: 'Bazen yalnızca bir grubu incelemek yeterli olmaz.' },
        { text: 'İki veya daha fazla grubu karşılaştırmak isteyebiliriz.' },
        { text: 'Örneğin farklı sınıfların bir haftada tamamladığı proje sayılarını inceleyebiliriz.' },
        { text: 'Ya da bir ilin yıllara göre turist sayılarını karşılaştırabiliriz.' },
        { text: 'Bu tür araştırmalara karşılaştırma gerektiren araştırma denir.' }
      ),
    }),

    // =========================================================
    // BÖLÜM B – VERİ TOPLAMA VE ARAŞTIRMA PLANLAMA
    // =========================================================
    makeScene({
      id: 'research-planning',
      order: 8,
      title: 'Araştırmaya Hazırlan',
      subtitle: 'Planla → Topla → İncele',
      learningObjective: 'Araştırma öncesinde veri toplama ve analiz planı yapılması gerektiğini öğretmek.',
      curriculumOutcome: 'MAT.6.6.1.b',
      phase: 'konu-anlatimi',
      durationSec: 19,
      transition: 'wipe-up',
      visualDescription:
        'Dört aşamalı araştırma planı akış diyagramında veri ihtiyacı, kaynak seçimi, toplama yöntemi ve analiz adımları sırayla bağlanır.',
      visualElements: [
        { id: 'plan-flow', label: 'Araştırma planı akış şeması', role: 'process' },
      ],
      animations: [
        { id: 'a1', target: 'plan-flow', type: 'draw', startRatio: 0.1, endRatio: 0.9, description: 'Her adım bir öncekinin ardından bağlantı çizgisiyle açılır.' },
      ],
      onScreenTexts: ['Planla → Topla → İncele'],
      narrationSegments: segs(
        { text: 'Doğru araştırma sorusunu belirledikten sonra bir plan hazırlamalıyız.' },
        { text: 'Hangi verilere ihtiyacımız var?' },
        { text: 'Bu verileri nereden elde edeceğiz?' },
        { text: 'Nasıl toplayacağız ve nasıl inceleyeceğiz?' },
        { text: 'Bu soruların cevaplarını önceden belirlemek araştırmayı düzenli ve güvenilir hâle getirir.' }
      ),
    }),

    makeScene({
      id: 'official-data-sources',
      order: 9,
      title: 'Hazır Veriye Ulaşmak',
      subtitle: 'Hazır Veri = Resmî Kaynak',
      learningObjective: 'TÜİK ve MEB gibi resmî kaynaklardan hazır veri elde edilebileceğini öğretmek.',
      curriculumOutcome: 'MAT.6.6.1.b',
      phase: 'bilgi-arama',
      durationSec: 21,
      transition: 'crossfade',
      visualDescription:
        'Resmî veri portalı arayüzünde imleç MEB ve TÜİK istatistik başlıklarını seçer ve Türkiye geneli ortaokul öğrenci sayısı tablosunu görüntüler.',
      visualElements: [
        { id: 'portal-ui', label: 'Resmî istatistik portalı', role: 'tool' },
        { id: 'data-table', label: 'Hazır veri tablosu', role: 'output' },
      ],
      animations: [
        { id: 'a1', target: 'portal-ui', type: 'move', startRatio: 0.15, endRatio: 0.65, description: 'İmleç MEB ve TÜİK kaynaklarını seçer.' },
        { id: 'a2', target: 'data-table', type: 'reveal', startRatio: 0.65, endRatio: 1, description: 'Hazır veri tablosu açılır.' },
      ],
      onScreenTexts: ['Hazır Veri = Resmî Kaynak'],
      narrationSegments: segs(
        { text: 'Bazı araştırmalarda verileri tek tek toplamamız çok zor olabilir.' },
        { text: 'Örneğin Türkiye genelindeki ortaokul öğrenci sayılarını öğrenmek istiyorsak...' },
        { text: 'Millî Eğitim Bakanlığı veya Türkiye İstatistik Kurumu gibi resmî kaynaklardan yararlanabiliriz.' },
        { text: 'Bu kurumların yayımladığı hazır veriler geniş kitleler hakkında bilgi edinmemizi sağlar.' }
      ),
    }),

    makeScene({
      id: 'survey-design',
      order: 10,
      title: 'Güvenilir Anket Soruları',
      subtitle: 'Açık • Anlaşılır • Amaca Uygun',
      learningObjective:
        'Anket sorularının açık, anlaşılır ve hedef kitleye uygun hazırlanmasını öğretmek.',
      curriculumOutcome: 'MAT.6.6.1.b',
      phase: 'uygulamali-karsilastirma',
      durationSec: 20,
      transition: 'slide-left',
      visualDescription:
        'Karmaşık ve uzun bir anket sorusu sadeleştirilerek 6. sınıf öğrencisinin anlayabileceği açık bir soruya dönüşür.',
      visualElements: [
        { id: 'complex-q', label: 'Karmaşık anket sorusu', role: 'input' },
        { id: 'clean-q', label: 'Açık anket sorusu', role: 'output' },
      ],
      animations: [
        { id: 'a1', target: 'complex-q', type: 'transform', startRatio: 0.2, endRatio: 0.75, description: 'Gereksiz ifadeler sadeleşir.' },
        { id: 'a2', target: 'clean-q', type: 'highlight', startRatio: 0.75, endRatio: 1, description: 'Tamamlanmış anket formu görünür.' },
      ],
      onScreenTexts: ['Açık • Anlaşılır • Amaca Uygun'],
      narrationSegments: segs(
        { text: 'Verileri anketle topluyorsak sorularımızı dikkatle hazırlamalıyız.' },
        { text: 'Sorular açık ve anlaşılır olmalı.' },
        { text: 'Araştırmanın amacına uygun hazırlanmalı.' },
        { text: 'Ayrıca sorular, cevaplayacak öğrencilerin yaşına ve eğitim düzeyine uygun olmalıdır.' },
        { text: 'Böylece herkes soruyu doğru anlayabilir.' }
      ),
    }),

    makeScene({
      id: 'biased-survey',
      order: 11,
      title: 'Yönlendirici Soru Hatası',
      subtitle: 'Tarafsız Soru = Daha Güvenilir Veri',
      learningObjective: 'Yönlendirici soruların araştırma güvenilirliğini bozduğunu öğretmek.',
      curriculumOutcome: 'MAT.6.6.1.b',
      phase: 'yanilgi-giderme',
      durationSec: 21,
      transition: 'crossfade',
      visualDescription:
        '"Okulumuzun çok başarılı kantinini beğeniyor musunuz?" sorusundaki yanlı ifade kaldırılıp tarafsız soruya dönüştürülür.',
      visualElements: [
        { id: 'biased-text', label: 'Yönlendirici ifade', role: 'warning' },
        { id: 'neutral-text', label: 'Tarafsız soru', role: 'output' },
      ],
      animations: [
        { id: 'a1', target: 'biased-text', type: 'highlight', startRatio: 0.2, endRatio: 0.55, description: 'Çok başarılı ifadesi vurgulanır.' },
        { id: 'a2', target: 'neutral-text', type: 'transform', startRatio: 0.55, endRatio: 1, description: 'Tarafsız soru ve güvenilirlik göstergesi belirir.' },
      ],
      onScreenTexts: ['Tarafsız Soru = Daha Güvenilir Veri'],
      narrationSegments: segs(
        { text: 'Bir anket sorusu katılımcıyı belirli bir cevaba yönlendirmemelidir.' },
        { text: 'Örneğin, okulumuzun çok başarılı kantinini beğeniyor musunuz sorusu öğrenciyi olumlu cevap vermeye yönlendirebilir.' },
        { text: 'Bunun yerine okul kantinini nasıl değerlendiriyorsunuz diye sormak daha tarafsızdır.' },
        { text: 'Yönlendirici sorular araştırmada yanlılık oluşturur.' }
      ),
    }),

    makeScene({
      id: 'data-privacy',
      order: 12,
      title: 'Verileri Güvenli Toplamak',
      subtitle: 'Gizlilik ve Veri Güvenliği',
      learningObjective:
        'Veri toplarken kişisel verilerin korunması ve gizlilik ilkelerini öğretmek.',
      curriculumOutcome: 'MAT.6.6.1.b',
      phase: 'etik-guvenlik',
      durationSec: 18,
      transition: 'wipe-up',
      visualDescription:
        'Anket formunda yalnızca araştırma için gerekli alanlar korunur; T.C. kimlik, ev adresi gibi özel alanlar kilitlenip kaldırılır.',
      visualElements: [
        { id: 'form-fields', label: 'Anket alanları', role: 'tool' },
        { id: 'privacy-shield', label: 'Gizlilik koruması', role: 'effect' },
      ],
      animations: [
        { id: 'a1', target: 'form-fields', type: 'highlight', startRatio: 0.15, endRatio: 0.55, description: 'Gereksiz özel alanlar belirginleşir ve kaldırılır.' },
        { id: 'a2', target: 'privacy-shield', type: 'reveal', startRatio: 0.55, endRatio: 1, description: 'Gizlilik koruması aktifleşir.' },
      ],
      onScreenTexts: ['Gizlilik ve Veri Güvenliği'],
      narrationSegments: segs(
        { text: 'Anket hazırlarken yalnızca araştırmamız için gerekli bilgileri istemeliyiz.' },
        { text: 'Katılımcıların özel hayatını ilgilendiren bilgileri izinsiz toplamamalıyız.' },
        { text: 'Kişisel verileri korumalı ve gizlilik kurallarına uymalıyız.' },
        { text: 'Güvenilir bir araştırma, katılımcıların haklarına saygı gösterir.' }
      ),
    }),

    makeScene({
      id: 'data-collection-example',
      order: 13,
      title: 'Hangi Yöntemi Seçmeliyiz?',
      subtitle: 'Araştırma Amacı → Veri Toplama Yöntemi',
      learningObjective:
        'Hazır veri ve doğrudan anket yöntemini uygun araştırma durumlarıyla eşleştirmek.',
      curriculumOutcome: 'MAT.6.6.1.b',
      phase: 'karar-verme',
      durationSec: 23,
      transition: 'slide-left',
      visualDescription:
        'İki araştırma durumu iki farklı rotayla eşleşir: Türkiye öğrenci sayıları MEB/TÜİK hazır verisine, okul beslenme alışkanlıkları tarafsız ankete yönlenir.',
      visualElements: [
        { id: 'route-official', label: 'Hazır veri rotası', role: 'process' },
        { id: 'route-survey', label: 'Anket rotası', role: 'process' },
      ],
      animations: [
        { id: 'a1', target: 'route-official', type: 'draw', startRatio: 0.15, endRatio: 0.55, description: 'İlk araştırma resmî kaynağa bağlanır.' },
        { id: 'a2', target: 'route-survey', type: 'draw', startRatio: 0.55, endRatio: 1, description: 'İkinci araştırma ankete bağlanır.' },
      ],
      onScreenTexts: ['Araştırma Amacı → Veri Toplama Yöntemi'],
      narrationSegments: segs(
        { text: 'Bir araştırmacı iki farklı bilgiye ulaşmak istiyor.' },
        { text: 'İlk olarak Türkiye genelindeki ortaokul öğrenci sayılarını öğrenmek istiyor.' },
        { text: 'Bunun için Millî Eğitim Bakanlığı veya TÜİK gibi resmî kaynaklardaki hazır verileri kullanabilir.' },
        { text: 'İkinci olarak kendi okulundaki öğrencilerin beslenme alışkanlıklarını öğrenmek istiyor.' },
        { text: 'Bunun için öğrencilere tarafsız bir anket uygulayabilir.' },
        { text: 'Yani veri toplama yöntemi araştırmanın amacına göre seçilmelidir.' }
      ),
    }),

    makeScene({
      id: 'canteen-research',
      order: 14,
      title: 'Kantinde En Çok Ne Satılıyor?',
      subtitle: 'Anket veya Satış Kayıtları',
      learningObjective:
        'Yerel bir araştırmada anket veya satış kayıtlarıyla veri toplanabileceğini kavratmak.',
      curriculumOutcome: 'MAT.6.6.1.b',
      phase: 'uygulama',
      durationSec: 21,
      transition: 'crossfade',
      visualDescription:
        'Okul kantini içecek panelinde genel Türkiye verisi elenir; yerel okul anketi ve kantin satış kayıtları canlı olarak veri tablosuna aktarılır.',
      visualElements: [
        { id: 'canteen-drinks', label: 'Kantin içecekleri', role: 'hero' },
        { id: 'canteen-methods', label: 'Anket ve satış kayıtları', role: 'tool' },
      ],
      animations: [
        { id: 'a1', target: 'canteen-drinks', type: 'reveal', startRatio: 0.1, endRatio: 0.45, description: 'Kantin içecekleri ve okul kapsamı odaklanır.' },
        { id: 'a2', target: 'canteen-methods', type: 'move', startRatio: 0.45, endRatio: 1, description: 'Anket cevapları ve satış kayıtları tabloya akar.' },
      ],
      onScreenTexts: ['Anket veya Satış Kayıtları'],
      narrationSegments: segs(
        { text: 'Bir okul kantininde en çok satılan içecekleri öğrenmek istediğimizi düşünelim.' },
        { text: 'Bu bilgiye ulaşmak için Türkiye genelindeki hazır verilere bakmak yeterli değildir.' },
        { text: 'Çünkü araştırmamız belirli bir okula aittir.' },
        { text: 'Öğrencilere anket yapabilir veya kantinin satış kayıtlarını inceleyebiliriz.' },
        { text: 'Böylece araştırma sorumuza uygun veri elde ederiz.' }
      ),
    }),

    // =========================================================
    // BÖLÜM C – KÖK-YAPRAK GÖSTERİMİ
    // =========================================================
    makeScene({
      id: 'stem-leaf-introduction',
      order: 15,
      title: 'Sayıları Kök ve Yapraklarına Ayır',
      subtitle: '24 → 2 | 4',
      learningObjective:
        'Kök-yaprak gösteriminin sayısal verileri basamak değerlerine göre düzenlediğini öğretmek.',
      curriculumOutcome: 'MAT.6.6.1.c',
      phase: 'veri-duzenleme',
      durationSec: 19,
      transition: 'slide-left',
      visualDescription:
        '24 sayısı fiziksel olarak 2 (onlar basamağı = kök) ve 4 (birler basamağı = yaprak) parçalarına ayrılarak düşey çizginin iki yanına yerleşir.',
      visualElements: [
        { id: 'number-24', label: '24 sayısı', role: 'hero' },
        { id: 'stem-leaf-line', label: 'Kök | Yaprak ayrımı', role: 'diagram' },
      ],
      animations: [
        { id: 'a1', target: 'number-24', type: 'transform', startRatio: 0.2, endRatio: 0.75, description: '2 sola (kök), 4 sağa (yaprak) taşınır.' },
      ],
      onScreenTexts: ['24 → 2 | 4'],
      narrationSegments: segs(
        { text: 'Sayısal verileri düzenli bir biçimde incelemek için kök-yaprak gösteriminden yararlanabiliriz.' },
        { text: 'Bu yöntemde sayıları basamaklarına ayırırız.' },
        { text: 'İki basamaklı sayılarda onlar basamağı kök, birler basamağı ise yaprak olur.' },
        { text: 'Böylece sayıların kendisini kaybetmeden verileri düzenleyebiliriz.' }
      ),
    }),

    makeScene({
      id: 'stem-leaf-construction',
      order: 16,
      title: 'Kök-Yaprak Tablosu Oluşturma',
      subtitle: 'Her Veri Korunur',
      learningObjective: 'Verileri sıralayarak kök-yaprak tablosuna yerleştirmeyi öğretmek.',
      curriculumOutcome: 'MAT.6.6.1.c',
      phase: 'veri-duzenleme',
      durationSec: 25,
      transition: 'wipe-up',
      visualDescription:
        '8, 12, 15, 15, 23 sayıları küçükten büyüğe sıralanır ve her biri kök-yaprak tablosundaki ilgili satıra (0|8, 1|2 5 5, 2|3) taşınır.',
      visualElements: [
        { id: 'raw-numbers', label: '8, 12, 15, 15, 23 sayıları', role: 'input' },
        { id: 'stem-leaf-table', label: 'Kök-yaprak tablosu', role: 'output' },
      ],
      animations: [
        { id: 'a1', target: 'raw-numbers', type: 'move', startRatio: 0.1, endRatio: 0.9, description: 'Her sayı sırasıyla tabloya yerleşir.' },
      ],
      onScreenTexts: ['Her Veri Korunur'],
      narrationSegments: segs(
        { text: 'Şimdi beş sayılık bir veri grubunu kök-yaprak gösterimine dönüştürelim.' },
        { text: 'Önce sayıları küçükten büyüğe sıralayalım.' },
        { text: 'Sekiz tek basamaklı olduğu için kökü sıfır, yaprağı sekiz olur.' },
        { text: 'On iki sayısında kök bir, yaprak ikidir.' },
        { text: 'On beş sayısında kök bir, yaprak beştir.' },
        { text: 'Aynı sayı iki kez bulunduğu için beş yaprağını iki kez yazarız.' },
        { text: 'Yirmi üç sayısında ise kök iki, yaprak üçtür.' }
      ),
    }),

    makeScene({
      id: 'stem-leaf-special-cases',
      order: 17,
      title: 'Sıfır Kökü ve Tekrarlanan Sayılar',
      subtitle: 'Tek Basamaklı Veri → 0 Kökü',
      learningObjective:
        'Tek basamaklı verilerin ve aynı değere sahip verilerin nasıl gösterildiğini öğretmek.',
      curriculumOutcome: 'MAT.6.6.1.c',
      phase: 'derinlestirme',
      durationSec: 20,
      transition: 'crossfade',
      visualDescription:
        '8 sayısının 0 köküne yerleşmesi ve iki adet 15 için iki adet 5 yaprağının yan yana eklenmesi yakınlaştırılarak gösterilir.',
      visualElements: [
        { id: 'zero-stem', label: '0 kökü ve 8 yaprağı', role: 'detail' },
        { id: 'repeated-leaf', label: 'Tekrarlanan 5 yaprakları', role: 'detail' },
      ],
      animations: [
        { id: 'a1', target: 'zero-stem', type: 'highlight', startRatio: 0.15, endRatio: 0.55, description: '0 kökü ve 8 yaprağı vurgulanır.' },
        { id: 'a2', target: 'repeated-leaf', type: 'reveal', startRatio: 0.55, endRatio: 1, description: 'İki adet 5 yaprağı belirir.' },
      ],
      onScreenTexts: ['Tek Basamaklı Veri → 0 Kökü'],
      narrationSegments: segs(
        { text: 'Kök-yaprak gösteriminde tek basamaklı sayıları da gösterebiliriz.' },
        { text: 'Bunun için kök kısmına sıfır yazarız.' },
        { text: 'Örneğin sekiz sayısı sıfır kökünün yaprağı olur.' },
        { text: 'Bir veri grubunda aynı sayı birkaç kez bulunuyorsa yaprağını tekrar sayısı kadar yazarız.' },
        { text: 'Böylece hiçbir veriyi kaybetmeyiz.' }
      ),
    }),

    makeScene({
      id: 'stem-leaf-practice',
      order: 18,
      title: 'Sıra Sende',
      subtitle: 'Kökleri Bul, Yaprakları Sırala',
      learningObjective:
        'Öğrencinin verilen sayıları bağımsız biçimde kök ve yapraklara ayırmasını sağlamak.',
      curriculumOutcome: 'MAT.6.6.1.c',
      phase: 'pekiştirme',
      durationSec: 22,
      transition: 'slide-left',
      visualDescription:
        '8, 12, 15, 15, 23 sayıları üstte, boş kök-yaprak tablosu ortada. Düşünme süresi bittikten sonra sayılar tabloya yerleşir.',
      visualElements: [
        { id: 'practice-numbers', label: 'Verilen 5 sayı', role: 'input' },
        { id: 'practice-table', label: 'Kök-yaprak tablosu', role: 'output' },
      ],
      animations: [
        { id: 'a1', target: 'practice-table', type: 'reveal', startRatio: 0.72, endRatio: 1, description: 'Düşünme süresi sonrası sayılar yerleşir.' },
      ],
      onScreenTexts: ['Kökleri Bul, Yaprakları Sırala'],
      narrationSegments: segs(
        { text: 'Şimdi sıra sende.' },
        { text: 'Sekiz, on iki, on beş, on beş ve yirmi üç sayılarını zihninde kök ve yapraklarına ayır.', pauseAfterSec: 4 },
        { text: 'Hangi sayılar aynı kökte bulunacak?', pauseAfterSec: 3 },
        { text: 'Düşünmek için biraz bekleyelim.' },
        { text: 'Doğru cevap: bir kökünde on iki, on beş ve on beş birlikte yer alır; sıfır kökünde sekiz, iki kökünde yirmi üç bulunur.' }
      ),
    }),

    // =========================================================
    // BÖLÜM D – VERİLERİ ÖZETLEME VE ANALİZ
    // =========================================================
    makeScene({
      id: 'arithmetic-mean',
      order: 19,
      title: 'Aritmetik Ortalama',
      subtitle: 'Aritmetik Ortalama = Toplam ÷ Veri Sayısı',
      learningObjective:
        'Aritmetik ortalamanın toplamın veri sayısına bölünmesiyle hesaplandığını öğretmek.',
      curriculumOutcome: 'MAT.6.6.1.ç',
      phase: 'konu-anlatimi',
      durationSec: 21,
      transition: 'wipe-up',
      visualDescription:
        '6, 8, 10, 12 değerleri birleşerek 36 toplamını oluşturur; ardından 4 eşit parçaya bölünerek her birinin 9 olduğu gösterilir.',
      visualElements: [
        { id: 'mean-blocks', label: '6, 8, 10, 12 blokları', role: 'input' },
        { id: 'mean-result', label: '36 ÷ 4 = 9', role: 'output' },
      ],
      animations: [
        { id: 'a1', target: 'mean-blocks', type: 'transform', startRatio: 0.2, endRatio: 0.75, description: 'Bloklar birleşip 4 eşit sütuna dengelenir.' },
      ],
      onScreenTexts: ['Aritmetik Ortalama = Toplam ÷ Veri Sayısı'],
      narrationSegments: segs(
        { text: 'Aritmetik ortalama, bir veri grubundaki sayıların toplamının veri sayısına bölünmesiyle bulunur.' },
        { text: 'Örneğin altı, sekiz, on ve on iki sayılarının toplamı otuz altıdır.' },
        { text: 'Bu grupta dört veri bulunduğuna göre otuz altıyı dörde böleriz.' },
        { text: 'Sonuç dokuzdur.' },
        { text: 'Bu veri grubunun aritmetik ortalaması dokuzdur.' }
      ),
    }),

    makeScene({
      id: 'mean-not-in-data',
      order: 20,
      title: 'Ortalama Her Zaman Bir Veri Değildir',
      subtitle: '255 ÷ 15 = 17',
      learningObjective:
        'Aritmetik ortalamanın veri grubunda yer almak zorunda olmadığını öğretmek.',
      curriculumOutcome: 'MAT.6.6.1.ç',
      phase: 'yanilgi-giderme',
      durationSec: 19,
      transition: 'crossfade',
      visualDescription:
        'Toplamı 255 olan 15 verinin 255 ÷ 15 = 17 işlemi animasyonla çözülür ve 17 sayısı mevcut veri noktalarının dışında ayrı çizgide gösterilir.',
      visualElements: [
        { id: 'division-step', label: '255 ÷ 15 = 17 işlemi', role: 'process' },
        { id: 'mean-line', label: '17 ortalama çizgisi', role: 'visualization' },
      ],
      animations: [
        { id: 'a1', target: 'division-step', type: 'reveal', startRatio: 0.25, endRatio: 0.75, description: 'Bölme işlemi adım adım tamamlanır.' },
      ],
      onScreenTexts: ['255 ÷ 15 = 17'],
      narrationSegments: segs(
        { text: 'Bir veri grubunun aritmetik ortalaması her zaman o gruptaki sayılardan biri olmak zorunda değildir.' },
        { text: 'Örneğin toplamı iki yüz elli beş olan on beş verinin ortalamasını bulalım.' },
        { text: 'İki yüz elli beşi on beşe böldüğümüzde on yedi elde ederiz.' },
        { text: 'On yedi, veri grubunda bulunmasa bile bu grubun aritmetik ortalamasıdır.' }
      ),
    }),

    makeScene({
      id: 'median',
      order: 21,
      title: 'Ortanca Değer',
      subtitle: 'Ortanca = Sıralı Dizinin Ortası',
      learningObjective: 'Sıralı veri grubunun ortasındaki değeri bulmayı öğretmek.',
      curriculumOutcome: 'MAT.6.6.1.ç',
      phase: 'konu-anlatimi',
      durationSec: 18,
      transition: 'slide-left',
      visualDescription:
        '10, 12, 12, 14, 15, 20, 52 sayıları küçükten büyüğe sıralanır; iki uçtan eşleşerek elenir ve ortadaki 4. sayı olan 14 vurgulanır.',
      visualElements: [
        { id: 'median-row', label: '7 sayılık sıralı dizi', role: 'visualization' },
      ],
      animations: [
        { id: 'a1', target: 'median-row', type: 'transform', startRatio: 0.15, endRatio: 0.85, description: 'Sayılar sıralanır ve ortadaki 14 kalır.' },
      ],
      onScreenTexts: ['Ortanca = Sıralı Dizinin Ortası'],
      narrationSegments: segs(
        { text: 'Ortanca değeri bulmak için önce verileri küçükten büyüğe sıralarız.' },
        { text: 'Yedi sayıdan oluşan bu grupta tam ortadaki sayı dördüncü sayıdır.' },
        { text: 'Dördüncü sayı on dört olduğuna göre veri grubunun ortancası on dörttür.' }
      ),
    }),

    makeScene({
      id: 'even-median',
      order: 22,
      title: 'İki Ortadaki Sayının Ortalaması',
      subtitle: '(6 + 8) ÷ 2 = 7',
      learningObjective:
        'Çift sayıda veride ortancanın ortadaki iki değerin aritmetik ortalaması olduğunu öğretmek.',
      curriculumOutcome: 'MAT.6.6.1.ç',
      phase: 'konu-anlatimi',
      durationSec: 21,
      transition: 'wipe-up',
      visualDescription:
        '4, 6, 8, 10 dizisinden ortadaki 6 ve 8 merkeze alınır; 6 + 8 = 14 ve 14 ÷ 2 = 7 adımlarıyla ortanca 7 bulunur.',
      visualElements: [
        { id: 'even-row', label: '4, 6, 8, 10 dizisi', role: 'input' },
        { id: 'even-calc', label: '(6 + 8) ÷ 2 = 7', role: 'output' },
      ],
      animations: [
        { id: 'a1', target: 'even-calc', type: 'transform', startRatio: 0.25, endRatio: 0.9, description: '6 ve 8 toplanıp ikiye bölünür.' },
      ],
      onScreenTexts: ['(6 + 8) ÷ 2 = 7'],
      narrationSegments: segs(
        { text: 'Veri sayısı çift olduğunda tek bir orta sayı bulunmaz.' },
        { text: 'Örneğin dört, altı, sekiz ve on sayılarından oluşan gruba bakalım.' },
        { text: 'Ortadaki iki sayı altı ve sekizdir.' },
        { text: 'Bu iki sayının aritmetik ortalamasını alırız.' },
        { text: 'Altı artı sekiz, on dört eder.' },
        { text: 'On dördü ikiye böldüğümüzde yedi buluruz.' },
        { text: 'Bu nedenle ortanca yedidir.' }
      ),
    }),

    makeScene({
      id: 'range',
      order: 23,
      title: 'Açıklık Nedir?',
      subtitle: 'Açıklık = En Büyük − En Küçük',
      learningObjective: 'En büyük ve en küçük veri arasındaki farkı öğretmek.',
      curriculumOutcome: 'MAT.6.6.1.ç',
      phase: 'konu-anlatimi',
      durationSec: 19,
      transition: 'crossfade',
      visualDescription:
        'Sayı doğrusunda 10, 12, 12, 14, 15, 20, 52 noktaları dizilir; en küçük 10 ile en büyük 52 arasında ölçüm çizgisi uzayıp 52 - 10 = 42 sonucunu gösterir.',
      visualElements: [
        { id: 'number-line', label: 'Sayı doğrusu', role: 'visualization' },
        { id: 'range-span', label: '52 - 10 = 42 ölçümü', role: 'output' },
      ],
      animations: [
        { id: 'a1', target: 'range-span', type: 'draw', startRatio: 0.25, endRatio: 0.9, description: 'Ölçüm çizgisi 10 ile 52 arasında uzar.' },
      ],
      onScreenTexts: ['Açıklık = En Büyük − En Küçük'],
      narrationSegments: segs(
        { text: 'Bir veri grubunun ne kadar yayıldığını anlamak için açıklığa bakabiliriz.' },
        { text: 'Açıklık, en büyük değer ile en küçük değer arasındaki farktır.' },
        { text: 'Bu veri grubunda en küçük sayı on, en büyük sayı elli ikidir.' },
        { text: 'Elli ikiden onu çıkardığımızda kırk iki buluruz.' },
        { text: 'Veri grubunun açıklığı kırk ikidir.' }
      ),
    }),

    makeScene({
      id: 'mode',
      order: 24,
      title: 'En Çok Tekrarlanan Değer',
      subtitle: 'Tepe Değer = En Yüksek Frekans',
      learningObjective: 'Tepe değerin frekansı en yüksek olan eleman olduğunu öğretmek.',
      curriculumOutcome: 'MAT.6.6.1.ç',
      phase: 'konu-anlatimi',
      durationSec: 21,
      transition: 'slide-left',
      visualDescription:
        '10, 12, 12, 14, 15, 20, 52 değerleri nokta grafiği gibi üst üste yığılır; iki kez görülen 12 zirve yapar. Eşit frekans ve çoklu tepe değer örnekleri de gösterilir.',
      visualElements: [
        { id: 'dot-plot', label: 'Frekans yığını', role: 'visualization' },
      ],
      animations: [
        { id: 'a1', target: 'dot-plot', type: 'draw', startRatio: 0.15, endRatio: 0.9, description: '12 değeri 2 kat yüksekliğe çıkar.' },
      ],
      onScreenTexts: ['Tepe Değer = En Yüksek Frekans'],
      narrationSegments: segs(
        { text: 'Bir veri grubunda en çok tekrar eden değere tepe değer denir.' },
        { text: 'Örneğimizde on iki sayısı iki kez bulunurken diğer sayılar birer kez bulunuyor.' },
        { text: 'Bu nedenle tepe değer on ikidir.' },
        { text: 'Ancak bütün değerlerin tekrar sayısı aynıysa tepe değer bulunmaz.' },
        { text: 'Birden fazla değer en yüksek tekrar sayısına sahipse birden fazla tepe değer olabilir.' }
      ),
    }),

    makeScene({
      id: 'statistical-measure-selection',
      order: 25,
      title: 'Doğru Ölçüyü Seç',
      subtitle: 'Dağılımı İncele, Ölçüyü Seç',
      learningObjective:
        'Veri dağılımına göre ortalama, ortanca ve tepe değer seçimini öğretmek.',
      curriculumOutcome: 'MAT.6.6.1.ç',
      phase: 'karar-verme',
      durationSec: 22,
      transition: 'wipe-up',
      visualDescription:
        'Üç farklı veri dağılımı sırayla canlanır: dengeli dağılımda ortalama, uç değerli dağılımda ortanca, sık tekrarlı dağılımda tepe değer vurgulanır.',
      visualElements: [
        { id: 'distribution-switcher', label: 'Üç dağılım grafiği', role: 'visualization' },
      ],
      animations: [
        { id: 'a1', target: 'distribution-switcher', type: 'compare', startRatio: 0.15, endRatio: 0.92, description: 'Grafik dağılımları ve temsil çizgileri değişir.' },
      ],
      onScreenTexts: ['Dağılımı İncele, Ölçüyü Seç'],
      narrationSegments: segs(
        { text: 'Her veri grubunu aynı ölçüyle değerlendirmek doğru değildir.' },
        { text: 'Veriler dengeli dağılıyorsa aritmetik ortalama uygun bir temsil aracıdır.' },
        { text: 'Çok küçük veya çok büyük uç değerler varsa ortanca daha güvenilir olabilir.' },
        { text: 'En çok tercih edilen veya en sık tekrarlanan değeri öğrenmek istiyorsak tepe değere bakarız.' },
        { text: 'Yani önce verilerin dağılımını inceler, sonra uygun ölçüyü seçeriz.' }
      ),
    }),

    makeScene({
      id: 'mean-median-outlier',
      order: 26,
      title: 'Uç Değerlerin Etkisi',
      subtitle: 'Uç Değer → Ortalama Daha Çok Etkilenir',
      learningObjective:
        'Uç değerlerin aritmetik ortalamayı etkilediğini ve ortancanın daha güvenilir olabileceğini öğretmek.',
      curriculumOutcome: 'MAT.6.6.1.ç',
      phase: 'karsilastirma',
      durationSec: 21,
      transition: 'crossfade',
      visualDescription:
        '80 civarı 9 not ve 1 adet 10 notu sayı doğrusunda gösterilir; 10 uç değeri eklendiğinde ortalama çizgisi aşağı kayarken ortanca çizgisi 80 civarında sabit kalır.',
      visualElements: [
        { id: 'outlier-plot', label: 'Not dağılımı ve ortalama/ortanca çizgileri', role: 'visualization' },
      ],
      animations: [
        { id: 'a1', target: 'outlier-plot', type: 'move', startRatio: 0.2, endRatio: 0.9, description: '10 puanı eklenince ortalama çizgisi sola kayar.' },
      ],
      onScreenTexts: ['Uç Değer → Ortalama Daha Çok Etkilenir'],
      narrationSegments: segs(
        { text: 'Bir sınıfta dokuz öğrencinin seksen civarında not aldığını...' },
        { text: 'Bir öğrencinin ise on aldığını düşünelim.' },
        { text: 'Bu çok düşük not, bütün sınıfın aritmetik ortalamasını aşağı çeker.' },
        { text: 'Böyle bir durumda sınıfın genel başarısını değerlendirmek için ortanca daha güvenilir olabilir.' },
        { text: 'Çünkü ortanca uç değerlerden aritmetik ortalama kadar etkilenmez.' }
      ),
    }),

    // =========================================================
    // BÖLÜM E – İSTATİSTİKSEL SONUÇLARI DEĞERLENDİRME
    // =========================================================
    makeScene({
      id: 'product-claim',
      order: 27,
      title: 'Gerçekten Tamamen Doğal mı?',
      subtitle: '6 / 25 = 24 / 100 = %24',
      learningObjective: 'Sayısal oranlarla iddiaları denetlemek.',
      curriculumOutcome: 'MAT.6.6.2.a',
      phase: 'dogrulama',
      durationSec: 23,
      transition: 'slide-left',
      visualDescription:
        '"Tamamen Doğal" etiketli 25 üründen yalnızca 6 tanesi doğal bileşenli olarak ayrılır; 6/25 kesri 4 ile genişletilerek 24/100 = %24 bulunur.',
      visualElements: [
        { id: 'product-grid', label: '25 ürün ızgarası', role: 'hero' },
        { id: 'fraction-convert', label: '6/25 = 24/100 = %24', role: 'output' },
      ],
      animations: [
        { id: 'a1', target: 'product-grid', type: 'highlight', startRatio: 0.15, endRatio: 0.5, description: '25 üründen 6 tanesi ayrılır.' },
        { id: 'a2', target: 'fraction-convert', type: 'transform', startRatio: 0.5, endRatio: 1, description: '6/25 kesri %24 oranına dönüşür.' },
      ],
      onScreenTexts: ['6 / 25 = 24 / 100 = %24'],
      narrationSegments: segs(
        { text: 'Bir ürünün ambalajında tamamen doğal olduğu yazıyor.' },
        { text: 'Ancak yirmi beş ürünü incelediğimizde yalnızca altısının doğal olduğunu görüyoruz.' },
        { text: 'Altıyı yirmi beşe böleriz.' },
        { text: 'Kesri yüzdeye çevirmek için pay ve paydayı dörder çarparız.' },
        { text: 'Sonuç yüzde yirmi dörttür.' },
        { text: 'Yani ürünlerin yalnızca yüzde yirmi dördü doğaldır.' },
        { text: 'Tamamen doğal iddiası doğru değildir.' }
      ),
    }),

    makeScene({
      id: 'misleading-bar-chart',
      order: 28,
      title: 'Grafik Bizi Yanıltabilir',
      subtitle: "Düşey Eksen 0'dan Başlamalı",
      learningObjective:
        'Sıfırdan başlamayan ve eşit ölçeklendirilmemiş eksenlerin yanıltıcı olduğunu öğretmek.',
      curriculumOutcome: 'MAT.6.6.2.b',
      phase: 'yanilgi-giderme',
      durationSec: 21,
      transition: 'crossfade',
      visualDescription:
        'Aynı iki veri (82 ve 88) önce 0’dan başlayan doğru eksende, ardından 80’den başlayan yanıltıcı eksende karşılaştırılarak sütun farkının nasıl abartıldığı gösterilir.',
      visualElements: [
        { id: 'bar-chart-compare', label: 'Doğru ve yanıltıcı sütun grafiği', role: 'comparison' },
      ],
      animations: [
        { id: 'a1', target: 'bar-chart-compare', type: 'compare', startRatio: 0.15, endRatio: 0.9, description: 'Eksen başlangıcı 0 ile 80 arasında karşılaştırılır.' },
      ],
      onScreenTexts: ["Düşey Eksen 0'dan Başlamalı"],
      narrationSegments: segs(
        { text: 'Sütun grafiklerini incelerken düşey eksene dikkat etmeliyiz.' },
        { text: 'Düşey eksen sıfırdan başlamazsa küçük farklar olduğundan çok büyük görünebilir.' },
        { text: 'Ayrıca eksen aralıkları eşit olmalıdır.' },
        { text: 'Aksi hâlde sütunların uzunlukları veriler arasındaki farkı yanlış yansıtır.' },
        { text: 'Bu nedenle bir grafiği yorumlamadan önce eksenleri mutlaka kontrol etmeliyiz.' }
      ),
    }),

    makeScene({
      id: 'pie-chart-validation',
      order: 29,
      title: 'Daire Grafiğini Kontrol Et',
      subtitle: '%100 = 360°',
      learningObjective:
        'Daire grafiğinde yüzdelerin %100, merkez açıların 360 derece olması gerektiğini öğretmek.',
      curriculumOutcome: 'MAT.6.6.2.b',
      phase: 'dogrulama',
      durationSec: 21,
      transition: 'wipe-up',
      visualDescription:
        'Daire grafiğindeki 3 dilimin yüzdeleri (%50 + %30 + %20 = %100) ve merkez açıları (180° + 108° + 72° = 360°) animasyonla toplanıp doğrulanır.',
      visualElements: [
        { id: 'pie-chart', label: 'Daire grafiği dilimleri', role: 'visualization' },
      ],
      animations: [
        { id: 'a1', target: 'pie-chart', type: 'draw', startRatio: 0.15, endRatio: 0.9, description: 'Dilimler açılarak 360 dereceyi tamamlar.' },
      ],
      onScreenTexts: ['%100 = 360°'],
      narrationSegments: segs(
        { text: 'Daire grafiklerinde bütün dilimlerin yüzdeleri toplamı yüzde yüz olmalıdır.' },
        { text: 'Çünkü dairenin tamamı bütün verileri temsil eder.' },
        { text: 'Merkez açıların toplamı da üç yüz altmış derecedir.' },
        { text: 'Eğer yüzdeler veya açılar bu toplamları vermiyorsa grafikte bir hata vardır.' },
        { text: 'Bu nedenle daire grafiğini kontrol ederken hem yüzdeleri hem de merkez açıları incelemeliyiz.' }
      ),
    }),

    makeScene({
      id: 'final-summary',
      order: 30,
      title: 'Neler Öğrendik?',
      subtitle: 'Veriyi Topla → Düzenle → Analiz Et → Yorumla',
      learningObjective:
        'Öğrenilen temel kavramları birbirine bağlamak ve araştırma sürecini bütün olarak hatırlatmak.',
      curriculumOutcome: 'MAT.6.6.1 & MAT.6.6.2',
      phase: 'butuncul-ozet',
      durationSec: 22,
      transition: 'slide-left',
      visualDescription:
        'İstatistiksel araştırma sürecinin 5 halkası (Veri Türleri, Araştırma Sorusu, Kök-Yaprak, İstatistiksel Ölçüler, Grafik Denetimi) zaman çizgisi üzerinde sırayla açılır.',
      visualElements: [
        { id: 'summary-timeline', label: '5 aşamalı süreç çizgisi', role: 'process' },
      ],
      animations: [
        { id: 'a1', target: 'summary-timeline', type: 'draw', startRatio: 0.1, endRatio: 0.95, description: 'Öğrenme adımları sırayla aydınlanır.' },
      ],
      onScreenTexts: ['Veriyi Topla → Düzenle → Analiz Et → Yorumla'],
      narrationSegments: segs(
        { text: 'Bu derste önce kategorik ve nicel verileri öğrendik.' },
        { text: 'Araştırma sorusu oluşturmayı, uygun verileri toplamayı ve kök-yaprak gösterimiyle düzenlemeyi inceledik.' },
        { text: 'Ardından aritmetik ortalama, ortanca, tepe değer ve açıklık hesapladık.' },
        { text: 'Son olarak grafiklerdeki hataları ve yanlı yorumları değerlendirdik.' },
        { text: 'Unutma, doğru sonuca ulaşmak için önce doğru veriyi toplamalı, sonra uygun matematiksel yöntemi seçmeliyiz.' }
      ),
    }),

    // =========================================================
    // BÖLÜM F – ÇÖZÜMLÜ KONTROL SORULARI VE KAPANIŞ
    // =========================================================
    makeScene({
      id: 'quiz-data-type',
      order: 31,
      title: 'Kontrol 1: Veri Türü',
      subtitle: 'Düşün ve Cevapla',
      learningObjective: 'Okunan sayfa sayısının nicel (kesikli) veri olduğunu pekiştirmek.',
      curriculumOutcome: 'MAT.6.6.1.a',
      phase: 'degerlendirme',
      durationSec: 15,
      transition: 'crossfade',
      visualDescription:
        'Soru kartında "Öğrencilerin bir haftada okudukları sayfa sayısı hangi veri türüdür?" sorusu ve 3 saniyelik düşünme sayacı; süre sonunda nicel kesikli veri çözümü açılır.',
      visualElements: [
        { id: 'quiz1-card', label: 'Soru ve cevap alanı', role: 'hero' },
      ],
      animations: [
        { id: 'a1', target: 'quiz1-card', type: 'reveal', startRatio: 0.55, endRatio: 1, description: '3 sn düşünme sonrası çözüm açılır.' },
      ],
      onScreenTexts: ['Nicel (Kesikli) Veri'],
      narrationSegments: segs(
        { text: 'Öğrencilerin bir haftada okudukları sayfa sayısı hangi veri türüdür?', pauseAfterSec: 3 },
        { text: 'Doğru cevap: Nicel kesikli veri. Sayfa sayısı sayılarak elde edilir ve sayısal değer taşır. Bu nedenle nicel kesikli veridir.' }
      ),
    }),

    makeScene({
      id: 'quiz-research-question',
      order: 32,
      title: 'Kontrol 2: Araştırma Sorusu',
      subtitle: 'Düşün ve Cevapla',
      learningObjective: 'Değişebilir cevaplı sorunun istatistiksel araştırma sorusu olduğunu pekiştirmek.',
      curriculumOutcome: 'MAT.6.6.1.a',
      phase: 'degerlendirme',
      durationSec: 16,
      transition: 'crossfade',
      visualDescription:
        '"Bir sınıftaki öğrencilerin en sevdiği ders hangisidir?" sorusu ve 3 sn düşünme süresi; ardından farklı ders tercihleri kategorik gruplara ayrılır.',
      visualElements: [
        { id: 'quiz2-card', label: 'Araştırma sorusu kontrolü', role: 'hero' },
      ],
      animations: [
        { id: 'a1', target: 'quiz2-card', type: 'reveal', startRatio: 0.55, endRatio: 1, description: 'Düşünme sonrası kategorik gruplar açılır.' },
      ],
      onScreenTexts: ['Evet · Kategorik Veri'],
      narrationSegments: segs(
        { text: 'Bir sınıftaki öğrencilerin en sevdiği ders hangisidir? Bu istatistiksel araştırma sorusu mudur?', pauseAfterSec: 3 },
        { text: 'Doğru cevap: Evet. Çünkü öğrencilerin cevapları farklı olabilir. Ayrıca elde edilen veriler kategorik veri türündedir.' }
      ),
    }),

    makeScene({
      id: 'quiz-stem-leaf',
      order: 33,
      title: 'Kontrol 3: Kök-Yaprak Gösterimi',
      subtitle: 'Düşün ve Cevapla',
      learningObjective: '12, 15, 15, 23 sayılarının kök-yaprak gösterimini uygulamak.',
      curriculumOutcome: 'MAT.6.6.1.c',
      phase: 'degerlendirme',
      durationSec: 21,
      transition: 'slide-left',
      visualDescription:
        '12, 15, 15 ve 23 sayıları için 4 sn düşünme süresi; ardından sayılar 1 | 2 5 5 ve 2 | 3 satırlarına yerleşir.',
      visualElements: [
        { id: 'quiz3-table', label: 'Kök-yaprak çözüm tablosu', role: 'output' },
      ],
      animations: [
        { id: 'a1', target: 'quiz3-table', type: 'move', startRatio: 0.45, endRatio: 1, description: 'Düşünme sonrası sayılar tabloya yerleşir.' },
      ],
      onScreenTexts: ['1 | 2 5 5', '2 | 3'],
      narrationSegments: segs(
        { text: 'On iki, on beş, on beş ve yirmi üç sayılarının kök-yaprak gösterimi nasıldır?', pauseAfterSec: 4 },
        { text: 'Doğru cevap: On iki sayısında kök bir, yaprak ikidir. On beş sayısında kök bir, yaprak beştir. On beş iki kez bulunduğu için iki tane beş yaprağı yazarız. Yirmi üç sayısında ise kök iki, yaprak üçtür.' }
      ),
    }),

    makeScene({
      id: 'quiz-mean',
      order: 34,
      title: 'Kontrol 4: Aritmetik Ortalama',
      subtitle: 'Düşün ve Cevapla',
      learningObjective: '4, 6 ve 8 sayılarının aritmetik ortalamasını hesaplamak.',
      curriculumOutcome: 'MAT.6.6.1.ç',
      phase: 'degerlendirme',
      durationSec: 17,
      transition: 'crossfade',
      visualDescription:
        '4, 6, 8 sayıları ve 3 sn düşünme sayacı; ardından 4 + 6 + 8 = 18 ve 18 ÷ 3 = 6 işlemi canlanır.',
      visualElements: [
        { id: 'quiz4-calc', label: '4 + 6 + 8 = 18, 18 ÷ 3 = 6', role: 'output' },
      ],
      animations: [
        { id: 'a1', target: 'quiz4-calc', type: 'reveal', startRatio: 0.45, endRatio: 1, description: 'Toplama ve bölme adımları açılır.' },
      ],
      onScreenTexts: ['18 ÷ 3 = 6'],
      narrationSegments: segs(
        { text: 'Dört, altı ve sekiz sayılarının aritmetik ortalaması kaçtır?', pauseAfterSec: 3 },
        { text: 'Doğru cevap: Altı. Önce sayıları toplarız. Dört artı altı artı sekiz, on sekiz eder. Üç veri bulunduğu için on sekizi üçe böleriz. Sonuç altıdır.' }
      ),
    }),

    makeScene({
      id: 'quiz-median-mode',
      order: 35,
      title: 'Kontrol 5: Ortanca ve Tepe Değer',
      subtitle: 'Düşün ve Cevapla',
      learningObjective: '5, 7, 7, 9, 12 dizisinde ortanca ve tepe değeri bulmak.',
      curriculumOutcome: 'MAT.6.6.1.ç',
      phase: 'degerlendirme',
      durationSec: 19,
      transition: 'wipe-up',
      visualDescription:
        '5, 7, 7, 9 ve 12 dizisi için 4 sn düşünme süresi; ardından ortadaki 3. sayı olan 7 ve en çok tekrar eden 7 vurgulanır.',
      visualElements: [
        { id: 'quiz5-series', label: '5, 7, 7, 9, 12 dizisi', role: 'visualization' },
      ],
      animations: [
        { id: 'a1', target: 'quiz5-series', type: 'highlight', startRatio: 0.45, endRatio: 1, description: 'Ortanca ve tepe değer 7 vurgulanır.' },
      ],
      onScreenTexts: ['Ortanca: 7 · Tepe Değer: 7'],
      narrationSegments: segs(
        { text: 'Beş, yedi, yedi, dokuz ve on iki veri grubunun ortancası ve tepe değeri kaçtır?', pauseAfterSec: 4 },
        { text: 'Doğru cevap: Ortanca yedi, tepe değer yedidir. Veriler zaten küçükten büyüğe sıralanmıştır. Ortadaki üçüncü sayı yedidir. En çok tekrar eden sayı da yedidir.' }
      ),
    }),

    makeScene({
      id: 'quiz-range',
      order: 36,
      title: 'Kontrol 6: Açıklık',
      subtitle: 'Düşün ve Cevapla',
      learningObjective: '3, 8, 10, 15 dizisinin açıklığını hesaplamak.',
      curriculumOutcome: 'MAT.6.6.1.ç',
      phase: 'degerlendirme',
      durationSec: 15,
      transition: 'crossfade',
      visualDescription:
        '3, 8, 10, 15 dizisi ve 3 sn düşünme süresi; ardından 15 - 3 = 12 işlemi sayı doğrusunda gösterilir.',
      visualElements: [
        { id: 'quiz6-range', label: '15 - 3 = 12', role: 'output' },
      ],
      animations: [
        { id: 'a1', target: 'quiz6-range', type: 'draw', startRatio: 0.45, endRatio: 1, description: '15 ve 3 arasındaki fark 12 olarak gösterilir.' },
      ],
      onScreenTexts: ['15 − 3 = 12'],
      narrationSegments: segs(
        { text: 'Üç, sekiz, on ve on beş veri grubunun açıklığı kaçtır?', pauseAfterSec: 3 },
        { text: 'Doğru cevap: On iki. En büyük değer on beş, en küçük değer üçtür. On beşten üçü çıkardığımızda on iki buluruz.' }
      ),
    }),

    makeScene({
      id: 'quiz-chart-error',
      order: 37,
      title: 'Kontrol 7: Grafik Hatası',
      subtitle: 'Düşün ve Cevapla',
      learningObjective: "Düşey ekseni 50'den başlayan sütun grafiğinin yanıltıcı etkisini açıklamak.",
      curriculumOutcome: 'MAT.6.6.2.b',
      phase: 'degerlendirme',
      durationSec: 19,
      transition: 'slide-left',
      visualDescription:
        "Sıfırdan başlayan ve 50'den başlayan iki sütun grafiği karşılaştırılır; 4 sn düşünme süresi ardından eksen farkı uyarısı açılır.",
      visualElements: [
        { id: 'quiz7-charts', label: '0 vs 50 eksen karşılaştırması', role: 'comparison' },
      ],
      animations: [
        { id: 'a1', target: 'quiz7-charts', type: 'compare', startRatio: 0.45, endRatio: 1, description: '50 başlangıçlı eksenin farkı abarttığı gösterilir.' },
      ],
      onScreenTexts: ["Eksen 0'dan Başlamıyor"],
      narrationSegments: segs(
        { text: 'Bir sütun grafiğinin düşey ekseni elliden başlıyorsa grafiği yorumlarken nelere dikkat etmeliyiz?', pauseAfterSec: 4 },
        { text: 'Doğru cevap: Düşey eksenin sıfırdan başlamadığını dikkate almalıyız. Bu durum sütunlar arasındaki farkı olduğundan büyük gösterebilir.' }
      ),
    }),

    makeScene({
      id: 'final-reflection',
      order: 38,
      title: 'Düşün ve Yorumla',
      subtitle: 'Doğru Veri, Doğru Ölçü, Doğru Yorum',
      learningObjective:
        'Temsil ölçüsü seçiminin veri dağılımına ve araştırmanın amacına bağlı olduğunu kavratmak.',
      curriculumOutcome: 'MAT.6.6.1 & MAT.6.6.2',
      phase: 'kapanis',
      durationSec: 23,
      transition: 'fade',
      visualDescription:
        'Bir şirketteki maaş dağılımı sayı doğrusunda gösterilir; yüksek yönetici maaşları eklendiğinde ortalama sağa kayarken ortanca çalışanların genel gelirini temsil etmeye devam eder.',
      visualElements: [
        { id: 'salary-distribution', label: 'Maaş dağılımı ve ortalama/ortanca', role: 'visualization' },
      ],
      animations: [
        { id: 'a1', target: 'salary-distribution', type: 'move', startRatio: 0.2, endRatio: 0.9, description: 'Yüksek maaşlar ortalamayı sağa çeker.' },
      ],
      onScreenTexts: ['Doğru Veri, Doğru Ölçü, Doğru Yorum'],
      narrationSegments: segs(
        { text: 'Son olarak bir düşünce sorusuyla bitirelim. Bir şirkette çalışanların maaşları birbirinden çok farklı olabilir.' },
        { text: 'Özellikle birkaç çalışanın maaşı çok yüksekse aritmetik ortalama yükselir.' },
        { text: 'Böyle bir durumda ortanca, çalışanların genel gelir durumunu daha iyi temsil edebilir.' },
        { text: 'Peki, sence her durumda aynı ölçüyü kullanmak doğru mudur?', pauseAfterSec: 3 },
        { text: 'Unutma, önemli olan verilerin dağılımını inceleyerek doğru ölçüyü seçmektir.' }
      ),
    }),
  ],
};
