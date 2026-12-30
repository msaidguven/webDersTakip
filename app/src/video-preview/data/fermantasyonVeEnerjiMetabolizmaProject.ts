import type { PreviewLessonProject } from '../types';

const BIO_BG = 'linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)';
const BADGE_LABEL = '10. Sınıf · Biyoloji · 15. Hafta';

export const fermantasyonVeEnerjiMetabolizmaProject: PreviewLessonProject = {
  id: 'preview-fermantasyon-ve-enerji-metabolizma-iliskisi',
  slug: 'fermantasyon-ve-enerji-metabolizma-iliskisi',
  gradeLabel: '10. Sınıf',
  subjectLabel: 'Biyoloji',
  unitLabel: 'Enerji',
  topicTitle: 'Fermantasyon ve Enerji-Metabolizma İlişkisi',
  sourceRoute:
    'https://www.derstakip.net/10-sinif/biyoloji/enerji/fermantasyon-ve-enerji-metabolizma-iliskisi',
  outcomes: [
    'BİY.10.1.9 — Fermantasyon ile ilgili deney yapabilme',
    'BİY.10.1.10 — Besinlerden elde edilen enerjinin canlının metabolik süreçlerine katkısı ile ilgili bilimsel çıkarım yapabilme',
  ],
  chapters: [
    {
      id: 'bolum-1-fermantasyon-temeli',
      title: '1. Bölüm: Fermantasyon ve Etil Alkol',
      subtitle: 'Merak kancası, NAD+ yenilenmesi ve etil alkol fermantasyonu',
      sceneIds: [
        'fem-scene-01-merak-kancasi',
        'fem-scene-02-fermantasyon-mantigi',
        'fem-scene-03-etil-alkol-mekanizma',
        'fem-scene-04-etil-alkol-ornekler',
      ],
    },
    {
      id: 'bolum-2-fermantasyon-deneyi',
      title: '2. Bölüm: Fermantasyon Deneyi (BİY.10.1.9)',
      subtitle: 'Deney tasarımı, değişkenler, sıcaklık etkisi ve gaz çıkışı analizi',
      sceneIds: [
        'fem-scene-05-deney-duzenegi',
        'fem-scene-06-deney-degiskenleri',
        'fem-scene-07-sicaklik-etkisi',
        'fem-scene-08-gaz-olcumu-analizi',
      ],
    },
    {
      id: 'bolum-3-laktik-asit-karsilastirma',
      title: '3. Bölüm: Laktik Asit ve Karşılaştırma',
      subtitle: 'Laktik asit yolu, görüldüğü yerler, tablo karşılaştırma ve kontrol sorusu',
      sceneIds: [
        'fem-scene-09-laktik-asit-mekanizma',
        'fem-scene-10-laktik-asit-ornekler',
        'fem-scene-11-iki-yol-karsilastirma',
        'fem-scene-12-soru-deney',
      ],
    },
    {
      id: 'bolum-4-enerji-metabolizma',
      title: '4. Bölüm: Enerji-Metabolizma İlişkisi (BİY.10.1.10)',
      subtitle: 'ATP-ADP döngüsü, besin enerjileri, anabolizma-katabolizma ve bazal metabolizma',
      sceneIds: [
        'fem-scene-13-atp-adp-dongusu',
        'fem-scene-14-besinlerin-enerji-icerigi',
        'fem-scene-15-anabolizma-katabolizma',
        'fem-scene-16-atp-kullanim-alanlari',
        'fem-scene-17-verimlilik-karsilastirma',
        'fem-scene-18-bazal-metabolizma-dengesi',
        'fem-scene-19-soru-metabolizma',
        'fem-scene-20-butuncul-sentez',
        'fem-scene-21-soru-karsilastirma',
        'fem-scene-22-kapanis',
      ],
    },
  ],
  scenes: [
    // SAHNE 01
    {
      id: 'fem-scene-01-merak-kancasi',
      order: 1,
      title: 'Fermantasyon ve Enerji-Metabolizma',
      subtitle: 'Oksijen olmadan yaşam enerjisi nasıl üretilir?',
      learningObjective: 'Fermantasyon konusuna günlük hayattan somut bir merak sorusuyla giriş yapmak.',
      curriculumOutcome: 'BİY.10.1.9 — Fermantasyona giriş',
      phase: 'merak-uyandirma',
      durationSec: 20,
      transition: 'zoom-through',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0D9488',
      backgroundGradient: BIO_BG,
      visualDescription:
        'Kabaran ekmek hamuru fotoğrafı ve yanında yükselen CO₂ gaz kabarcıklarıyla merak uyandıran açılış.',
      visualElements: [
        { id: 'bread-photo', label: 'Kabaran ekmek hamuru', role: 'hero' },
        { id: 'co2-bubbles', label: 'CO₂ gaz kabarcıkları', role: 'effect' },
        { id: 'hook-badge', label: 'Başlık bandı', role: 'label' },
      ],
      animations: [
        { id: 'f01-1', target: 'bread-photo', type: 'camera-zoom', startRatio: 0, endRatio: 0.6, description: 'Hamur dokusuna yumuşak kamera yaklaşması.' },
        { id: 'f01-2', target: 'co2-bubbles', type: 'travel', startRatio: 0.35, endRatio: 1, description: 'Kabarcıklar yukarı doğru hareket eder.' },
      ],
      onScreenTexts: ['Oksijen Olmadan Enerji?', 'Fermantasyon', 'Enerji-Metabolizma'],
      narrationScript:
        'Fırından yeni çıkmış bir ekmeğin içi neden gözeneklidir? Ağzı kapalı bir kapta oksijen olmasa bile maya hücreleri nasıl enerji üretir? Cevap, fermantasyonda ve hücrenin enerji dengesinde gizli.',
      narrationSegments: [
        { text: 'Fırından yeni çıkmış bir ekmeğin içi neden gözeneklidir?' },
        { text: 'Ağzı kapalı bir kapta oksijen olmasa bile maya hücreleri nasıl enerji üretir?' },
        { text: 'Cevap, fermantasyonda ve hücrenin enerji dengesinde gizli.' },
      ],
    },

    // SAHNE 02
    {
      id: 'fem-scene-02-fermantasyon-mantigi',
      order: 2,
      title: 'Fermantasyonun Temel Mantığı',
      subtitle: 'Sitoplazmada ETS olmadan NAD⁺ yenilenmesi',
      learningObjective: 'Fermantasyonun temel amacının NAD⁺ koenzimini yenileyerek glikolizin sürmesini sağlamak olduğunu kavramak.',
      curriculumOutcome: 'BİY.10.1.9 — Fermantasyon mekanizmasının temeli',
      phase: 'kavram-ogretimi',
      durationSec: 22,
      transition: 'camera-pan',
      badgeLabel: BADGE_LABEL,
      accentColor: '#D97706',
      backgroundGradient: BIO_BG,
      visualDescription:
        'Sitoplazma içinde glikozun piruvata yıkılması, NADH oluşumu ve ETS kullanılmadan hidrojenlerin organik son ürüne aktarılıp NAD⁺ molekülünün geri kazanılması.',
      visualElements: [
        { id: 'glycolysis', label: 'Glikoliz basamağı', role: 'process' },
        { id: 'nadh-flow', label: 'NADH hidrojen aktarımı', role: 'diagram' },
        { id: 'nad-cycle', label: 'NAD⁺ yenilenme döngüsü', role: 'output' },
      ],
      animations: [
        { id: 'f02-1', target: 'glycolysis', type: 'reveal', startRatio: 0, endRatio: 0.35, description: 'Glikoz 2 piruvata parçalanır.' },
        { id: 'f02-2', target: 'nadh-flow', type: 'travel', startRatio: 0.35, endRatio: 0.72, description: 'NADH hidrojenlerini son ürüne aktarır.' },
        { id: 'f02-3', target: 'nad-cycle', type: 'draw', startRatio: 0.68, endRatio: 1, description: 'NAD⁺ döngüsü kapanarak glikolizi besler.' },
      ],
      onScreenTexts: ['Glikoz → 2 Piruvat', 'ETS Kullanılmaz', 'NAD⁺ Yenilenir', 'Net 2 ATP'],
      narrationScript:
        'Oksijen olmadığında elektron taşıma sistemi çalışamaz. Hücre glikolizle net 2 ATP üretmeye devam edebilmek için NADH molekülünü yükseltger. Böylece NAD artı yeniden oluşur ve glikoliz durmadan sürer.',
      narrationSegments: [
        { text: 'Oksijen olmadığında elektron taşıma sistemi çalışamaz.' },
        { text: 'Hücre glikolizle net 2 ATP üretmeye devam edebilmek için NADH molekülünü yükseltger.' },
        { text: 'Böylece NAD artı yeniden oluşur ve glikoliz durmadan sürer.' },
      ],
    },

    // SAHNE 03
    {
      id: 'fem-scene-03-etil-alkol-mekanizma',
      order: 3,
      title: 'Etil Alkol Fermantasyonu',
      subtitle: 'Piruvattan asetaldehit ve CO₂ üzerinden etil alkole',
      learningObjective: 'Etil alkol fermantasyonunun karbon dönüşümünü ve karbondioksit çıkışını açıklamak.',
      curriculumOutcome: 'BİY.10.1.9 — Etil alkol fermantasyonu',
      phase: 'kavram-ogretimi',
      durationSec: 23,
      transition: 'masked-reveal',
      badgeLabel: BADGE_LABEL,
      accentColor: '#D97706',
      backgroundGradient: BIO_BG,
      visualDescription:
        'Sol tarafta gerçek maya mantarı mikroskop görüntüsü, sağ tarafta 3C piruvattan CO₂ ayrılarak 2C asetaldehit ve 2C etil alkol oluşumu.',
      visualElements: [
        { id: 'yeast-photo', label: 'Maya mantarı mikroskop görüntüsü', role: 'hero' },
        { id: 'carbon-pathway', label: '3C → 2C asetaldehit → 2C etil alkol', role: 'diagram' },
      ],
      animations: [
        { id: 'f03-1', target: 'yeast-photo', type: 'reveal', startRatio: 0, endRatio: 0.3, description: 'Maya hücresi net görünür.' },
        { id: 'f03-2', target: 'carbon-pathway', type: 'travel', startRatio: 0.25, endRatio: 0.95, description: 'CO₂ yükselir ve etil alkol oluşur.' },
      ],
      onScreenTexts: ['3C Piruvat', 'CO₂ ↑', '2C Asetaldehit', '2C Etil Alkol'],
      narrationScript:
        'Etil alkol fermantasyonu maya mantarlarında sık görülür. Önce üç karbonlu piruvattan bir karbondioksit gazı ayrılır ve iki karbonlu asetaldehit oluşur. Ardından NADH hidrojenlerini vererek asetaldehiti etil alkole dönüştürür.',
      narrationSegments: [
        { text: 'Etil alkol fermantasyonu maya mantarlarında sık görülür.' },
        { text: 'Önce üç karbonlu piruvattan bir karbondioksit gazı ayrılır ve iki karbonlu asetaldehit oluşur.' },
        { text: 'Ardından NADH hidrojenlerini vererek asetaldehiti etil alkole dönüştürür.' },
      ],
    },

    // SAHNE 04
    {
      id: 'fem-scene-04-etil-alkol-ornekler',
      order: 4,
      title: 'Etil Alkol Fermantasyonu: Örnekler',
      subtitle: 'Doğada ve günlük yaşamda nerelerde görülür?',
      learningObjective: 'Etil alkol fermantasyonunu gerçekleştiren canlıları ve günlük sonuçlarını tanımak.',
      curriculumOutcome: 'BİY.10.1.9 — Etil alkol fermantasyonu örnekleri',
      phase: 'uygulamali-karsilastirma',
      durationSec: 21,
      transition: 'layered-slide',
      badgeLabel: BADGE_LABEL,
      accentColor: '#059669',
      backgroundGradient: BIO_BG,
      visualDescription:
        'Üç eşit fotoğraf kartında maya mantarı SEM görüntüsü, çimlenen bitki tohumları ve kabaran ekmek hamuru sırayla belirir.',
      visualElements: [
        { id: 'yeast-sem', label: 'Maya mantarı SEM', role: 'example' },
        { id: 'plant-seed', label: 'Çimlenen tohum', role: 'example' },
        { id: 'bread-dough', label: 'Kabaran hamur', role: 'example' },
      ],
      animations: [
        { id: 'f04-1', target: 'yeast-sem', type: 'reveal', startRatio: 0, endRatio: 0.35, description: 'Maya kartı net başlar.' },
        { id: 'f04-2', target: 'plant-seed', type: 'slide-in', startRatio: 0.35, endRatio: 0.65, description: 'Tohum kartı açılır.' },
        { id: 'f04-3', target: 'bread-dough', type: 'camera-zoom', startRatio: 0.65, endRatio: 1, description: 'Hamurun CO₂ ile kabarması vurgulanır.' },
      ],
      onScreenTexts: ['Maya Mantarları', 'Bitki Tohumları', 'Ekmek Hamuru'],
      narrationScript:
        'Tomurcuklanan maya mantarları bu yolun en bilinen canlılarıdır. Toprak altında oksijen azalınca bazı bitki tohumları da geçici olarak bu yolu kullanır. Ekmek hamurundaki gözenekler ise biriken karbondioksit gazı sayesinde oluşur.',
      narrationSegments: [
        { text: 'Tomurcuklanan maya mantarları bu yolun en bilinen canlılarıdır.' },
        { text: 'Toprak altında oksijen azalınca bazı bitki tohumları da geçici olarak bu yolu kullanır.' },
        { text: 'Ekmek hamurundaki gözenekler ise biriken karbondioksit gazı sayesinde oluşur.' },
      ],
    },

    // SAHNE 05
    {
      id: 'fem-scene-05-deney-duzenegi',
      order: 5,
      title: 'Fermantasyon Deneyi Tasarımı',
      subtitle: 'Deney grubu ve kontrol grubunun kurulması',
      learningObjective: 'BİY.10.1.9 kapsamında şekerli ve şekersiz iki düzenekle fermantasyon deneyi tasarlamak.',
      curriculumOutcome: 'BİY.10.1.9 — Fermantasyon ile ilgili deney tasarlama',
      phase: 'uygulama',
      durationSec: 25,
      transition: 'iris-reveal',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: BIO_BG,
      visualDescription:
        'Yan yana iki erlenmayer deney düzeneği: Deney grubunda ılık su + maya + şeker varken balon hızla şişer; kontrol grubunda şeker yoktur ve balon sönük kalır.',
      visualElements: [
        { id: 'exp-flask', label: 'Deney grubu düzeneği', role: 'hero' },
        { id: 'ctrl-flask', label: 'Kontrol grubu düzeneği', role: 'comparison' },
        { id: 'balloon-inflation', label: 'Balon şişme animasyonu', role: 'effect' },
      ],
      animations: [
        { id: 'f05-1', target: 'exp-flask', type: 'reveal', startRatio: 0, endRatio: 0.35, description: 'İki deney şişesi kurulur.' },
        { id: 'f05-2', target: 'balloon-inflation', type: 'transform', startRatio: 0.45, endRatio: 0.95, description: 'Şekerli şişedeki balon CO₂ ile şişer.' },
      ],
      onScreenTexts: ['Deney Grubu: Ilık Su + Maya + Şeker', 'Kontrol Grubu: Ilık Su + Maya', 'Balon Şişer = CO₂'],
      narrationScript:
        'Şimdi gerçek bir fermantasyon deneyi tasarlayalım. İlk şişeye ılık su, maya ve şeker koyup ağzına balon geçiririz. Kontrol şişesine ise şeker eklemeyiz. Bir süre sonra şekerli şişedeki balon karbondioksit gazıyla hızla şişerken kontrol balonu sönük kalır.',
      narrationSegments: [
        { text: 'Şimdi gerçek bir fermantasyon deneyi tasarlayalım.' },
        { text: 'İlk şişeye ılık su, maya ve şeker koyup ağzına balon geçiririz.' },
        { text: 'Kontrol şişesine ise şeker eklemeyiz.' },
        { text: 'Bir süre sonra şekerli şişedeki balon karbondioksit gazıyla hızla şişerken kontrol balonu sönük kalır.' },
      ],
    },

    // SAHNE 06
    {
      id: 'fem-scene-06-deney-degiskenleri',
      order: 6,
      title: 'Deney Değişkenlerini Belirleyelim',
      subtitle: 'Bağımsız, bağımlı ve kontrollü değişkenler',
      learningObjective: 'Fermantasyon deneyinde değişkenleri doğru sınıflandırmak.',
      curriculumOutcome: 'BİY.10.1.9 — Deney değişkenleri ve bilimsel yöntem',
      phase: 'kavram-ayrimi',
      durationSec: 23,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#7C3AED',
      backgroundGradient: BIO_BG,
      visualDescription:
        'Üç aşamalı deney değişkeni şeması: Araştırmacının değiştirdiği bağımsız değişken (şeker), ölçülen bağımlı değişken (CO₂/balon hacmi) ve sabit tutulan kontrollü değişkenler.',
      visualElements: [
        { id: 'indep-var', label: 'Bağımsız değişken', role: 'concept' },
        { id: 'dep-var', label: 'Bağımlı değişken', role: 'concept' },
        { id: 'ctrl-var', label: 'Kontrollü değişkenler', role: 'concept' },
      ],
      animations: [
        { id: 'f06-1', target: 'indep-var', type: 'reveal', startRatio: 0, endRatio: 0.35, description: 'Şeker varlığı vurgulanır.' },
        { id: 'f06-2', target: 'dep-var', type: 'draw', startRatio: 0.35, endRatio: 0.7, description: 'Ölçülen sonuç oku çizilir.' },
        { id: 'f06-3', target: 'ctrl-var', type: 'reveal', startRatio: 0.7, endRatio: 1, description: 'Sabit tutulan koşullar açılır.' },
      ],
      onScreenTexts: ['Bağımsız: Şeker Varlığı', 'Bağımlı: CO₂ ve Balon Hacmi', 'Kontrollü: Sıcaklık, Su, Maya'],
      narrationScript:
        'Bu deneyde araştırmacının bilinçli olarak değiştirdiği şeker varlığı bağımsız değişkendir. Bunun sonucunda oluşan gaz çıkışı ve balon hacmi bağımlı değişkendir. Sıcaklık, su miktarı ve maya miktarı ise eşit tutulan kontrollü değişkenlerdir.',
      narrationSegments: [
        { text: 'Bu deneyde araştırmacının bilinçli olarak değiştirdiği şeker varlığı bağımsız değişkendir.' },
        { text: 'Bunun sonucunda oluşan gaz çıkışı ve balon hacmi bağımlı değişkendir.' },
        { text: 'Sıcaklık, su miktarı ve maya miktarı ise eşit tutulan kontrollü değişkenlerdir.' },
      ],
    },

    // SAHNE 07
    {
      id: 'fem-scene-07-sicaklik-etkisi',
      order: 7,
      title: 'Sıcaklık ve Fermantasyon Hızı',
      subtitle: 'Enzim aktivitesinin gaz çıkışına etkisi',
      learningObjective: 'Sıcaklık artışının önce hızı artırdığını, aşırı sıcakta enzimlerin bozulduğunu grafikten yorumlamak.',
      curriculumOutcome: 'BİY.10.1.9 — Deney sonuçlarını analiz etme',
      phase: 'kavram-ogretimi',
      durationSec: 23,
      transition: 'scale-morph',
      badgeLabel: BADGE_LABEL,
      accentColor: '#E11D48',
      backgroundGradient: BIO_BG,
      visualDescription:
        'Sıcaklık-gaz çıkışı eğri grafiği canlı çizilir; 10°C soğukta yavaş, 35°C optimumda en yüksek, 70°C yüksek sıcakta denatürasyon nedeniyle sıfıra yaklaşan hız gösterilir.',
      visualElements: [
        { id: 'temp-curve', label: 'Sıcaklık-hız eğrisi', role: 'visualization' },
        { id: 'optimum-marker', label: 'Optimum 35°C işareti', role: 'annotation' },
        { id: 'denat-marker', label: '70°C denatürasyon uyarısı', role: 'warning' },
      ],
      animations: [
        { id: 'f07-1', target: 'temp-curve', type: 'draw', startRatio: 0.1, endRatio: 0.85, description: 'Grafik eğrisi soldan sağa çizilir.' },
        { id: 'f07-2', target: 'optimum-marker', type: 'highlight', startRatio: 0.4, endRatio: 0.7, description: '35°C zirve noktası vurgulanır.' },
        { id: 'f07-3', target: 'denat-marker', type: 'reveal', startRatio: 0.72, endRatio: 1, description: '70°C düşüşü açıklanır.' },
      ],
      onScreenTexts: ['10°C: Yavaş', '35°C: En Hızlı (Optimum)', '70°C: Enzim Bozulur'],
      narrationScript:
        'Fermantasyon enzimlerle gerçekleştiği için sıcaklığa çok duyarlıdır. On santigrat derecede gaz çıkışı oldukça yavaştır. Otuz beş derece civarında optimum hıza ulaşır. Yetmiş derece gibi yüksek sıcaklıklarda ise enzimler denatüre olur ve fermantasyon durur.',
      narrationSegments: [
        { text: 'Fermantasyon enzimlerle gerçekleştiği için sıcaklığa çok duyarlıdır.' },
        { text: 'On santigrat derecede gaz çıkışı oldukça yavaştır.' },
        { text: 'Otuz beş derece civarında optimum hıza ulaşır.' },
        { text: 'Yetmiş derece gibi yüksek sıcaklıklarda ise enzimler denatüre olur ve fermantasyon durur.' },
      ],
    },

    // SAHNE 08
    {
      id: 'fem-scene-08-gaz-olcumu-analizi',
      order: 8,
      title: 'Deney Verilerini Analiz Edelim',
      subtitle: 'Süreye bağlı balon çevresi ve CO₂ artışı',
      learningObjective: 'Sayısal deney verilerinden etil alkol fermantasyonunun hızını çıkarımlamak.',
      curriculumOutcome: 'BİY.10.1.9 — Verileri analiz etme ve açıklama',
      phase: 'veri-duzenleme',
      durationSec: 22,
      transition: 'camera-pan',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0D9488',
      backgroundGradient: BIO_BG,
      visualDescription:
        'Beşer dakikalık aralıklarla ölçülen balon çapı çubuk grafiği yükselir ve yandaki çıkarım kartıyla CO₂ üretiminin enerji dönüşümünün kanıtı olduğu gösterilir.',
      visualElements: [
        { id: 'bar-chart', label: 'Zaman-balon çapı grafiği', role: 'visualization' },
        { id: 'analysis-card', label: 'Bilimsel çıkarım kutusu', role: 'output' },
      ],
      animations: [
        { id: 'f08-1', target: 'bar-chart', type: 'transform', startRatio: 0.1, endRatio: 0.72, description: 'Veri sütunları zamanla yükselir.' },
        { id: 'f08-2', target: 'analysis-card', type: 'reveal', startRatio: 0.62, endRatio: 1, description: 'Çıkarım kartı açılır.' },
      ],
      onScreenTexts: ['0 dk: 4 cm', '10 dk: 9 cm', '20 dk: 14 cm', '30 dk: 17 cm', 'Kanıt: CO₂ Çıkışı'],
      narrationScript:
        'Deney boyunca balon çevresini düzenli ölçersek veriler tabloda hızla büyür. Başlangıçta dört santimetre olan çevre, yirminci dakikada on dört santimetreye çıkar. Biriken bu gaz, maya hücrelerinin etil alkol fermantasyonu yaptığının somut kanıtıdır.',
      narrationSegments: [
        { text: 'Deney boyunca balon çevresini düzenli ölçersek veriler tabloda hızla büyür.' },
        { text: 'Başlangıçta dört santimetre olan çevre, yirminci dakikada on dört santimetreye çıkar.' },
        { text: 'Biriken bu gaz, maya hücrelerinin etil alkol fermantasyonu yaptığının somut kanıtıdır.' },
      ],
    },

    // SAHNE 09
    {
      id: 'fem-scene-09-laktik-asit-mekanizma',
      order: 9,
      title: 'Laktik Asit Fermantasyonu',
      subtitle: 'CO₂ çıkışı olmadan doğrudan 3C dönüşümü',
      learningObjective: 'Laktik asit fermantasyonunda piruvatın CO₂ kaybetmeden laktik aside dönüştüğünü açıklamak.',
      curriculumOutcome: 'BİY.10.1.9 — Laktik asit fermantasyonu',
      phase: 'kavram-ogretimi',
      durationSec: 21,
      transition: 'masked-reveal',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: BIO_BG,
      visualDescription:
        '3 karbonlu piruvat molekülünün NADH hidrojenlerini alarak karbon sayısı değişmeden doğrudan 3 karbonlu laktik aside dönüşümü ve CO₂ çıkışı yok vurgusu.',
      visualElements: [
        { id: 'pyruvate', label: '3C Piruvat', role: 'input' },
        { id: 'lactate', label: '3C Laktik asit', role: 'output' },
        { id: 'no-co2-badge', label: 'CO₂ çıkışı yok etiketi', role: 'annotation' },
      ],
      animations: [
        { id: 'f09-1', target: 'pyruvate', type: 'reveal', startRatio: 0, endRatio: 0.3, description: 'Piruvat sabit başlar.' },
        { id: 'f09-2', target: 'lactate', type: 'travel', startRatio: 0.3, endRatio: 0.78, description: 'Hidrojen aktarımıyla laktik asit oluşur.' },
        { id: 'f09-3', target: 'no-co2-badge', type: 'highlight', startRatio: 0.72, endRatio: 1, description: 'CO₂ yok vurgusu açılır.' },
      ],
      onScreenTexts: ['3C Piruvat', 'NADH → NAD⁺', '3C Laktik Asit', 'CO₂ ÇIKIŞI YOK'],
      narrationScript:
        'Laktik asit fermantasyonunda ise ara basamak yoktur. Üç karbonlu piruvat, NADH molekülünden hidrojen alarak doğrudan üç karbonlu laktik aside dönüşür. Bu nedenle karbon sayısı korunur ve asla karbondioksit çıkışı gerçekleşmez.',
      narrationSegments: [
        { text: 'Laktik asit fermantasyonunda ise ara basamak yoktur.' },
        { text: 'Üç karbonlu piruvat, NADH molekülünden hidrojen alarak doğrudan üç karbonlu laktik aside dönüşür.' },
        { text: 'Bu nedenle karbon sayısı korunur ve asla karbondioksit çıkışı gerçekleşmez.' },
      ],
    },

    // SAHNE 10
    {
      id: 'fem-scene-10-laktik-asit-ornekler',
      order: 10,
      title: 'Laktik Asit Fermantasyonu: Nerede?',
      subtitle: 'Yoğurt bakterileri, alyuvar ve çizgili kaslar',
      learningObjective: 'Laktik asit fermantasyonu yapan canlıları ve hücre tiplerini tanımak.',
      curriculumOutcome: 'BİY.10.1.9 — Laktik asit fermantasyonu örnekleri',
      phase: 'uygulamali-karsilastirma',
      durationSec: 21,
      transition: 'layered-slide',
      badgeLabel: BADGE_LABEL,
      accentColor: '#E11D48',
      backgroundGradient: BIO_BG,
      visualDescription:
        'Üç gerçek fotoğraf kartında yoğurt, memeli olgun alyuvarları ve insan çizgili kas dokusu mikroskop görüntüleri sırayla açılır.',
      visualElements: [
        { id: 'yogurt-card', label: 'Yoğurt bakterileri', role: 'example' },
        { id: 'rbc-card', label: 'Memeli olgun alyuvarı', role: 'example' },
        { id: 'muscle-card', label: 'Çizgili kas dokusu', role: 'example' },
      ],
      animations: [
        { id: 'f10-1', target: 'yogurt-card', type: 'reveal', startRatio: 0, endRatio: 0.35, description: 'Yoğurt kartı açık.' },
        { id: 'f10-2', target: 'rbc-card', type: 'slide-in', startRatio: 0.35, endRatio: 0.68, description: 'Alyuvar kartı açılır.' },
        { id: 'f10-3', target: 'muscle-card', type: 'slide-in', startRatio: 0.68, endRatio: 1, description: 'Kas kartı açılır.' },
      ],
      onScreenTexts: ['Yoğurt Bakterileri', 'Olgun Alyuvarlar', 'Çizgili Kaslar'],
      narrationScript:
        'Yoğurt ve peynir bakterileri sütü fermantasyonla yoğurda dönüştürür. Memelilerin olgun alyuvarları mitokondrileri olmadığı için enerji ihtiyacını bu yolla karşılar. İnsan çizgili kasları da yoğun egzersizde oksijen yetmeyince laktik asit fermantasyonu yapar.',
      narrationSegments: [
        { text: 'Yoğurt ve peynir bakterileri sütü fermantasyonla yoğurda dönüştürür.' },
        { text: 'Memelilerin olgun alyuvarları mitokondrileri olmadığı için enerji ihtiyacını bu yolla karşılar.' },
        { text: 'İnsan çizgili kasları da yoğun egzersizde oksijen yetmeyince laktik asit fermantasyonu yapar.' },
      ],
    },

    // SAHNE 11
    {
      id: 'fem-scene-11-iki-yol-karsilastirma',
      order: 11,
      title: 'İki Fermantasyonun Karşılaştırması',
      subtitle: 'Ortak noktalar ve ayırt edici farklar',
      learningObjective: 'Etil alkol ve laktik asit fermantasyonunu temel ölçütlerle karşılaştırmak.',
      curriculumOutcome: 'BİY.10.1.9 — Fermantasyon türlerinin karşılaştırılması',
      phase: 'karsilastirma',
      durationSec: 22,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0D9488',
      backgroundGradient: BIO_BG,
      visualDescription:
        'Temiz karşılaştırma tablosunda son ürün, CO₂ çıkışı, yer, NAD⁺ yenilenmesi ve net ATP kazancı satırları ses sırasıyla aydınlanır.',
      visualElements: [
        { id: 'compare-table', label: 'Karşılaştırma tablosu', role: 'comparison' },
      ],
      animations: [
        { id: 'f11-1', target: 'compare-table', type: 'reveal', startRatio: 0, endRatio: 1, description: 'Satırlar sırayla belirginleşir.' },
      ],
      onScreenTexts: ['Son Ürün', 'CO₂ Çıkışı', 'ATP Kazancı: 2 ATP', 'NAD⁺ Yenilenmesi: Var'],
      narrationScript:
        'İki fermantasyon da sitoplazmada gerçekleşir, ikisinde de NAD artı yenilenir ve net iki ATP kazanılır. Ancak etil alkol fermantasyonunda karbondioksit çıkışı varken laktik asit fermantasyonunda karbondioksit çıkışı olmaz. Ayırt edici en önemli fark budur.',
      narrationSegments: [
        { text: 'İki fermantasyon da sitoplazmada gerçekleşir, ikisinde de NAD artı yenilenir ve net iki ATP kazanılır.' },
        { text: 'Ancak etil alkol fermantasyonunda karbondioksit çıkışı varken laktik asit fermantasyonunda karbondioksit çıkışı olmaz.' },
        { text: 'Ayırt edici en önemli fark budur.' },
      ],
    },

    // SAHNE 12 — SORU 1 (BİY.10.1.9)
    {
      id: 'fem-scene-12-soru-deney',
      order: 12,
      title: 'Hızlı Kontrol: Deney Yorumu',
      subtitle: 'Hangi düzenekte balon şişer?',
      learningObjective: 'Fermantasyon deneyinde gaz çıkışına bağlı balon şişmesini ayırt etmek.',
      curriculumOutcome: 'BİY.10.1.9 — Deney sonuçlarını yorumlama',
      phase: 'dusunme-ve-degerlendirme',
      durationSec: 26,
      transition: 'zoom-through',
      badgeLabel: BADGE_LABEL,
      accentColor: '#D97706',
      backgroundGradient: BIO_BG,
      visualDescription:
        'Çoktan seçmeli soru kartı, düşünme sayacı ve pauseAfterSec sonrasında doğru cevap B ile gerekçeli açıklamanın açılması.',
      visualElements: [
        { id: 'question-card', label: 'Soru ve seçenekler', role: 'hero' },
        { id: 'timer', label: 'Düşünme sayacı', role: 'annotation' },
        { id: 'answer-banner', label: 'Doğru cevap açıklaması', role: 'feedback' },
      ],
      animations: [
        { id: 'f12-1', target: 'question-card', type: 'reveal', startRatio: 0, endRatio: 0.55, description: 'Soru ve seçenekler okunur.' },
        { id: 'f12-2', target: 'timer', type: 'pulse', startRatio: 0.55, endRatio: 0.72, description: 'Düşünme süresi sayar.' },
        { id: 'f12-3', target: 'answer-banner', type: 'highlight', startRatio: 0.72, endRatio: 1, description: 'Doğru cevap ve gerekçe açılır.' },
      ],
      onScreenTexts: ['A) Yoğurt bakterisi', 'B) Ilık şekerli maya', 'C) 80°C maya', 'D) Şekersiz su'],
      narrationScript:
        'Aşağıdaki kaplardan hangisinde balon en hızlı şişer? A yoğurt bakterisi ve süt. B ılık şekerli su ve maya. C seksen derecede şekerli su ve maya. D şekersiz soğuk su ve maya. Doğru cevap B şıkkıdır. Çünkü maya optimum sıcaklıkta etil alkol fermantasyonu yaparak karbondioksit üretir.',
      narrationSegments: [
        { text: 'Aşağıdaki kaplardan hangisinde balon en hızlı şişer?' },
        { text: 'A yoğurt bakterisi ve süt.' },
        { text: 'B ılık şekerli su ve maya.' },
        { text: 'C seksen derecede şekerli su ve maya.' },
        { text: 'D şekersiz soğuk su ve maya.', pauseAfterSec: 4 },
        {
          text: 'Doğru cevap B şıkkıdır. Çünkü maya optimum sıcaklıkta etil alkol fermantasyonu yaparak karbondioksit üretir.',
        },
      ],
    },

    // SAHNE 13 (BİY.10.1.10 BAŞLANGIÇ)
    {
      id: 'fem-scene-13-atp-adp-dongusu',
      order: 13,
      title: 'Besinlerden ATP Enerjisine',
      subtitle: 'Hücrenin evrensel enerji para birimi: ATP',
      learningObjective: 'Besinlerdeki kimyasal bağ enerjisinin ATP-ADP döngüsüyle kullanılabilir enerjiye dönüştüğünü açıklamak.',
      curriculumOutcome: 'BİY.10.1.10 — Besin enerjisinin özellikleri',
      phase: 'kavram-ogretimi',
      durationSec: 22,
      transition: 'scale-morph',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0D9488',
      backgroundGradient: BIO_BG,
      visualDescription:
        'ATP ile ADP + Pi arasındaki çift yönlü fosforilasyon ve defosforilasyon döngüsü; solda besinden gelen enerji, sağda yaşamsal olaylara giden enerji okları.',
      visualElements: [
        { id: 'atp-cycle', label: 'ATP ↔ ADP + Pi döngüsü', role: 'diagram' },
        { id: 'energy-flow', label: 'Enerji giriş ve çıkış okları', role: 'effect' },
      ],
      animations: [
        { id: 'f13-1', target: 'atp-cycle', type: 'draw', startRatio: 0.1, endRatio: 0.8, description: 'Döngü okları tamamlanır.' },
        { id: 'f13-2', target: 'energy-flow', type: 'travel', startRatio: 0.45, endRatio: 1, description: 'Enerji paketleri aktarılır.' },
      ],
      onScreenTexts: ['ADP + Pi + Enerji → ATP', 'Fosforilasyon', 'Defosforilasyon', 'Yüksek Enerjili Bağ'],
      narrationScript:
        'Besinlerin kimyasal bağlarındaki enerji doğrudan kullanılamaz. Hücresel solunum veya fermantasyonla açığa çıkan enerji, ADP molekülüne fosfat eklenerek ATP şeklinde depolanır. ATP hidroliz edildiğinde ise bu enerji hücrenin tüm metabolik işlerinde kullanılır.',
      narrationSegments: [
        { text: 'Besinlerin kimyasal bağlarındaki enerji doğrudan kullanılamaz.' },
        { text: 'Hücresel solunum veya fermantasyonla açığa çıkan enerji, ADP molekülüne fosfat eklenerek ATP şeklinde depolanır.' },
        { text: 'ATP hidroliz edildiğinde ise bu enerji hücrenin tüm metabolik işlerinde kullanılır.' },
      ],
    },

    // SAHNE 14
    {
      id: 'fem-scene-14-besinlerin-enerji-icerigi',
      order: 14,
      title: 'Besin Gruplarının Enerji Değerleri',
      subtitle: 'Karbonhidrat, yağ ve protein karşılaştırması',
      learningObjective: 'Farklı besin gruplarının gram başına sağladığı enerji değerlerini verilerden karşılaştırmak.',
      curriculumOutcome: 'BİY.10.1.10 — Besin enerjisi verilerini toplama ve okuma',
      phase: 'veri-duzenleme',
      durationSec: 23,
      transition: 'layered-slide',
      badgeLabel: BADGE_LABEL,
      accentColor: '#D97706',
      backgroundGradient: BIO_BG,
      visualDescription:
        'Üç gerçek besin fotoğrafı kartı altında gram başına kcal değerini gösteren dinamik çubuk göstergeleri (4 kcal, 9 kcal, 4 kcal).',
      visualElements: [
        { id: 'carbs-card', label: 'Karbonhidratlar (4 kcal/g)', role: 'example' },
        { id: 'fats-card', label: 'Yağlar (9 kcal/g)', role: 'example' },
        { id: 'proteins-card', label: 'Proteinler (4 kcal/g)', role: 'example' },
      ],
      animations: [
        { id: 'f14-1', target: 'carbs-card', type: 'reveal', startRatio: 0, endRatio: 0.35, description: 'Karbonhidrat çubuğu dolar.' },
        { id: 'f14-2', target: 'fats-card', type: 'transform', startRatio: 0.35, endRatio: 0.7, description: 'Yağ en yüksek değere ulaşır.' },
        { id: 'f14-3', target: 'proteins-card', type: 'reveal', startRatio: 0.7, endRatio: 1, description: 'Protein kartı açılır.' },
      ],
      onScreenTexts: ['Karbonhidrat: ~4 kcal/g', 'Yağ: ~9 kcal/g', 'Protein: ~4 kcal/g'],
      narrationScript:
        'Her besin grubu eşit miktarda enerji taşımaz. Bir gram karbonhidrat yaklaşık dört kilokalori enerji verir ve ilk sırada kullanılır. Yağlar ise bol hidrojen içerdikleri için dokuz kilokalori ile en yüksek enerji kaynağıdır. Proteinler de dört kilokalori verir fakat öncelikle yapıya katılır.',
      narrationSegments: [
        { text: 'Her besin grubu eşit miktarda enerji taşımaz.' },
        { text: 'Bir gram karbonhidrat yaklaşık dört kilokalori enerji verir ve ilk sırada kullanılır.' },
        { text: 'Yağlar ise bol hidrojen içerdikleri için dokuz kilokalori ile en yüksek enerji kaynağıdır.' },
        { text: 'Proteinler de dört kilokalori verir fakat öncelikle yapıya katılır.' },
      ],
    },

    // SAHNE 15
    {
      id: 'fem-scene-15-anabolizma-katabolizma',
      order: 15,
      title: 'Anabolizma ve Katabolizma Dengesi',
      subtitle: 'Metabolizma: Yapım ve yıkımın uyumu',
      learningObjective: 'Katabolizmadan üretilen ATP enerjisinin anabolik yapım tepkimelerini nasıl beslediğini açıklamak.',
      curriculumOutcome: 'BİY.10.1.10 — Enerji ve metabolizma ilişkisi',
      phase: 'sistem-mantigi',
      durationSec: 22,
      transition: 'camera-pan',
      badgeLabel: BADGE_LABEL,
      accentColor: '#059669',
      backgroundGradient: BIO_BG,
      visualDescription:
        'Sol blokta yıkım tepkimeleri (katabolizma → ATP çıkışı), ortada enerji köprüsü (ATP), sağ blokta yapım tepkimeleri (anabolizma ← ATP girişi) animasyonla bağlanır.',
      visualElements: [
        { id: 'catabolism', label: 'Katabolizma (Yıkım)', role: 'process' },
        { id: 'atp-bridge', label: 'ATP enerji köprüsü', role: 'diagram' },
        { id: 'anabolism', label: 'Anabolizma (Yapım)', role: 'process' },
      ],
      animations: [
        { id: 'f15-1', target: 'catabolism', type: 'reveal', startRatio: 0, endRatio: 0.35, description: 'Katabolizma ATP üretir.' },
        { id: 'f15-2', target: 'atp-bridge', type: 'travel', startRatio: 0.35, endRatio: 0.7, description: 'ATP yapım koluna taşınır.' },
        { id: 'f15-3', target: 'anabolism', type: 'reveal', startRatio: 0.65, endRatio: 1, description: 'Biyosentez ve onarım başlar.' },
      ],
      onScreenTexts: ['Katabolizma: Yıkım', 'Enerji Köprüsü: ATP', 'Anabolizma: Yapım & Onarım'],
      narrationScript:
        'Hücredeki yapım ve yıkım olaylarının tamamı metabolizmadır. Katabolizma, büyük molekülleri parçalayarak ATP enerjisi açığa çıkarır. Anabolizma ise bu ATP enerjisini harcayarak protein sentezi, büyüme ve yıpranan dokuların onarımını gerçekleştirir.',
      narrationSegments: [
        { text: 'Hücredeki yapım ve yıkım olaylarının tamamı metabolizmadır.' },
        { text: 'Katabolizma, büyük molekülleri parçalayarak ATP enerjisi açığa çıkarır.' },
        { text: 'Anabolizma ise bu ATP enerjisini harcayarak protein sentezi, büyüme ve yıpranan dokuların onarımını gerçekleştirir.' },
      ],
    },

    // SAHNE 16
    {
      id: 'fem-scene-16-atp-kullanim-alanlari',
      order: 16,
      title: 'ATP Hücrede Nerelerde Harcanır?',
      subtitle: 'Yaşamsal metabolik faaliyetler',
      learningObjective: 'Elde edilen ATP enerjisinin vücuttaki temel yaşamsal süreçlere katkısını örneklendirmek.',
      curriculumOutcome: 'BİY.10.1.10 — Metabolik süreçlere katkı',
      phase: 'kavram-ogretimi',
      durationSec: 22,
      transition: 'masked-reveal',
      badgeLabel: BADGE_LABEL,
      accentColor: '#7C3AED',
      backgroundGradient: BIO_BG,
      visualDescription:
        'Merkezdeki ATP kaynağından dört farklı yaşamsal istasyona (kas kasılması, sinirsel iletim, aktif taşıma, biyosentez) ışıklı enerji hatları çizilir.',
      visualElements: [
        { id: 'atp-core', label: 'Merkez ATP kaynağı', role: 'hero' },
        { id: 'stations', label: '4 yaşamsal faaliyet istasyonu', role: 'output' },
      ],
      animations: [
        { id: 'f16-1', target: 'atp-core', type: 'pulse', startRatio: 0, endRatio: 0.3, description: 'ATP merkezi aktiftir.' },
        { id: 'f16-2', target: 'stations', type: 'draw', startRatio: 0.2, endRatio: 1, description: 'Enerji hatları dört istasyona sırayla ulaşır.' },
      ],
      onScreenTexts: ['Kas Kasılması', 'Sinirsel İletim', 'Aktif Taşıma', 'Biyosentez & Onarım'],
      narrationScript:
        'Üretilen ATP enerjisi vücudumuzun her köşesinde çalışır. Koşarken kas kasılmasını sağlar. Düşünürken sinirsel iletimi yürütür. Hücre zarından aktif taşımayı ve dokuların onarımı için biyosentez tepkimelerini mümkün kılar. Ayrıca bir kısmı ısı olarak vücut sıcaklığımızı korur.',
      narrationSegments: [
        { text: 'Üretilen ATP enerjisi vücudumuzun her köşesinde çalışır.' },
        { text: 'Koşarken kas kasılmasını sağlar.' },
        { text: 'Düşünürken sinirsel iletimi yürütür.' },
        { text: 'Hücre zarından aktif taşımayı ve dokuların onarımı için biyosentez tepkimelerini mümkün kılar.' },
        { text: 'Ayrıca bir kısmı ısı olarak vücut sıcaklığımızı korur.' },
      ],
    },

    // SAHNE 17
    {
      id: 'fem-scene-17-verimlilik-karsilastirma',
      order: 17,
      title: 'Enerji Verimliliği Karşılaştırması',
      subtitle: 'Oksijenli solunum ve fermantasyon farkı',
      learningObjective: 'Fermantasyonun neden oksijenli solunuma göre çok daha az ATP ürettiğini açıklamak.',
      curriculumOutcome: 'BİY.10.1.10 — Enerji verimliliği analizi',
      phase: 'karsilastirma',
      durationSec: 22,
      transition: 'zoom-through',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: BIO_BG,
      visualDescription:
        'Solda mitokondri TEM görüntüsü, sağda 1 glikozdan üretilen ATP miktarını gösteren karşılaştırmalı çubuk grafik (~30-32 ATP vs net 2 ATP).',
      visualElements: [
        { id: 'mito-photo', label: 'Mitokondri TEM görüntüsü', role: 'hero' },
        { id: 'efficiency-chart', label: 'ATP verimlilik grafiği', role: 'visualization' },
      ],
      animations: [
        { id: 'f17-1', target: 'mito-photo', type: 'reveal', startRatio: 0, endRatio: 0.35, description: 'Mitokondri görüntüsü belirgin.' },
        { id: 'f17-2', target: 'efficiency-chart', type: 'transform', startRatio: 0.3, endRatio: 0.95, description: 'Çubuklar verim farkını gösterir.' },
      ],
      onScreenTexts: ['Oksijenli Solunum: ~30-32 ATP', 'Fermantasyon: Net 2 ATP', 'Kısmi Parçalanma'],
      narrationScript:
        'Bir glikoz molekülü oksijenli solunumda mitokondri sayesinde tamamen parçalanır ve yaklaşık otuz iki ATP üretilir. Fermantasyonda ise glikoz kısmen parçalandığı için yalnızca net iki ATP elde edilir. Kalan enerji etil alkol veya laktik asidin kimyasal bağlarında saklı kalır.',
      narrationSegments: [
        { text: 'Bir glikoz molekülü oksijenli solunumda mitokondri sayesinde tamamen parçalanır ve yaklaşık otuz iki ATP üretilir.' },
        { text: 'Fermantasyonda ise glikoz kısmen parçalandığı için yalnızca net iki ATP elde edilir.' },
        { text: 'Kalan enerji etil alkol veya laktik asidin kimyasal bağlarında saklı kalır.' },
      ],
    },

    // SAHNE 18
    {
      id: 'fem-scene-18-bazal-metabolizma-dengesi',
      order: 18,
      title: 'Enerji Dengesi ve Bazal Metabolizma',
      subtitle: 'Alınan enerji ile harcanan enerjinin karşılaştırılması',
      learningObjective: 'Günlük enerji alımı-harcaması ve bazal metabolizma hızı hakkında bilimsel çıkarım yapmak.',
      curriculumOutcome: 'BİY.10.1.10 — Enerji dengesi çıkarımı',
      phase: 'veri-duzenleme',
      durationSec: 23,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#059669',
      backgroundGradient: BIO_BG,
      visualDescription:
        'Denge terazisi diyagramında alınan besin enerjisi ile harcanan enerji (bazal metabolizma + hareket) karşılaştırılır; fazla enerjinin depolandığı gösterilir.',
      visualElements: [
        { id: 'energy-scale', label: 'Enerji dengesi terazisi', role: 'visualization' },
        { id: 'bmr-factors', label: 'Bazal metabolizma faktörleri', role: 'annotation' },
      ],
      animations: [
        { id: 'f18-1', target: 'energy-scale', type: 'transform', startRatio: 0.1, endRatio: 0.72, description: 'Terazi kolları hareketle dengelenir.' },
        { id: 'f18-2', target: 'bmr-factors', type: 'reveal', startRatio: 0.65, endRatio: 1, description: 'Yaş, cinsiyet, kas kütlesi açılır.' },
      ],
      onScreenTexts: ['Alınan = Harcanan → Denge', 'Alınan > Harcanan → Depolama', 'Bazal Metabolizma'],
      narrationScript:
        'Vücut tam dinlenme hâlindeyken bile solunum ve kalp atışı için enerji harcar. Buna bazal metabolizma denir. Günlük alınan enerji harcananla eşitse denge korunur. Alınan enerji sürekli fazla olursa kalan kısım yağ ve glikojen olarak depolanır.',
      narrationSegments: [
        { text: 'Vücut tam dinlenme hâlindeyken bile solunum ve kalp atışı için enerji harcar.' },
        { text: 'Buna bazal metabolizma denir.' },
        { text: 'Günlük alınan enerji harcananla eşitse denge korunur.' },
        { text: 'Alınan enerji sürekli fazla olursa kalan kısım yağ ve glikojen olarak depolanır.' },
      ],
    },

    // SAHNE 19 — SORU 2 (BİY.10.1.10)
    {
      id: 'fem-scene-19-soru-metabolizma',
      order: 19,
      title: 'Hızlı Kontrol: Enerji-Metabolizma',
      subtitle: 'Hangi yargı doğrudur?',
      learningObjective: 'Besin enerjisi ile anabolizma-katabolizma ilişkisine dair çıkarım yapmak.',
      curriculumOutcome: 'BİY.10.1.10 — Bilimsel çıkarım yapabilme',
      phase: 'dusunme-ve-degerlendirme',
      durationSec: 26,
      transition: 'zoom-through',
      badgeLabel: BADGE_LABEL,
      accentColor: '#7C3AED',
      backgroundGradient: BIO_BG,
      visualDescription:
        'Çoktan seçmeli soru kartı, düşünme sayacı ve pauseAfterSec sonrası doğru cevap C ile açıklamanın açılması.',
      visualElements: [
        { id: 'question-card', label: 'Soru ve seçenekler', role: 'hero' },
        { id: 'timer', label: 'Düşünme sayacı', role: 'annotation' },
        { id: 'answer-banner', label: 'Doğru cevap açıklaması', role: 'feedback' },
      ],
      animations: [
        { id: 'f19-1', target: 'question-card', type: 'reveal', startRatio: 0, endRatio: 0.55, description: 'Soru ve seçenekler okunur.' },
        { id: 'f19-2', target: 'timer', type: 'pulse', startRatio: 0.55, endRatio: 0.72, description: 'Düşünme süresi sayar.' },
        { id: 'f19-3', target: 'answer-banner', type: 'highlight', startRatio: 0.72, endRatio: 1, description: 'Doğru cevap C açılır.' },
      ],
      onScreenTexts: ['A) Doğrudan ATP kullanır', 'B) Yağ en az enerji verir', 'C) Katabolizma ATP sağlar', 'D) Dinlenmede harcama sıfır'],
      narrationScript:
        'Enerji ve metabolizma ilişkisi için hangisi doğrudur? A besin bağları ATP olmadan doğrudan kullanılır. B yağlar gram başına en az enerjiyi verir. C katabolizmadan üretilen ATP anabolizmayı besler. D tam dinlenmede enerji harcaması sıfırdır. Doğru cevap C şıkkıdır. Çünkü yapım tepkimeleri yıkımdan gelen ATP enerjisine bağlıdır.',
      narrationSegments: [
        { text: 'Enerji ve metabolizma ilişkisi için hangisi doğrudur?' },
        { text: 'A besin bağları ATP olmadan doğrudan kullanılır.' },
        { text: 'B yağlar gram başına en az enerjiyi verir.' },
        { text: 'C katabolizmadan üretilen ATP anabolizmayı besler.' },
        { text: 'D tam dinlenmede enerji harcaması sıfırdır.', pauseAfterSec: 4 },
        {
          text: 'Doğru cevap C şıkkıdır. Çünkü yapım tepkimeleri yıkımdan gelen ATP enerjisine bağlıdır.',
        },
      ],
    },

    // SAHNE 20 — BÜTÜNCÜL SENTEZ
    {
      id: 'fem-scene-20-butuncul-sentez',
      order: 20,
      title: 'Bütüncül Bilimsel Model',
      subtitle: 'Besinden fermantasyona, ATP’den metabolizmaya',
      learningObjective: 'Fermantasyon, hücresel solunum, ATP ve metabolik faaliyetleri tek modelde birleştirmek.',
      curriculumOutcome: 'BİY.10.1.9 & BİY.10.1.10 — Bütüncül sentez',
      phase: 'butuncul-ozet',
      durationSec: 23,
      transition: 'scale-morph',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0D9488',
      backgroundGradient: BIO_BG,
      visualDescription:
        'Besin girişi, Glikoliz ayrımı, Fermantasyon ve Oksijenli Solunum kolları, ATP üretimi ve Metabolik faaliyetlere dağılım tek akış şemasında canlanır.',
      visualElements: [
        { id: 'full-model', label: 'Bütüncül enerji-metabolizma akış şeması', role: 'diagram' },
      ],
      animations: [
        { id: 'f20-1', target: 'full-model', type: 'draw', startRatio: 0, endRatio: 1, description: 'Tüm akış hatları soldan sağa tamamlanır.' },
      ],
      onScreenTexts: ['Besinler → Glikoliz', 'O₂ Yok: Fermantasyon (2 ATP)', 'O₂ Var: Solunum (~32 ATP)', 'ATP → Metabolizma'],
      narrationScript:
        'Büyük resme bakalım. Besinler glikolizle piruvata yıkılır. Oksijen yoksa fermantasyonla iki ATP üretilir ve NAD artı yenilenir. Oksijen varsa mitokondride yaklaşık otuz iki ATP elde edilir. Tüm bu ATP enerjisi yaşamsal metabolizma faaliyetlerimizi sürdürür.',
      narrationSegments: [
        { text: 'Büyük resme bakalım. Besinler glikolizle piruvata yıkılır.' },
        { text: 'Oksijen yoksa fermantasyonla iki ATP üretilir ve NAD artı yenilenir.' },
        { text: 'Oksijen varsa mitokondride yaklaşık otuz iki ATP elde edilir.' },
        { text: 'Tüm bu ATP enerjisi yaşamsal metabolizma faaliyetlerimizi sürdürür.' },
      ],
    },

    // SAHNE 21 — SORU 3 (KARŞILAŞTIRMA)
    {
      id: 'fem-scene-21-soru-karsilastirma',
      order: 21,
      title: 'Hızlı Kontrol: Ortak Özellik',
      subtitle: 'İki fermantasyonda ortak olan nedir?',
      learningObjective: 'Etil alkol ve laktik asit fermantasyonunun ortak özelliğini pekiştirmek.',
      curriculumOutcome: 'BİY.10.1.9 — Fermantasyon türlerinin karşılaştırılması',
      phase: 'dusunme-ve-degerlendirme',
      durationSec: 25,
      transition: 'zoom-through',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: BIO_BG,
      visualDescription:
        'Çoktan seçmeli soru kartı, düşünme sayacı ve pauseAfterSec sonrası doğru cevap A ile açıklamanın açılması.',
      visualElements: [
        { id: 'question-card', label: 'Soru ve seçenekler', role: 'hero' },
        { id: 'timer', label: 'Düşünme sayacı', role: 'annotation' },
        { id: 'answer-banner', label: 'Doğru cevap açıklaması', role: 'feedback' },
      ],
      animations: [
        { id: 'f21-1', target: 'question-card', type: 'reveal', startRatio: 0, endRatio: 0.55, description: 'Soru ve seçenekler okunur.' },
        { id: 'f21-2', target: 'timer', type: 'pulse', startRatio: 0.55, endRatio: 0.72, description: 'Düşünme süresi sayar.' },
        { id: 'f21-3', target: 'answer-banner', type: 'highlight', startRatio: 0.72, endRatio: 1, description: 'Doğru cevap A açılır.' },
      ],
      onScreenTexts: ['A) NAD⁺ yenilenmesi', 'B) CO₂ çıkışı', 'C) Asetaldehit oluşumu', 'D) Mitokondride olma'],
      narrationScript:
        'Etil alkol ve laktik asit fermantasyonunda hangisi ortaktır? A NAD artı koenziminin yenilenmesi. B karbondioksit çıkışı olması. C asetaldehit ara maddesinin oluşması. D mitokondride gerçekleşmesi. Doğru cevap A şıkkıdır. İki fermantasyonun da ortak amacı NAD artı yenileyerek glikolizi sürdürmektir.',
      narrationSegments: [
        { text: 'Etil alkol ve laktik asit fermantasyonunda hangisi ortaktır?' },
        { text: 'A NAD artı koenziminin yenilenmesi.' },
        { text: 'B karbondioksit çıkışı olması.' },
        { text: 'C asetaldehit ara maddesinin oluşması.' },
        { text: 'D mitokondride gerçekleşmesi.', pauseAfterSec: 4 },
        {
          text: 'Doğru cevap A şıkkıdır. İki fermantasyonun da ortak amacı NAD artı yenileyerek glikolizi sürdürmektir.',
        },
      ],
    },

    // SAHNE 22 — KAPANIŞ
    {
      id: 'fem-scene-22-kapanis',
      order: 22,
      title: 'Yaşamın Enerji Dengesi',
      subtitle: 'Fermantasyondan metabolizmaya öğrendiklerimiz',
      learningObjective: 'Konuyu üç net kazanım mesajıyla pekiştirip kapatmak.',
      curriculumOutcome: 'BİY.10.1.9 & BİY.10.1.10 — Kapanış özeti',
      phase: 'kapanis',
      durationSec: 18,
      transition: 'fade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#059669',
      backgroundGradient: BIO_BG,
      visualDescription:
        'Canlı hücre floresan mikroskop görüntüsü eşliğinde 3 temel çıkarım rozeti sırayla ekrana yerleşir.',
      visualElements: [
        { id: 'cell-photo', label: 'Ökaryot hücre mikroskop görüntüsü', role: 'hero' },
        { id: 'summary-badges', label: '3 özet çıkarım', role: 'output' },
      ],
      animations: [
        { id: 'f22-1', target: 'cell-photo', type: 'camera-zoom', startRatio: 0, endRatio: 1, description: 'Yumuşak kapanış uzaklaşması.' },
        { id: 'f22-2', target: 'summary-badges', type: 'reveal', startRatio: 0.25, endRatio: 0.9, description: 'Üç özet kart sırayla belirir.' },
      ],
      onScreenTexts: ['Fermantasyon: NAD⁺ + 2 ATP', 'Deney: Kontrol & Değişkenler', 'Metabolizma: ATP Dengesi'],
      narrationScript:
        'Bugün fermantasyonun neden gerekli olduğunu, bilimsel deneylerle nasıl kanıtlandığını ve besin enerjisinin metabolizmamızı nasıl beslediğini keşfettik. Dengeli beslenme ve düzenli hareket, hücrelerinizin enerji dengesini güçlendirir.',
      narrationSegments: [
        { text: 'Bugün fermantasyonun neden gerekli olduğunu, bilimsel deneylerle nasıl kanıtlandığını ve besin enerjisinin metabolizmamızı nasıl beslediğini keşfettik.' },
        { text: 'Dengeli beslenme ve düzenli hareket, hücrelerinizin enerji dengesini güçlendirir.' },
      ],
    },
  ],
};
