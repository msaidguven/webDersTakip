import type { PreviewLessonProject } from '../types';

const SLATE_BG = 'linear-gradient(135deg, #E4ECF7 0%, #DCE6F3 55%, #D2DFEF 100%)';

export const havaOlaylariVeGunlukHayataEtkileriProject: PreviewLessonProject = {
  id: 'preview-hava-olaylari-ve-gunluk-hayata-etkileri',
  slug: 'hava-olaylari-ve-gunluk-hayata-etkileri',
  gradeLabel: '9. Sınıf',
  subjectLabel: 'Coğrafya',
  unitLabel: 'DOĞAL SİSTEMLER VE SÜREÇLER',
  topicTitle: 'Hava Olayları ve Günlük Hayata Etkileri',
  sourceRoute:
    'https://www.derstakip.net/9-sinif/cografya/dogal-sistemler-ve-surecler/hava-olaylari-ve-gunluk-hayata-etkileri',
  outcomes: [
    'COĞ.9.3.1 — Hava olaylarının günlük hayata etkisini gözleme dayalı tahmin edebilme',
    'a — Deneyim, gözlem, veri ve/veya coğrafi temsillere dayalı bilgilerin günlük hayata etkilerini ilişkilendirir.',
    'b — Deneyim, gözlem, veri ve/veya coğrafi temsillere dayalı bilgilerin günlük hayata etkilerine ilişkin çıkarım yapar.',
    'c — Deneyim, gözlem, veri ve/veya coğrafi temsillere dayalı bilgilerin günlük hayata etkilerine ilişkin yargıda bulunur.',
  ],
  scenes: [
    {
      id: 'scene-01-gunesli-tuzak',
      order: 1,
      title: 'Bu Termometreye Güvenir miydin?',
      subtitle: 'Güneşli sabah, şaşırtıcı gerçek',
      learningObjective:
        'Günlük gözlem ile doğru meteorolojik ölçüm arasındaki farkı merak edip tahmin yürütmek.',
      curriculumOutcome: 'COĞ.9.3.1.a',
      phase: 'merak-uyandirma',
      durationSec: 28,
      transition: 'slide-left',
      badgeLabel: '9. Sınıf · Coğrafya',
      accentColor: '#0284C7',
      backgroundGradient: SLATE_BG,
      visualDescription:
        'Bahar sabahı güneş ışınları vuran duvara asılı termometre, ince giysili öğrenci silüeti ve karararak soğuyan gökyüzü.',
      visualElements: [
        { id: 'wall-thermometer', label: 'Duvara asılı termometre', role: 'hero' },
        { id: 'sun-rays', label: 'Doğrudan Güneş ışınları', role: 'effect' },
        { id: 'student-silhouette', label: 'Öğrenci silüeti', role: 'supporting' },
      ],
      animations: [
        { id: 'a1', target: 'wall-thermometer', type: 'reveal', startRatio: 0, endRatio: 0.35, description: 'Termometre sıvısı yükselir.' },
        { id: 'a2', target: 'student-silhouette', type: 'highlight', startRatio: 0.45, endRatio: 0.72, description: 'Soru işareti ve don bulutu belirir.' },
        { id: 'a3', target: 'topic-title', type: 'reveal', startRatio: 0.75, endRatio: 1, description: 'Konu başlığı görünür.' },
      ],
      onScreenTexts: [
        'Bu termometreye güvenir miydin?',
        'Hava Olayları ve Günlük Hayata Etkileri',
      ],
      narrationScript:
        "Sabah pencereden bakıyorsun, güneş parlıyor. Duvara asılı termometre yirmi dört dereceyi gösteriyor. 'Bugün tişört yeter!' deyip dışarı çıkıyorsun. Peki ya o termometre seni yanıltıyorsa? Hatta aynı gece şehirde don bekleniyorsa? Tahminini aklında tut. Şimdi bu şaşırtıcı farkın peşine düşüp hava olaylarını ve günlük hayatımıza etkilerini birlikte keşfedeceğiz.",
    },
    {
      id: 'scene-02-meteoroloji-ve-klimatoloji',
      order: 2,
      title: 'Meteoroloji ve Klimatoloji',
      subtitle: 'Kısa süreli değişim mi, uzun süreli ortalama mı?',
      learningObjective:
        'Hava olayları, meteoroloji ve klimatolojiyi zaman ölçeği ile kullanım alanlarına göre ayırt etmek.',
      curriculumOutcome: 'COĞ.9.3.1.a',
      phase: 'kavram-ayrimi',
      durationSec: 52,
      transition: 'wipe-up',
      badgeLabel: '9. Sınıf · Coğrafya',
      accentColor: '#2563EB',
      backgroundGradient: SLATE_BG,
      visualDescription:
        'Solda saatlik değişen hava ikonları (Meteoroloji), sağda onlarca yıllık iklim eğilim grafiği (Klimatoloji) ve karşılaştırma şeridi.',
      visualElements: [
        { id: 'meteorology-panel', label: 'Meteoroloji (anlık/kısa süreli)', role: 'comparison' },
        { id: 'climatology-panel', label: 'Klimatoloji (uzun süreli)', role: 'comparison' },
        { id: 'compare-strip', label: 'Karşılaştır etkinliği ve cevabı', role: 'feedback' },
      ],
      animations: [
        { id: 'a1', target: 'meteorology-panel', type: 'reveal', startRatio: 0.08, endRatio: 0.3, description: 'Saatlik hava döngüsü vurgulanır.' },
        { id: 'a2', target: 'climatology-panel', type: 'draw', startRatio: 0.3, endRatio: 0.55, description: 'Uzun yıllar eğilim çizgisi çizilir.' },
        { id: 'a3', target: 'compare-strip', type: 'reveal', startRatio: 0.65, endRatio: 1, description: 'Karşılaştırma sorusu ve cevabı açılır.' },
      ],
      onScreenTexts: [
        'Anlık: Meteoroloji',
        'Uzun süreli: Klimatoloji',
        'Ziraat & kent planı → İklim verisi',
      ],
      narrationSegments: [
        {
          text: 'Belirli bir yer ve zamanda kısa süreli olarak yaşanan sıcaklık, rüzgâr, nem, sis ve yağış koşullarına hava olayları denir; bunlar gün içinde bile sürekli değişir. Bu dinamik süreçleri ve kısa süreli tahminleri inceleyen bilim dalı meteorolojidir, uzmanı meteorologdur. Hava olaylarının onlarca yıllık ortalamalarını ve uç değerlerini inceleyen fiziki coğrafya dalıysa klimatolojidir, uzmanı klimatologdur. Şimdi kısa bir karşılaştırma yap: İkisi günlük hayatımızı nasıl farklı etkiler? Düşün...',
          pauseAfterSec: 3,
        },
        {
          text: 'Meteoroloji bugünkü giyimini ve ulaşımını etkilerken, klimatoloji uzun vadeli ziraat ve kent planlamalarında temel alınır. Dikkat: Tarım ve kent planlamalarında anlık hava durumu değil, uzun süreli iklim verileri kullanılır.',
        },
      ],
      narrationScript:
        'Belirli bir yer ve zamanda kısa süreli olarak yaşanan sıcaklık, rüzgâr, nem, sis ve yağış koşullarına hava olayları denir; bunlar gün içinde bile sürekli değişir. Bu dinamik süreçleri ve kısa süreli tahminleri inceleyen bilim dalı meteorolojidir, uzmanı meteorologdur. Hava olaylarının onlarca yıllık ortalamalarını ve uç değerlerini inceleyen fiziki coğrafya dalıysa klimatolojidir, uzmanı klimatologdur. Şimdi kısa bir karşılaştırma yap: İkisi günlük hayatımızı nasıl farklı etkiler? Düşün... Meteoroloji bugünkü giyimini ve ulaşımını etkilerken, klimatoloji uzun vadeli ziraat ve kent planlamalarında temel alınır. Dikkat: Tarım ve kent planlamalarında anlık hava durumu değil, uzun süreli iklim verileri kullanılır.',
    },
    {
      id: 'scene-03-atmosferin-yapisi',
      order: 3,
      title: 'Atmosferin Bileşimi ve Görevleri',
      subtitle: 'Yeryüzünü koruyan gaz örtüsü',
      learningObjective:
        'Atmosferdeki gaz oranlarını ve koruyucu işlevlerini (ışın süzme, ısı dengesi, meteor parçalama) kavramak.',
      curriculumOutcome: 'COĞ.9.3.1.b',
      phase: 'kavram-ogretimi',
      durationSec: 42,
      transition: 'zoom-through',
      badgeLabel: '9. Sınıf · Coğrafya',
      accentColor: '#0D9488',
      backgroundGradient: SLATE_BG,
      visualDescription:
        'İlk adımda Dünya yayı ve %78 azot, %21 oksijen, %1 diğer gazlar halkası; ikinci adımda ışın süzme, ısı dengesi ve meteor parçalanma şeması.',
      visualElements: [
        { id: 'earth-atmosphere', label: 'Dünya yayı ve atmosfer', role: 'hero' },
        { id: 'gas-chart', label: 'Gaz oran halkası', role: 'diagram' },
        { id: 'protection-icons', label: 'Koruyucu işlevler', role: 'effect' },
      ],
      animations: [
        { id: 'a1', target: 'gas-chart', type: 'draw', startRatio: 0.1, endRatio: 0.48, description: 'Gaz oranları sırayla dolar.' },
        { id: 'a2', target: 'protection-icons', type: 'reveal', startRatio: 0.52, endRatio: 1, description: 'Işın süzme, denge ve meteor parçalanma gösterilir.' },
      ],
      onScreenTexts: [
        '%78 Azot · %21 Oksijen · %1 Diğer',
        'Işın süzme · Gölgeleri aydınlatma · Meteorları parçalama',
      ],
      narrationScript:
        "Yeryüzünü saran gaz örtüsüne atmosfer diyoruz; içinde katı ve sıvı tanecikler de bulunur. Bu karışımın yüzde yetmiş sekizi azot, yüzde yirmi biri oksijen, kalan yüzde biri ise argon, karbondioksit, su buharı ve ozon gibi diğer gazlardır. Atmosfer üst katmanlarıyla birlikte Güneş'ten gelen zararlı ışınları tutar ve ışığı saçarak gölgede kalan yerlerin aydınlanmasını sağlar. Dünya'nın aşırı ısınmasını veya aşırı soğumasını önler. Üstelik uzaydan gelen meteorların parçalanmasını sağlayarak yeryüzüne büyük kütleler hâlinde düşmesini engeller.",
    },
    {
      id: 'scene-04-troposfer',
      order: 4,
      title: 'Hava Olaylarının Katmanı: Troposfer',
      subtitle: 'Su buharı nerede toplanır?',
      learningObjective:
        'Bütün hava olaylarının neden yalnızca troposferde gerçekleştiğini açıklamak.',
      curriculumOutcome: 'COĞ.9.3.1.b',
      phase: 'kavram-ogretimi',
      durationSec: 44,
      transition: 'crossfade',
      badgeLabel: '9. Sınıf · Coğrafya',
      accentColor: '#0284C7',
      backgroundGradient: SLATE_BG,
      visualDescription:
        'Dikey atmosfer kesitinde en alt katman olan troposferde yoğun su buharı, bulut, yağış ve dikey/yatay hareketler.',
      visualElements: [
        { id: 'atmosphere-layers', label: 'Dikey atmosfer kesiti', role: 'diagram' },
        { id: 'water-vapor', label: 'Su buharı ve yağış döngüsü', role: 'process' },
        { id: 'think-card', label: 'Düşün etkinliği', role: 'feedback' },
      ],
      animations: [
        { id: 'a1', target: 'atmosphere-layers', type: 'highlight', startRatio: 0.08, endRatio: 0.35, description: 'Troposfer katmanı vurgulanır.' },
        { id: 'a2', target: 'water-vapor', type: 'travel', startRatio: 0.25, endRatio: 0.72, description: 'Dikey ve yatay hava hareketleri akar.' },
        { id: 'a3', target: 'think-card', type: 'reveal', startRatio: 0.7, endRatio: 1, description: 'Düşün sorusu ve cevabı açılır.' },
      ],
      onScreenTexts: [
        "Gazların ~%80'i · Su buharının tamamına yakını",
        'Sadece troposferde!',
      ],
      narrationSegments: [
        {
          text: 'Peki yağmur, kar ve sis atmosferin her yerinde mi oluşur? Hayır! Bütün hava olayları en alt katman olan troposferde gerçekleşir. Çünkü gazların yaklaşık yüzde sekseni ve su buharının tamamına yakını bu katmandadır; dikey ve yatay hava hareketleri burada yaşanır. Şimdi düşün: Su buharının tamamının yalnızca troposferde bulunması günlük yaşamı ve hava olaylarını nasıl etkiler? Kısaca düşün...',
          pauseAfterSec: 3,
        },
        {
          text: 'Su buharı burada toplandığı için bulut, yağmur, kar ve sis yeryüzüne yakın gerçekleşir. Bu da canlılar için gereken su döngüsünü sağlar; ulaşımımızı ve tarımımızı doğrudan şekillendirir.',
        },
      ],
      narrationScript:
        'Peki yağmur, kar ve sis atmosferin her yerinde mi oluşur? Hayır! Bütün hava olayları en alt katman olan troposferde gerçekleşir. Çünkü gazların yaklaşık yüzde sekseni ve su buharının tamamına yakını bu katmandadır; dikey ve yatay hava hareketleri burada yaşanır. Şimdi düşün: Su buharının tamamının yalnızca troposferde bulunması günlük yaşamı ve hava olaylarını nasıl etkiler? Kısaca düşün... Su buharı burada toplandığı için bulut, yağmur, kar ve sis yeryüzüne yakın gerçekleşir. Bu da canlılar için gereken su döngüsünü sağlar; ulaşımımızı ve tarımımızı doğrudan şekillendirir.',
    },
    {
      id: 'scene-05-hava-sicakligi-ve-olcum',
      order: 5,
      title: 'Hava Sıcaklığı ve Doğru Ölçüm',
      subtitle: 'Sabahki termometre neden yanıldı?',
      learningObjective:
        'Hava sıcaklığını tanımlamak, doğru termometre ölçüm koşullarını göstermek ve açılış olayını çözmek.',
      curriculumOutcome: 'COĞ.9.3.1.b',
      phase: 'yanilgi-giderme',
      durationSec: 40,
      transition: 'slide-left',
      badgeLabel: '9. Sınıf · Coğrafya',
      accentColor: '#D97706',
      backgroundGradient: SLATE_BG,
      visualDescription:
        'Solda doğrudan Güneş altında hatalı termometre, sağda 1,5–2 m yüksekte hava alan ahşap siperlik kutusu içindeki doğru termometre.',
      visualElements: [
        { id: 'wrong-thermometer', label: 'Güneş altında hatalı ölçüm', role: 'warning' },
        { id: 'right-shelter', label: 'Gölgeli ahşap siperlik kutusu', role: 'hero' },
        { id: 'kinetic-indicator', label: 'Kinetik enerji göstergesi', role: 'detail' },
      ],
      animations: [
        { id: 'a1', target: 'wrong-thermometer', type: 'reveal', startRatio: 0, endRatio: 0.3, description: 'Açılış sahnesindeki hata hatırlatılır.' },
        { id: 'a2', target: 'kinetic-indicator', type: 'pulse', startRatio: 0.25, endRatio: 0.55, description: 'Tanecik titreşimi gösterilir.' },
        { id: 'a3', target: 'right-shelter', type: 'reveal', startRatio: 0.55, endRatio: 1, description: 'Ahşap kutu ve 1,5–2 m ölçüsü açılır.' },
      ],
      onScreenTexts: [
        'Sıcaklık: ortalama kinetik enerji (°C)',
        '✕ Doğrudan Güneş',
        '✓ Gölge, 1,5–2 m, hava alan ahşap kutu',
      ],
      narrationScript:
        'Hatırlıyor musun, başlangıçta güneş altındaki termometre yirmi dört dereceyi gösterip bizi yanıltmıştı? İşte nedeni bu! Hava sıcaklığı, havadaki taneciklerin ortalama kinetik enerjisinin ölçüsüdür ve mekanik ya da dijital termometreyle derece celsius cinsinden ölçülür. Ama doğru ölçüm için termometre asla doğrudan Güneş altında bırakılmaz. Yerden bir buçuk ila iki metre yüksekte, hava girişine açık, gölgeli ahşap bir kutu içinde tutulmalıdır. Aksi hâlde Güneş ışığı camı ısıtır ve hava sıcaklığını olduğundan yüksek gösterir.',
    },
    {
      id: 'scene-06-basinc-ve-ruzgar',
      order: 6,
      title: 'Hava Basıncı ve Rüzgâr',
      subtitle: 'Hava neden yüksekten alçağa akar?',
      learningObjective:
        'Hava basıncını, 1013 mb standart basıncı ve rüzgârın yüksek basınçtan alçak basınca yönünü kavramak.',
      curriculumOutcome: 'COĞ.9.3.1.b',
      phase: 'kavram-ogretimi',
      durationSec: 36,
      transition: 'slide-left',
      badgeLabel: '9. Sınıf · Coğrafya',
      accentColor: '#2563EB',
      backgroundGradient: SLATE_BG,
      visualDescription:
        'İlk adımda deniz seviyesinde 1013 mb barometre kadranı; ikinci adımda Yüksek Basınç → Alçak Basınç okları ve dönen anemometre.',
      visualElements: [
        { id: 'barometer-dial', label: 'Barometre (1013 mb)', role: 'tool' },
        { id: 'pressure-arrows', label: 'YB → AB hava hareketi', role: 'process' },
        { id: 'anemometer', label: 'Dönen anemometre', role: 'tool' },
      ],
      animations: [
        { id: 'a1', target: 'barometer-dial', type: 'draw', startRatio: 0, endRatio: 0.45, description: 'İbre 1013 mb değerine oturur.' },
        { id: 'a2', target: 'pressure-arrows', type: 'travel', startRatio: 0.5, endRatio: 0.85, description: 'Rüzgâr okları YB’den AB’ye akar.' },
        { id: 'a3', target: 'anemometer', type: 'orbit', startRatio: 0.72, endRatio: 1, description: 'Anemometre çanakları döner.' },
      ],
      onScreenTexts: [
        'Barometre → 1013 mb (45°, deniz seviyesi, 15 °C)',
        'Yüksek Basınç → Alçak Basınç',
        'Rüzgâr hızı: Anemometre',
      ],
      narrationScript:
        'Atmosferdeki gazların birim yüzeye uyguladığı kuvvete hava basıncı denir ve barometreyle milibar cinsinden ölçülür. Kırk beş derece enleminde, deniz seviyesinde ve on beş derecede standart hava basıncı bin on üç milibar kabul edilir. Peki rüzgâr nasıl oluşur? Hava, yüksek basınç alanından alçak basınç alanına doğru yatay olarak hareket eder; işte bu harekete rüzgâr diyoruz. Rüzgârın hızını ise dönen çanaklarıyla anemometre ölçer.',
    },
    {
      id: 'scene-07-nem-yagis-ve-ruzgar-gozlemi',
      order: 7,
      title: 'Nem, Yağış ve Rüzgâr Gözlemi',
      subtitle: 'Higrometre, plüviyometre ve günlük ipuçları',
      learningObjective:
        'Nem ve yağış ölçüm araçlarını tanımak; çevresel etkilerden yaklaşık rüzgâr hızını tahmin etmek.',
      curriculumOutcome: 'COĞ.9.3.1.a',
      phase: 'uygulama',
      durationSec: 44,
      transition: 'crossfade',
      badgeLabel: '9. Sınıf · Coğrafya',
      accentColor: '#0D9488',
      backgroundGradient: SLATE_BG,
      visualDescription:
        'İlk adımda higrometre ve mm ölçekli plüviyometre; ikinci adımda saç, toz/kâğıt ve şemsiye gözlem kartları.',
      visualElements: [
        { id: 'hygrometer-pluviometer', label: 'Higrometre ve plüviyometre', role: 'tool' },
        { id: 'wind-observation', label: 'Rüzgâr gözlem eşikleri', role: 'example' },
      ],
      animations: [
        { id: 'a1', target: 'hygrometer-pluviometer', type: 'reveal', startRatio: 0, endRatio: 0.4, description: 'Nem ve yağış ölçümü gösterilir.' },
        { id: 'a2', target: 'wind-observation', type: 'slide-in', startRatio: 0.48, endRatio: 1, description: '3 gözlem kartı sırayla açılır.' },
      ],
      onScreenTexts: [
        'Nem: Higrometre · Yağış: Plüviyometre (mm)',
        'Saç (~4 m/sn) · Toz/kâğıt (6–8 m/sn) · Şemsiye (11–14 m/sn)',
      ],
      narrationSegments: [
        {
          text: 'Havadaki su buharı miktarına nem diyoruz ve higrometreyle ölçüyoruz; nem sıcaklığın dengelenmesinde ve hissedilen sıcaklığı belirlemede etkilidir. Yağış miktarı ise plüviyometreyle milimetre cinsinden ölçülür. Peki elimizde anemometre yoksa rüzgârı nasıl tahmin edebiliriz? Okul bahçesinde ya da pencereden baktığında çevreyi gözlemle...',
          pauseAfterSec: 2.5,
        },
        {
          text: 'Saçlar dağılıyorsa rüzgâr yaklaşık saniyede dört metredir. Toz ve kâğıt parçaları havalanıyorsa saniyede altı ila sekiz metreye çıkmış demektir. Şemsiye tutmak zorlaşıyorsa hız saniyede on bir ila on dört metre seviyesine ulaşmıştır.',
        },
      ],
      narrationScript:
        'Havadaki su buharı miktarına nem diyoruz ve higrometreyle ölçüyoruz; nem sıcaklığın dengelenmesinde ve hissedilen sıcaklığı belirlemede etkilidir. Yağış miktarı ise plüviyometreyle milimetre cinsinden ölçülür. Peki elimizde anemometre yoksa rüzgârı nasıl tahmin edebiliriz? Okul bahçesinde ya da pencereden baktığında çevreyi gözlemle... Saçlar dağılıyorsa rüzgâr yaklaşık saniyede dört metredir. Toz ve kâğıt parçaları havalanıyorsa saniyede altı ila sekiz metreye çıkmış demektir. Şemsiye tutmak zorlaşıyorsa hız saniyede on bir ila on dört metre seviyesine ulaşmıştır.',
    },
    {
      id: 'scene-08-asiri-hava-olaylari',
      order: 8,
      title: 'Aşırı Hava Olayları',
      subtitle: 'Normalin ötesindeki meteorolojik eşikler',
      learningObjective:
        'Sıcak hava dalgası, fırtına ve şiddetli yağışın sayısal ölçütlerini tanımak.',
      curriculumOutcome: 'COĞ.9.3.1.a',
      phase: 'kavram-ogretimi',
      durationSec: 44,
      transition: 'slide-left',
      badgeLabel: '9. Sınıf · Coğrafya',
      accentColor: '#DC2626',
      backgroundGradient: SLATE_BG,
      visualDescription:
        'Yan yana 3 sabit net ölçüt kartı: sıcak hava dalgası (+3–5 °C, 5+ gün), fırtına (62–117 km/sa), şiddetli yağış (>50 mm / 24 sa).',
      visualElements: [
        { id: 'heatwave-card', label: 'Sıcak hava dalgası', role: 'warning' },
        { id: 'storm-card', label: 'Fırtına', role: 'warning' },
        { id: 'heavy-rain-card', label: 'Şiddetli yağış', role: 'warning' },
      ],
      animations: [
        { id: 'a1', target: 'heatwave-card', type: 'draw', startRatio: 0.15, endRatio: 0.45, description: '5 günlük sıcaklık çubuğu dolar.' },
        { id: 'a2', target: 'storm-card', type: 'draw', startRatio: 0.45, endRatio: 0.72, description: 'Rüzgâr hızı göstergesi yükselir.' },
        { id: 'a3', target: 'heavy-rain-card', type: 'draw', startRatio: 0.72, endRatio: 1, description: '50 mm yağış eşiği aşılır.' },
      ],
      onScreenTexts: [
        'Sıcak dalga: +3–5 °C, 5+ gün',
        'Fırtına: 62–117 km/sa',
        'Şiddetli yağış: >50 mm / 24 sa',
      ],
      narrationScript:
        'Normal koşulların ötesine geçen ve şiddetli değişimlerle ortaya çıkan durumlara aşırı hava olayları denir; sıcak ve soğuk hava dalgaları, fırtına, şiddetli yağış ve kuraklık bunlara örnektir. Dünya Meteoroloji Örgütüne göre sıcak hava dalgası, sıcaklığın mevsim normallerinin üç ila beş derece üzerinde üst üste beş gün veya daha fazla sürmesidir. Fırtına, rüzgâr hızının saatte altmış iki ila yüz on yedi kilometre aralığına ulaştığı yıkıcı bir olaydır. Yirmi dört saat içinde elli milimetreyi aşan yağışlar ise genellikle şiddetli yağış sayılır; sel ve taşkınlarla kent yaşamını ve ulaşımı aksatır.',
    },
    {
      id: 'scene-09-don-kuraklik-ve-tarim',
      order: 9,
      title: 'Don, Kuraklık ve Tarım',
      subtitle: 'Malatya örneği ve erken önlem yargısı',
      learningObjective:
        'Aşırı hava olaylarının tarıma etkisini Malatya örneğiyle ilişkilendirmek, kuraklık türlerini ayırmak ve don önlemi önermek.',
      curriculumOutcome: 'COĞ.9.3.1.c',
      phase: 'karar-verme',
      durationSec: 48,
      transition: 'zoom-through',
      badgeLabel: '9. Sınıf · Coğrafya',
      accentColor: '#B45309',
      backgroundGradient: SLATE_BG,
      visualDescription:
        'İlk adımda sade Türkiye haritasında Malatya ve don/kayısı; ikinci adımda tarımsal ve hidrolojik kuraklık ayrımı; üçüncü adımda Sen Olsan? etkinliği.',
      visualElements: [
        { id: 'turkey-malatya-map', label: 'Türkiye haritası ve Malatya', role: 'hero' },
        { id: 'drought-comparison', label: 'Tarımsal vs Hidrolojik kuraklık', role: 'comparison' },
        { id: 'sen-olsan-card', label: 'Sen Olsan? etkinliği', role: 'feedback' },
      ],
      animations: [
        { id: 'a1', target: 'turkey-malatya-map', type: 'highlight', startRatio: 0, endRatio: 0.3, description: 'Malatya ve don kristali belirir.' },
        { id: 'a2', target: 'drought-comparison', type: 'reveal', startRatio: 0.3, endRatio: 0.62, description: 'İki kuraklık türü karşılaştırılır.' },
        { id: 'a3', target: 'sen-olsan-card', type: 'reveal', startRatio: 0.65, endRatio: 1, description: 'Düşünme sonrası koruma önlemleri açılır.' },
      ],
      onScreenTexts: [
        'Malatya: İlkbahar donu → kayısı',
        'Tarımsal: toprak nemi · Hidrolojik: su kaynağı',
        'Sen Olsan?: Don uyarısında ilk önlemin?',
      ],
      narrationSegments: [
        {
          text: "Bu olaylar ekonomiyi ve tarımı doğrudan vurur. Örneğin Malatya'da yaşanan ilkbahar donları kayısı rekoltesini ciddi biçimde düşürür. Kuraklıkta da iki türü ayırmak gerekir: Tarımsal kuraklık topraktaki nemin bitki ihtiyacını karşılayamamasıdır; hidrolojik kuraklık ise göl, akarsu ve yeraltı suları gibi su kaynaklarının azalmasıdır. Şimdi sen olsan ne yapardın? Şehrinde şiddetli don uyarısı yapıldığında çiftçileri korumak için ilk olarak hangi önlemleri alırdın? Düşün...",
          pauseAfterSec: 3.5,
        },
        {
          text: 'Erken uyarı mesajları gönderip hassas ürünlerin üzerini koruyucu örtülerle kapatmalarını ister, bahçelerde dumanlama veya yağmurlama sulama sistemlerini devreye alırdım.',
        },
      ],
      narrationScript:
        "Bu olaylar ekonomiyi ve tarımı doğrudan vurur. Örneğin Malatya'da yaşanan ilkbahar donları kayısı rekoltesini ciddi biçimde düşürür. Kuraklıkta da iki türü ayırmak gerekir: Tarımsal kuraklık topraktaki nemin bitki ihtiyacını karşılayamamasıdır; hidrolojik kuraklık ise göl, akarsu ve yeraltı suları gibi su kaynaklarının azalmasıdır. Şimdi sen olsan ne yapardın? Şehrinde şiddetli don uyarısı yapıldığında çiftçileri korumak için ilk olarak hangi önlemleri alırdın? Düşün... Erken uyarı mesajları gönderip hassas ürünlerin üzerini koruyucu örtülerle kapatmalarını ister, bahçelerde dumanlama veya yağmurlama sulama sistemlerini devreye alırdım.",
    },
    {
      id: 'scene-10-hava-tahmini-ve-mgm',
      order: 10,
      title: 'Hava Tahminleri ve MGM',
      subtitle: 'İstasyon verisinden erken uyarıya',
      learningObjective:
        'Modern hava tahmini sürecini ve MGM hizmetlerini (Piri Reis, Hezarfen) tanımak.',
      curriculumOutcome: 'COĞ.9.3.1.a',
      phase: 'sistem-mantigi',
      durationSec: 36,
      transition: 'slide-left',
      badgeLabel: '9. Sınıf · Coğrafya',
      accentColor: '#0284C7',
      backgroundGradient: SLATE_BG,
      visualDescription:
        'Solda radar taraması ve istasyon verileri, ortada veri akışı oku, sağda Taşkın Erken Uyarı, Piri Reis ve Hezarfen kartları.',
      visualElements: [
        { id: 'radar-dish', label: 'Radar ve istasyon verisi', role: 'source' },
        { id: 'data-flow', label: 'Analiz veri akışı', role: 'process' },
        { id: 'mgm-services', label: 'MGM özel hizmetleri', role: 'output' },
      ],
      animations: [
        { id: 'a1', target: 'radar-dish', type: 'scan', startRatio: 0, endRatio: 0.45, description: 'Radar ışını döner.' },
        { id: 'a2', target: 'data-flow', type: 'travel', startRatio: 0.35, endRatio: 0.72, description: 'Veri paketleri merkeze akar.' },
        { id: 'a3', target: 'mgm-services', type: 'reveal', startRatio: 0.55, endRatio: 1, description: 'MGM, Piri Reis ve Hezarfen görünür.' },
      ],
      onScreenTexts: [
        'MGM: Resmî tahmin ve uyarı',
        'Piri Reis → Denizcilik',
        'Hezarfen → Havacılık',
      ],
      narrationScript:
        'Peki bu uyarılar nasıl hazırlanıyor? Hava tahminleri, meteoroloji istasyonlarından gelen sıcaklık, nem, rüzgâr ve basınç verilerinin teknolojik araçlarla ve radar görüntüleriyle analiz edilmesiyle oluşur. Türkiye’de resmî hava tahminlerini ve taşkın erken uyarılarını Meteoroloji Genel Müdürlüğü, yani MGM sunar. MGM ayrıca denizciler için Piri Reis, havacılar için Hezarfen sayfalarıyla ulaşım planlamasından afet önlemeye kadar kritik hizmet verir.',
    },
    {
      id: 'scene-11-halk-meteorolojisi',
      order: 11,
      title: 'Halk Meteorolojisi',
      subtitle: 'Geleneksel doğa gözlemi ve bilimsel sınırı',
      learningObjective:
        'Halk meteorolojisi ve halk takvimini bilimsel ölçümden ayırt etmek.',
      curriculumOutcome: 'COĞ.9.3.1.a',
      phase: 'kavram-ayrimi',
      durationSec: 46,
      transition: 'crossfade',
      badgeLabel: '9. Sınıf · Coğrafya',
      accentColor: '#B45309',
      backgroundGradient: SLATE_BG,
      visualDescription:
        'Kızıl gün batımı ufku, karınca yuvası silüeti, güneyden gelen rüzgâr ve bulutlar; altta bilimsel ölçüm olmadığına dair net uyarı etiketi.',
      visualElements: [
        { id: 'sunset-landscape', label: 'Kızıl gün batımı ve ufuk', role: 'hero' },
        { id: 'folk-signs', label: 'Geleneksel işaretler', role: 'example' },
        { id: 'warning-strip', label: 'Bilimsel ölçüm değil uyarısı', role: 'warning' },
      ],
      animations: [
        { id: 'a1', target: 'sunset-landscape', type: 'reveal', startRatio: 0, endRatio: 0.4, description: 'Ufuk kızıla döner.' },
        { id: 'a2', target: 'folk-signs', type: 'slide-in', startRatio: 0.45, endRatio: 0.8, description: 'Gözlem örnekleri belirir.' },
        { id: 'a3', target: 'warning-strip', type: 'highlight', startRatio: 0.8, endRatio: 1, description: 'Bilimsel sınır etiketi vurgulanır.' },
      ],
      onScreenTexts: [
        'Halk Meteorolojisi · Halk Takvimi',
        'Açık hava: karınca / kızıl batım · Yağmur: güney rüzgârı / eklem ağrısı',
        '⚠ Bilimsel ölçüme dayanmaz',
      ],
      narrationSegments: [
        {
          text: 'Teknolojinin olmadığı dönemlerde insanlar doğayı izleyerek tahminde bulunuyordu. Rüzgâr yönü, bulut şekli ve hayvan davranışlarına dayanan bu yerel bilgilere halk meteorolojisi, pratik takvimlere ise halk takvimi denir; amaçları tarım ve hayvancılıkta belirsizliği azaltmaktı. Çevrendeki büyüklerden duyduğun işaretleri düşün...',
          pauseAfterSec: 2.5,
        },
        {
          text: 'Örneğin karıncaların yuvalarından toprak çıkarması veya kızıl gün batımı havanın açık olacağına; güneyden rüzgâr esmesi ve eklem ağrılarının artması ise yağmura işaret sayılırdı. Ama dikkat: Bunlar kesin araştırma sonucu ya da bilimsel ölçüm değil, kuşaktan kuşağa aktarılan geleneksel gözlemlerdir.',
        },
      ],
      narrationScript:
        'Teknolojinin olmadığı dönemlerde insanlar doğayı izleyerek tahminde bulunuyordu. Rüzgâr yönü, bulut şekli ve hayvan davranışlarına dayanan bu yerel bilgilere halk meteorolojisi, pratik takvimlere ise halk takvimi denir; amaçları tarım ve hayvancılıkta belirsizliği azaltmaktı. Çevrendeki büyüklerden duyduğun işaretleri düşün... Örneğin karıncaların yuvalarından toprak çıkarması veya kızıl gün batımı havanın açık olacağına; güneyden rüzgâr esmesi ve eklem ağrılarının artması ise yağmura işaret sayılırdı. Ama dikkat: Bunlar kesin araştırma sonucu ya da bilimsel ölçüm değil, kuşaktan kuşağa aktarılan geleneksel gözlemlerdir.',
    },
    {
      id: 'scene-12-konu-ozeti',
      order: 12,
      title: 'Kısa Konu Özeti',
      subtitle: '3 adımda tüm temel kavramlar',
      learningObjective:
        'Dersteki 10 temel kavramı bilişsel yük oluşturmadan gruplayarak pekiştirmek.',
      curriculumOutcome: 'COĞ.9.3.1.b',
      phase: 'ozet',
      durationSec: 34,
      transition: 'wipe-up',
      badgeLabel: '9. Sınıf · Coğrafya',
      accentColor: '#0D9488',
      backgroundGradient: SLATE_BG,
      visualDescription:
        'Tek seferde ekranda yalnızca bir özet kartı görünür: (1) Bilim & Katman, (2) Ölçüm Araçları, (3) Risk & Tahmin.',
      visualElements: [
        { id: 'summary-card-1', label: 'Bilim ve Katman', role: 'concept' },
        { id: 'summary-card-2', label: 'Ölçüm Araçları', role: 'concept' },
        { id: 'summary-card-3', label: 'Risk ve Tahmin', role: 'concept' },
      ],
      animations: [
        { id: 'a1', target: 'summary-card-1', type: 'reveal', startRatio: 0, endRatio: 0.34, description: '1. özet grubu görünür.' },
        { id: 'a2', target: 'summary-card-2', type: 'slide-in', startRatio: 0.34, endRatio: 0.68, description: '2. özet grubu gelir.' },
        { id: 'a3', target: 'summary-card-3', type: 'slide-in', startRatio: 0.68, endRatio: 1, description: '3. özet grubu gelir.' },
      ],
      onScreenTexts: [
        'Hava Olayları · Meteoroloji · Klimatoloji · Troposfer',
        'Termometre · Barometre · Anemometre · Higrometre',
        'Aşırı Hava · MGM · Halk Meteorolojisi',
      ],
      narrationScript:
        'Kısaca toparlayalım. Kısa süreli atmosfer koşullarına hava olayları dedik; bunu meteoroloji, uzun süreli ortalamaları ise klimatoloji inceler ve tüm hava olayları troposferde gerçekleşir. Sıcaklığı termometre, basıncı barometre, rüzgâr hızını anemometre, nemi higrometre ölçer; rüzgâr yüksekten alçak basınca eser. Son olarak, aşırı hava olayları yaşamı zorlaştırır; resmî tahminleri MGM sunar, halk meteorolojisi ise geleneksel gözleme dayanır.',
    },
    {
      id: 'scene-13-dusun-ve-yorumla',
      order: 13,
      title: 'Düşün ve Yorumla',
      subtitle: 'Tahminler %100 kesin olsaydı ne değişirdi?',
      learningObjective:
        'Meteorolojik tahmin doğruluğunun ekonomik ve toplumsal etkilerine ilişkin çıkarım ve yargıda bulunmak.',
      curriculumOutcome: 'COĞ.9.3.1.c',
      phase: 'dusunme-ve-degerlendirme',
      durationSec: 34,
      transition: 'slide-left',
      badgeLabel: '9. Sınıf · Coğrafya',
      accentColor: '#2563EB',
      backgroundGradient: SLATE_BG,
      visualDescription:
        'Merkezde %100 kesinlik sorusu ve düşünme süresi sonrası sırayla açılan tarım, ulaşım ve afet yönetimi ikonları.',
      visualElements: [
        { id: 'question-dial', label: '%100 tahmin sorusu', role: 'hero' },
        { id: 'impact-icons', label: 'Tarım, ulaşım, afet yönetimi', role: 'effect' },
      ],
      animations: [
        { id: 'a1', target: 'question-dial', type: 'reveal', startRatio: 0, endRatio: 0.45, description: 'Soru ve %100 ibresi belirir.' },
        { id: 'a2', target: 'impact-icons', type: 'reveal', startRatio: 0.52, endRatio: 1, description: '3 etki alanı sırayla açılır.' },
      ],
      onScreenTexts: [
        'Tahminler %100 kesin olsaydı ne değişirdi?',
        'Tarım · Ulaşım · Afet yönetimi',
      ],
      narrationSegments: [
        {
          text: 'Kapanmadan önce büyük bir soru: Gelecekte teknoloji gelişip hava tahminleri yüzde yüz kesinleşseydi günlük hayatımız ve ekonomimiz nasıl değişirdi? Bir an düşün...',
          pauseAfterSec: 3.5,
        },
        {
          text: 'Çiftçiler don ve kuraklık için tam zamanında önlem alıp ürün kaybını azaltabilirdi. Uçuş ve deniz seferleri daha güvenli planlanırdı. Sel ve fırtına öncesinde de çok daha etkili afet yönetimi yapılabilirdi.',
        },
      ],
      narrationScript:
        'Kapanmadan önce büyük bir soru: Gelecekte teknoloji gelişip hava tahminleri yüzde yüz kesinleşseydi günlük hayatımız ve ekonomimiz nasıl değişirdi? Bir an düşün... Çiftçiler don ve kuraklık için tam zamanında önlem alıp ürün kaybını azaltabilirdi. Uçuş ve deniz seferleri daha güvenli planlanırdı. Sel ve fırtına öncesinde de çok daha etkili afet yönetimi yapılabilirdi.',
    },
    {
      id: 'scene-14-kontrol-sorulari',
      order: 14,
      title: '3 Hızlı Kontrol Sorusu',
      subtitle: 'Öğrendiklerini sına',
      learningObjective:
        'İklim vs. hava durumu, rüzgâr yönü ve tarımsal kuraklık ayrımlarını doğrulamak.',
      curriculumOutcome: 'COĞ.9.3.1.c',
      phase: 'degerlendirme',
      durationSec: 48,
      transition: 'fade',
      badgeLabel: '9. Sınıf · Coğrafya',
      accentColor: '#0D9488',
      backgroundGradient: SLATE_BG,
      visualDescription:
        'Her seferinde tek soru kartı, iki seçenek ve düşünme süresinden sonra açılan yeşil doğrulama işareti.',
      visualElements: [
        { id: 'quiz-card', label: 'Tekil kontrol sorusu kartı', role: 'hero' },
        { id: 'answer-check', label: 'Doğrulama göstergesi', role: 'feedback' },
      ],
      animations: [
        { id: 'a1', target: 'quiz-card', type: 'reveal', startRatio: 0, endRatio: 1, description: 'Sorular düşünme süreli akar.' },
      ],
      onScreenTexts: [
        '1. İklim verileri',
        '2. Yüksekten alçağa',
        '3. Tarımsal kuraklık',
      ],
      narrationSegments: [
        {
          text: 'Hazırsan üç hızlı kontrol sorusuyla bitirelim. Birinci soru: Tarım ve kent planlamalarında hangisi temel alınır? Anlık hava durumu mu, uzun süreli iklim verileri mi? Düşün...',
          pauseAfterSec: 2.5,
        },
        {
          text: 'Doğru: uzun süreli iklim verileri. İkinci soru: Rüzgâr hangi yönde eser? Yüksekten alçağa mı, alçaktan yükseğe mi? Düşün...',
          pauseAfterSec: 2.5,
        },
        {
          text: 'Harika, yüksek basınçtan alçak basınca doğru eser. Üçüncü soru: Topraktaki nemin bitki ihtiyacını karşılayamaması hangi kuraklık türüdür? Tarımsal mı, hidrolojik mi? Düşün...',
          pauseAfterSec: 2.5,
        },
        {
          text: 'Doğru cevap tarımsal kuraklık. Harika bir iş çıkardın!',
        },
      ],
      narrationScript:
        'Hazırsan üç hızlı kontrol sorusuyla bitirelim. Birinci soru: Tarım ve kent planlamalarında hangisi temel alınır? Anlık hava durumu mu, uzun süreli iklim verileri mi? Düşün... Doğru: uzun süreli iklim verileri. İkinci soru: Rüzgâr hangi yönde eser? Yüksekten alçağa mı, alçaktan yükseğe mi? Düşün... Harika, yüksek basınçtan alçak basınca doğru eser. Üçüncü soru: Topraktaki nemin bitki ihtiyacını karşılayamaması hangi kuraklık türüdür? Tarımsal mı, hidrolojik mi? Düşün... Doğru cevap tarımsal kuraklık. Harika bir iş çıkardın!',
    },
  ],
};
