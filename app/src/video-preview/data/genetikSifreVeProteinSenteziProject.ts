import type { PreviewLessonProject } from '../types';

const BIO_BG = 'linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)';
const BADGE_LABEL = '12. Sınıf · Biyoloji · 14. Hafta';

export const genetikSifreVeProteinSenteziProject: PreviewLessonProject = {
  id: 'preview-genetik-sifre-ve-protein-sentezi',
  slug: 'genetik-sifre-ve-protein-sentezi',
  gradeLabel: '12. Sınıf',
  subjectLabel: 'Biyoloji',
  unitLabel: 'Genden Proteine',
  topicTitle: 'Genetik Şifre ve Protein Sentezi',
  sourceRoute: 'https://www.derstakip.net/12-sinif/biyoloji/genden-proteine/genetik-sifre-ve-protein-sentezi',
  outcomes: [
    'BİY.12.1.2.1 — Genetik şifre ile protein sentezi arasındaki ilişkiyi analiz eder.',
    'BİY.12.1.2.2 — Transkripsiyon ve translasyon basamaklarını moleküler düzeyde açıklar.',
    'BİY.12.1.3.1 — Genetik mühendisliği ve biyoteknoloji uygulamalarını bilimsel ve etik açıdan değerlendirir.',
  ],
  chapters: [
    {
      id: 'bolum-1-genetik-sifre-ve-transkripsiyon',
      title: '1. Bölüm: Genetik Şifre ve Transkripsiyon',
      subtitle: "Hücre içi şifre, 64 kodon mantığı, santral dogma ve mRNA işlenmesi",
      sceneIds: [
        'gs-scene-01-hucrenin-icindeki-sifre',
        'gs-scene-02-dort-harften-64-sifreye',
        'gs-scene-03-kodon-ve-antikodon',
        'gs-scene-04-santral-dogma',
        'gs-scene-05-transkripsiyon',
        'gs-scene-06-mrna-islenmesi',
      ],
    },
    {
      id: 'bolum-2-translasyon-ve-polizom',
      title: '2. Bölüm: Translasyon, Ribozom ve Polizom',
      subtitle: 'Ribozom A-P-E bölgeleri, peptit bağı, durdurma kodonları ve polizom',
      sceneIds: [
        'gs-scene-07-translasyon-baslangic',
        'gs-scene-08-ribozom-ape-bolgeleri',
        'gs-scene-09-peptit-bagi',
        'gs-scene-10-durdurma-kodonlari',
        'gs-scene-11-polizom',
      ],
    },
    {
      id: 'bolum-3-genetik-muhendisligi-ve-teknikler',
      title: '3. Bölüm: Genetik Mühendisliği ve Moleküler Teknikler',
      subtitle: 'Geleneksel/modern biyoteknoloji, gen klonlaması, PCR ve jel elektroforez',
      sceneIds: [
        'gs-scene-12-genetik-muhendisligi-biyoteknoloji',
        'gs-scene-13-geleneksel-modern-biyoteknoloji',
        'gs-scene-14-gen-klonlamasi',
        'gs-scene-15-pcr',
        'gs-scene-16-jel-elektroforez',
      ],
    },
    {
      id: 'bolum-4-model-organizmalar-ve-buyuk-ozet',
      title: '4. Bölüm: Model Organizmalar, Uygulamalar ve Büyük Özet',
      subtitle: 'İnsan Genom Projesi, klonlama, etik değerlendirme ve çözümlü sorular',
      sceneIds: [
        'gs-scene-17-model-organizmalar-igp',
        'gs-scene-18-transgenik-gen-terapisi-klonlama',
        'gs-scene-19-biyoteknoloji-insan-hayati',
        'gs-scene-20-ozet-kontrol-kapanis',
      ],
    },
  ],
  scenes: [
    // SAHNE 01 — macro-focus
    {
      id: 'gs-scene-01-hucrenin-icindeki-sifre',
      order: 1,
      title: 'Hücrenin İçindeki Şifre',
      subtitle: 'Bir hücre, hangi proteini üreteceğini nereden bilir?',
      learningObjective: 'Genetik bilginin DNA’da saklandığını ve bu bilginin protein oluşumunda kullanıldığını fark etmek.',
      curriculumOutcome: 'BİY.12.1.2.1 — Genetik bilginin DNA’da saklanması',
      phase: 'merak-uyandirma',
      durationSec: 26,
      transition: 'zoom-through',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0D9488',
      backgroundGradient: BIO_BG,
      visualDescription:
        'İnsan hücresinden çekirdeğe ve DNA çift sarmalına kamera yakınlaşması; gen bölgesinin ışıkla vurgulanması.',
      visualElements: [
        { id: 'human-cell', label: 'İnsan hücresi ve çekirdek', role: 'hero' },
        { id: 'dna-helix-photo', label: 'DNA çift sarmal modeli', role: 'supporting' },
        { id: 'gene-highlight', label: 'Işıkla vurgulanan gen bölgesi', role: 'diagram' },
      ],
      animations: [
        { id: 'gs01-1', target: 'human-cell', type: 'camera-zoom', startRatio: 0, endRatio: 0.45, description: 'Hücreden çekirdeğe yakınlaşılır.' },
        { id: 'gs01-2', target: 'gene-highlight', type: 'highlight', startRatio: 0.4, endRatio: 0.75, description: 'Protein molekülü belirir ve gen bölgesi aydınlanır.' },
        { id: 'gs01-3', target: 'dna-helix-photo', type: 'reveal', startRatio: 0.68, endRatio: 1, description: 'DNA çift sarmalı merkezde netleşir.' },
      ],
      onScreenTexts: ['Bir hücre, hangi proteini üreteceğini nereden bilir?', 'Genetik bilginin kaynağı: DNA'],
      narrationScript:
        'Vücudumuzdaki hücreler, ihtiyaç duydukları proteinleri nasıl üreteceklerini nereden biliyor? Kaslarımızda, kanımızda ve hücrelerimizin yapısında farklı görevler üstlenen proteinlerin üretim talimatları nerede saklanıyor? Bu bilgilerin önemli bir bölümü DNA’mızda bulunuyor.',
      narrationSegments: [
        { text: 'Vücudumuzdaki hücreler, ihtiyaç duydukları proteinleri nasıl üreteceklerini nereden biliyor?' },
        { text: 'Kaslarımızda, kanımızda ve hücrelerimizin yapısında farklı görevler üstlenen proteinlerin üretim talimatları nerede saklanıyor?' },
        { text: 'Bu bilgilerin önemli bir bölümü DNA’mızda bulunuyor.' },
      ],
    },

    // SAHNE 02 — data-visualization
    {
      id: 'gs-scene-02-dort-harften-64-sifreye',
      order: 2,
      title: 'Dört Harften 64 Şifreye',
      subtitle: '4 nükleotit → 3’lü kombinasyon = 64 şifre',
      learningObjective: 'Dört çeşit nükleotidin üçerli kombinasyonlarıyla 64 farklı kod oluştuğunu anlamak.',
      curriculumOutcome: 'BİY.12.1.2.1 — Genetik kodun 64 üçlü kombinasyon mantığı',
      phase: 'kavram-ogretimi',
      durationSec: 28,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: BIO_BG,
      visualDescription:
        'DNA molekül modeli eşliğinde A, T, G, C harflerinin üçerli gruplar oluşturup 4×4×4=64 kombinasyona ve 20 amino aside bağlanması.',
      visualElements: [
        { id: 'dna-molecule-photo', label: 'DNA nükleotit yapısı', role: 'hero' },
        { id: 'triplet-builder', label: 'Üçlü kombinasyon şeması', role: 'diagram' },
        { id: 'amino-acid-count', label: '20 amino asit göstergesi', role: 'output' },
      ],
      animations: [
        { id: 'gs02-1', target: 'dna-molecule-photo', type: 'reveal', startRatio: 0, endRatio: 0.35, description: 'A, T, G, C nükleotitleri sıralanır.' },
        { id: 'gs02-2', target: 'triplet-builder', type: 'transform', startRatio: 0.35, endRatio: 0.75, description: 'Harfler üçlü kümelere dönüşür ve 4×4×4=64 hesaplanır.' },
        { id: 'gs02-3', target: 'amino-acid-count', type: 'reveal', startRatio: 0.75, endRatio: 1, description: '20 amino asit simgesi görünür.' },
      ],
      onScreenTexts: ['4 nükleotit', '3’lü kombinasyon', '4 × 4 × 4 = 64', '20 amino asit'],
      narrationScript:
        'DNA’nın genetik alfabesinde dört farklı nükleotit bulunur. Bunlar adenin, timin, guanin ve sitozindir. Bu dört nükleotit üçerli gruplar hâlinde dizildiğinde farklı şifreler ortaya çıkar. Dört seçeneğin üç basamakta oluşturabileceği toplam kombinasyon sayısı altmış dörttür. Bu çeşitlilik, canlılardaki yirmi çeşit amino asidin kodlanması için yeterlidir.',
      narrationSegments: [
        { text: 'DNA’nın genetik alfabesinde dört farklı nükleotit bulunur.' },
        { text: 'Bunlar adenin, timin, guanin ve sitozindir.' },
        { text: 'Bu dört nükleotit üçerli gruplar hâlinde dizildiğinde farklı şifreler ortaya çıkar.' },
        { text: 'Dört seçeneğin üç basamakta oluşturabileceği toplam kombinasyon sayısı altmış dörttür.' },
        { text: 'Bu çeşitlilik, canlılardaki yirmi çeşit amino asidin kodlanması için yeterlidir.' },
      ],
    },

    // SAHNE 03 — spatial-transformation
    {
      id: 'gs-scene-03-kodon-ve-antikodon',
      order: 3,
      title: 'Kodon ve Antikodonun Buluşması',
      subtitle: 'Kodon: mRNA (AUG) ↔ Antikodon: tRNA (UAC)',
      learningObjective: 'Kodon ve antikodonun farklı RNA moleküllerinde bulunduğunu ve birbirleriyle eşleştiğini anlamak.',
      curriculumOutcome: 'BİY.12.1.2.1 — Kodon ve antikodon ayrımı',
      phase: 'kavram-ayrimi',
      durationSec: 30,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#7C3AED',
      backgroundGradient: BIO_BG,
      visualDescription:
        'mRNA zinciri üzerindeki AUG kodonuna tRNA üzerindeki UAC antikodonunun yaklaşarak hidrojen bağlarıyla eşleşmesi ve metiyonin taşınması.',
      visualElements: [
        { id: 'trna-photo', label: 'Transfer RNA 3B yapısı', role: 'hero' },
        { id: 'codon-anticodon-dock', label: 'AUG ↔ UAC baz eşleşmesi', role: 'diagram' },
        { id: 'methionine-badge', label: 'Metiyonin amino asidi', role: 'output' },
      ],
      animations: [
        { id: 'gs03-1', target: 'codon-anticodon-dock', type: 'move', startRatio: 0.15, endRatio: 0.7, description: 'tRNA molekülü mRNA üzerindeki AUG kodonuna yaklaşır.' },
        { id: 'gs03-2', target: 'methionine-badge', type: 'reveal', startRatio: 0.7, endRatio: 1, description: 'Metiyonin amino asidi vurgulanır.' },
      ],
      onScreenTexts: ['Kodon: mRNA', 'Antikodon: tRNA', 'AUG ↔ UAC'],
      narrationScript:
        'DNA’daki bilgi RNA’ya aktarıldığında, mRNA üzerinde üçlü nükleotit grupları oluşur. Bunlara kodon denir. tRNA üzerinde bulunan üçlü diziler ise antikodondur. Örneğin mRNA’daki AUG kodonuna karşılık, tRNA üzerinde UAC antikodonu bulunur. Bu iki dizi birbirini tamamlayacak şekilde eşleşir. Böylece doğru amino asidin ribozoma taşınmasına yardımcı olunur.',
      narrationSegments: [
        { text: 'DNA’daki bilgi RNA’ya aktarıldığında, mRNA üzerinde üçlü nükleotit grupları oluşur.' },
        { text: 'Bunlara kodon denir.' },
        { text: 'tRNA üzerinde bulunan üçlü diziler ise antikodondur.' },
        { text: 'Örneğin mRNA’daki AUG kodonuna karşılık, tRNA üzerinde UAC antikodonu bulunur.' },
        { text: 'Bu iki dizi birbirini tamamlayacak şekilde eşleşir.' },
        { text: 'Böylece metiyonin amino asidi gibi doğru amino asidin ribozoma taşınmasına yardımcı olunur.' },
      ],
    },

    // SAHNE 04 — process-flow
    {
      id: 'gs-scene-04-santral-dogma',
      order: 4,
      title: 'Santral Dogma: Bilginin Yolculuğu',
      subtitle: 'DNA → RNA → Protein',
      learningObjective: 'Genetik bilginin DNA’dan RNA’ya, RNA’dan proteine aktarılmasını anlamak.',
      curriculumOutcome: 'BİY.12.1.2.1 — Santral dogma bilgi akışı',
      phase: 'sistem-mantigi',
      durationSec: 27,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#059669',
      backgroundGradient: BIO_BG,
      visualDescription:
        'DNA, RNA ve katlanmış protein yapıları arasında transkripsiyon ve translasyon akışının sırayla canlanması.',
      visualElements: [
        { id: 'central-dogma-flow', label: 'DNA → RNA → Protein akışı', role: 'hero' },
        { id: 'transcription-step', label: 'Transkripsiyon', role: 'process' },
        { id: 'translation-step', label: 'Translasyon', role: 'process' },
      ],
      animations: [
        { id: 'gs04-1', target: 'central-dogma-flow', type: 'draw', startRatio: 0.1, endRatio: 0.6, description: 'DNA’dan RNA’ya ve RNA’dan proteine akış okları çizilir.' },
        { id: 'gs04-2', target: 'translation-step', type: 'transform', startRatio: 0.6, endRatio: 1, description: 'Katlanmış protein yapısı oluşur.' },
      ],
      onScreenTexts: ['DNA → RNA → Protein', 'Transkripsiyon', 'Translasyon'],
      narrationScript:
        'Hücrede genetik bilginin izlediği bu temel yol santral dogma olarak adlandırılır. Bilgi önce DNA’dan RNA’ya aktarılır. Ardından RNA’daki şifre okunarak protein oluşturulur. Bu bilgi akışının iki önemli aşaması vardır: transkripsiyon ve translasyon. Böylece DNA’da saklanan bilgi, hücrenin işlevlerinde kullanılabilecek proteinlere dönüşür.',
      narrationSegments: [
        { text: 'Hücrede genetik bilginin izlediği bu temel yol santral dogma olarak adlandırılır.' },
        { text: 'Bilgi önce DNA’dan RNA’ya aktarılır.' },
        { text: 'Ardından RNA’daki şifre okunarak protein oluşturulur.' },
        { text: 'Bu bilgi akışının iki önemli aşaması vardır: transkripsiyon ve translasyon.' },
        { text: 'Böylece DNA’da saklanan bilgi, hücrenin işlevlerinde kullanılabilecek proteinlere dönüşür.' },
      ],
    },

    // SAHNE 05 — macro-focus
    {
      id: 'gs-scene-05-transkripsiyon',
      order: 5,
      title: 'Transkripsiyon: DNA’dan mRNA’ya',
      subtitle: 'RNA polimeraz · mRNA 5’ → 3’ yönünde sentezlenir',
      learningObjective: 'RNA polimerazın DNA kalıp ipliğini kullanarak mRNA sentezlemesini açıklamak.',
      curriculumOutcome: 'BİY.12.1.2.2 — Transkripsiyon mekanizması',
      phase: 'konu-anlatimi',
      durationSec: 30,
      transition: 'zoom-through',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0D9488',
      backgroundGradient: BIO_BG,
      visualDescription:
        'RNA polimeraz molekül görseli eşliğinde DNA çift sarmalının bölgesel açılması, 3’→5’ kalıp ipliğin okunması ve 5’→3’ yönünde mRNA uzaması.',
      visualElements: [
        { id: 'rna-poly-photo', label: 'RNA polimeraz moleküler yapısı', role: 'supporting' },
        { id: 'transcription-bubble', label: 'Transkripsiyon kabarcığı animasyonu', role: 'hero' },
      ],
      animations: [
        { id: 'gs05-1', target: 'transcription-bubble', type: 'move', startRatio: 0.15, endRatio: 0.85, description: 'RNA polimeraz DNA boyunca ilerleyip mRNA sentezler.' },
      ],
      onScreenTexts: ['Transkripsiyon = Yazılma', 'RNA polimeraz', 'mRNA: 5’ → 3’'],
      narrationScript:
        'Protein üretiminin ilk aşaması transkripsiyondur. Bu aşamada RNA polimeraz enzimi, DNA’nın ilgili gen bölgesine bağlanır ve çift sarmalın açılmasını sağlar. DNA’nın kalıp ipliği okunurken karşılıklı baz eşleşmesine uygun RNA nükleotitleri bir araya getirilir. Böylece yeni bir mRNA zinciri sentezlenir. mRNA, 5’ ucundan 3’ ucuna doğru uzar.',
      narrationSegments: [
        { text: 'Protein üretiminin ilk aşaması transkripsiyondur.' },
        { text: 'Bu aşamada RNA polimeraz enzimi, DNA’nın ilgili gen bölgesine bağlanır ve çift sarmalın açılmasını sağlar.' },
        { text: 'DNA’nın kalıp ipliği okunurken karşılıklı baz eşleşmesine uygun RNA nükleotitleri bir araya getirilir.' },
        { text: 'Böylece yeni bir mRNA zinciri sentezlenir.' },
        { text: 'mRNA, 5’ ucundan 3’ ucuna doğru uzar.' },
      ],
    },

    // SAHNE 06 — before-after
    {
      id: 'gs-scene-06-mrna-islenmesi',
      order: 6,
      title: 'Ökaryot Hücrede mRNA’nın İşlenmesi',
      subtitle: 'Öncül mRNA → Olgun mRNA (Çekirdek → Sitoplazma)',
      learningObjective: 'Ökaryot hücrelerde öncül mRNA’nın işlenerek olgun mRNA hâline geldiğini ve sitoplazmaya geçtiğini öğrenmek.',
      curriculumOutcome: 'BİY.12.1.2.2 — Ökaryotlarda mRNA işlenmesi',
      phase: 'karsilastirma',
      durationSec: 28,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: BIO_BG,
      visualDescription:
        'Öncül mRNA üzerindeki kullanılmayan dizilerin çıkarılıp uygun bölümlerin birleştirilmesi ve olgun mRNA’nın çekirdek porundan sitoplazmaya geçişi.',
      visualElements: [
        { id: 'rna-maturation-photo', label: 'mRNA olgunlaşma görseli', role: 'supporting' },
        { id: 'pre-mature-mrna', label: 'Öncül → Olgun mRNA dönüşümü', role: 'hero' },
      ],
      animations: [
        { id: 'gs06-1', target: 'pre-mature-mrna', type: 'transform', startRatio: 0.2, endRatio: 0.85, description: 'Kullanılmayan bölgeler çıkarılır, olgun mRNA porlardan geçer.' },
      ],
      onScreenTexts: ['Öncül mRNA', 'RNA işlenmesi', 'Olgun mRNA', 'Çekirdek → Sitoplazma'],
      narrationScript:
        'Ökaryot hücrelerde transkripsiyon çekirdekte gerçekleşir. İlk oluşan RNA, öncül mRNA olarak adlandırılır. Bu molekülün üzerindeki kullanılmayan diziler çıkarılır ve kalan uygun bölümler birleştirilir. Böylece işlenmiş mRNA oluşur. Daha sonra mRNA, çekirdek zarındaki porlardan geçerek sitoplazmaya ulaşır.',
      narrationSegments: [
        { text: 'Ökaryot hücrelerde transkripsiyon çekirdekte gerçekleşir.' },
        { text: 'İlk oluşan RNA, öncül mRNA olarak adlandırılır.' },
        { text: 'Bu molekülün üzerindeki kullanılmayan diziler çıkarılır ve kalan uygun bölümler birleştirilir.' },
        { text: 'Böylece işlenmiş mRNA oluşur.' },
        { text: 'Daha sonra mRNA, çekirdek zarındaki porlardan geçerek sitoplazmaya ulaşır.' },
      ],
    },

    // SAHNE 07 — spatial-transformation
    {
      id: 'gs-scene-07-translasyon-baslangic',
      order: 7,
      title: 'Translasyon: Ribozomda Şifre Okunuyor',
      subtitle: 'Küçük alt birim + mRNA + AUG (Metiyonin) + Büyük alt birim',
      learningObjective: 'mRNA’nın ribozomda okunarak amino asit dizisine dönüştürülmesini anlamak.',
      curriculumOutcome: 'BİY.12.1.2.2 — Translasyon başlangıç kompleksi',
      phase: 'konu-anlatimi',
      durationSec: 28,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0D9488',
      backgroundGradient: BIO_BG,
      visualDescription:
        'Ribozomun küçük alt birimine mRNA bağlanması, AUG kodonuna metiyonin taşıyan tRNA’nın yerleşmesi ve büyük alt birimin kapanması.',
      visualElements: [
        { id: 'ribosome-photo', label: 'Ribozom 3B moleküler yapısı', role: 'supporting' },
        { id: 'initiation-complex', label: 'Ribozom başlangıç kompleksi', role: 'hero' },
      ],
      animations: [
        { id: 'gs07-1', target: 'initiation-complex', type: 'transform', startRatio: 0.15, endRatio: 0.9, description: 'Alt birimler ve başlangıç tRNA’sı birleşir.' },
      ],
      onScreenTexts: ['Translasyon = Okunma', 'AUG: Başlangıç kodonu', 'Metiyonin'],
      narrationScript:
        'Protein sentezinin ikinci aşaması translasyondur. İşlenmiş mRNA, ribozomun küçük alt birimine bağlanır. Başlangıç kodonu olan AUG tanındığında metiyonin taşıyan uygun tRNA ribozoma gelir. Ardından ribozomun büyük alt birimi de yapıya katılır. Böylece protein sentezi için gerekli ribozom kompleksi oluşur.',
      narrationSegments: [
        { text: 'Protein sentezinin ikinci aşaması translasyondur.' },
        { text: 'İşlenmiş mRNA, ribozomun küçük alt birimine bağlanır.' },
        { text: 'Başlangıç kodonu olan AUG tanındığında metiyonin taşıyan uygun tRNA ribozoma gelir.' },
        { text: 'Ardından ribozomun büyük alt birimi de yapıya katılır.' },
        { text: 'Böylece protein sentezi için gerekli ribozom kompleksi oluşur.' },
      ],
    },

    // SAHNE 08 — interface-simulation
    {
      id: 'gs-scene-08-ribozom-ape-bolgeleri',
      order: 8,
      title: 'Ribozomun A, P ve E Bölgeleri',
      subtitle: 'A: Amino asit girişi · P: Polipeptit · E: tRNA çıkışı',
      learningObjective: 'Ribozomun üç bölgesini ve tRNA hareketlerinin temel mantığını öğrenmek.',
      curriculumOutcome: 'BİY.12.1.2.2 — Ribozomun A, P ve E bölgeleri',
      phase: 'sistem-mantigi',
      durationSec: 29,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: BIO_BG,
      visualDescription:
        'Sadeleştirilmiş ribozom modeli üzerinde A, P ve E bölgelerinin işaretlenmesi ve tRNA moleküllerinin A → P → E yönünde hareketi.',
      visualElements: [
        { id: 'ape-ribosome-sim', label: 'A, P ve E bölgeleri simülasyonu', role: 'hero' },
        { id: 'protein-diagram-photo', label: 'Translasyon şeması', role: 'supporting' },
      ],
      animations: [
        { id: 'gs08-1', target: 'ape-ribosome-sim', type: 'move', startRatio: 0.15, endRatio: 0.9, description: 'tRNA molekülleri A, P ve E bölgelerinden geçer.' },
      ],
      onScreenTexts: ['A: Amino asit girişi', 'P: Polipeptit taşıma', 'E: tRNA çıkışı'],
      narrationScript:
        'Ribozom üzerinde üç önemli bölge bulunur. Bunlar A, P ve E bölgeleridir. Yeni amino asit taşıyan tRNA önce A bölgesine gelir. Büyüyen polipeptit zincirini taşıyan tRNA P bölgesinde bulunur. Amino asidini bırakan tRNA ise E bölgesinden ayrılır. Bu düzen sayesinde amino asitler doğru sırayla zincire eklenir.',
      narrationSegments: [
        { text: 'Ribozom üzerinde üç önemli bölge bulunur.' },
        { text: 'Bunlar A, P ve E bölgeleridir.' },
        { text: 'Yeni amino asit taşıyan tRNA önce A bölgesine gelir.' },
        { text: 'Büyüyen polipeptit zincirini taşıyan tRNA P bölgesinde bulunur.' },
        { text: 'Amino asidini bırakan tRNA ise E bölgesinden ayrılır.' },
        { text: 'Bu düzen sayesinde amino asitler doğru sırayla zincire eklenir.' },
      ],
    },

    // SAHNE 09 — macro-focus
    {
      id: 'gs-scene-09-peptit-bagi',
      order: 9,
      title: 'Peptit Bağı: Amino Asitler Birleşiyor',
      subtitle: 'rRNA katalitik rolü · Polipeptit zinciri uzar',
      learningObjective: 'Amino asitlerin peptit bağlarıyla birleştirilerek polipeptit zinciri oluşturduğunu anlamak.',
      curriculumOutcome: 'BİY.12.1.2.2 — Peptit bağı ve rRNA katalitik işlevi',
      phase: 'derinlestirme',
      durationSec: 27,
      transition: 'zoom-through',
      badgeLabel: BADGE_LABEL,
      accentColor: '#059669',
      backgroundGradient: BIO_BG,
      visualDescription:
        'Ribozom katalitik merkezinde rRNA aracılığıyla amino asitler arasında peptit bağlarının kurulması ve zincirin uzaması.',
      visualElements: [
        { id: 'peptide-bond-forge', label: 'Peptit bağı oluşum animasyonu', role: 'hero' },
      ],
      animations: [
        { id: 'gs09-1', target: 'peptide-bond-forge', type: 'transform', startRatio: 0.15, endRatio: 0.9, description: 'Amino asitler peptit bağlarıyla birbirine bağlanır.' },
      ],
      onScreenTexts: ['Amino asit + amino asit', 'Peptit bağı', 'Polipeptit zinciri'],
      narrationScript:
        'Ribozoma gelen amino asitler, belirli bir sırayla birbirine bağlanır. Bu bağlara peptit bağı denir. Ribozomun yapısındaki rRNA, peptit bağı oluşumunda katalitik görev üstlenir. Böylece kısa bir amino asit dizisi zamanla uzayarak polipeptit zincirine dönüşür. Zincirin amino asit sırası, mRNA üzerindeki genetik şifreye bağlıdır.',
      narrationSegments: [
        { text: 'Ribozoma gelen amino asitler, belirli bir sırayla birbirine bağlanır.' },
        { text: 'Bu bağlara peptit bağı denir.' },
        { text: 'Ribozomun yapısındaki rRNA, peptit bağı oluşumunda katalitik görev üstlenir.' },
        { text: 'Böylece kısa bir amino asit dizisi zamanla uzayarak polipeptit zincirine dönüşür.' },
        { text: 'Zincirin amino asit sırası, mRNA üzerindeki genetik şifreye bağlıdır.' },
      ],
    },

    // SAHNE 10 — before-after
    {
      id: 'gs-scene-10-durdurma-kodonlari',
      order: 10,
      title: 'Durdurma Kodonları ve Sentezin Bitmesi',
      subtitle: 'UAA · UAG · UGA → Sentez sona erer',
      learningObjective: 'UAA, UAG ve UGA kodonlarının protein sentezini sonlandırdığını öğrenmek.',
      curriculumOutcome: 'BİY.12.1.2.2 — Durdurma kodonları ve sonlanma',
      phase: 'kavram-ogretimi',
      durationSec: 29,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#E11D48',
      backgroundGradient: BIO_BG,
      visualDescription:
        'Ribozomun UAA, UAG, UGA kodonlarından birine ulaşması, durdurma faktörünün bağlanması ve polipeptit zincirinin serbest bırakılması.',
      visualElements: [
        { id: 'termination-sim', label: 'Durdurma kodonu ve ayrılma', role: 'hero' },
      ],
      animations: [
        { id: 'gs10-1', target: 'termination-sim', type: 'transform', startRatio: 0.15, endRatio: 0.9, description: 'Durdurma faktörü bağlanır, polipeptit ve alt birimler ayrılır.' },
      ],
      onScreenTexts: ['UAA', 'UAG', 'UGA', 'Sentez sona erer.'],
      narrationScript:
        'Ribozom mRNA üzerindeki kodonları okumaya devam eder. Ancak bu okuma sonsuza kadar sürmez. UAA, UAG ve UGA kodonlarından biri ribozoma ulaştığında protein sentezi sona erer. Bu kodonlara karşılık amino asit taşıyan bir tRNA gelmez. Bunun yerine durdurma faktörleri görev yapar. Polipeptit zinciri serbest bırakılır ve ribozomun bileşenleri ayrılabilir.',
      narrationSegments: [
        { text: 'Ribozom mRNA üzerindeki kodonları okumaya devam eder.' },
        { text: 'Ancak bu okuma sonsuza kadar sürmez.' },
        { text: 'UAA, UAG ve UGA kodonlarından biri ribozoma ulaştığında protein sentezi sona erer.' },
        { text: 'Bu kodonlara karşılık amino asit taşıyan bir tRNA gelmez.' },
        { text: 'Bunun yerine durdurma faktörleri görev yapar.' },
        { text: 'Polipeptit zinciri serbest bırakılır ve ribozomun bileşenleri ayrılabilir.' },
      ],
    },

    // SAHNE 11 — data-visualization
    {
      id: 'gs-scene-11-polizom',
      order: 11,
      title: 'Polizom: Tek Mesajla Çok Sayıda Protein',
      subtitle: 'Tek mRNA + Çok sayıda ribozom = Hızlı üretim',
      learningObjective: 'Bir mRNA üzerinde birden fazla ribozomun eş zamanlı çalışmasının protein üretimini hızlandırdığını anlamak.',
      curriculumOutcome: 'BİY.12.1.2.2 — Polizom yapısı ve verimliliği',
      phase: 'kavram-ogretimi',
      durationSec: 27,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#7C3AED',
      backgroundGradient: BIO_BG,
      visualDescription:
        'Elektron mikroskop polizom görüntüsü ile aynı mRNA üzerinde eş zamanlı ilerleyen 4 ribozomun animasyonu.',
      visualElements: [
        { id: 'polysome-photo', label: 'Polizom elektron mikroskopisi', role: 'supporting' },
        { id: 'polysome-track', label: 'Eş zamanlı ribozom hareketi', role: 'hero' },
      ],
      animations: [
        { id: 'gs11-1', target: 'polysome-track', type: 'move', startRatio: 0.2, endRatio: 0.9, description: 'Birden fazla ribozom aynı mRNA üzerinde ilerler.' },
      ],
      onScreenTexts: ['Tek mRNA', 'Çok sayıda ribozom', 'Polizom', 'Hızlı protein üretimi'],
      narrationScript:
        'Bir hücrenin aynı proteinden çok miktarda üretmesi gerektiğini düşünelim. Bunun için her seferinde yeni bir mRNA oluşturması gerekmez. Aynı mRNA üzerine birden fazla ribozom bağlanabilir. Bu yapıya polizom denir. Ribozomların aynı mesajı eş zamanlı okuması sayesinde aynı çeşit proteinden kısa sürede çok sayıda üretilebilir.',
      narrationSegments: [
        { text: 'Bir hücrenin aynı proteinden çok miktarda üretmesi gerektiğini düşünelim.' },
        { text: 'Bunun için her seferinde yeni bir mRNA oluşturması gerekmez.' },
        { text: 'Aynı mRNA üzerine birden fazla ribozom bağlanabilir.' },
        { text: 'Bu yapıya polizom denir.' },
        { text: 'Ribozomların aynı mesajı eş zamanlı okuması sayesinde aynı çeşit proteinden kısa sürede çok sayıda üretilebilir.' },
      ],
    },

    // SAHNE 12 — before-after
    {
      id: 'gs-scene-12-genetik-muhendisligi-biyoteknoloji',
      order: 12,
      title: 'Genetik Mühendisliği ve Biyoteknoloji',
      subtitle: 'Yöntem (Genetik Mühendisliği) → Uygulama (Biyoteknoloji)',
      learningObjective: 'Genetik mühendisliği ile biyoteknolojinin ne anlama geldiğini ayırt etmek.',
      curriculumOutcome: 'BİY.12.1.3.1 — Genetik mühendisliği ve biyoteknoloji farkı',
      phase: 'kavram-ayrimi',
      durationSec: 28,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0D9488',
      backgroundGradient: BIO_BG,
      visualDescription:
        'DNA üzerinde moleküler müdahale (genetik mühendisliği) ile sağlık, tarım ve endüstri ürünleri (biyoteknoloji) arasındaki ilişki.',
      visualElements: [
        { id: 'genetic-eng-card', label: 'Genetik mühendisliği', role: 'hero' },
        { id: 'biotech-sectors', label: 'Sağlık, tarım ve endüstri', role: 'output' },
      ],
      animations: [
        { id: 'gs12-1', target: 'biotech-sectors', type: 'reveal', startRatio: 0.35, endRatio: 0.9, description: 'Biyoteknoloji uygulama alanları sırayla açılır.' },
      ],
      onScreenTexts: ['Genetik mühendisliği: Genetik yapıya müdahale', 'Biyoteknoloji: Canlılardan yararlanarak ürün geliştirme'],
      narrationScript:
        'DNA üzerinde laboratuvar ortamında değişiklik yaparak canlılara yeni özellikler kazandırmayı amaçlayan çalışmalara genetik mühendisliği denir. Biyoteknoloji ise canlılardan veya canlıların bileşenlerinden yararlanarak yeni ürünler geliştiren teknolojilerin genel adıdır. Genetik mühendisliği, biyoteknolojide kullanılan önemli yöntemlerden biridir. Bu çalışmalar sağlık, tarım ve endüstri gibi farklı alanlarda kullanılabilir.',
      narrationSegments: [
        { text: 'DNA üzerinde laboratuvar ortamında değişiklik yaparak canlılara yeni özellikler kazandırmayı amaçlayan çalışmalara genetik mühendisliği denir.' },
        { text: 'Biyoteknoloji ise canlılardan veya canlıların bileşenlerinden yararlanarak yeni ürünler geliştiren teknolojilerin genel adıdır.' },
        { text: 'Genetik mühendisliği, biyoteknolojide kullanılan önemli yöntemlerden biridir.' },
        { text: 'Bu çalışmalar sağlık, tarım ve endüstri gibi farklı alanlarda kullanılabilir.' },
      ],
    },

    // SAHNE 13 — timeline-map
    {
      id: 'gs-scene-13-geleneksel-modern-biyoteknoloji',
      order: 13,
      title: 'Geleneksel ve Modern Biyoteknoloji',
      subtitle: 'Geleneksel ıslah → Modern biyoteknolojik üretim',
      learningObjective: 'Geleneksel ıslah yöntemleri ile modern biyoteknolojik uygulamaları ayırt etmek.',
      curriculumOutcome: 'BİY.12.1.3.1 — Geleneksel ve modern biyoteknoloji yöntemleri',
      phase: 'karsilastirma',
      durationSec: 28,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#D97706',
      backgroundGradient: BIO_BG,
      visualDescription:
        'Melezleme, yapay döllenme ve poliploidi gibi geleneksel yöntemlerden aşı, antikor, antibiyotik ve yapay doku çalışmalarına geçiş.',
      visualElements: [
        { id: 'traditional-methods', label: 'Geleneksel ıslah yöntemleri', role: 'hero' },
        { id: 'modern-methods', label: 'Modern biyoteknoloji ürünleri', role: 'output' },
      ],
      animations: [
        { id: 'gs13-1', target: 'traditional-methods', type: 'reveal', startRatio: 0.1, endRatio: 0.5, description: 'Melezleme, yapay döllenme ve poliploidi gösterilir.' },
        { id: 'gs13-2', target: 'modern-methods', type: 'reveal', startRatio: 0.5, endRatio: 0.95, description: 'Aşı, antikor, antibiyotik ve yapay doku açılır.' },
      ],
      onScreenTexts: ['Geleneksel ıslah', 'Melezleme', 'Yapay döllenme', 'Poliploidi', 'Modern biyoteknoloji'],
      narrationScript:
        'Biyoteknolojik çalışmalar yalnızca modern laboratuvarlarla başlamadı. Geleneksel yöntemlerde canlıların özelliklerinden yararlanmak için melezleme, yapay döllenme ve poliploidi gibi teknikler kullanılır. Modern biyoteknolojide ise aşı, antikor ve antibiyotik üretimi gibi uygulamalar öne çıkar. Ayrıca yapay doku çalışmaları da bu alanın önemli araştırma konularındandır.',
      narrationSegments: [
        { text: 'Biyoteknolojik çalışmalar yalnızca modern laboratuvarlarla başlamadı.' },
        { text: 'Geleneksel yöntemlerde canlıların özelliklerinden yararlanmak için melezleme, yapay döllenme ve poliploidi gibi teknikler kullanılır.' },
        { text: 'Modern biyoteknolojide ise aşı, antikor ve antibiyotik üretimi gibi uygulamalar öne çıkar.' },
        { text: 'Ayrıca yapay doku çalışmaları da bu alanın önemli araştırma konularındandır.' },
      ],
    },

    // SAHNE 14 — process-flow
    {
      id: 'gs-scene-14-gen-klonlamasi',
      order: 14,
      title: 'Gen Klonlaması: Kesme ve Birleştirme',
      subtitle: 'Restriksiyon: Keser · DNA ligaz: Birleştirir · Rekombinant DNA',
      learningObjective: 'Restriksiyon enzimi, DNA ligaz, plazmit ve rekombinant DNA kavramlarını süreç üzerinden öğrenmek.',
      curriculumOutcome: 'BİY.12.1.3.1 — Rekombinant DNA ve gen klonlaması',
      phase: 'uygulama',
      durationSec: 32,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: BIO_BG,
      visualDescription:
        'Restriksiyon enzimi, DNA ligaz, plazmit ve E. coli görselleri eşliğinde genin plazmite yerleştirilip rekombinant DNA oluşturulması.',
      visualElements: [
        { id: 'cloning-enz-photos', label: 'Restriksiyon, Ligaz, Plazmit, E. coli', role: 'supporting' },
        { id: 'recombinant-sim', label: 'Rekombinant plazmit animasyonu', role: 'hero' },
      ],
      animations: [
        { id: 'gs14-1', target: 'recombinant-sim', type: 'transform', startRatio: 0.15, endRatio: 0.9, description: 'Gen kesilir, plazmite yerleşir ve ligaz ile birleşir.' },
      ],
      onScreenTexts: ['Restriksiyon: Keser', 'DNA ligaz: Birleştirir', 'Rekombinant DNA'],
      narrationScript:
        'İstenen bir genin çoğaltılması için gen klonlaması yapılabilir. Önce hedef gen DNA üzerinden seçilir. Restriksiyon enzimi, hedef DNA’yı belirli bölgelerden keser. Benzer şekilde taşıyıcı görevi gören bakteri plazmidi de uygun noktadan açılır. Daha sonra DNA ligaz enzimi, hedef gen ile plazmit arasındaki bağlantıyı kurar. Böylece rekombinant DNA elde edilir. Bu DNA bakteriye aktarıldığında, uygun koşullarda çoğaltılabilir.',
      narrationSegments: [
        { text: 'İstenen bir genin çoğaltılması için gen klonlaması yapılabilir.' },
        { text: 'Önce hedef gen DNA üzerinden seçilir.' },
        { text: 'Restriksiyon enzimi, hedef DNA’yı belirli bölgelerden keser.' },
        { text: 'Benzer şekilde taşıyıcı görevi gören bakteri plazmidi de uygun noktadan açılır.' },
        { text: 'Daha sonra DNA ligaz enzimi, hedef gen ile plazmit arasındaki bağlantıyı kurar.' },
        { text: 'Böylece rekombinant DNA elde edilir.' },
        { text: 'Bu DNA bakteriye aktarıldığında, uygun koşullarda çoğaltılabilir.' },
      ],
    },

    // SAHNE 15 — interface-simulation
    {
      id: 'gs-scene-15-pcr',
      order: 15,
      title: 'PCR: Az DNA’dan Çok Sayıda Kopyaya',
      subtitle: 'Zincir ayrılması → Primer → DNA polimeraz → Çoğalma',
      learningObjective: 'PCR tekniğinin küçük miktardaki DNA örneklerini çoğaltmasını anlamak.',
      curriculumOutcome: 'BİY.12.1.3.1 — Polimeraz zincir reaksiyonu (PCR)',
      phase: 'uygulama',
      durationSec: 28,
      transition: 'zoom-through',
      badgeLabel: BADGE_LABEL,
      accentColor: '#059669',
      backgroundGradient: BIO_BG,
      visualDescription:
        'PCR termal döngü cihazı fotoğrafı ve tüp içinde DNA zincirlerinin ayrılması, primer bağlanması ve kopya sayısının katlanarak artışı.',
      visualElements: [
        { id: 'pcr-machine-photo', label: 'PCR termal döngü cihazı', role: 'supporting' },
        { id: 'pcr-cycle-sim', label: 'PCR döngü animasyonu', role: 'hero' },
      ],
      animations: [
        { id: 'gs15-1', target: 'pcr-cycle-sim', type: 'transform', startRatio: 0.2, endRatio: 0.9, description: 'Zincirler ayrılır, primer bağlanır, kopya sayısı artar.' },
      ],
      onScreenTexts: ['PCR', 'DNA’yı çoğaltma', 'Primer', 'DNA polimeraz'],
      narrationScript:
        'Bazı araştırmalarda elimizde yalnızca çok az miktarda DNA bulunabilir. Bu miktar üzerinde inceleme yapmak için PCR tekniğinden yararlanılır. Önce DNA zincirleri birbirinden ayrılır. Daha sonra primer adı verilen kısa DNA parçaları hedef bölgelere bağlanır. DNA polimeraz yeni zincirleri oluşturur. Bu döngü tekrarlandıkça hedef DNA bölgesinin kopya sayısı hızla artar.',
      narrationSegments: [
        { text: 'Bazı araştırmalarda elimizde yalnızca çok az miktarda DNA bulunabilir.' },
        { text: 'Bu miktar üzerinde inceleme yapmak için PCR tekniğinden yararlanılır.' },
        { text: 'Önce DNA zincirleri birbirinden ayrılır.' },
        { text: 'Daha sonra primer adı verilen kısa DNA parçaları hedef bölgelere bağlanır.' },
        { text: 'DNA polimeraz yeni zincirleri oluşturur.' },
        { text: 'Bu döngü tekrarlandıkça hedef DNA bölgesinin kopya sayısı hızla artar.' },
      ],
    },

    // SAHNE 16 — data-visualization
    {
      id: 'gs-scene-16-jel-elektroforez',
      order: 16,
      title: 'Jel Elektroforez ve DNA Parmak İzi',
      subtitle: 'Küçük parçalar daha uzağa · Bant desenleri karşılaştırılır',
      learningObjective: 'Jel elektroforezin DNA parçalarını büyüklüklerine göre ayırdığını ve DNA parmak izi analizinde kullanılabildiğini anlamak.',
      curriculumOutcome: 'BİY.12.1.3.1 — Jel elektroforez ve DNA parmak izi',
      phase: 'uygulamali-karsilastirma',
      durationSec: 29,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#7C3AED',
      backgroundGradient: BIO_BG,
      visualDescription:
        'Gerçek agaroz jel elektroforez görüntüsü yanında kuyucuklardan elektrik alanıyla göç eden DNA parçalarının boyutlarına göre bant oluşturması.',
      visualElements: [
        { id: 'gel-photo', label: 'Agaroz jel elektroforez görüntüsü', role: 'supporting' },
        { id: 'electrophoresis-sim', label: 'Elektrik alanında DNA göçü', role: 'hero' },
      ],
      animations: [
        { id: 'gs16-1', target: 'electrophoresis-sim', type: 'move', startRatio: 0.2, endRatio: 0.9, description: 'Küçük DNA parçaları daha hızlı ilerleyerek bantlar oluşturur.' },
      ],
      onScreenTexts: ['Jel elektroforez', 'DNA parçalarının ayrılması', 'DNA parmak izi'],
      narrationScript:
        'DNA örnekleri çoğaltıldıktan sonra parçaların büyüklüklerine göre ayrılması gerekebilir. Bu amaçla jel elektroforez yöntemi kullanılır. DNA parçaları elektrik alanının etkisiyle jel içerisinde hareket eder. Küçük parçalar genellikle daha uzağa ilerlerken büyük parçalar daha geride kalır. Böylece farklı örneklerin bant desenleri karşılaştırılabilir. Bu yöntem adli incelemelerde DNA parmak izi analizine yardımcı olur.',
      narrationSegments: [
        { text: 'DNA örnekleri çoğaltıldıktan sonra parçaların büyüklüklerine göre ayrılması gerekebilir.' },
        { text: 'Bu amaçla jel elektroforez yöntemi kullanılır.' },
        { text: 'DNA parçaları elektrik alanının etkisiyle jel içerisinde hareket eder.' },
        { text: 'Küçük parçalar genellikle daha uzağa ilerlerken büyük parçalar daha geride kalır.' },
        { text: 'Böylece farklı örneklerin bant desenleri karşılaştırılabilir.' },
        { text: 'Bu yöntem adli incelemelerde DNA parmak izi analizine yardımcı olur.' },
      ],
    },

    // SAHNE 17 — timeline-map
    {
      id: 'gs-scene-17-model-organizmalar-igp',
      order: 17,
      title: 'Model Organizmalar ve İnsan Genom Projesi',
      subtitle: 'Fare · Maya Mantarı · Drosophila · İnsan Genom Projesi',
      learningObjective: 'Model organizmaların genetik araştırmalardaki rolünü ve İnsan Genom Projesi’nin amacını anlamak.',
      curriculumOutcome: 'BİY.12.1.3.1 — Model organizmalar ve İnsan Genom Projesi',
      phase: 'bilgi-arama',
      durationSec: 30,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0D9488',
      backgroundGradient: BIO_BG,
      visualDescription:
        'Laboratuvar faresi, Saccharomyces cerevisiae maya mantarı, Drosophila melanogaster ve İnsan Genom Projesi gerçek görselleri.',
      visualElements: [
        { id: 'mouse-photo', label: 'Laboratuvar faresi', role: 'example' },
        { id: 'yeast-photo', label: 'Maya mantarı', role: 'example' },
        { id: 'drosophila-photo', label: 'Drosophila', role: 'example' },
        { id: 'hgp-photo', label: 'İnsan Genom Projesi', role: 'output' },
      ],
      animations: [
        { id: 'gs17-1', target: 'mouse-photo', type: 'reveal', startRatio: 0.25, endRatio: 0.45, description: 'Fare görseli açılır.' },
        { id: 'gs17-2', target: 'yeast-photo', type: 'reveal', startRatio: 0.45, endRatio: 0.6, description: 'Maya mantarı açılır.' },
        { id: 'gs17-3', target: 'drosophila-photo', type: 'reveal', startRatio: 0.6, endRatio: 0.75, description: 'Drosophila açılır.' },
        { id: 'gs17-4', target: 'hgp-photo', type: 'reveal', startRatio: 0.75, endRatio: 1, description: 'İnsan Genom Projesi açılır.' },
      ],
      onScreenTexts: ['Model organizmalar', 'Fare', 'Maya mantarı', 'Drosophila', 'İnsan Genom Projesi'],
      narrationScript:
        'Genetik araştırmalarda bütün süreçleri doğrudan insan üzerinde incelemek mümkün değildir. Bu nedenle bilim insanları bazı model organizmalardan yararlanır. Fare, maya mantarı ve Drosophila bu organizmalara örnektir. Bu canlılar farklı genetik süreçlerin araştırılmasına yardımcı olur. İnsan Genom Projesi ise insan DNA’sındaki baz diziliminin haritalandırılmasını amaçlayan önemli bir bilimsel çalışmadır.',
      narrationSegments: [
        { text: 'Genetik araştırmalarda bütün süreçleri doğrudan insan üzerinde incelemek mümkün değildir.' },
        { text: 'Bu nedenle bilim insanları bazı model organizmalardan yararlanır.' },
        { text: 'Fare, maya mantarı ve Drosophila bu organizmalara örnektir.' },
        { text: 'Bu canlılar farklı genetik süreçlerin araştırılmasına yardımcı olur.' },
        { text: 'İnsan Genom Projesi ise insan DNA’sındaki baz diziliminin haritalandırılmasını amaçlayan önemli bir bilimsel çalışmadır.' },
      ],
    },

    // SAHNE 18 — spatial-transformation
    {
      id: 'gs-scene-18-transgenik-gen-terapisi-klonlama',
      order: 18,
      title: 'Transgenik Canlılar, Gen Terapisi ve Klonlama',
      subtitle: 'Üç ayrı biyoteknoloji uygulaması · Dolly · Oyalı ve Zarife (2007)',
      learningObjective: 'Transgenik canlı, gen terapisi ve organizma klonlaması kavramlarını ayırt etmek.',
      curriculumOutcome: 'BİY.12.1.3.1 — Transgenik canlılar, gen terapisi ve klonlama',
      phase: 'kavram-ayrimi',
      durationSec: 34,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: BIO_BG,
      visualDescription:
        'Dış kaynaklı gen aktarımı (transgenik), virüs vektörüyle genetik materyal taşınması (gen terapisi) ve Dolly fotoğrafı ile Oyalı-Zarife temsili klonlama şeması.',
      visualElements: [
        { id: 'transgenic-card', label: 'Transgenik canlı şeması', role: 'hero' },
        { id: 'gene-therapy-card', label: 'Gen terapisi vektör animasyonu', role: 'process' },
        { id: 'cloning-history-card', label: 'Dolly ve Oyalı-Zarife (2007)', role: 'example' },
      ],
      animations: [
        { id: 'gs18-1', target: 'gene-therapy-card', type: 'move', startRatio: 0.35, endRatio: 0.7, description: 'Virüs vektörü hedef hücreye genetik materyal taşır.' },
        { id: 'gs18-2', target: 'cloning-history-card', type: 'reveal', startRatio: 0.7, endRatio: 1, description: 'Oyalı ve Zarife temsili klonlama şeması açılır.' },
      ],
      onScreenTexts: ['Transgenik canlı', 'Gen terapisi', 'Virüs vektörü', 'Oyalı ve Zarife — 2007'],
      narrationScript:
        'Genetik mühendisliğinin uygulamalarından biri de canlılara dışarıdan gen aktarılmasıdır. Genomuna dış kaynaklı gen eklenmiş canlılara transgenik canlı denir. Gen terapisi ise hastalığa neden olan genetik bozuklukları düzeltmeyi veya etkilerini azaltmayı amaçlar. Bazı uygulamalarda virüs vektörleri kullanılarak hedef hücrelere genetik materyal taşınabilir. Türkiye’de 2007 yılında Oyalı ve Zarife isimli kuzuların klonlanması da biyoteknoloji tarihimizde dikkat çeken örnekler arasındadır.',
      narrationSegments: [
        { text: 'Genetik mühendisliğinin uygulamalarından biri de canlılara dışarıdan gen aktarılmasıdır.' },
        { text: 'Genomuna dış kaynaklı gen eklenmiş canlılara transgenik canlı denir.' },
        { text: 'Gen terapisi ise hastalığa neden olan genetik bozuklukları düzeltmeyi veya etkilerini azaltmayı amaçlar.' },
        { text: 'Bazı uygulamalarda virüs vektörleri kullanılarak hedef hücrelere genetik materyal taşınabilir.' },
        { text: 'Türkiye’de 2007 yılında Oyalı ve Zarife isimli kuzuların klonlanması da biyoteknoloji tarihimizde dikkat çeken örnekler arasındadır.' },
      ],
    },

    // SAHNE 19 — knowledge-challenge
    {
      id: 'gs-scene-19-biyoteknoloji-insan-hayati',
      order: 19,
      title: 'Genetik Mühendisliği İnsanlığa Ne Kazandırıyor?',
      subtitle: 'Sağlık · Tarım · Çevre ve Risk Dengesi',
      learningObjective: 'Genetik mühendisliği ve biyoteknolojinin sağlık, tarım ve toplum üzerindeki etkilerini değerlendirmek.',
      curriculumOutcome: 'BİY.12.1.3.1 — Biyoteknolojinin fayda ve risk değerlendirmesi',
      phase: 'etik-guvenlik',
      durationSec: 33,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#059669',
      backgroundGradient: BIO_BG,
      visualDescription:
        'Ortada DNA odak noktası, çevresinde insülin/aşı (sağlık), tarımsal üretim ve çevresel-sağlık risk değerlendirmesi alanlarının sırayla açılması.',
      visualElements: [
        { id: 'dna-center', label: 'DNA odak noktası', role: 'hero' },
        { id: 'health-apps', label: 'İnsülin ve aşılar', role: 'output' },
        { id: 'agri-env-balance', label: 'Tarım ve risk dengesi', role: 'comparison' },
      ],
      animations: [
        { id: 'gs19-1', target: 'health-apps', type: 'reveal', startRatio: 0.2, endRatio: 0.55, description: 'İnsülin ve aşı uygulamaları açılır.' },
        { id: 'gs19-2', target: 'agri-env-balance', type: 'compare', startRatio: 0.55, endRatio: 1, description: 'Tarım ve olası risk değerlendirmesi tamamlanır.' },
      ],
      onScreenTexts: ['Sağlık', 'Tarım', 'Çevre', 'Fayda ve risk dengesi'],
      narrationScript:
        'Şimdi bütün bu teknolojileri günlük hayatımızla ilişkilendirelim. Diyabet hastalarının kullandığı insülin, rekombinant DNA teknolojisiyle üretilebilir. Aşılar hastalıklardan korunmaya yardımcı olur. Tarımsal biyoteknoloji ise ürün özelliklerinin geliştirilmesinde kullanılabilir. Ancak genetiği değiştirilmiş organizmaların çevre ve sağlık üzerindeki olası etkileri de dikkatle değerlendirilmelidir. Bir teknolojinin faydalı olması kadar, güvenli ve sorumlu kullanılması da önemlidir.',
      narrationSegments: [
        { text: 'Şimdi bütün bu teknolojileri günlük hayatımızla ilişkilendirelim.' },
        { text: 'Diyabet hastalarının kullandığı insülin, rekombinant DNA teknolojisiyle üretilebilir.' },
        { text: 'Aşılar hastalıklardan korunmaya yardımcı olur.' },
        { text: 'Tarımsal biyoteknoloji ise ürün özelliklerinin geliştirilmesinde kullanılabilir.' },
        { text: 'Ancak genetiği değiştirilmiş organizmaların çevre ve sağlık üzerindeki olası etkileri de dikkatle değerlendirilmelidir.' },
        { text: 'Bir teknolojinin faydalı olması kadar, güvenli ve sorumlu kullanılması da önemlidir.' },
      ],
    },

    // SAHNE 20 — knowledge-challenge (3 aşama: Özet, 3 Çözümlü Kontrol Sorusu, Kapanış Etkinliği)
    {
      id: 'gs-scene-20-ozet-kontrol-kapanis',
      order: 20,
      title: 'Büyük Özet, Kontrol Soruları ve Kapanış',
      subtitle: 'Görsel Özet · 3 Çözümlü Soru · Düşün ve Yorumla',
      learningObjective: 'Konunun temel kavramlarını sentezlemek, üç soruyla öğrenmeyi kontrol etmek ve bilimsel-etik değerlendirme yapmak.',
      curriculumOutcome: 'BİY.12.1.2 & BİY.12.1.3 — Bütüncül sentez ve değerlendirme',
      phase: 'degerlendirme',
      durationSec: 155,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0D9488',
      backgroundGradient: BIO_BG,
      visualDescription:
        'Üç aşamalı final: (A) DNA → mRNA → Protein → Biyoteknoloji özeti, (B) 5 saniye düşünme süreli 3 çözümlü kontrol sorusu, (C) GDO fayda-risk değerlendirmesi.',
      visualElements: [
        { id: 'stage-a-summary', label: 'Aşama A: Görsel Özet', role: 'hero' },
        { id: 'stage-b-quiz', label: 'Aşama B: 3 Çözümlü Kontrol Sorusu', role: 'comparison' },
        { id: 'stage-c-closing', label: 'Aşama C: Düşün ve Yorumla', role: 'output' },
      ],
      animations: [
        { id: 'gs20-1', target: 'stage-a-summary', type: 'draw', startRatio: 0, endRatio: 0.2, description: 'Bütüncül bilgi akışı özetlenir.' },
        { id: 'gs20-2', target: 'stage-b-quiz', type: 'compare', startRatio: 0.2, endRatio: 0.8, description: 'Üç kontrol sorusu 5 sn düşünme süresiyle çözülür.' },
        { id: 'gs20-3', target: 'stage-c-closing', type: 'reveal', startRatio: 0.8, endRatio: 1, description: 'Kapanış değerlendirme sorusu sunulur.' },
      ],
      onScreenTexts: ['DNA → RNA → Protein', 'Kontrol Soruları', 'Düşün ve Yorumla'],
      narrationScript:
        'Artık DNA’daki bilginin nasıl proteine dönüştüğünü biliyoruz. DNA’daki üçlü şifreler genetik kodu oluşturur. Transkripsiyonla mRNA sentezlenir. Translasyonda mRNA, ribozomda okunur ve amino asitler birleşerek polipeptit zincirini oluşturur. Polizom aynı proteinden daha fazla üretilmesini sağlar. Genetik mühendisliği ve biyoteknoloji ise bu bilgiyi sağlık, tarım ve bilimsel araştırmalarda kullanmamıza yardımcı olur. Şimdi bilgimizi üç soruyla kontrol edelim. Birinci soru: Aşağıdakilerden hangisi kodon ve antikodon arasındaki farkı doğru açıklar? A) Kodon tRNA’da, antikodon DNA’da bulunur. B) Kodon mRNA’da, antikodon tRNA’da bulunur. C) İkisi de yalnızca DNA üzerinde bulunur. D) Kodon amino asidi, antikodon ribozomu temsil eder. Düşünmek için beş saniyen var. Önce kodonun bulunduğu molekülü hatırlayalım. Kodon, mRNA üzerindeki üçlü nükleotit dizisidir. Antikodon ise tRNA üzerinde bulunur. Bu nedenle doğru cevap B seçeneğidir. İkinci soru: DNA’daki genetik bilginin mRNA’ya aktarılması hangi olayla gerçekleşir? A) Translasyon. B) Polizom oluşumu. C) Transkripsiyon. D) Jel elektroforez. Düşünmek için beş saniyen var. DNA’dan RNA sentezlenmesi transkripsiyondur. Bu sırada RNA polimeraz görev yapar. Translasyon ise mRNA’daki bilginin ribozomda okunarak amino asit dizisine dönüştürülmesidir. Bu nedenle doğru cevap C seçeneğidir. Üçüncü soru: DNA parçalarını büyüklüklerine göre ayırmak için hangi yöntem kullanılır? A) PCR. B) Jel elektroforez. C) Transkripsiyon. D) Gen terapisi. Düşünmek için beş saniyen var. PCR, DNA örneklerini çoğaltmak için kullanılır. Jel elektroforez ise DNA parçalarını büyüklüklerine göre ayırır. Bu nedenle soruda aranan yöntem jel elektroforezdir. Doğru cevap B seçeneğidir. Şimdi sıra sende. Genetiği değiştirilmiş organizmaların tarım ve tıptaki faydalarını düşün. Bu teknolojiler hastalıklarla mücadeleye ve tarımsal üretime katkı sağlayabilir. Ancak çevre ve sağlık üzerindeki olası etkileri de değerlendirilmelidir. Sence bu teknolojiler hangi koşullarda kullanılmalı? Karar verirken bilimsel kanıtları, insan sağlığını ve çevresel sürdürülebilirliği birlikte düşün.',
      narrationSegments: [
        // Aşama A
        { text: 'Artık DNA’daki bilginin nasıl proteine dönüştüğünü biliyoruz.' },
        { text: 'DNA’daki üçlü şifreler genetik kodu oluşturur.' },
        { text: 'Transkripsiyonla mRNA sentezlenir.' },
        { text: 'Translasyonda mRNA, ribozomda okunur ve amino asitler birleşerek polipeptit zincirini oluşturur.' },
        { text: 'Polizom aynı proteinden daha fazla üretilmesini sağlar.' },
        { text: 'Genetik mühendisliği ve biyoteknoloji ise bu bilgiyi sağlık, tarım ve bilimsel araştırmalarda kullanmamıza yardımcı olur.' },
        // Aşama B - Soru 1
        { text: 'Şimdi bilgimizi üç soruyla kontrol edelim.' },
        { text: 'Birinci soru: Aşağıdakilerden hangisi kodon ve antikodon arasındaki farkı doğru açıklar?' },
        { text: 'A) Kodon tRNA’da, antikodon DNA’da bulunur. B) Kodon mRNA’da, antikodon tRNA’da bulunur. C) İkisi de yalnızca DNA üzerinde bulunur. D) Kodon amino asidi, antikodon ribozomu temsil eder.' },
        { text: 'Düşünmek için beş saniyen var.', pauseAfterSec: 5 },
        { text: 'Önce kodonun bulunduğu molekülü hatırlayalım.' },
        { text: 'Kodon, mRNA üzerindeki üçlü nükleotit dizisidir.' },
        { text: 'Antikodon ise tRNA üzerinde bulunur.' },
        { text: 'Bu nedenle doğru cevap B seçeneğidir.' },
        // Aşama B - Soru 2
        { text: 'İkinci soru: DNA’daki genetik bilginin mRNA’ya aktarılması hangi olayla gerçekleşir?' },
        { text: 'A) Translasyon. B) Polizom oluşumu. C) Transkripsiyon. D) Jel elektroforez.' },
        { text: 'Düşünmek için beş saniyen var.', pauseAfterSec: 5 },
        { text: 'DNA’dan RNA sentezlenmesi transkripsiyondur.' },
        { text: 'Bu sırada RNA polimeraz görev yapar.' },
        { text: 'Translasyon ise mRNA’daki bilginin ribozomda okunarak amino asit dizisine dönüştürülmesidir.' },
        { text: 'Bu nedenle doğru cevap C seçeneğidir.' },
        // Aşama B - Soru 3
        { text: 'Üçüncü soru: DNA parçalarını büyüklüklerine göre ayırmak için hangi yöntem kullanılır?' },
        { text: 'A) PCR. B) Jel elektroforez. C) Transkripsiyon. D) Gen terapisi.' },
        { text: 'Düşünmek için beş saniyen var.', pauseAfterSec: 5 },
        { text: 'PCR, DNA örneklerini çoğaltmak için kullanılır.' },
        { text: 'Jel elektroforez ise DNA parçalarını büyüklüklerine göre ayırır.' },
        { text: 'Bu nedenle soruda aranan yöntem jel elektroforezdir.' },
        { text: 'Doğru cevap B seçeneğidir.' },
        // Aşama C
        { text: 'Şimdi sıra sende.' },
        { text: 'Genetiği değiştirilmiş organizmaların tarım ve tıptaki faydalarını düşün.' },
        { text: 'Bu teknolojiler hastalıklarla mücadeleye ve tarımsal üretime katkı sağlayabilir.' },
        { text: 'Ancak çevre ve sağlık üzerindeki olası etkileri de değerlendirilmelidir.' },
        { text: 'Sence bu teknolojiler hangi koşullarda kullanılmalı?' },
        { text: 'Karar verirken bilimsel kanıtları, insan sağlığını ve çevresel sürdürülebilirliği birlikte düşün.' },
      ],
    },
  ],
};
