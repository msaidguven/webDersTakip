import type { PreviewLessonProject } from '../types';

export interface SceneVisualPlan {
  sceneId: string;
  title: string;
  learningObjective: string;
  archetype:
    | 'interface-simulation'
    | 'before-after'
    | 'process-flow'
    | 'data-visualization'
    | 'macro-focus'
    | 'knowledge-challenge'
    | 'spatial-transformation'
    | 'timeline-map';
  narrationScript: string;
  narrationSegments: {
    text: string;
    pauseAfterSec?: number;
  }[];
  visualTransformation: {
    initialState: string;
    action: string;
    finalState: string;
    physicalMovement: string;
    educationalMeaning: string;
  };
  cueBeats: {
    phrase: string;
    visualAction: string;
  }[];
  typography: {
    headline?: string;
    labels?: string[];
    emphasis?: string[];
  };
  soundDesign: {
    ambience?: string;
    effects?: string[];
    transition?: string;
  };
}

export const YERYUZU_SEKILLERI_VISUAL_PLANS: SceneVisualPlan[] = [
  {
    sceneId: 'scene-01-cografyanin-etkisi',
    title: 'Coğrafyanın İnsan Yaşamına Etkisi',
    learningObjective: 'Yeryüzü şekillerinin yerleşme ve ekonomik faaliyet tercihlerini etkilediğini merak sorusuyla fark etmek.',
    archetype: 'knowledge-challenge',
    narrationSegments: [
      {
        text: 'Bir şehir neden dümdüz bir ovada kurulurken başka bir yerleşme yüksek dağların arasında gelişir?',
        pauseAfterSec: 3,
      },
      {
        text: 'İnsanlar yaşadıkları coğrafyayı mı şekillendirir, yoksa yaşadıkları coğrafya mı onların hayatını şekillendirir? Yeryüzü şekilleri ile beşerî faaliyetler arasındaki bu çift yönlü etkileşimi birlikte sorgulayalım.',
      },
    ],
    narrationScript:
      'Bir şehir neden dümdüz bir ovada kurulurken başka bir yerleşme yüksek dağların arasında gelişir? İnsanlar yaşadıkları coğrafyayı mı şekillendirir, yoksa yaşadıkları coğrafya mı onların hayatını şekillendirir? Yeryüzü şekilleri ile beşerî faaliyetler arasındaki bu çift yönlü etkileşimi birlikte sorgulayalım.',
    visualTransformation: {
      initialState: 'İki farklı topoğrafik yüzey kesiti: solda geniş ova, sağda engebeli dağlık alan.',
      action: 'Kamera yüzeye yaklaşır, ovada tarım parselleri ve yoğun yerleşme, dağda ise sınırlı vadi yerleşmeleri belirir.',
      finalState: 'Topoğrafik eğim farkı ve çift yönlü etkileşim başlığı netleşir.',
      physicalMovement: 'Topoğrafik kesit üzerinde kamera yakınlaşması ve yerleşme düğümlerinin belirmesi.',
      educationalMeaning: 'Yeryüzü şekilleri insanların yerleşme ve ekonomik faaliyet tercihlerini etkiler.',
    },
    cueBeats: [
      { phrase: 'dümdüz bir ovada', visualAction: 'Sol ova kesiti ve tarım parselleri vurgulanır.' },
      { phrase: 'yüksek dağların arasında', visualAction: 'Sağ dağlık kesit ve sınırlı yerleşmeler açılır.' },
      { phrase: 'çift yönlü etkileşimi', visualAction: 'Konu başlığı ve etkileşim oku belirir.' },
    ],
    typography: {
      headline: 'Yeryüzü Şekilleri ve Beşerî Faaliyetler',
      labels: ['Düz Ova Alanı', 'Engebeli Dağlık Alan'],
      emphasis: ['Çift Yönlü Etkileşim'],
    },
    soundDesign: { ambience: 'hafif rüzgâr ve doğa', effects: ['chime'], transition: 'crossfade' },
  },
  {
    sceneId: 'scene-02-beseri-faaliyetler',
    title: 'Beşerî Faaliyetler Nedir?',
    learningObjective: 'Beşerî faaliyetlerin ekonomik, sosyal ve kültürel boyutlarını gerçek örneklerle tanımak.',
    archetype: 'macro-focus',
    narrationSegments: [
      {
        text: 'İnsanların yaşamlarını sürdürmek için gerçekleştirdiği ekonomik, sosyal ve kültürel faaliyetlerin tamamına beşerî faaliyetler denir.',
      },
      {
        text: 'Tarladaki tarımsal üretim, günlük hayatın aktığı sosyal yaşam ve geçmişten bugüne uzanan kültürel faaliyetler bu bütünün birer parçasıdır.',
      },
    ],
    narrationScript:
      'İnsanların yaşamlarını sürdürmek için gerçekleştirdiği ekonomik, sosyal ve kültürel faaliyetlerin tamamına beşerî faaliyetler denir. Tarladaki tarımsal üretim, günlük hayatın aktığı sosyal yaşam ve geçmişten bugüne uzanan kültürel faaliyetler bu bütünün birer parçasıdır.',
    visualTransformation: {
      initialState: 'Beşerî faaliyetler kavram odağı ve ilk gerçek tarım fotoğrafı.',
      action: 'Seslendirmede adı geçtikçe tarımsal üretim, sosyal yaşam ve kültürel faaliyet fotoğrafları sırayla odaklanır.',
      finalState: 'Üç boyutlu beşerî faaliyet üçlüsü dengeli biçimde ekranda yer alır.',
      physicalMovement: 'Fotoğraf çerçevelerinde yumuşak odak geçişi ve kadraj yakınlaşması.',
      educationalMeaning: 'Beşerî faaliyetler insan yaşamının ekonomik, sosyal ve kültürel boyutlarını kapsar.',
    },
    cueBeats: [
      { phrase: 'tarımsal üretim', visualAction: 'Tarımsal üretim fotoğrafı tam netlikte öne çıkar.' },
      { phrase: 'sosyal yaşam', visualAction: 'Sosyal yaşam fotoğrafı açılır.' },
      { phrase: 'kültürel faaliyetler', visualAction: 'Kültürel faaliyet fotoğrafı açılır.' },
    ],
    typography: {
      headline: 'Beşerî Faaliyetler',
      labels: ['Tarımsal Üretim', 'Sosyal Yaşam', 'Kültürel Faaliyet'],
    },
    soundDesign: { effects: ['soft-pop'], transition: 'crossfade' },
  },
  {
    sceneId: 'scene-03-dogal-cevre-siniri',
    title: 'Doğal Çevrenin Sınırlandırıcı Etkisi',
    learningObjective: 'İklim, su kaynakları ve yeryüzü şekillerinin insan faaliyetlerini nasıl sınırlandırdığını kavramak.',
    archetype: 'process-flow',
    narrationSegments: [
      {
        text: 'İnsan faaliyetlerini yalnızca ihtiyaçlarımız belirlemez.',
      },
      {
        text: 'İklim, su kaynakları ve yeryüzü şekilleri de neler yapabileceğimizi doğrudan etkiler ve faaliyetlerimizin sınırlarını çizer.',
      },
    ],
    narrationScript:
      'İnsan faaliyetlerini yalnızca ihtiyaçlarımız belirlemez. İklim, su kaynakları ve yeryüzü şekilleri de neler yapabileceğimizi doğrudan etkiler ve faaliyetlerimizin sınırlarını çizer.',
    visualTransformation: {
      initialState: 'Topoğrafik kesit üzerinde boş akış şeması.',
      action: 'İklim, su kaynakları ve yeryüzü şekilleri katmanları sırayla topoğrafik kesite bağlanır.',
      finalState: 'Üç doğal unsurun insan faaliyetleri üzerindeki etki akışı tamamlanır.',
      physicalMovement: 'Bağlantı çizgilerinin çizilmesi ve topoğrafik kesite kamera yaklaşması.',
      educationalMeaning: 'Doğal çevre unsurları insan faaliyetlerinin sınırlarını ve niteliğini belirler.',
    },
    cueBeats: [
      { phrase: 'İklim', visualAction: 'İklim düğümü ve güneş/yağış katmanı aktifleşir.' },
      { phrase: 'su kaynakları', visualAction: 'Su kaynakları düğümü ve akarsu kolu çizilir.' },
      { phrase: 'yeryüzü şekilleri', visualAction: 'Topoğrafik kesit vurgulanarak akış tamamlanır.' },
    ],
    typography: {
      headline: 'Doğal Çevrenin Sınırlandırıcı Etkisi',
      labels: ['İklim', 'Su Kaynakları', 'Yeryüzü Şekilleri'],
    },
    soundDesign: { effects: ['flow'], transition: 'slide-left' },
  },
  {
    sceneId: 'scene-04-nufus-dagilimi',
    title: 'Ova ve Dağlık Alanlarda Nüfus Dağılımı',
    learningObjective: 'Düz ovalar ile engebeli dağlık alanlar arasındaki yerleşme ve nüfus yoğunluğu farkını açıklamak.',
    archetype: 'data-visualization',
    narrationSegments: [
      {
        text: 'Düz ve verimli alanlarda tarım yapmak, ulaşım sağlamak ve yerleşmek genellikle daha kolaydır. Bu nedenle ovalar daha yoğun nüfuslanabilir.',
      },
      {
        text: 'Yüksek ve engebeli dağlık alanlarda ise eğim ve ulaşım zorlukları nedeniyle insan faaliyetleri daha fazla sınırlanır.',
      },
    ],
    narrationScript:
      'Düz ve verimli alanlarda tarım yapmak, ulaşım sağlamak ve yerleşmek genellikle daha kolaydır. Bu nedenle ovalar daha yoğun nüfuslanabilir. Yüksek ve engebeli dağlık alanlarda ise eğim ve ulaşım zorlukları nedeniyle insan faaliyetleri daha fazla sınırlanır.',
    visualTransformation: {
      initialState: 'Ova ve dağlık alan topoğrafik kesiti ile karşılaştırmalı eğim-nüfus göstergesi.',
      action: 'Ovada yoğun yerleşme ve tarım alanları dolarken, dağlık bölgede yalnızca dar vadi düzlüklerine sınırlı yerleşmeler konur.',
      finalState: 'Eğim arttıkça yerleşme yoğunluğunun düştüğünü gösteren veri grafiği tamamlanır.',
      physicalMovement: 'Topoğrafik kesit üzerinde yoğunluk çubuklarının yükselmesi ve karşılaştırma çizgisi.',
      educationalMeaning: 'Topoğrafya nüfus dağılışı ve yerleşme biçimini doğrudan etkiler.',
    },
    cueBeats: [
      { phrase: 'ovalar daha yoğun', visualAction: 'Ova tarafında yerleşme yoğunluğu ve veri çubuğu yükselir.' },
      { phrase: 'dağlık alanlarda ise', visualAction: 'Dağlık kesitte sınırlı vadi yerleşmeleri ve düşük yoğunluk açılır.' },
    ],
    typography: {
      headline: 'Topoğrafya ve Nüfus Dağılışı',
      labels: ['Düz Ova: Yoğun Yerleşme', 'Dağlık Alan: Sınırlı Yerleşme'],
    },
    soundDesign: { effects: ['data-tick'], transition: 'crossfade' },
  },
  {
    sceneId: 'scene-05-misir-nil-vadisi',
    title: 'Mısır Nil Vadisi',
    learningObjective: 'Alüvyal ovaların tarımsal üretimi desteklediğini ancak taşkın riski oluşturabileceğini analiz etmek.',
    archetype: 'timeline-map',
    narrationSegments: [
      {
        text: "Mısır'daki Nil Vadisi, akarsuyun taşıdığı verimli alüvyonlarla tarımsal üretimin geliştiği önemli bir alandır. Nehir boyunca uzanan yeşil tarım kuşağı, yerleşmelerin de burada yoğunlaşmasını sağlamıştır.",
      },
      {
        text: "Ancak Nil Nehri'nin mevsimlik taşkınları, çevresindeki yerleşmeler ve tarım alanları için ciddi bir risk de oluşturabilir.",
      },
    ],
    narrationScript:
      "Mısır'daki Nil Vadisi, akarsuyun taşıdığı verimli alüvyonlarla tarımsal üretimin geliştiği önemli bir alandır. Nehir boyunca uzanan yeşil tarım kuşağı, yerleşmelerin de burada yoğunlaşmasını sağlamıştır. Ancak Nil Nehri'nin mevsimlik taşkınları, çevresindeki yerleşmeler ve tarım alanları için ciddi bir risk de oluşturabilir.",
    visualTransformation: {
      initialState: 'Nil Vadisi ve Deltası gerçek uydu/hava fotoğrafı.',
      action: 'Nehir boyunca yeşil tarım kuşağı vurgulanır, ardından taşkın uyarısı ile su taşkın riski görselleştirilir.',
      finalState: 'Verimli alüvyon fırsatı ile taşkın riski dengeli biçimde gösterilir.',
      physicalMovement: 'Hava fotoğrafı üzerinde nehir boyunca kaydırma ve taşkın risk bandının açılması.',
      educationalMeaning: 'Alüvyal topraklar tarımı desteklerken taşkınlar yerleşmeler için risk oluşturabilir.',
    },
    cueBeats: [
      { phrase: 'yeşil tarım kuşağı', visualAction: 'Tarım kuşağı ve yerleşme noktaları belirginleşir.' },
      { phrase: 'mevsimlik taşkınları', visualAction: 'Taşkın riski dönüşüm katmanı ve uyarı rozeti açılır.' },
    ],
    typography: {
      headline: 'Mısır Nil Vadisi',
      labels: ['Verimli Alüvyal Kuşak', 'Taşkın Riski'],
    },
    soundDesign: { ambience: 'akarsu', effects: ['water-ripple'], transition: 'crossfade' },
  },
  {
    sceneId: 'scene-06-nevsehir-peribacalari',
    title: 'Nevşehir Peribacaları',
    learningObjective: 'Volkanik tüf kayaçların kolay işlenebilirliğinin insan yerleşimlerine etkisini kavramak.',
    archetype: 'macro-focus',
    narrationSegments: [
      {
        text: "Nevşehir'deki peribacaları, volkanik tüflerin zamanla akarsu ve rüzgârla şekillenmesiyle oluşmuştur.",
      },
      {
        text: 'Bu kayaçların yumuşak ve kolay işlenebilir yapısı, insanların onları oyarak yaşam alanlarına dönüştürmesini sağlamıştır.',
      },
    ],
    narrationScript:
      "Nevşehir'deki peribacaları, volkanik tüflerin zamanla akarsu ve rüzgârla şekillenmesiyle oluşmuştur. Bu kayaçların yumuşak ve kolay işlenebilir yapısı, insanların onları oyarak yaşam alanlarına dönüştürmesini sağlamıştır.",
    visualTransformation: {
      initialState: 'Nevşehir Peribacaları gerçek fotoğrafı.',
      action: 'Kayaç dokusuna makro yakınlaşma yapılır ve oyulmuş yaşam alanları işaretlenir.',
      finalState: 'Doğal kayaç özelliği ile beşerî kullanım arasındaki ilişki netleşir.',
      physicalMovement: 'Fotoğraf üzerinde yavaş makro yakınlaşma ve kayaç katmanı etiketi.',
      educationalMeaning: 'Kayaçların fiziksel özellikleri insan kullanımını doğrudan etkileyebilir.',
    },
    cueBeats: [
      { phrase: 'volkanik tüflerin', visualAction: 'Tüf kayaç dokusu makro odakla vurgulanır.' },
      { phrase: 'oyarak yaşam alanlarına', visualAction: 'Oyulmuş mekân detay kartı açılır.' },
    ],
    typography: {
      headline: 'Nevşehir Peribacaları',
      labels: ['Volkanik Tüf Kayaç', 'Oyulmuş Yaşam Alanı'],
    },
    soundDesign: { effects: ['focus-click'], transition: 'zoom-through' },
  },
  {
    sceneId: 'scene-07-kapadokya-yeralti',
    title: 'Kapadokya Yer Altı Şehirleri',
    learningObjective: 'İnsanların doğal kayaçları oyarak çok katlı yer altı mekânlarına nasıl dönüştürdüğünü incelemek.',
    archetype: 'spatial-transformation',
    narrationSegments: [
      {
        text: "Kapadokya'da insanlar tüf kayaçları oyarak yalnızca tek odalar değil, katlarca derine inen yer altı şehirleri kurmuştur.",
      },
      {
        text: 'Bu mekânların içinde konutlar, hayvan barınakları, ürün depoları ve havalandırma tünelleri yer alır.',
      },
    ],
    narrationScript:
      "Kapadokya'da insanlar tüf kayaçları oyarak yalnızca tek odalar değil, katlarca derine inen yer altı şehirleri kurmuştur. Bu mekânların içinde konutlar, hayvan barınakları, ürün depoları ve havalandırma tünelleri yer alır.",
    visualTransformation: {
      initialState: 'Derinkuyu Yer Altı Şehri gerçek fotoğrafı.',
      action: 'Kaya içi mekân kesiti üzerinde konut, barınak, depo ve havalandırma katmanları sırayla açılır.',
      finalState: 'Doğal kayaç kütlesinin çok amaçlı yer altı yerleşmesine dönüşümü tamamlanır.',
      physicalMovement: 'Katmanlı kesit açılımı ve mekân etiketlerinin sırayla belirmesi.',
      educationalMeaning: 'İnsanlar doğal topoğrafyayı kendi güvenlik ve barınma ihtiyaçlarına göre şekillendirebilir.',
    },
    cueBeats: [
      { phrase: 'konutlar', visualAction: 'Konut alanı katmanı açılır.' },
      { phrase: 'hayvan barınakları', visualAction: 'Hayvan barınağı katmanı açılır.' },
      { phrase: 'ürün depoları', visualAction: 'Ürün deposu katmanı açılır.' },
    ],
    typography: {
      headline: 'Kapadokya Yer Altı Şehirleri',
      labels: ['Konutlar', 'Hayvan Barınakları', 'Ürün Depoları'],
    },
    soundDesign: { effects: ['stone-reveal'], transition: 'crossfade' },
  },
  {
    sceneId: 'scene-08-rize-elevit-yaylasi',
    title: 'Rize Elevit Yaylası',
    learningObjective: 'Dağlık alanlarda yüksekliğe bağlı olarak yaylacılık ve hayvancılık faaliyetlerinin geliştiğini kavramak.',
    archetype: 'timeline-map',
    narrationSegments: [
      {
        text: "Kaçkar Dağları üzerindeki Rize Elevit Yaylası'nda yüksekliğe ve engebeli dağlık topoğrafyaya bağlı olarak geleneksel yayla yerleşmeleri gelişmiştir.",
      },
      {
        text: 'Yaz aylarında yeşeren yüksek otlaklar, bu bölgede hayvancılığı temel ekonomik faaliyet hâline getirmiştir.',
      },
    ],
    narrationScript:
      "Kaçkar Dağları üzerindeki Rize Elevit Yaylası'nda yüksekliğe ve engebeli dağlık topoğrafyaya bağlı olarak geleneksel yayla yerleşmeleri gelişmiştir. Yaz aylarında yeşeren yüksek otlaklar, bu bölgede hayvancılığı temel ekonomik faaliyet hâline getirmiştir.",
    visualTransformation: {
      initialState: 'Doğu Karadeniz harita konumu ve Elevit Yaylası gerçek fotoğrafı.',
      action: 'Haritadan Elevit Yaylası fotoğrafına odaklanılır, yayla evleri ve yüksek otlaklar vurgulanır.',
      finalState: 'Yükseklik, yayla yerleşmesi ve hayvancılık ilişkisi netleşir.',
      physicalMovement: 'Harita konum işaretçisinden gerçek fotoğrafa yakınlaşma.',
      educationalMeaning: 'Dağlık alanlarda hayvancılık ve yaylacılık önemli ekonomik faaliyetlerdir.',
    },
    cueBeats: [
      { phrase: 'yayla yerleşmeleri', visualAction: 'Elevit Yaylası yerleşim dokusu vurgulanır.' },
      { phrase: 'hayvancılığı', visualAction: 'Yüksek otlaklar ve hayvancılık kartı açılır.' },
    ],
    typography: {
      headline: 'Rize Elevit Yaylası',
      labels: ['Kaçkar Dağları', 'Yayla Yerleşmeleri', 'Hayvancılık'],
    },
    soundDesign: { ambience: 'dağ esintisi', effects: ['map-pin'], transition: 'slide-left' },
  },
  {
    sceneId: 'scene-09-pamukkale-travertenleri',
    title: 'Denizli Pamukkale Travertenleri',
    learningObjective: 'Karstik oluşumların ve doğal güzelliklerin turizm ekonomisine katkısını açıklamak.',
    archetype: 'macro-focus',
    narrationSegments: [
      {
        text: 'Pamukkale Travertenleri, sıcak su kaynaklarının çökelmesiyle ve karstik süreçlerle oluşmuş doğal birikim şekilleridir.',
      },
      {
        text: 'Bu eşsiz beyaz basamaklar, her yıl milyonlarca ziyaretçiyi çekerek bölge için önemli bir turizm ekonomisi oluşturur.',
      },
    ],
    narrationScript:
      'Pamukkale Travertenleri, sıcak su kaynaklarının çökelmesiyle ve karstik süreçlerle oluşmuş doğal birikim şekilleridir. Bu eşsiz beyaz basamaklar, her yıl milyonlarca ziyaretçiyi çekerek bölge için önemli bir turizm ekonomisi oluşturur.',
    visualTransformation: {
      initialState: 'Pamukkale Travertenleri gerçek fotoğrafı.',
      action: 'Kamera beyaz traverten basamakları boyunca kayar, karstik çökelme ve turizm katkısı katmanları açılır.',
      finalState: 'Doğal yer şekli ile turizm ekonomisi arasındaki doğrudan bağ gösterilir.',
      physicalMovement: 'Basamaklar boyunca yumuşak yatay kaydırma ve yakın plan vurgusu.',
      educationalMeaning: 'Doğal yer şekilleri turizm faaliyetlerinin gelişmesini sağlayabilir.',
    },
    cueBeats: [
      { phrase: 'karstik süreçlerle', visualAction: 'Traverten basamak yapısı vurgulanır.' },
      { phrase: 'turizm ekonomisi', visualAction: 'Turizm ve yerel ekonomi bilgi kartı açılır.' },
    ],
    typography: {
      headline: 'Denizli Pamukkale Travertenleri',
      labels: ['Karstik Birikim Şekli', 'Turizm Ekonomisi'],
    },
    soundDesign: { effects: ['shimmer'], transition: 'crossfade' },
  },
  {
    sceneId: 'scene-10-istanbul-bogazi-kopru',
    title: 'İstanbul Boğazı ve 15 Temmuz Şehitler Köprüsü',
    learningObjective: 'Doğal ulaşım engellerinin mühendislik yapılarıyla nasıl aşıldığını analiz etmek.',
    archetype: 'spatial-transformation',
    narrationSegments: [
      {
        text: 'İstanbul Boğazı, iki kıta arasında derin ve doğal bir ulaşım engeli oluşturur.',
      },
      {
        text: '15 Temmuz Şehitler Köprüsü ise bu coğrafi engeli aşarak Asya ile Avrupa arasındaki ulaşımı ve ticareti hızlandırmak amacıyla inşa edilmiştir.',
      },
    ],
    narrationScript:
      'İstanbul Boğazı, iki kıta arasında derin ve doğal bir ulaşım engeli oluşturur. 15 Temmuz Şehitler Köprüsü ise bu coğrafi engeli aşarak Asya ile Avrupa arasındaki ulaşımı ve ticareti hızlandırmak amacıyla inşa edilmiştir.',
    visualTransformation: {
      initialState: 'İstanbul Boğazı harita görünümü ve 15 Temmuz Şehitler Köprüsü gerçek hava fotoğrafı.',
      action: 'Harita üzerinde iki kıta arasındaki su engeli gösterilir, ardından köprü üzerinden ulaşım bağlantı çizgisi akar.',
      finalState: 'Coğrafi engelin mühendislik çözümüyle aşılması vurgulanır.',
      physicalMovement: 'Boğaz haritasından köprü hava fotoğrafına geçiş ve kıtalar arası ulaşım oku.',
      educationalMeaning: 'İnsanlar topoğrafyanın oluşturduğu ulaşım engellerini mühendislik yapılarıyla aşabilir.',
    },
    cueBeats: [
      { phrase: 'doğal bir ulaşım engeli', visualAction: 'Boğaz su geçidi ve iki kıta ayrımı vurgulanır.' },
      { phrase: 'Asya ile Avrupa arasındaki', visualAction: 'Köprü üzerinden kıtalar arası bağlantı oku çizilir.' },
    ],
    typography: {
      headline: '15 Temmuz Şehitler Köprüsü',
      labels: ['Doğal Engel: İstanbul Boğazı', 'Mühendislik Çözümü: Köprü'],
    },
    soundDesign: { effects: ['bridge-arc'], transition: 'crossfade' },
  },
  {
    sceneId: 'scene-11-cukurova-delta',
    title: 'Adana Çukurova Delta Ovası',
    learningObjective: 'Alüvyal birikimle oluşan delta ovalarının tarımsal üretimdeki önemini açıklamak.',
    archetype: 'data-visualization',
    narrationSegments: [
      {
        text: "Seyhan ve Ceyhan nehirlerinin taşıdığı alüvyonların kıyıya birikmesiyle oluşan Çukurova Delta Ovası, geniş ve düz bir yapıya sahiptir.",
      },
      {
        text: 'Bu verimli topraklar sayesinde yoğun tarımsal üretim yapılır; özellikle pamuk tarımı bölgenin en önemli ekonomik faaliyetlerindendir.',
      },
    ],
    narrationScript:
      "Seyhan ve Ceyhan nehirlerinin taşıdığı alüvyonların kıyıya birikmesiyle oluşan Çukurova Delta Ovası, geniş ve düz bir yapıya sahiptir. Bu verimli topraklar sayesinde yoğun tarımsal üretim yapılır; özellikle pamuk tarımı bölgenin en önemli ekonomik faaliyetlerindendir.",
    visualTransformation: {
      initialState: 'Akarsuyun taşıdığı alüvyon birikim şeması ve Çukurova gerçek hava fotoğrafı.',
      action: 'Alüvyon birikimi delta alanını genişletir, ardından gerçek Çukurova tarım arazisi vurgulanır.',
      finalState: 'Düz arazi + alüvyal toprak = yüksek tarımsal verim ilişkisi tamamlanır.',
      physicalMovement: 'Delta yelpazesinin şematik büyümesi ve fotoğraf üzerinde tarım odaklaması.',
      educationalMeaning: 'Alüvyal birikimle oluşan geniş düzlükler tarımsal üretimi destekler.',
    },
    cueBeats: [
      { phrase: 'alüvyonların kıyıya birikmesiyle', visualAction: 'Şematik delta birikim yelpazesi genişler.' },
      { phrase: 'pamuk tarımı', visualAction: 'Çukurova tarım arazisi ve pamuk üretim göstergesi açılır.' },
    ],
    typography: {
      headline: 'Adana Çukurova Delta Ovası',
      labels: ['Alüvyal Birikim', 'Geniş ve Düz Arazi', 'Pamuk Tarımı'],
    },
    soundDesign: { effects: ['growth'], transition: 'slide-left' },
  },
  {
    sceneId: 'scene-12-hakkari-daglik',
    title: 'Hakkâri Dağlık Alanı',
    learningObjective: 'Yüksek ve engebeli topoğrafyanın tarım ve ulaşımı nasıl sınırlandırdığını kavramak.',
    archetype: 'before-after',
    narrationSegments: [
      {
        text: "Hakkâri'de yüksek ve engebeli topoğrafya, geniş tarım alanlarının oluşmasını ve kara yolu ulaşımını belirgin biçimde sınırlandırır.",
      },
      {
        text: 'Bu zorlu doğal koşullar nedeniyle hayvancılık bölgedeki temel ekonomik faaliyetlerden biri hâline gelmiştir.',
      },
    ],
    narrationScript:
      "Hakkâri'de yüksek ve engebeli topoğrafya, geniş tarım alanlarının oluşmasını ve kara yolu ulaşımını belirgin biçimde sınırlandırır. Bu zorlu doğal koşullar nedeniyle hayvancılık bölgedeki temel ekonomik faaliyetlerden biri hâline gelmiştir.",
    visualTransformation: {
      initialState: 'Hakkâri dağlık alanı gerçek fotoğrafı.',
      action: 'Dik yamaçlar ve sınırlı düzlükler analiz edilir; tarım sınırına karşılık hayvancılık uyumu öne çıkarılır.',
      finalState: 'Engebeli topoğrafya ile ekonomik faaliyet çeşitliliği arasındaki ilişki netleşir.',
      physicalMovement: 'Fotoğraf üzerinde yamaç eğim çizgisi taraması ve hayvancılık odağının açılması.',
      educationalMeaning: 'Engebeli topoğrafya ekonomik faaliyetlerin çeşitliliğini ve dağılışını etkiler.',
    },
    cueBeats: [
      { phrase: 'belirgin biçimde sınırlandırır', visualAction: 'Eğim ve tarım/ulaşım kısıtı göstergesi belirir.' },
      { phrase: 'hayvancılık bölgedeki', visualAction: 'Hayvancılık ekonomik faaliyet kartı açılır.' },
    ],
    typography: {
      headline: 'Hakkâri Dağlık Alanı',
      labels: ['Yüksek Eğim', 'Sınırlı Tarım & Ulaşım', 'Öne Çıkan: Hayvancılık'],
    },
    soundDesign: { effects: ['soft-pop'], transition: 'crossfade' },
  },
  {
    sceneId: 'scene-13-ornek-karsilastirma',
    title: "Türkiye'den Örneklerin Karşılaştırılması",
    learningObjective: 'Farklı yer şekillerinin farklı ekonomik faaliyetleri öne çıkardığını sorgulayarak sentezlemek.',
    archetype: 'knowledge-challenge',
    narrationSegments: [
      {
        text: "Şimdiye kadar gördüğümüz örnekleri düşünelim. Çukurova'da tarım, Elevit'te yaylacılık, Pamukkale'de turizm, Hakkâri'de hayvancılık ön plana çıkıyor. Peki bu farklılıkların temelinde ne var?",
        pauseAfterSec: 3,
      },
      {
        text: 'Her bölgenin sahip olduğu yeryüzü şekilleri ve doğal çevre koşulları, orada hangi ekonomik faaliyetin gelişeceğini belirler.',
      },
    ],
    narrationScript:
      "Şimdiye kadar gördüğümüz örnekleri düşünelim. Çukurova'da tarım, Elevit'te yaylacılık, Pamukkale'de turizm, Hakkâri'de hayvancılık ön plana çıkıyor. Peki bu farklılıkların temelinde ne var? Her bölgenin sahip olduğu yeryüzü şekilleri ve doğal çevre koşulları, orada hangi ekonomik faaliyetin gelişeceğini belirler.",
    visualTransformation: {
      initialState: 'Tekil örnek odak sahnesi.',
      action: 'Çukurova, Elevit, Pamukkale ve Hakkâri fotoğrafları aynı anda değil, seslendirmede adı geçtikçe tek tek sahnede döner; 3 saniye düşünme molası sonrası sentez cevabı açılır.',
      finalState: 'Doğal çevre koşulları → ekonomik faaliyet farklılaşması sonucu netleşir.',
      physicalMovement: 'Örnek fotoğraflar arası sıralı odak geçişi ve geri sayım sonrası sentez bandı.',
      educationalMeaning: 'Ekonomik faaliyetler doğal çevre koşullarına göre farklılaşır.',
    },
    cueBeats: [
      { phrase: "Çukurova'da tarım", visualAction: 'Çukurova fotoğrafı ve Tarım etiketi görünür.' },
      { phrase: "Elevit'te yaylacılık", visualAction: 'Elevit fotoğrafı ve Yaylacılık etiketi görünür.' },
      { phrase: "Pamukkale'de turizm", visualAction: 'Pamukkale fotoğrafı ve Turizm etiketi görünür.' },
      { phrase: "Hakkâri'de hayvancılık", visualAction: 'Hakkâri fotoğrafı ve Hayvancılık etiketi görünür.' },
      { phrase: 'Her bölgenin sahip olduğu', visualAction: 'Düşünme molası sonrası sentez sonucu açılır.' },
    ],
    typography: {
      headline: 'Örnekleri Karşılaştıralım',
      labels: ['Çukurova', 'Elevit', 'Pamukkale', 'Hakkâri'],
    },
    soundDesign: { effects: ['think-tick', 'chime'], transition: 'crossfade' },
  },
  {
    sceneId: 'scene-14-insan-dogayi-degistirir',
    title: 'İnsan Doğayı da Değiştirir',
    learningObjective: 'İnsan ve doğal çevre arasındaki etkileşimin çift yönlü olduğunu kavramak.',
    archetype: 'before-after',
    narrationSegments: [
      {
        text: 'Yeryüzü şekilleri insan yaşamını etkiler. Ancak bu etkileşim tek yönlü değildir.',
      },
      {
        text: 'İnsanlar da sahip oldukları teknolojik imkânları kullanarak yeryüzünün doğal görünümünü ve arazi yapısını değiştirebilir.',
      },
    ],
    narrationScript:
      'Yeryüzü şekilleri insan yaşamını etkiler. Ancak bu etkileşim tek yönlü değildir. İnsanlar da sahip oldukları teknolojik imkânları kullanarak yeryüzünün doğal görünümünü ve arazi yapısını değiştirebilir.',
    visualTransformation: {
      initialState: 'Bölüm 2 açılışı: el değmemiş doğal vadi topoğrafyası.',
      action: 'Dönüşüm perdesi ilerledikçe vadi üzerinde yol, set ve arazi düzenlemeleri belirir.',
      finalState: 'Doğal durum ile insan müdahalesi sonrası görünüm yan yana karşılaştırılır.',
      physicalMovement: 'Öncesi–sonrası kesit dönüşümü.',
      educationalMeaning: 'İnsan ve doğal çevre arasında çift yönlü etkileşim vardır.',
    },
    cueBeats: [
      { phrase: 'tek yönlü değildir', visualAction: 'Çift yönlü ok ve dönüşüm eşiği vurgulanır.' },
      { phrase: 'doğal görünümünü', visualAction: 'İnsan müdahalesi sonrası arazi kesiti tamamen açılır.' },
    ],
    typography: {
      headline: 'Bölüm 2: İnsan Doğayı Nasıl Değiştirir?',
      labels: ['Doğal Topoğrafya', 'İnsan Müdahalesi Sonrası'],
    },
    soundDesign: { effects: ['transition-whoosh'], transition: 'wipe-up' },
  },
  {
    sceneId: 'scene-15-antroposen-etkisi',
    title: 'Antroposen Etkisi',
    learningObjective: 'İnsan faaliyetlerinin yeryüzü ölçeğinde bıraktığı izlerin Antroposen kavramıyla açıklandığını öğrenmek.',
    archetype: 'macro-focus',
    narrationSegments: [
      {
        text: 'İnsanların arazi kullanımıyla yeryüzünü değiştirmesi günümüzde antroposen etkisi olarak ele alınır.',
      },
      {
        text: 'Geniş maden ocakları, ulaşım yolları, büyük barajlar ve kıyı dolguları doğal topoğrafyayı köklü biçimde dönüştüren başlıca örneklerdir.',
      },
    ],
    narrationScript:
      'İnsanların arazi kullanımıyla yeryüzünü değiştirmesi günümüzde antroposen etkisi olarak ele alınır. Geniş maden ocakları, ulaşım yolları, büyük barajlar ve kıyı dolguları doğal topoğrafyayı köklü biçimde dönüştüren başlıca örneklerdir.',
    visualTransformation: {
      initialState: 'Doğal topoğrafik yüzey modeli.',
      action: 'Maden ocağı, ulaşım yolu, baraj ve kıyı dolgusu katmanları seslendirmede adı geçtikçe sırayla açılır.',
      finalState: 'İnsan kaynaklı topoğrafik değişimlerin bütüncül tablosu oluşur.',
      physicalMovement: 'Doğal yüzeyden 4 ayrı müdahale katmanına kademeli geçiş.',
      educationalMeaning: 'İnsan faaliyetleri doğal topoğrafyayı değiştirebilecek ölçeğe ulaşmıştır.',
    },
    cueBeats: [
      { phrase: 'antroposen etkisi', visualAction: 'Antroposen kavram rozeti vurgulanır.' },
      { phrase: 'maden ocakları', visualAction: 'Maden ocağı katmanı açılır.' },
      { phrase: 'ulaşım yolları', visualAction: 'Ulaşım yolu katmanı açılır.' },
      { phrase: 'büyük barajlar', visualAction: 'Baraj katmanı açılır.' },
      { phrase: 'kıyı dolguları', visualAction: 'Kıyı dolgusu katmanı açılır.' },
    ],
    typography: {
      headline: 'Antroposen Etkisi',
      labels: ['Maden Ocakları', 'Ulaşım Yolları', 'Barajlar', 'Kıyı Dolguları'],
    },
    soundDesign: { effects: ['layer-click'], transition: 'crossfade' },
  },
  {
    sceneId: 'scene-16-barajlarin-etkisi',
    title: 'Barajların Vadilere Etkisi',
    learningObjective: 'Baraj inşaatlarının akarsu akış rejimini ve vadi tabanını nasıl değiştirdiğini görmek.',
    archetype: 'spatial-transformation',
    narrationSegments: [
      {
        text: 'Bir akarsu vadisine baraj yapıldığında, suyun doğal akışı kontrol altına alınır.',
      },
      {
        text: 'Baraj duvarının gerisinde biriken su yükselerek vadinin bir bölümünün su altında kalmasına ve yapay bir rezervuar gölünün oluşmasına neden olur.',
      },
    ],
    narrationScript:
      'Bir akarsu vadisine baraj yapıldığında, suyun doğal akışı kontrol altına alınır. Baraj duvarının gerisinde biriken su yükselerek vadinin bir bölümünün su altında kalmasına ve yapay bir rezervuar gölünün oluşmasına neden olur.',
    visualTransformation: {
      initialState: 'Doğal akarsu vadisi kesiti ve gerçek baraj fotoğrafı.',
      action: 'Vadi kesitinde baraj duvarı yükselir, su seviyesi artarak rezervuar gölünü doldurur.',
      finalState: 'Vadi tabanının rezervuara dönüşümü ve akış kontrolü netleşir.',
      physicalMovement: 'Su seviyesinin animasyonla yükselmesi ve akış oklarının düzenlenmesi.',
      educationalMeaning: 'Barajlar akarsuların akış rejimini ve vadi yapısını değiştirebilir.',
    },
    cueBeats: [
      { phrase: 'baraj yapıldığında', visualAction: 'Baraj duvarı vadi kesitine yerleşir.' },
      { phrase: 'rezervuar gölünün', visualAction: 'Su seviyesi yükselir ve gerçek baraj fotoğrafı vurgulanır.' },
    ],
    typography: {
      headline: 'Barajların Vadilere Etkisi',
      labels: ['Doğal Vadi', 'Baraj Duvarı', 'Rezervuar Alanı'],
    },
    soundDesign: { ambience: 'baraj suyu', effects: ['water-fill'], transition: 'crossfade' },
  },
  {
    sceneId: 'scene-17-maden-ocaklari',
    title: 'Maden Ocaklarının Topoğrafyaya Etkisi',
    learningObjective: 'Açık maden işletmeciliğinin arazi profilinde bıraktığı kalıcı basamaklı değişimi kavramak.',
    archetype: 'macro-focus',
    narrationSegments: [
      {
        text: 'Açık maden ocaklarında cevher çıkarılması sırasında arazi yüzeyi kademeli olarak kazılır.',
      },
      {
        text: 'Oluşan geniş ve derin basamaklı çukurlar, doğal arazi profilini değiştirerek topoğrafyada kalıcı izler bırakır.',
      },
    ],
    narrationScript:
      'Açık maden ocaklarında cevher çıkarılması sırasında arazi yüzeyi kademeli olarak kazılır. Oluşan geniş ve derin basamaklı çukurlar, doğal arazi profilini değiştirerek topoğrafyada kalıcı izler bırakır.',
    visualTransformation: {
      initialState: 'Gerçek açık maden ocağı hava fotoğrafı ve düz arazi profili.',
      action: 'Kesit üzerinde kazı kademeleri derinleşir, basamaklı ocak profili oluşur.',
      finalState: 'Doğal profil ile basamaklı maden çukuru farkı görünür.',
      physicalMovement: 'Kademeli kazı derinleşmesi ve hava fotoğrafına odaklanma.',
      educationalMeaning: 'Madencilik faaliyetleri doğal arazi profilini kalıcı olarak değiştirebilir.',
    },
    cueBeats: [
      { phrase: 'kademeli olarak kazılır', visualAction: 'Arazi kesitinde basamaklı kazı derinleşir.' },
      { phrase: 'kalıcı izler', visualAction: 'Gerçek maden ocağı fotoğrafında derinlik vurgulanır.' },
    ],
    typography: {
      headline: 'Açık Maden Ocakları',
      labels: ['Doğal Profil', 'Basamaklı Kazı Çukuru'],
    },
    soundDesign: { effects: ['deep-tone'], transition: 'zoom-through' },
  },
  {
    sceneId: 'scene-18-yarma-ve-dolgu',
    title: 'Yol Yapımı: Yarma ve Dolgu',
    learningObjective: 'Dağlık arazide yol yapımı sırasında uygulanan yarma ve dolgu işlemlerini ayırt etmek.',
    archetype: 'process-flow',
    narrationSegments: [
      {
        text: 'Dağlık alanlarda yeni yollar açılırken bazen dik yamaçlar kazılarak düzleştirilir. Buna yarma çalışması denir.',
      },
      {
        text: 'Çukur veya alçak alanlarda ise yolun yükseltilmesi için toprak ve kaya malzemesi eklenir. Bu işleme de dolgu adı verilir.',
      },
    ],
    narrationScript:
      'Dağlık alanlarda yeni yollar açılırken bazen dik yamaçlar kazılarak düzleştirilir. Buna yarma çalışması denir. Çukur veya alçak alanlarda ise yolun yükseltilmesi için toprak ve kaya malzemesi eklenir. Bu işleme de dolgu adı verilir.',
    visualTransformation: {
      initialState: 'Tek bir dağlık topoğrafik yamaç-vadi kesiti.',
      action: 'Önce yamaçta kazı yapılarak yarma kesiti açılır; ardından çukur bölümde dolgu malzemesi eklenerek yol düzlenir.',
      finalState: 'Yarma ve dolgu kesitleri net etiketlerle yol güzergâhını oluşturur.',
      physicalMovement: 'Yamaç kazısı ve dolgu tabakasının animasyonla yerleşmesi.',
      educationalMeaning: 'Ulaşım projeleri topoğrafyanın doğal profilini değiştirebilir.',
    },
    cueBeats: [
      { phrase: 'yarma çalışması', visualAction: 'Yamaçta kazı ve Yarma etiketi aktifleşir.' },
      { phrase: 'dolgu adı verilir', visualAction: 'Alçak kısımda dolgu tabakası yükselir ve Dolgu etiketi açılır.' },
    ],
    typography: {
      headline: 'Yol Yapımı: Yarma ve Dolgu',
      labels: ['Yarma (Kazı)', 'Dolgu (Yükseltme)'],
    },
    soundDesign: { effects: ['step-click'], transition: 'slide-left' },
  },
  {
    sceneId: 'scene-19-sehirlesme-erozyon',
    title: 'Şehirleşme ve Erozyon Riski',
    learningObjective: 'Doğal bitki örtüsünün tahrip edilmesinin eğimli arazilerde erozyon riskini artırdığını anlamak.',
    archetype: 'before-after',
    narrationSegments: [
      {
        text: 'Hızlı şehirleşme sırasında doğal bitki örtüsü tahrip edildiğinde, toprağı sıkıca tutan bitki kökleri azalır.',
      },
      {
        text: 'Bu durum özellikle eğimli arazilerde yağışlarla birlikte toprağın hızla taşınmasına, yani erozyon riskinin artmasına yol açar.',
      },
    ],
    narrationScript:
      'Hızlı şehirleşme sırasında doğal bitki örtüsü tahrip edildiğinde, toprağı sıkıca tutan bitki kökleri azalır. Bu durum özellikle eğimli arazilerde yağışlarla birlikte toprağın hızla taşınmasına, yani erozyon riskinin artmasına yol açar.',
    visualTransformation: {
      initialState: 'Bitki örtüsü ve kök ağıyla korunan eğimli yamaç.',
      action: 'Bitki örtüsü seyrekleşir, yağmur damlaları çıplak toprağa düşerek yamaç aşağı toprak taşınmasını başlatır.',
      finalState: 'Bitki örtüsü koruyuculuğu ile plansız tahribat sonucu erozyon farkı gösterilir.',
      physicalMovement: 'Yağmur damlalarının düşüşü ve yamaç boyunca toprak parçacıklarının sürüklenmesi.',
      educationalMeaning: 'Plansız arazi kullanımı ve bitki örtüsü kaybı erozyon riskini artırabilir.',
    },
    cueBeats: [
      { phrase: 'bitki kökleri azalır', visualAction: 'Yamaçtaki bitki örtüsü ve kök yoğunluğu azalır.' },
      { phrase: 'erozyon riskinin artmasına', visualAction: 'Yağmur ve yamaç aşağı toprak akışı hareketlenir.' },
    ],
    typography: {
      headline: 'Şehirleşme ve Erozyon Riski',
      labels: ['Koruyucu Bitki Örtüsü', 'Çıplak Yamaç & Erozyon'],
    },
    soundDesign: { ambience: 'yağmur', effects: ['rain-alert'], transition: 'crossfade' },
  },
  {
    sceneId: 'scene-20-hollanda-polder',
    title: 'Hollanda Polder Arazileri',
    learningObjective: 'Polderlerin doğal delta değil, setler ve kanallarla denizden kazanılmış beşerî araziler olduğunu ayırt etmek.',
    archetype: 'spatial-transformation',
    narrationSegments: [
      {
        text: "Hollanda'da deniz seviyesinin altındaki veya sığ denizle kaplı alanlar, güçlü bentler ve setler yardımıyla denizden ayrılmıştır. Suların kanallarla uzaklaştırılması sonucunda verimli tarım ve yerleşme alanları kazanılmıştır.",
      },
      {
        text: 'Bu şekilde oluşturulan arazilere polder denir. Dikkat edin: Polder doğal bir delta veya alüvyal birikim alanı değildir; insanların setler ve bentlerle denizden kazandığı beşerî bir arazidir.',
      },
    ],
    narrationScript:
      "Hollanda'da deniz seviyesinin altındaki veya sığ denizle kaplı alanlar, güçlü bentler ve setler yardımıyla denizden ayrılmıştır. Suların kanallarla uzaklaştırılması sonucunda verimli tarım ve yerleşme alanları kazanılmıştır. Bu şekilde oluşturulan arazilere polder denir. Dikkat edin: Polder doğal bir delta veya alüvyal birikim alanı değildir; insanların setler ve bentlerle denizden kazandığı beşerî bir arazidir.",
    visualTransformation: {
      initialState: 'Kıyı sığ deniz kesiti.',
      action: 'Set ve bent inşa edilir, su pompalanıp kanallarla tahliye edilir, kazanılan alan yeşerir ve gerçek Hollanda polder fotoğrafı ile Dikkat Kutusu açılır.',
      finalState: 'Polderin beşerî kazanım olduğu vurgusu netleşir.',
      physicalMovement: 'Kesit üzerinde set inşası, su seviyesinin düşmesi ve fotoğrafın açılması.',
      educationalMeaning: 'Polder doğal bir birikim şekli değil, insan müdahalesiyle kazanılmış beşerî arazidir.',
    },
    cueBeats: [
      { phrase: 'bentler ve setler', visualAction: 'Kesit üzerinde bent duvarı yükselir.' },
      { phrase: 'polder denir', visualAction: 'Gerçek Hollanda polder hava fotoğrafı açılır.' },
      { phrase: 'Dikkat edin', visualAction: 'Amber renkli Dikkat Kutusu vurgulanır.' },
    ],
    typography: {
      headline: 'Hollanda Polder Arazileri',
      labels: ['Bent & Set', 'Drenaj Kanalları', 'Dikkat: Doğal Delta Değildir'],
    },
    soundDesign: { effects: ['pump', 'warning-chime'], transition: 'crossfade' },
  },
  {
    sceneId: 'scene-21-tunel-ve-viyaduk',
    title: 'Doğal Topoğrafyayı Koruyarak Ulaşım',
    learningObjective: 'Tünel ve viyadük gibi mühendislik çözümlerinin arazi tahribatını nasıl azalttığını değerlendirmek.',
    archetype: 'before-after',
    narrationSegments: [
      {
        text: 'Dağlık bir alandan yol geçirmek gerektiğinde bütün yamacı kazmak yerine tünel veya viyadük gibi mühendislik çözümleri kullanılabilir.',
      },
      {
        text: 'Bu yöntemler hem ulaşımı güvenli hâle getirir hem de doğal araziye yapılacak geniş kazı müdahalelerini azaltmaya yardımcı olur.',
      },
    ],
    narrationScript:
      'Dağlık bir alandan yol geçirmek gerektiğinde bütün yamacı kazmak yerine tünel veya viyadük gibi mühendislik çözümleri kullanılabilir. Bu yöntemler hem ulaşımı güvenli hâle getirir hem de doğal araziye yapılacak geniş kazı müdahalelerini azaltmaya yardımcı olur.',
    visualTransformation: {
      initialState: 'Geniş yamaç kazısı senaryosu ile tünel-viyadük senaryosu karşılaştırması.',
      action: 'Tünel ve viyadük güzergâhı belirginleşirken gerçek dağlık tünel/viyadük fotoğrafı açılır.',
      finalState: 'Doğal topoğrafyayı koruyan mühendislik yaklaşımı öne çıkar.',
      physicalMovement: 'Güzergâh karşılaştırması ve fotoğraf kartının açılması.',
      educationalMeaning: 'Ulaşım altyapısı planlanırken doğal çevre üzerindeki etkiler azaltılabilir.',
    },
    cueBeats: [
      { phrase: 'tünel veya viyadük', visualAction: 'Tünel ve viyadük çözümü ile gerçek fotoğraf açılır.' },
      { phrase: 'müdahaleleri azaltmaya', visualAction: 'Düşük çevresel etki göstergesi vurgulanır.' },
    ],
    typography: {
      headline: 'Tünel ve Viyadük Çözümleri',
      labels: ['Geniş Kazı (Yüksek Etki)', 'Tünel & Viyadük (Koruyucu)'],
    },
    soundDesign: { effects: ['soft-pop'], transition: 'slide-left' },
  },
  {
    sceneId: 'scene-22-cift-yonlu-etkilesim',
    title: 'İnsan ve Topoğrafya: Çift Yönlü Etkileşim',
    learningObjective: 'Doğal çevre ile insan faaliyetleri arasındaki karşılıklı döngüyü bütüncül olarak özetlemek.',
    archetype: 'process-flow',
    narrationSegments: [
      {
        text: 'Artık iki yönlü ilişkiyi net biçimde görebiliyoruz.',
      },
      {
        text: 'Yeryüzü şekilleri insanların nerede yaşayacağını ve hangi ekonomik faaliyetleri yapacağını etkiler. İnsanlar da yaptıkları çalışmalarla yeryüzü şekillerini değiştirebilir.',
      },
    ],
    narrationScript:
      'Artık iki yönlü ilişkiyi net biçimde görebiliyoruz. Yeryüzü şekilleri insanların nerede yaşayacağını ve hangi ekonomik faaliyetleri yapacağını etkiler. İnsanlar da yaptıkları çalışmalarla yeryüzü şekillerini değiştirebilir.',
    visualTransformation: {
      initialState: 'Doğal Topoğrafya ve Beşerî Faaliyetler iki ana odak düğümü.',
      action: 'Üstten doğadan insana etki oku çizilir; ardından alttan insandan doğaya dönüş oku tamamlanır.',
      finalState: 'Sürekli çift yönlü etkileşim döngüsü kurulur.',
      physicalMovement: 'İki yönlü kavisli okların sırayla çizilmesi.',
      educationalMeaning: 'İnsan ve doğal çevre sürekli etkileşim içindedir.',
    },
    cueBeats: [
      { phrase: 'Yeryüzü şekilleri insanların', visualAction: 'Doğal Topoğrafya → Beşerî Faaliyetler oku çizilir.' },
      { phrase: 'İnsanlar da yaptıkları', visualAction: 'Beşerî Faaliyetler → Doğal Topoğrafya oku çizilir.' },
    ],
    typography: {
      headline: 'Çift Yönlü Etkileşim Döngüsü',
      labels: ['Doğal Topoğrafya', 'Beşerî Faaliyetler'],
    },
    soundDesign: { effects: ['cycle-complete'], transition: 'crossfade' },
  },
  {
    sceneId: 'scene-23-ozet-dogal-ekonomi',
    title: 'Konu Özeti: Doğal Topoğrafya ve Ekonomi',
    learningObjective: 'Bölüm 1 örneklerini doğal yapı ve öne çıkan ekonomik faaliyet eşleştirmesiyle pekiştirmek.',
    archetype: 'data-visualization',
    narrationSegments: [
      {
        text: "Öğrendiklerimizi toparlayalım. Nil Vadisi ve Çukurova verimli tarım alanlarıdır.",
      },
      {
        text: "Elevit ve Hakkâri'de hayvancılık ve yaylacılık öne çıkar. Pamukkale'de doğal güzellikler turizmi destekler. İstanbul Boğazı'nda ise köprü ulaşımı kolaylaştırır.",
      },
    ],
    narrationScript:
      "Öğrendiklerimizi toparlayalım. Nil Vadisi ve Çukurova verimli tarım alanlarıdır. Elevit ve Hakkâri'de hayvancılık ve yaylacılık öne çıkar. Pamukkale'de doğal güzellikler turizmi destekler. İstanbul Boğazı'nda ise köprü ulaşımı kolaylaştırır.",
    visualTransformation: {
      initialState: 'Bölgesel özet sahnesi.',
      action: 'Tarım, hayvancılık/yaylacılık, turizm ve ulaşım eşleştirmeleri seslendirme sırasına göre tek tek harita ve özet göstergesiyle açılır.',
      finalState: 'Doğal topoğrafya–ekonomi özeti tamamlanır.',
      physicalMovement: 'Türkiye ve Doğu Akdeniz odağında sırayla yanan özet noktaları.',
      educationalMeaning: 'Farklı yeryüzü şekilleri farklı ekonomik faaliyetlerin gelişmesine zemin hazırlar.',
    },
    cueBeats: [
      { phrase: 'Nil Vadisi ve Çukurova', visualAction: 'Tarım alanları özeti açılır.' },
      { phrase: "Elevit ve Hakkâri'de", visualAction: 'Hayvancılık ve yaylacılık özeti açılır.' },
      { phrase: "Pamukkale'de doğal", visualAction: 'Turizm özeti açılır.' },
      { phrase: "İstanbul Boğazı'nda ise", visualAction: 'Ulaşım ve köprü özeti açılır.' },
    ],
    typography: {
      headline: 'Özet: Doğal Topoğrafya ve Ekonomi',
      labels: ['Tarım', 'Hayvancılık & Yaylacılık', 'Turizm', 'Ulaşım'],
    },
    soundDesign: { effects: ['summary-tick'], transition: 'crossfade' },
  },
  {
    sceneId: 'scene-24-ozet-insan-etkisi',
    title: 'Konu Özeti: İnsanın Topoğrafyaya Etkisi',
    learningObjective: 'İnsanın yeryüzünü değiştirdiği başlıca müdahale türlerini sırayla hatırlamak.',
    archetype: 'timeline-map',
    narrationSegments: [
      {
        text: "İnsanlar da barajlar, maden ocakları, yollar ve kıyı düzenlemeleriyle doğal topoğrafyayı değiştirebilir.",
      },
      {
        text: "Hollanda'daki polder arazileri, insanın denizden arazi kazanmasının en dikkat çekici örneklerinden biridir.",
      },
    ],
    narrationScript:
      "İnsanlar da barajlar, maden ocakları, yollar ve kıyı düzenlemeleriyle doğal topoğrafyayı değiştirebilir. Hollanda'daki polder arazileri, insanın denizden arazi kazanmasının en dikkat çekici örneklerinden biridir.",
    visualTransformation: {
      initialState: 'İnsan müdahaleleri zaman/etki şeridi.',
      action: 'Baraj, maden ocağı, yol yapımı ve polder adımları seslendirmede adı geçtikçe sırayla açılır.',
      finalState: 'Dört temel müdahale alanı netleşir.',
      physicalMovement: 'Etki şeridinin soldan sağa ilerleyerek düğümleri aktifleştirmesi.',
      educationalMeaning: 'İnsanlar teknolojik müdahalelerle doğal topoğrafyayı dönüştürebilir.',
    },
    cueBeats: [
      { phrase: 'barajlar', visualAction: 'Baraj adımı açılır.' },
      { phrase: 'maden ocakları', visualAction: 'Maden ocağı adımı açılır.' },
      { phrase: 'yollar', visualAction: 'Yol yapımı adımı açılır.' },
      { phrase: 'polder arazileri', visualAction: 'Polder adımı vurgulanır.' },
    ],
    typography: {
      headline: 'Özet: İnsanın Topoğrafyaya Etkisi',
      labels: ['Baraj', 'Maden', 'Yol', 'Polder'],
    },
    soundDesign: { effects: ['step-click'], transition: 'slide-left' },
  },
  {
    sceneId: 'scene-25-kontrol-sorusu',
    title: 'Çözümlü Kontrol Sorusu',
    learningObjective: 'Çukurova’da tarımın gelişme nedenini çoktan seçmeli soru üzerinde gerekçelendirerek doğrulamak.',
    archetype: 'knowledge-challenge',
    narrationSegments: [
      {
        text: "Bilgimizi test edelim. Çukurova'da pamuk tarımının gelişmesinde aşağıdaki özelliklerden hangisi daha belirleyicidir? A) Yüksek ve engebeli arazi. B) Geniş ve verimli alüvyal ova. C) Soğuk iklim koşulları. D) Yoğun orman örtüsü.",
        pauseAfterSec: 3,
      },
      {
        text: 'Doğru cevap B seçeneğidir. Çünkü Çukurova, akarsuların taşıdığı verimli alüvyonlarla oluşmuş geniş ve düz bir ovadır. Bu özellikler tarımsal üretimi kolaylaştırır.',
      },
    ],
    narrationScript:
      "Bilgimizi test edelim. Çukurova'da pamuk tarımının gelişmesinde aşağıdaki özelliklerden hangisi daha belirleyicidir? A) Yüksek ve engebeli arazi. B) Geniş ve verimli alüvyal ova. C) Soğuk iklim koşulları. D) Yoğun orman örtüsü. Doğru cevap B seçeneğidir. Çünkü Çukurova, akarsuların taşıdığı verimli alüvyonlarla oluşmuş geniş ve düz bir ovadır. Bu özellikler tarımsal üretimi kolaylaştırır.",
    visualTransformation: {
      initialState: 'Soru kökü ekranda belirir.',
      action: 'A, B, C, D seçenekleri seslendirildikçe sırayla açılır; 3 saniye düşünme sayacı işler; ardından B seçeneği ve gerekçe kutusu vurgulanır.',
      finalState: 'Doğru cevap ve coğrafi gerekçe net biçimde görünür.',
      physicalMovement: 'Seçeneklerin sıralı açılışı, geri sayım çubuğu ve doğru cevap vurgusu.',
      educationalMeaning: 'Alüvyal delta ovaları düz ve verimli yapılarıyla tarımı destekler.',
    },
    cueBeats: [
      { phrase: 'A) Yüksek', visualAction: 'A seçeneği açılır.' },
      { phrase: 'B) Geniş', visualAction: 'B seçeneği açılır.' },
      { phrase: 'C) Soğuk', visualAction: 'C seçeneği açılır.' },
      { phrase: 'D) Yoğun', visualAction: 'D seçeneği açılır.' },
      { phrase: 'Doğru cevap B', visualAction: 'Düşünme molası sonrası B seçeneği ve çözüm kutusu açılır.' },
    ],
    typography: {
      headline: 'Kontrol Sorusu',
      labels: ['A', 'B', 'C', 'D'],
      emphasis: ['B) Geniş ve verimli alüvyal ova'],
    },
    soundDesign: { effects: ['think-tick', 'correct-chime'], transition: 'crossfade' },
  },
  {
    sceneId: 'scene-26-surdurulebilirlik',
    title: 'Kapanış Etkinliği: Sürdürülebilirlik',
    learningObjective: 'Doğal topoğrafyayı değiştirirken sürdürülebilir arazi kullanımı ve koruma dengesini sorgulamak.',
    archetype: 'knowledge-challenge',
    narrationSegments: [
      {
        text: 'İnsanların doğal topoğrafyayı değiştirerek yeni yerleşme ve tarım alanları kazanması, doğaya zarar vermeden sürdürülebilir biçimde gerçekleştirilebilir mi?',
      },
      {
        text: 'Bu sorunun tek bir kolay cevabı yok. İnsanların ihtiyaçlarını karşılarken doğal çevreyi koruyacak yöntemler geliştirmesi gerekir. Sence yeni bir yerleşme alanı oluştururken hangi doğal özellikler mutlaka korunmalıdır?',
      },
    ],
    narrationScript:
      'İnsanların doğal topoğrafyayı değiştirerek yeni yerleşme ve tarım alanları kazanması, doğaya zarar vermeden sürdürülebilir biçimde gerçekleştirilebilir mi? Bu sorunun tek bir kolay cevabı yok. İnsanların ihtiyaçlarını karşılarken doğal çevreyi koruyacak yöntemler geliştirmesi gerekir. Sence yeni bir yerleşme alanı oluştururken hangi doğal özellikler mutlaka korunmalıdır?',
    visualTransformation: {
      initialState: 'Doğal topoğrafya ve insan ihtiyaçları denge terazisi/ekseni.',
      action: 'İnsan ihtiyacı ile doğal koruma ilkeleri dengeye oturur; son karede açık uçlu tartışma sorusu ekranda kalır.',
      finalState: 'Sürdürülebilir arazi kullanımı sorusu öğrenciye bırakılır.',
      physicalMovement: 'Denge göstergesinin hizalanması ve kapanış sorusu vurgusu.',
      educationalMeaning: 'Doğal çevreyi korumak, sürdürülebilir arazi kullanımının temelidir.',
    },
    cueBeats: [
      { phrase: 'doğal çevreyi koruyacak', visualAction: 'Denge göstergesi yeşil sürdürülebilir konuma gelir.' },
      { phrase: 'hangi doğal özellikler', visualAction: 'Kapanış tartışma sorusu vurgulanır.' },
    ],
    typography: {
      headline: 'Sürdürülebilirlik ve Gelecek',
      emphasis: ['Doğal Çevreyi Koruma Dengesi'],
    },
    soundDesign: { ambience: 'sakin kapanış', effects: ['outro-chime'], transition: 'fade' },
  },
];

const SCENE_DURATIONS: Record<string, number> = {
  'scene-01-cografyanin-etkisi': 26,
  'scene-02-beseri-faaliyetler': 21,
  'scene-03-dogal-cevre-siniri': 17,
  'scene-04-nufus-dagilimi': 22,
  'scene-05-misir-nil-vadisi': 24,
  'scene-06-nevsehir-peribacalari': 19,
  'scene-07-kapadokya-yeralti': 20,
  'scene-08-rize-elevit-yaylasi': 21,
  'scene-09-pamukkale-travertenleri': 20,
  'scene-10-istanbul-bogazi-kopru': 21,
  'scene-11-cukurova-delta': 21,
  'scene-12-hakkari-daglik': 20,
  'scene-13-ornek-karsilastirma': 25,
  'scene-14-insan-dogayi-degistirir': 18,
  'scene-15-antroposen-etkisi': 20,
  'scene-16-barajlarin-etkisi': 21,
  'scene-17-maden-ocaklari': 19,
  'scene-18-yarma-ve-dolgu': 21,
  'scene-19-sehirlesme-erozyon': 21,
  'scene-20-hollanda-polder': 28,
  'scene-21-tunel-ve-viyaduk': 20,
  'scene-22-cift-yonlu-etkilesim': 19,
  'scene-23-ozet-dogal-ekonomi': 22,
  'scene-24-ozet-insan-etkisi': 19,
  'scene-25-kontrol-sorusu': 28,
  'scene-26-surdurulebilirlik': 24,
};

export const yeryuzuSekilleriVeBeseriFaaliyetlerProject: PreviewLessonProject = {
  id: 'preview-yeryuzu-sekilleri-ve-beseri-faaliyetler',
  slug: 'yeryuzu-sekilleri-ile-beseri-faaliyetler-arasindaki-etkilesim',
  gradeLabel: '10. Sınıf',
  subjectLabel: 'Coğrafya',
  unitLabel: 'DOĞAL SİSTEMLER VE SÜREÇLER',
  topicTitle: 'Yeryüzü Şekilleri ile Beşerî Faaliyetler Arasındaki Etkileşim',
  sourceRoute:
    'https://www.derstakip.net/10-sinif/cografya/dogal-sistemler-ve-surecler/yeryuzu-sekilleri-ile-beseri-faaliyetler-arasindaki-etkilesim',
  outcomes: [
    'COĞ.10.3.5 — Yakın çevresindeki yeryüzü şekilleri ile beşerî faaliyetler arasındaki etkileşimi sorgulayabilme (a, b, c, ç, d).',
  ],
  chapters: [
    {
      id: 'bolum-1-dogadan-insana',
      title: '1. Yeryüzü Şekillerinin İnsan Yaşamına Etkisi',
      subtitle: 'Ova, dağlık alan, kayaç yapısı ve doğal ulaşım engelleri',
      sceneIds: YERYUZU_SEKILLERI_VISUAL_PLANS.slice(0, 13).map((s) => s.sceneId),
    },
    {
      id: 'bolum-2-insandan-dogaya',
      title: '2. İnsanın Yeryüzü Şekillerine Etkisi',
      subtitle: 'Antroposen, baraj, maden, yarma-dolgu, polder ve koruyucu mühendislik',
      sceneIds: YERYUZU_SEKILLERI_VISUAL_PLANS.slice(13, 21).map((s) => s.sceneId),
    },
    {
      id: 'bolum-3-ozet-ve-surdurulebilirlik',
      title: '3. Özet, Kontrol ve Sürdürülebilirlik',
      subtitle: 'Çift yönlü etkileşim, konu özeti ve değerlendirme',
      sceneIds: YERYUZU_SEKILLERI_VISUAL_PLANS.slice(21).map((s) => s.sceneId),
    },
  ],
  scenes: YERYUZU_SEKILLERI_VISUAL_PLANS.map((plan, idx) => ({
    id: plan.sceneId,
    order: idx + 1,
    title: plan.title,
    subtitle: plan.visualTransformation.educationalMeaning,
    learningObjective: plan.learningObjective,
    curriculumOutcome: 'COĞ.10.3.5',
    phase:
      idx === 0
        ? 'merak-uyandirma'
        : idx === 12 || idx === 24
          ? 'dusunme-ve-degerlendirme'
          : idx === 22 || idx === 23
            ? 'konu-ozeti'
            : idx === 25
              ? 'kapanis'
              : 'konu-anlatimi',
    durationSec: SCENE_DURATIONS[plan.sceneId] ?? 20,
    transition: (plan.soundDesign.transition as PreviewLessonProject['scenes'][number]['transition']) ?? 'crossfade',
    visualDescription: `${plan.visualTransformation.initialState} ${plan.visualTransformation.action}`,
    visualElements: [
      { id: `${plan.sceneId}-hero`, label: plan.title, role: 'hero' },
    ],
    animations: [
      {
        id: `${plan.sceneId}-anim`,
        target: `${plan.sceneId}-hero`,
        type: 'transform',
        startRatio: 0,
        endRatio: 1,
        description: plan.visualTransformation.physicalMovement,
      },
    ],
    onScreenTexts: plan.typography.labels ?? [plan.title],
    narrationScript: plan.narrationScript,
    narrationSegments: plan.narrationSegments,
    accentColor: '#0F766E',
    backgroundGradient: 'linear-gradient(135deg, #F8F5EE 0%, #F2EFE7 58%, #EAE6DC 100%)',
    badgeLabel: '10. Sınıf • Coğrafya',
  })),
};
