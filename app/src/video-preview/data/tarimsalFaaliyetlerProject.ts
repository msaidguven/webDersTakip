import type { PreviewLessonProject } from '../types';

const DEFAULT_BG = 'linear-gradient(135deg, #F8F5EE 0%, #F2EFE7 58%, #EAE6DC 100%)';

export const tarimsalFaaliyetlerProject: PreviewLessonProject = {
  id: 'preview-tarimsal-faaliyetler-ve-gida-guvencesi',
  slug: 'tarimsal-faaliyetler-ve-gida-guvencesi',
  gradeLabel: '11. Sınıf',
  subjectLabel: 'Coğrafya',
  unitLabel: 'Ekonomik Faaliyetler ve Etkileri',
  topicTitle: 'Tarımsal Faaliyetler ve Gıda Güvencesi',
  sourceRoute:
    'https://www.derstakip.net/11-sinif/cografya/ekonomik-faaliyetler-ve-etkileri/tarimsal-faaliyetler-ve-gida-guvencesi',
  outcomes: [
    'COĞ.11.5.1 — Tarımsal faaliyetleri gıda güvencesi açısından sorgulayabilme.',
  ],
  chapters: [
    {
      id: 'bolum-1-tarim-temelleri',
      title: '1. Tarımsal Faaliyetler ve Yöntemler',
      subtitle: 'Kapsam, doğal koşullar, intansif ve ekstansif tarım',
      sceneIds: [
        'scene-01-dolu-sofralar-kirilgan-sistem',
        'scene-02-tarimsal-faaliyetlerin-kapsami',
        'scene-03-dogal-kosullarin-tarima-etkisi',
        'scene-04-intansif-ve-ekstansif-tarim',
      ],
    },
    {
      id: 'bolum-2-gida-guvencesi',
      title: '2. Gıda Güvencesi Kavramı',
      subtitle: 'Dört temel boyut ve gıda güvenliği ayrımı',
      sceneIds: [
        'scene-05-gida-guvencesinin-dort-boyutu',
        'scene-06-gida-guvencesi-ve-gida-guvenligi',
      ],
    },
    {
      id: 'bolum-3-kuresel-ve-turkiye',
      title: '3. Küresel ve Yerel Dağılış',
      subtitle: 'Dünya tahıl kuşakları ve Türkiye’nin tarım potansiyeli',
      sceneIds: [
        'scene-07-kuresel-uretim-ve-kirilgan-kusaklar',
        'scene-08-turkiyenin-tarimsal-potansiyeli',
      ],
    },
    {
      id: 'bolum-4-riskler-ve-cozumler',
      title: '4. Riskler ve Sürdürülebilir Çözümler',
      subtitle: 'İklim krizi, su stresi, gıda israfı ve akıllı tarım',
      sceneIds: [
        'scene-09-iklim-degisikligi-ve-su-stresi',
        'scene-10-gida-israfi-ve-tedarik-zinciri',
        'scene-11-surdurulebilir-tarim-ve-akilli-cozumler',
      ],
    },
    {
      id: 'bolum-5-sorgulama-ozet',
      title: '5. Sorgulama ve Özet',
      subtitle: 'Kontrol soruları ve bütüncül değerlendirme',
      sceneIds: [
        'scene-12-kontrol-sorusu-1',
        'scene-13-kontrol-sorusu-2',
        'scene-14-buyuk-ozet-ve-kapanis',
      ],
    },
  ],
  scenes: [
    {
      id: 'scene-01-dolu-sofralar-kirilgan-sistem',
      order: 1,
      title: 'Dolu Sofralar, Kırılgan Sistem',
      subtitle: 'Üretim tek başına yeterli mi?',
      learningObjective:
        'Küresel gıda üretiminin yüksek olmasına rağmen gıda güvencesinin neden hâlâ kritik bir sorun olduğunu sorgulamak.',
      curriculumOutcome: 'COĞ.11.5.1',
      phase: 'merak-uyandirma',
      durationSec: 22,
      transition: 'crossfade',
      badgeLabel: '01 • Merak Kancası',
      accentColor: '#0F766E',
      backgroundGradient: DEFAULT_BG,
      visualDescription:
        'Modern buğday hasadı fotoğrafı, küresel üretim göstergesi ve erişim açığını vurgulayan dönüşüm paneli.',
      visualElements: [
        { id: 'wheat-photo', label: 'Buğday hasadı fotoğrafı', role: 'hero' },
        { id: 'production-vs-access', label: 'Üretim ve erişim karşılaştırması', role: 'comparison' },
      ],
      animations: [
        { id: 'a1', target: 'wheat-photo', type: 'reveal', startRatio: 0, endRatio: 0.3, description: 'Hasat fotoğrafı tam net görünür.' },
        { id: 'a2', target: 'production-vs-access', type: 'compare', startRatio: 0.35, endRatio: 0.9, description: 'Üretim miktarı ile erişim açığı karşılaştırılır.' },
      ],
      onScreenTexts: [
        'Tarımsal Faaliyetler ve Gıda Güvencesi',
        'Dünya yeterince üretiyor mu?',
        'Sorun: Erişim ve süreklilik',
      ],
      narrationScript:
        'Dünyada her yıl sekiz milyar insanı doyuracak kadar gıda üretildiğini biliyor muydunuz? Buna rağmen yüz milyonlarca insan hâlâ yeterli ve sağlıklı gıdaya ulaşamıyor. Çünkü mesele yalnızca tarlada ne kadar ürün yetiştirdiğimiz değil; o gıdaya kimin, ne zaman ve nasıl ulaşabildiğidir. Gelin, tarımsal faaliyetleri gıda güvencesi açısından birlikte sorgulayalım.',
      narrationSegments: [
        { text: 'Dünyada her yıl sekiz milyar insanı doyuracak kadar gıda üretildiğini biliyor muydunuz?' },
        { text: 'Buna rağmen yüz milyonlarca insan hâlâ yeterli ve sağlıklı gıdaya ulaşamıyor.' },
        { text: 'Çünkü mesele yalnızca tarlada ne kadar ürün yetiştirdiğimiz değil; o gıdaya kimin, ne zaman ve nasıl ulaşabildiğidir.' },
        { text: 'Gelin, tarımsal faaliyetleri gıda güvencesi açısından birlikte sorgulayalım.' },
      ],
    },
    {
      id: 'scene-02-tarimsal-faaliyetlerin-kapsami',
      order: 2,
      title: 'Tarımsal Faaliyetlerin Kapsamı',
      subtitle: 'Bitkisel üretim, hayvancılık, ormancılık ve su ürünleri',
      learningObjective:
        'Tarımın yalnızca tarla ekimi olmadığını, hayvancılık, ormancılık ve su ürünlerini de kapsadığını kavramak.',
      curriculumOutcome: 'COĞ.11.5.1',
      phase: 'kavram-ogretimi',
      durationSec: 26,
      transition: 'slide-left',
      badgeLabel: '02 • Kavram',
      accentColor: '#0F766E',
      backgroundGradient: DEFAULT_BG,
      visualDescription:
        'Tarımsal faaliyetlerin üç temel kolundan besin zincirine uzanan canlı süreç akış diyagramı.',
      visualElements: [
        { id: 'crop-branch', label: 'Bitkisel üretim', role: 'input' },
        { id: 'livestock-branch', label: 'Hayvancılık', role: 'input' },
        { id: 'forestry-fishery', label: 'Ormancılık ve su ürünleri', role: 'input' },
        { id: 'food-supply', label: 'Gıda arzı', role: 'output' },
      ],
      animations: [
        { id: 'a1', target: 'crop-branch', type: 'reveal', startRatio: 0.1, endRatio: 0.35, description: 'Bitkisel üretim kolu açılır.' },
        { id: 'a2', target: 'livestock-branch', type: 'reveal', startRatio: 0.35, endRatio: 0.6, description: 'Hayvancılık ve su ürünleri kolları bağlanır.' },
        { id: 'a3', target: 'food-supply', type: 'travel', startRatio: 0.6, endRatio: 0.95, description: 'Akış hatları gıda arzında birleşir.' },
      ],
      onScreenTexts: [
        'Bitkisel Üretim',
        'Hayvancılık',
        'Ormancılık ve Su Ürünleri',
        'Temel Gıda ve Ham Madde',
      ],
      narrationScript:
        'Tarım denince aklımıza çoğu zaman yalnızca buğday veya sebze tarlaları gelir. Oysa coğrafyada tarımsal faaliyetler; bitkisel üretim, hayvancılık, ormancılık ve su ürünleri yetiştiriciliğinin tamamını kapsar. Bu kolların her biri hem sofralarımızdaki temel besinleri sağlar hem de gıda sanayisine ham madde üretir.',
      narrationSegments: [
        { text: 'Tarım denince aklımıza çoğu zaman yalnızca buğday veya sebze tarlaları gelir.' },
        { text: 'Oysa coğrafyada tarımsal faaliyetler; bitkisel üretim, hayvancılık, ormancılık ve su ürünleri yetiştiriciliğinin tamamını kapsar.' },
        { text: 'Bu kolların her biri hem sofralarımızdaki temel besinleri sağlar hem de gıda sanayisine ham madde üretir.' },
      ],
    },
    {
      id: 'scene-03-dogal-kosullarin-tarima-etkisi',
      order: 3,
      title: 'Doğal Koşulların Tarıma Etkisi',
      subtitle: 'İklim, toprak, su ve yer şekilleri',
      learningObjective:
        'Doğal çevre unsurlarının tarımsal ürün çeşidini ve verimini nasıl belirlediğini açıklamak.',
      curriculumOutcome: 'COĞ.11.5.1',
      phase: 'konu-anlatimi',
      durationSec: 28,
      transition: 'slide-left',
      badgeLabel: '03 • Doğal Etkenler',
      accentColor: '#0F766E',
      backgroundGradient: DEFAULT_BG,
      visualDescription:
        'Dağlık arazide teras tarımı fotoğrafı yanında iklim, toprak, su ve yer şekilleri etki göstergeleri.',
      visualElements: [
        { id: 'terrace-photo', label: 'Teras tarımı fotoğrafı', role: 'hero' },
        { id: 'natural-factors', label: 'Doğal etken kartları', role: 'supporting' },
      ],
      animations: [
        { id: 'a1', target: 'terrace-photo', type: 'camera-zoom', startRatio: 0, endRatio: 0.4, description: 'Teras tarımı fotoğrafına kontrollü odaklanma.' },
        { id: 'a2', target: 'natural-factors', type: 'reveal', startRatio: 0.35, endRatio: 0.9, description: 'İklim, toprak, su ve yer şekilleri sırayla açılır.' },
      ],
      onScreenTexts: [
        'İklim · Sıcaklık ve Yağış',
        'Toprak · Verimlilik ve Mineral',
        'Su Kaynakları · Sulama Olanakları',
        'Yer Şekilleri · Eğim ve Yükselti',
      ],
      narrationScript:
        'Bir bölgede hangi ürünün yetişeceğini ilk olarak doğal koşullar belirler. İklim koşulları, yani sıcaklık ve yağış rejimi, ürün çeşitliliğinin temel sınırıdır. Verimli toprak ve yeterli su kaynakları üretimi artırırken, dağlık alanlarda insanlar eğimi aşmak için yamaçları teraslayarak tarım alanı oluşturur.',
      narrationSegments: [
        { text: 'Bir bölgede hangi ürünün yetişeceğini ilk olarak doğal koşullar belirler.' },
        { text: 'İklim koşulları, yani sıcaklık ve yağış rejimi, ürün çeşitliliğinin temel sınırıdır.' },
        { text: 'Verimli toprak ve yeterli su kaynakları üretimi artırırken, dağlık alanlarda insanlar eğimi aşmak için yamaçları teraslayarak tarım alanı oluşturur.' },
      ],
    },
    {
      id: 'scene-04-intansif-ve-ekstansif-tarim',
      order: 4,
      title: 'Ekstansif ve İntansif Tarım',
      subtitle: 'Doğaya bağımlılıktan yüksek verime dönüşüm',
      learningObjective:
        'Ekstansif (ilkel) ve intansif (modern) tarım yöntemlerinin verim ve gıda arzı üzerindeki farkını karşılaştırmak.',
      curriculumOutcome: 'COĞ.11.5.1',
      phase: 'karsilastirma',
      durationSec: 30,
      transition: 'crossfade',
      badgeLabel: '04 • Yöntem Farkı',
      accentColor: '#B45309',
      backgroundGradient: DEFAULT_BG,
      visualDescription:
        'Geleneksel tarım fotoğrafından modern tarım fotoğrafına geçiş ve birim alandan alınan verim karşılaştırması.',
      visualElements: [
        { id: 'extensive-card', label: 'Ekstansif tarım', role: 'comparison' },
        { id: 'intensive-card', label: 'İntansif tarım', role: 'comparison' },
        { id: 'yield-bar', label: 'Verim göstergesi', role: 'visualization' },
      ],
      animations: [
        { id: 'a1', target: 'extensive-card', type: 'reveal', startRatio: 0, endRatio: 0.35, description: 'Ekstansif tarım özellikleri gösterilir.' },
        { id: 'a2', target: 'intensive-card', type: 'transform', startRatio: 0.4, endRatio: 0.85, description: 'İntansif tarım ve yüksek verim açılır.' },
      ],
      onScreenTexts: [
        'Ekstansif Tarım · Doğaya Bağımlı',
        'İntansif Tarım · Modern ve Yüksek Verimli',
        'Sulama · Gübreleme · Islah · Makineleşme',
      ],
      narrationScript:
        'Aynı büyüklükteki iki tarladan alınan verim neden çok farklı olabilir? Doğal koşullara bağımlı, gübreleme ve sulamanın sınırlı olduğu ekstansif tarımda verim düşüktür ve iklime göre dalgalanır. Sulama, tohum ıslahı, gübreleme ve makineleşmenin uygulandığı intansif, yani modern tarımda ise birim alandan alınan verim katlanarak artar.',
      narrationSegments: [
        { text: 'Aynı büyüklükteki iki tarladan alınan verim neden çok farklı olabilir?' },
        { text: 'Doğal koşullara bağımlı, gübreleme ve sulamanın sınırlı olduğu ekstansif tarımda verim düşüktür ve iklime göre dalgalanır.' },
        { text: 'Sulama, tohum ıslahı, gübreleme ve makineleşmenin uygulandığı intansif, yani modern tarımda ise birim alandan alınan verim katlanarak artar.' },
      ],
    },
    {
      id: 'scene-05-gida-guvencesinin-dort-boyutu',
      order: 5,
      title: 'Gıda Güvencesinin Dört Boyutu',
      subtitle: 'Birleşmiş Milletler FAO Çerçevesi',
      learningObjective:
        'Gıda güvencesinin bulunabilirlik, erişilebilirlik, kullanılabilirlik ve istikrar boyutlarını açıklamak.',
      curriculumOutcome: 'COĞ.11.5.1',
      phase: 'kavram-ogretimi',
      durationSec: 32,
      transition: 'slide-left',
      badgeLabel: '05 • 4 Temel Boyut',
      accentColor: '#0F766E',
      backgroundGradient: DEFAULT_BG,
      visualDescription:
        'Gıda güvencesini oluşturan dört boyutun sırayla açılarak merkezde bütünleştiği etkileşimli diyagram.',
      visualElements: [
        { id: 'availability', label: 'Bulunabilirlik', role: 'concept' },
        { id: 'accessibility', label: 'Erişilebilirlik', role: 'concept' },
        { id: 'utilization', label: 'Kullanılabilirlik', role: 'concept' },
        { id: 'stability', label: 'İstikrar', role: 'concept' },
      ],
      animations: [
        { id: 'a1', target: 'availability', type: 'reveal', startRatio: 0.15, endRatio: 0.35, description: 'Bulunabilirlik boyutu açılır.' },
        { id: 'a2', target: 'accessibility', type: 'reveal', startRatio: 0.35, endRatio: 0.55, description: 'Erişilebilirlik boyutu açılır.' },
        { id: 'a3', target: 'utilization', type: 'reveal', startRatio: 0.55, endRatio: 0.75, description: 'Kullanılabilirlik boyutu açılır.' },
        { id: 'a4', target: 'stability', type: 'reveal', startRatio: 0.75, endRatio: 0.95, description: 'İstikrar boyutu çemberi tamamlar.' },
      ],
      onScreenTexts: [
        '1. Bulunabilirlik · Yeterli Arz',
        '2. Erişilebilirlik · Fiziksel ve Ekonomik Güç',
        '3. Kullanılabilirlik · Besin Değeri ve Hijyen',
        '4. İstikrar · Yıl Boyu Süreklilik',
      ],
      narrationScript:
        'Peki gıda güvencesi tam olarak nedir? Tüm insanların her zaman sağlıklı ve aktif bir yaşam için yeterli ve besleyici gıdaya ulaşabilmesidir. Bu kavram dört temel boyuta dayanır: Birincisi bulunabilirlik, yani yeterli gıda üretimi ve stoku. İkincisi erişilebilirlik, yani insanların gıdayı satın alabilecek ekonomik güce ve ulaşıma sahip olması. Üçüncüsü kullanılabilirlik, yani gıdanın besin değerini koruması ve temiz suyla hazırlanabilmesi. Dördüncüsü ise istikrar, yani bu durumun krizlerde bile kesintisiz sürmesidir.',
      narrationSegments: [
        { text: 'Peki gıda güvencesi tam olarak nedir? Tüm insanların her zaman sağlıklı ve aktif bir yaşam için yeterli ve besleyici gıdaya ulaşabilmesidir.' },
        { text: 'Bu kavram dört temel boyuta dayanır: Birincisi bulunabilirlik, yani yeterli gıda üretimi ve stoku.' },
        { text: 'İkincisi erişilebilirlik, yani insanların gıdayı satın alabilecek ekonomik güce ve ulaşıma sahip olması.' },
        { text: 'Üçüncüsü kullanılabilirlik, yani gıdanın besin değerini koruması ve temiz suyla hazırlanabilmesi.' },
        { text: 'Dördüncüsü ise istikrar, yani bu durumun krizlerde bile kesintisiz sürmesidir.' },
      ],
    },
    {
      id: 'scene-06-gida-guvencesi-ve-gida-guvenligi',
      order: 6,
      title: 'Gıda Güvencesi ve Gıda Güvenliği',
      subtitle: 'Sık karıştırılan iki kavram',
      learningObjective:
        'Gıda güvencesi ile gıda güvenliği arasındaki kavramsal farkı ayırt etmek.',
      curriculumOutcome: 'COĞ.11.5.1',
      phase: 'kavram-ayrimi',
      durationSec: 26,
      transition: 'crossfade',
      badgeLabel: '06 • Kavram Ayrımı',
      accentColor: '#0284C7',
      backgroundGradient: DEFAULT_BG,
      visualDescription:
        'Taze gıda pazarı fotoğrafı yanında gıda güvencesi (arz ve erişim) ile gıda güvenliği (hijyen ve sağlık) ayrımı.',
      visualElements: [
        { id: 'market-photo', label: 'Gıda pazarı fotoğrafı', role: 'hero' },
        { id: 'food-security-vs-safety', label: 'İki kavramın karşılaştırması', role: 'comparison' },
      ],
      animations: [
        { id: 'a1', target: 'market-photo', type: 'reveal', startRatio: 0, endRatio: 0.3, description: 'Pazar fotoğrafı görünür.' },
        { id: 'a2', target: 'food-security-vs-safety', type: 'compare', startRatio: 0.3, endRatio: 0.9, description: 'İki kavram arasındaki fark netleşir.' },
      ],
      onScreenTexts: [
        'Gıda Güvencesi · Yeterli ve Sürekli Erişim',
        'Gıda Güvenliği · Sağlıklı, Temiz ve Zararsız',
      ],
      narrationScript:
        'Günlük hayatta sıkça birbirine karıştırılan iki kavram vardır: gıda güvencesi ve gıda güvenliği. Gıda güvencesi, yeterli miktarda gıdaya ekonomik ve fiziksel olarak sürekli ulaşabilmeyi ifade eder. Gıda güvenliği ise tükettiğimiz besinlerin fiziksel, kimyasal ve biyolojik tehlikelerden arınmış, yani sağlığa uygun olmasını anlatır. Sağlıklı bir toplum için ikisi birlikte sağlanmalıdır.',
      narrationSegments: [
        { text: 'Günlük hayatta sıkça birbirine karıştırılan iki kavram vardır: gıda güvencesi ve gıda güvenliği.' },
        { text: 'Gıda güvencesi, yeterli miktarda gıdaya ekonomik ve fiziksel olarak sürekli ulaşabilmeyi ifade eder.' },
        { text: 'Gıda güvenliği ise tükettiğimiz besinlerin fiziksel, kimyasal ve biyolojik tehlikelerden arınmış, yani sağlığa uygun olmasını anlatır.' },
        { text: 'Sağlıklı bir toplum için ikisi birlikte sağlanmalıdır.' },
      ],
    },
    {
      id: 'scene-07-kuresel-uretim-ve-kirilgan-kusaklar',
      order: 7,
      title: 'Küresel Üretim ve Kırılgan Kuşaklar',
      subtitle: 'Dünya haritasında arz ve risk bölgeleri',
      learningObjective:
        'Küresel ölçekte başlıca tahıl üretim alanları ile gıda güvencesi riski taşıyan bölgeleri harita üzerinde ilişkilendirmek.',
      curriculumOutcome: 'COĞ.11.5.1',
      phase: 'konu-anlatimi',
      durationSec: 32,
      transition: 'slide-left',
      badgeLabel: '07 • Dünya Haritası',
      accentColor: '#0F766E',
      backgroundGradient: DEFAULT_BG,
      visualDescription:
        'CenteredAtlasMap üzerinde Karadeniz tahıl kuşağı, Güneydoğu Asya pirinç havzaları ve kurak Sahel kuşağının vurgulanması.',
      visualElements: [
        { id: 'eurasia-map', label: 'Avrasya ve Afrika haritası', role: 'hero' },
        { id: 'grain-belts', label: 'Üretim ve risk kuşakları', role: 'annotation' },
      ],
      animations: [
        { id: 'a1', target: 'eurasia-map', type: 'camera-pan', startRatio: 0, endRatio: 0.9, description: 'Harita üzerinde üretim ve risk bölgeleri sırayla işaretlenir.' },
      ],
      onScreenTexts: [
        'Karadeniz Havzası · Tahıl İhracatı',
        'Güney ve Doğu Asya · Pirinç Havzaları',
        'Sahel ve Kurak Kuşak · Yüksek Risk',
      ],
      narrationScript:
        'Haritaya baktığımızda gıda üretimi ile tüketim riskinin aynı yerlerde toplanmadığını görürüz. Karadeniz çevresindeki verimli düzlükler dünyanın önemli tahıl ihracat merkezlerindendir. Güney ve Doğu Asya ise muson yağışları sayesinde dünya pirinç üretiminin kalbidir. Buna karşılık Afrika’nın Sahel kuşağı gibi kurak ve çatışmalı bölgeler, ithalata ve iklim koşullarına bağımlı olduğu için gıda güvencesi açısından en kırılgan alanlardır.',
      narrationSegments: [
        { text: 'Haritaya baktığımızda gıda üretimi ile tüketim riskinin aynı yerlerde toplanmadığını görürüz.' },
        { text: 'Karadeniz çevresindeki verimli düzlükler dünyanın önemli tahıl ihracat merkezlerindendir.' },
        { text: 'Güney ve Doğu Asya ise muson yağışları sayesinde dünya pirinç üretiminin kalbidir.' },
        { text: 'Buna karşılık Afrika’nın Sahel kuşağı gibi kurak ve çatışmalı bölgeler, ithalata ve iklim koşullarına bağımlı olduğu için gıda güvencesi açısından en kırılgan alanlardır.' },
      ],
    },
    {
      id: 'scene-08-turkiyenin-tarimsal-potansiyeli',
      order: 8,
      title: 'Türkiye’nin Tarımsal Potansiyeli',
      subtitle: 'İklim ve yer şekillerinin sunduğu çeşitlilik',
      learningObjective:
        'Türkiye’nin farklı bölgelerindeki tarımsal üretim odaklarının ulusal gıda güvencesindeki rolünü açıklamak.',
      curriculumOutcome: 'COĞ.11.5.1',
      phase: 'konu-anlatimi',
      durationSec: 30,
      transition: 'slide-left',
      badgeLabel: '08 • Türkiye Haritası',
      accentColor: '#B45309',
      backgroundGradient: DEFAULT_BG,
      visualDescription:
        'Anadolu merkezli CenteredAtlasMap üzerinde Konya Ovası, Çukurova, GAP ve Doğu Karadeniz üretim merkezlerinin işaretlenmesi.',
      visualElements: [
        { id: 'anatolia-map', label: 'Türkiye haritası', role: 'hero' },
        { id: 'regional-hubs', label: 'Bölgesel üretim odakları', role: 'annotation' },
      ],
      animations: [
        { id: 'a1', target: 'anatolia-map', type: 'camera-zoom', startRatio: 0, endRatio: 0.9, description: 'Anadolu haritasında dört ana tarım bölgesi sırayla belirir.' },
      ],
      onScreenTexts: [
        'Konya Ovası · Tahıl Ambarı',
        'Çukurova · Pamuk, Mısır, Turunçgil',
        'GAP · Sulamayla Artan Verim',
        'Doğu Karadeniz · Çay ve Fındık',
      ],
      narrationScript:
        'Ülkemiz, farklı iklim tipleri ve yer şekilleri sayesinde çok zengin bir tarım çeşitliliğine sahiptir. İç Anadolu’da Konya Ovası temel tahıl üretiminde öne çıkarken, Akdeniz kıyısındaki Çukurova verimli alüvyal topraklarıyla yıl boyu üretim sunar. Güneydoğu Anadolu Projesi sulama olanaklarını genişleterek verimi artırırken, Doğu Karadeniz nemli iklimiyle çay ve fındık üretiminde başı çeker.',
      narrationSegments: [
        { text: 'Ülkemiz, farklı iklim tipleri ve yer şekilleri sayesinde çok zengin bir tarım çeşitliliğine sahiptir.' },
        { text: 'İç Anadolu’da Konya Ovası temel tahıl üretiminde öne çıkarken, Akdeniz kıyısındaki Çukurova verimli alüvyal topraklarıyla yıl boyu üretim sunar.' },
        { text: 'Güneydoğu Anadolu Projesi sulama olanaklarını genişleterek verimi artırırken, Doğu Karadeniz nemli iklimiyle çay ve fındık üretiminde başı çeker.' },
      ],
    },
    {
      id: 'scene-09-iklim-degisikligi-ve-su-stresi',
      order: 9,
      title: 'İklim Değişikliği ve Su Stresi',
      subtitle: 'Kuraklık verimi nasıl tehdit ediyor?',
      learningObjective:
        'Küresel iklim değişikliği ve su stresinin tarımsal verim ve gıda fiyatları üzerindeki etkisini veriyle yorumlamak.',
      curriculumOutcome: 'COĞ.11.5.1',
      phase: 'derinlestirme',
      durationSec: 30,
      transition: 'crossfade',
      badgeLabel: '09 • Veri Analizi',
      accentColor: '#E11D48',
      backgroundGradient: DEFAULT_BG,
      visualDescription:
        'Kurak toprak fotoğrafı ile artan sıcaklık anomalisi ve azalan tahıl verimi ilişkisini gösteren canlı çizgi grafiği.',
      visualElements: [
        { id: 'drought-photo', label: 'Kurak toprak fotoğrafı', role: 'hero' },
        { id: 'yield-chart', label: 'Sıcaklık ve verim grafiği', role: 'visualization' },
      ],
      animations: [
        { id: 'a1', target: 'drought-photo', type: 'reveal', startRatio: 0, endRatio: 0.3, description: 'Kurak toprak fotoğrafı görünür.' },
        { id: 'a2', target: 'yield-chart', type: 'draw', startRatio: 0.3, endRatio: 0.9, description: 'Grafik eğrisi sıcaklık arttıkça verim baskısını çizer.' },
      ],
      onScreenTexts: [
        'Kuraklık ve Aşırı Hava Olayları',
        'Tatlı Suyun ~%70’i Tarımda Kullanılır',
        'Verim Düşüşü → Fiyat Artışı',
      ],
      narrationScript:
        'Dünyadaki tatlı su kaynaklarının yaklaşık yüzde yetmişi tarımsal sulamada kullanılıyor. Bu yüzden iklim değişikliğiyle birlikte artan sıcaklıklar, düzensiz yağışlar ve şiddetli kuraklık, gıda güvencesinin önündeki en büyük tehditlerden biridir. Kurak dönemlerde toprak nemi azalır, verim düşer ve daralan arz gıda fiyatlarını hızla yukarı çeker.',
      narrationSegments: [
        { text: 'Dünyadaki tatlı su kaynaklarının yaklaşık yüzde yetmişi tarımsal sulamada kullanılıyor.' },
        { text: 'Bu yüzden iklim değişikliğiyle birlikte artan sıcaklıklar, düzensiz yağışlar ve şiddetli kuraklık, gıda güvencesinin önündeki en büyük tehditlerden biridir.' },
        { text: 'Kurak dönemlerde toprak nemi azalır, verim düşer ve daralan arz gıda fiyatlarını hızla yukarı çeker.' },
      ],
    },
    {
      id: 'scene-10-gida-israfi-ve-tedarik-zinciri',
      order: 10,
      title: 'Gıda İsrafı ve Zincir Kayıpları',
      subtitle: 'Üretilen gıdanın yaklaşık üçte biri kayboluyor',
      learningObjective:
        'Hasat sonrası kayıplar ve tüketim aşamasındaki gıda israfının gıda güvencesini nasıl zayıflattığını sorgulamak.',
      curriculumOutcome: 'COĞ.11.5.1',
      phase: 'derinlestirme',
      durationSec: 28,
      transition: 'slide-left',
      badgeLabel: '10 • Tedarik Zinciri',
      accentColor: '#D97706',
      backgroundGradient: DEFAULT_BG,
      visualDescription:
        'Tarladan sofraya gıda zinciri boyunca kayıp oranlarını ve toplam %30 kayıp payını gösteren animasyonlu veri diyagramı.',
      visualElements: [
        { id: 'supply-chain', label: 'Tarladan sofraya akış', role: 'process' },
        { id: 'waste-meter', label: '%30 kayıp göstergesi', role: 'visualization' },
      ],
      animations: [
        { id: 'a1', target: 'supply-chain', type: 'travel', startRatio: 0.1, endRatio: 0.7, description: 'Zincir adımları sırayla aydınlanır.' },
        { id: 'a2', target: 'waste-meter', type: 'draw', startRatio: 0.55, endRatio: 0.95, description: 'Kayıp ve israf oranı vurgulanır.' },
      ],
      onScreenTexts: [
        'Hasat ve Depolama',
        'Taşıma ve Soğuk Zincir',
        'Perakende ve Tüketim',
        'Yaklaşık %30 Gıda Kaybı ve İsrafı',
      ],
      narrationScript:
        'Gıda güvencesini zayıflatan bir diğer büyük sorun da kayıp ve israftır. Küresel ölçekte üretilen gıdanın yaklaşık yüzde otuzu tarladan sofraya ulaşana kadar kaybolur veya israf edilir. Gelişmekte olan ülkelerde yetersiz depolama ve soğuk zincir eksikliği öne çıkarken, yüksek gelirli ülkelerde perakende ve evsel tüketim israfı belirleyici olur.',
      narrationSegments: [
        { text: 'Gıda güvencesini zayıflatan bir diğer büyük sorun da kayıp ve israftır.' },
        { text: 'Küresel ölçekte üretilen gıdanın yaklaşık yüzde otuzu tarladan sofraya ulaşana kadar kaybolur veya israf edilir.' },
        { text: 'Gelişmekte olan ülkelerde yetersiz depolama ve soğuk zincir eksikliği öne çıkarken, yüksek gelirli ülkelerde perakende ve evsel tüketim israfı belirleyici olur.' },
      ],
    },
    {
      id: 'scene-11-surdurulebilir-tarim-ve-akilli-cozumler',
      order: 11,
      title: 'Sürdürülebilir ve Akıllı Tarım',
      subtitle: 'Teknoloji ve ekolojik denge bir arada',
      learningObjective:
        'Hassas tarım, damla sulama ve yerel tohumların gıda güvencesini nasıl güçlendirdiğini açıklamak.',
      curriculumOutcome: 'COĞ.11.5.1',
      phase: 'uygulama',
      durationSec: 30,
      transition: 'crossfade',
      badgeLabel: '11 • Akıllı Çözüm',
      accentColor: '#059669',
      backgroundGradient: DEFAULT_BG,
      visualDescription:
        'Akıllı tarım kontrol paneli simülasyonu: imleç sensör verisini seçer, damla sulamayı etkinleştirir, su tasarrufu ve verim artışı canlı güncellenir.',
      visualElements: [
        { id: 'smart-panel', label: 'Akıllı tarım arayüzü', role: 'tool' },
        { id: 'cursor', label: 'Etkileşimli imleç', role: 'process' },
        { id: 'modern-photo', label: 'Modern tarım fotoğrafı', role: 'supporting' },
      ],
      animations: [
        { id: 'a1', target: 'cursor', type: 'move', startRatio: 0.25, endRatio: 0.65, description: 'İmleç damla sulama düğmesine gider ve tıklar.' },
        { id: 'a2', target: 'smart-panel', type: 'transform', startRatio: 0.6, endRatio: 0.95, description: 'Su tasarrufu ve verim göstergeleri yükselir.' },
      ],
      onScreenTexts: [
        'Toprak Nem Sensörü · Uydu Takibi',
        'Damla Sulama · %45 Su Tasarrufu',
        'Nöbetleşe Ekim ve Yerel Tohum',
      ],
      narrationScript:
        'Peki geleceğin gıda güvencesini nasıl koruyabiliriz? Çözüm, doğayı tüketmeden üreten sürdürülebilir ve akıllı tarımdadır. Uydu görüntüleri ve toprak nem sensörleri bitkinin tam ihtiyacı kadar su ve gübre verilmesini sağlar. Damla sulama ile su tasarrufu yapılırken, nöbetleşe ekim ve yerel tohumların korunması toprağın uzun vadeli verimliliğini güvence altına alır.',
      narrationSegments: [
        { text: 'Peki geleceğin gıda güvencesini nasıl koruyabiliriz? Çözüm, doğayı tüketmeden üreten sürdürülebilir ve akıllı tarımdadır.' },
        { text: 'Uydu görüntüleri ve toprak nem sensörleri bitkinin tam ihtiyacı kadar su ve gübre verilmesini sağlar.' },
        { text: 'Damla sulama ile su tasarrufu yapılırken, nöbetleşe ekim ve yerel tohumların korunması toprağın uzun vadeli verimliliğini güvence altına alır.' },
      ],
    },
    {
      id: 'scene-12-kontrol-sorusu-1',
      order: 12,
      title: 'Kendini Dene · Soru 1',
      subtitle: 'Gıda güvencesinin boyutlarını sorgula',
      learningObjective:
        'Gıda güvencesinin bulunabilirlik ile erişilebilirlik boyutları arasındaki farkı örnek durum üzerinden ayırt etmek.',
      curriculumOutcome: 'COĞ.11.5.1',
      phase: 'degerlendirme',
      durationSec: 32,
      transition: 'crossfade',
      badgeLabel: '12 • Kontrol Sorusu',
      accentColor: '#0F766E',
      backgroundGradient: DEFAULT_BG,
      visualDescription:
        'Çoktan seçmeli soru kartı, 4 saniyelik düşünme sayacı ve süre bitiminde açılan çözüm adımları.',
      visualElements: [
        { id: 'quiz-card', label: 'Soru ve seçenekler', role: 'hero' },
        { id: 'solution-steps', label: 'Çözüm adımları', role: 'feedback' },
      ],
      animations: [
        { id: 'a1', target: 'quiz-card', type: 'reveal', startRatio: 0, endRatio: 0.25, description: 'Soru ve seçenekler ekranda yer alır.' },
        { id: 'a2', target: 'solution-steps', type: 'highlight', startRatio: 0.72, endRatio: 0.98, description: 'Düşünme süresi sonunda doğru seçenek B vurgulanır.' },
      ],
      onScreenTexts: [
        'Soru: Raflar dolu ama fiyatlar çok yüksekse hangi boyut zayıflar?',
        'A) Bulunabilirlik  B) Erişilebilirlik  C) Kullanılabilirlik  D) Üretim',
        'Doğru Cevap: B',
      ],
      narrationScript:
        'Şimdi bilgimizi test edelim. Bir ülkede tarımsal üretim yüksek ve market rafları gıdayla dolu olmasına rağmen, dar gelirli aileler yüksek fiyatlar nedeniyle bu ürünleri satın alamıyorsa gıda güvencesinin hangi boyutu zayıflamıştır? A şıkkı Bulunabilirlik. B şıkkı Erişilebilirlik. C şıkkı Kullanılabilirlik. D şıkkı Tarımsal çeşitlilik. Düşünmek için birkaç saniyeniz var. Doğru cevap B şıkkı, yani Erişilebilirliktir. Ürün raflarda bulunsa bile ekonomik güç yetmiyorsa erişim sağlanamamış demektir.',
      narrationSegments: [
        { text: 'Şimdi bilgimizi test edelim. Bir ülkede tarımsal üretim yüksek ve market rafları gıdayla dolu olmasına rağmen, dar gelirli aileler yüksek fiyatlar nedeniyle bu ürünleri satın alamıyorsa gıda güvencesinin hangi boyutu zayıflamıştır?' },
        { text: 'A şıkkı Bulunabilirlik. B şıkkı Erişilebilirlik. C şıkkı Kullanılabilirlik. D şıkkı Tarımsal çeşitlilik. Düşünmek için birkaç saniyeniz var.', pauseAfterSec: 4 },
        { text: 'Doğru cevap B şıkkı, yani Erişilebilirliktir. Ürün raflarda bulunsa bile ekonomik güç yetmiyorsa erişim sağlanamamış demektir.' },
      ],
    },
    {
      id: 'scene-13-kontrol-sorusu-2',
      order: 13,
      title: 'Kendini Dene · Soru 2',
      subtitle: 'Kurak bölgede gıda güvencesi stratejisi',
      learningObjective:
        'İklim riski yüksek bölgelerde sürdürülebilir tarım politikalarını değerlendirmek.',
      curriculumOutcome: 'COĞ.11.5.1',
      phase: 'degerlendirme',
      durationSec: 32,
      transition: 'crossfade',
      badgeLabel: '13 • Kontrol Sorusu',
      accentColor: '#0F766E',
      backgroundGradient: DEFAULT_BG,
      visualDescription:
        'Kuraklık ve su stresi senaryosunda sürdürülebilir çözümü sorgulayan çoktan seçmeli soru ve adım adım çözümü.',
      visualElements: [
        { id: 'quiz-card-2', label: 'Soru ve seçenekler', role: 'hero' },
        { id: 'solution-steps-2', label: 'Çözüm adımları', role: 'feedback' },
      ],
      animations: [
        { id: 'a1', target: 'quiz-card-2', type: 'reveal', startRatio: 0, endRatio: 0.25, description: 'Soru ve seçenekler görünür.' },
        { id: 'a2', target: 'solution-steps-2', type: 'highlight', startRatio: 0.72, endRatio: 0.98, description: 'Düşünme süresi sonunda C seçeneği vurgulanır.' },
      ],
      onScreenTexts: [
        'Soru: Kurak bir havzada gıda güvencesini hangisi güçlendirir?',
        'Doğru Cevap: C · Damla Sulama ve Kuraklığa Dayanıklı Türler',
      ],
      narrationScript:
        'İkinci sorumuza bakalım. Yağışların azaldığı ve yer altı su seviyesinin düştüğü bir tarım havzasında, uzun vadeli gıda güvencesini korumak için hangi uygulama en doğrudur? A şıkkı Çok su isteyen ürünlere geçmek. B şıkkı Vahşi salma sulamayı artırmak. C şıkkı Damla sulama ve kuraklığa dayanıklı türleri seçmek. D şıkkı Mera alanlarını tamamen yapılaşmaya açmak. Kısa bir süre düşünelim. Doğru cevap C şıkkıdır. Damla sulama su kaybını en aza indirir, kuraklığa dayanıklı türler ise iklim riskine karşı üretimi korur.',
      narrationSegments: [
        { text: 'İkinci sorumuza bakalım. Yağışların azaldığı ve yer altı su seviyesinin düştüğü bir tarım havzasında, uzun vadeli gıda güvencesini korumak için hangi uygulama en doğrudur?' },
        { text: 'A şıkkı Çok su isteyen ürünlere geçmek. B şıkkı Vahşi salma sulamayı artırmak. C şıkkı Damla sulama ve kuraklığa dayanıklı türleri seçmek. D şıkkı Mera alanlarını tamamen yapılaşmaya açmak. Kısa bir süre düşünelim.', pauseAfterSec: 4 },
        { text: 'Doğru cevap C şıkkıdır. Damla sulama su kaybını en aza indirir, kuraklığa dayanıklı türler ise iklim riskine karşı üretimi korur.' },
      ],
    },
    {
      id: 'scene-14-buyuk-ozet-ve-kapanis',
      order: 14,
      title: 'Büyük Özet: Geleceğin Gıda Güvencesi',
      subtitle: 'Üretim, erişim, koruma ve sürdürülebilirlik',
      learningObjective:
        'Tarımsal faaliyetler ile gıda güvencesi arasındaki bütüncül ilişkiyi özetlemek.',
      curriculumOutcome: 'COĞ.11.5.1',
      phase: 'kapanis',
      durationSec: 24,
      transition: 'fade',
      badgeLabel: '14 • Bütüncül Özet',
      accentColor: '#0F766E',
      backgroundGradient: DEFAULT_BG,
      visualDescription:
        'Dört ana sütunun (Verimli Üretim, Adil Erişim, İsrafı Önleme, İklime Uyum) merkezdeki Gıda Güvencesi hedefine bağlandığı özet sahnesi.',
      visualElements: [
        { id: 'pillar-1', label: 'Verimli ve akıllı üretim', role: 'concept' },
        { id: 'pillar-2', label: 'Ekonomik ve fiziksel erişim', role: 'concept' },
        { id: 'pillar-3', label: 'Kayıp ve israfın önlenmesi', role: 'concept' },
        { id: 'pillar-4', label: 'Su ve toprak koruması', role: 'concept' },
      ],
      animations: [
        { id: 'a1', target: 'pillar-1', type: 'reveal', startRatio: 0.1, endRatio: 0.85, description: 'Dört temel ilke sırayla merkezdeki hedefe bağlanır.' },
      ],
      onScreenTexts: [
        'Verimli ve Akıllı Üretim',
        'Adil ve Sürekli Erişim',
        'Kayıp ve İsrafın Önlenmesi',
        'Su ve Toprak Koruması',
      ],
      narrationScript:
        'Özetleyelim: Gıda güvencesi yalnızca daha fazla ürün yetiştirmek değildir. Verimli ve akıllı üretimi, adil ve sürekli erişimi, tedarik zincirinde israfın önlenmesini ve su ile toprağın korunmasını bir arada gerektirir. Doğayla uyumlu sürdürülebilir tarım politikaları sayesinde hem bugünün hem de yarının sofralarını güvence altına alabiliriz.',
      narrationSegments: [
        { text: 'Özetleyelim: Gıda güvencesi yalnızca daha fazla ürün yetiştirmek değildir.' },
        { text: 'Verimli ve akıllı üretimi, adil ve sürekli erişimi, tedarik zincirinde israfın önlenmesini ve su ile toprağın korunmasını bir arada gerektirir.' },
        { text: 'Doğayla uyumlu sürdürülebilir tarım politikaları sayesinde hem bugünün hem de yarının sofralarını güvence altına alabiliriz.' },
      ],
    },
  ],
};
