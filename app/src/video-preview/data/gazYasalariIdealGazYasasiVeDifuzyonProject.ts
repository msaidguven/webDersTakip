import type { PreviewLessonProject } from '../types';

const CHEM_BG = 'linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)';
const BADGE_LABEL = '10. Sınıf • Kimya • 14. Hafta';

const OUTCOME_1 = 'KİM.10.1.9 — Gazların genel özelliklerini ve kinetik moleküler teoriyi açıklayabilme.';
const OUTCOME_2 = 'KİM.10.1.10 — Gaz yasalarını ve ideal gaz eşitliğini yorumlayabilme.';
const OUTCOME_3 = 'KİM.10.1.11 — Gazların difüzyon ve efüzyon davranışlarını Graham yasasıyla ilişkilendirebilme.';

function joinSegments(segments: Array<{ text: string; pauseAfterSec?: number }>): string {
  return segments.map((s) => s.text).join(' ');
}

const s01Segs = [
  { text: 'Şeffaf bir kabın içine bakıyoruz. Peki, gözümüzle göremediğimiz gazın içinde neler oluyor?', pauseAfterSec: 1.5 },
  { text: 'Aslında bu kabın içinde sürekli hareket eden, birbirinden bağımsız çok sayıda tanecik bulunuyor.' },
  { text: 'Kimyada gazların bu davranışlarını kinetik moleküler teoriyle açıklıyoruz.' },
  { text: 'Şimdi gazların görünmeyen dünyasını birlikte inceleyelim.' },
];

const s02Segs = [
  { text: 'Gazlar, maddenin en düzensiz hâlidir. Tanecikleri arasında geniş boşluklar bulunur.' },
  { text: 'Bu nedenle gazları sıkıştırabiliriz. Aynı miktardaki gaz, daha küçük bir hacme sığabilir.' },
  { text: 'Gazlar genleşerek bulundukları kabın şeklini ve hacmini alır.' },
  { text: 'Ayrıca farklı gazlar bir araya geldiğinde her oranda homojen karışabilir.' },
  { text: 'Gaz tanecikleri kabın her tarafına yayıldığı için çeperlerin tamamına basınç uygular.' },
];

const s03Segs = [
  { text: 'Kinetik moleküler teori, gaz taneciklerinin davranışını bazı temel kabullerle açıklar.' },
  { text: 'Birinci kabul: Gaz taneciklerinin kendi hacimleri, kabın hacmine göre ihmal edilecek kadar küçüktür.' },
  { text: 'İkinci kabul: Tanecikler sürekli, rastgele ve doğrusal hareket eder.' },
  { text: 'Üçüncü kabul: Tanecikler arasındaki çekme ve itme kuvvetleri ihmal edilir.' },
  { text: 'Dördüncü kabul: Taneciklerin birbirleriyle ve kap çeperleriyle çarpışmaları esnektir.' },
  { text: 'Beşinci kabul: Taneciklerin ortalama kinetik enerjisi yalnızca mutlak sıcaklığa bağlıdır.' },
];

const s04Segs = [
  { text: 'Şimdi aynı sıcaklıktaki iki farklı gazı karşılaştıralım.' },
  { text: 'Gaz taneciklerinin kütleleri farklı olsa bile ortalama kinetik enerjileri eşittir.' },
  { text: 'Ancak taneciklerin hızları aynı olmak zorunda değildir.' },
  { text: 'Daha hafif tanecikler, aynı ortalama kinetik enerjiye sahipken genellikle daha hızlı hareket eder.' },
];

const s05Segs = [
  { text: 'Gazların fiziksel davranışlarını dört temel değişkenle inceleriz.' },
  { text: 'Birincisi basınçtır. P harfiyle gösterilir ve gaz taneciklerinin çeperlere çarpmasıyla ilişkilidir.' },
  { text: 'İkincisi hacimdir. V harfiyle gösterilir ve gazın kapladığı alanı ifade eder.' },
  { text: 'Üçüncüsü sıcaklıktır. T harfiyle gösterilir ve taneciklerin ortalama kinetik enerjisiyle ilişkilidir.' },
  { text: 'Dördüncüsü madde miktarıdır. n harfiyle gösterilir ve mol birimiyle ifade edilir.' },
];

const s06Segs = [
  { text: 'Gaz basıncını ifade etmek için yaygın kullanılan birimlerden biri atmosferdir.' },
  { text: 'Bir atmosfer basınç, yetmiş altı santimetre cıva basıncına eşittir.' },
  { text: 'Aynı değer yedi yüz altmış milimetre cıva olarak da yazılabilir.' },
  { text: 'Bu nedenle üç gösterim aynı basınç değerini ifade eder.' },
];

const s07Segs = [
  { text: 'Gaz yasalarında sıcaklığı doğrudan santigrat dereceyle kullanamayız.' },
  { text: 'Önce santigrat sıcaklığı Kelvin birimine dönüştürmeliyiz.' },
  { text: 'Bunun için santigrat derece değerine iki yüz yetmiş üç ekleriz.' },
  { text: 'Örneğin yirmi yedi santigrat derece, üç yüz Kelvin olur.' },
  { text: 'Bu nedenle gaz yasalarında sıcaklığı daima Kelvin cinsinden yazmalıyız.' },
];

const s08Segs = [
  { text: 'Bir gazın sıcaklığını ve madde miktarını sabit tutalım.' },
  { text: 'Şimdi pistonu aşağı iterek gazın hacmini küçültelim.' },
  { text: 'Tanecikler daha dar bir alana sıkışır ve kap çeperlerine daha sık çarpar.' },
  { text: 'Böylece gazın basıncı yükselir.' },
  { text: 'Yani hacim azalırken basınç artar. Bu ters orantıya Boyle Yasası denir.' },
  { text: 'Matematiksel ifadesi P bir çarpı V bir eşittir P iki çarpı V ikidir.' },
];

const s09Segs = [
  { text: "Boyle Yasası'nda basınç ile hacim ters orantılıdır." },
  { text: 'Bu nedenle hacim arttıkça basınç azalır.' },
  { text: 'Grafiği çizdiğimizde azalan ve eğri biçiminde ilerleyen bir ilişki görürüz.' },
  { text: 'Sıcaklık ve madde miktarı sabit tutulduğu sürece bu ilişki devam eder.' },
];

const s10Segs = [
  { text: 'Şimdi basıncı ve madde miktarını sabit tutalım.' },
  { text: 'İçinde gaz bulunan esnek bir balonu soğuk bir ortama bırakalım.' },
  { text: 'Sıcaklık azaldığında taneciklerin ortalama kinetik enerjisi de azalır.' },
  { text: 'Balonun hacmi küçülür.' },
  { text: 'Balonu daha sıcak bir ortama aldığımızda hacmi yeniden büyür.' },
  { text: 'Bu ilişki Charles Yasası olarak adlandırılır. Hacim, Kelvin sıcaklığıyla doğru orantılıdır.' },
];

const s11Segs = [
  { text: "Charles Yasası'na göre hacim ile Kelvin sıcaklığı doğru orantılıdır." },
  { text: 'Sıcaklık yükseldiğinde hacim de aynı yönde artar.' },
  { text: 'Bu ilişkiyi grafiğe aktardığımızda orijinden geçen doğrusal bir model elde ederiz.' },
  { text: 'Burada önemli olan sıcaklığın Kelvin cinsinden kullanılmasıdır.' },
];

const s12Segs = [
  { text: 'Şimdi gazı genişlemeyen, sabit hacimli kapalı bir kaba alalım.' },
  { text: 'Kabı ısıttığımızda gaz taneciklerinin kinetik enerjisi artar.' },
  { text: 'Tanecikler daha hızlı hareket eder ve kap çeperlerine daha sık çarpar.' },
  { text: 'Hacim değişmediği için basınç yükselir.' },
  { text: 'Bu ilişki Gay-Lussac Yasası olarak bilinir.' },
];

const s13Segs = [
  { text: 'Şimdi sıcaklık ve basıncı sabit tutalım.' },
  { text: 'Bir gaz kabına yeni tanecikler eklediğimizi düşünelim.' },
  { text: 'Tanecik sayısı arttıkça aynı basıncı korumak için gazın kapladığı hacim büyür.' },
  { text: 'Yani hacim, mol sayısıyla doğru orantılıdır.' },
  { text: 'Bu ilişkiye Avogadro Yasası denir.' },
];

const s14Segs = [
  { text: 'Şimdi dört temel gaz yasasını birlikte karşılaştıralım.' },
  { text: "Boyle Yasası'nda sıcaklık ve mol sabitken basınç ile hacim ters orantılıdır." },
  { text: "Charles Yasası'nda basınç ve mol sabitken hacim ile sıcaklık doğru orantılıdır." },
  { text: "Gay-Lussac Yasası'nda hacim ve mol sabitken basınç ile sıcaklık doğru orantılıdır." },
  { text: "Avogadro Yasası'nda basınç ve sıcaklık sabitken hacim ile mol sayısı doğru orantılıdır." },
];

const s15Segs = [
  { text: 'Şimdiye kadar gazların davranışını açıklayan farklı yasaları öğrendik.' },
  { text: 'Boyle Yasası basınç ve hacim arasındaki ilişkiyi açıklıyordu.' },
  { text: 'Charles Yasası hacim ve sıcaklık arasındaki ilişkiyi gösteriyordu.' },
  { text: 'Avogadro Yasası ise hacim ve mol sayısı arasındaki ilişkiyi tanımlıyordu.' },
  { text: 'Bu ilişkileri bir araya getirdiğimizde ideal gaz eşitliğine ulaşırız.' },
];

const s16Segs = [
  { text: 'İdeal gaz, gerçek gazların davranışlarını açıklamak için kullanılan kuramsal bir modeldir.' },
  { text: 'Bu modelde taneciklerin kendi hacimleri ihmal edilir.' },
  { text: 'Ayrıca tanecikler arasında çekim kuvveti bulunmadığı kabul edilir.' },
  { text: 'Gerçek gazlarda ise taneciklerin hacmi vardır ve aralarında zayıf etkileşimler bulunabilir.' },
  { text: 'Yani ideal gaz, bazı etkileşimleri ihmal eden matematiksel bir yaklaşımdır.' },
];

const s17Segs = [
  { text: 'İdeal gaz eşitliğinin tamamı tek bir matematiksel ifadede gösterilir.' },
  { text: 'P, gazın atmosfer cinsinden basıncını ifade eder.' },
  { text: 'V, gazın litre cinsinden hacmidir.' },
  { text: 'n, mol cinsinden madde miktarını belirtir.' },
  { text: 'T, Kelvin cinsinden mutlak sıcaklıktır.' },
  { text: 'R ise ideal gaz sabitidir.' },
  { text: 'Böylece basınç, hacim, mol ve sıcaklık aynı denklemde buluşur.' },
];

const s18Segs = [
  { text: 'Bir odada parfüm sıktığımızı düşünelim.' },
  { text: 'İlk anda parfüm tanecikleri püskürtüldükleri bölgede yoğunlaşır.' },
  { text: 'Zamanla bu tanecikler havadaki diğer gaz tanecikleri arasında yayılır.' },
  { text: 'Sonunda koku odanın farklı bölgelerine ulaşır ve gazlar homojen biçimde karışır.' },
  { text: 'Gaz taneciklerinin bu kendiliğinden yayılma olayına difüzyon denir.' },
];

const s19Segs = [
  { text: 'Şimdi küçük bir delikten gaz çıkışını inceleyelim.' },
  { text: 'Kapalı bir kapta basınç altında bulunan gaz tanecikleri hareket hâlindedir.' },
  { text: 'Kabın üzerinde çok küçük bir delik açıldığında bazı tanecikler bu delikten dışarı çıkar.' },
  { text: 'Basınçlı gazın küçük bir delikten dış ortama kaçmasına efüzyon denir.' },
  { text: 'Difüzyonda gazlar birbirine karışırken efüzyonda gaz bir delikten çıkar.' },
];

const s20Segs = [
  { text: 'Difüzyon ve efüzyon birbirine benzese de gerçekleşme biçimleri farklıdır.' },
  { text: 'Difüzyonda gaz tanecikleri diğer gazların arasında kendiliğinden yayılır.' },
  { text: 'Efüzyonda ise gaz tanecikleri küçük bir delikten dışarı çıkar.' },
  { text: 'Efüzyon, küçük bir delikten gerçekleşen çıkış sürecidir ve genel olarak difüzyondan daha hızlı tamamlanır.' },
];

const s21Segs = [
  { text: 'Peki, bütün gazlar aynı hızda mı yayılır? Hayır.', pauseAfterSec: 1.5 },
  { text: 'Aynı sıcaklıkta bulunan hafif gazlar, ağır gazlara göre daha hızlı yayılır.' },
  { text: 'Bu ilişki Graham Difüzyon Yasası ile açıklanır.' },
  { text: 'Yayılma hızları oranı, mol kütlelerinin kareköklerinin ters ilişkisiyle ifade edilir.' },
  { text: 'Mol kütlesi küçüldükçe gazın yayılma hızı artar.' },
];

const s22Segs = [
  { text: 'Gazların yayılma hızını etkileyen önemli faktörlerden biri sıcaklıktır.' },
  { text: 'Sıcaklık yükseldiğinde taneciklerin ortalama kinetik enerjisi artar.' },
  { text: 'Böylece tanecikler daha hızlı hareket eder.' },
  { text: 'Bu nedenle gazların difüzyon hızı da artar.' },
];

const s23Segs = [
  { text: 'Graham yasasının önemli uygulamalarından biri izotop ayrıştırma teknolojisidir.' },
  { text: 'Uranyumun farklı izotoplarını içeren uranyum hekzaflorür gazları bu amaçla kullanılmıştır.' },
  { text: '235UF₆ ve 236UF₆ gazlarının mol kütleleri birbirinden biraz farklıdır.' },
  { text: 'Gözenekli engellerden tekrar tekrar geçirilen gazlarda daha hafif olan bileşenin geçiş hızı daha yüksektir.' },
  { text: 'Bu fiziksel fark, izotop oranının değiştirilmesinde kullanılabilir.' },
];

const s24Segs = [
  { text: 'Doğal gaz normalde kokusuzdur.' },
  { text: 'Bu nedenle olası bir sızıntıyı yalnızca kokusuz gazın kendisinden anlayamayız.' },
  { text: 'Güvenlik amacıyla doğal gaza metil merkaptan adı verilen, çürük sarımsak kokusuna sahip bir bileşik eklenir.' },
  { text: 'Gaz sızdığında bu bileşiğin kokusu çevreye difüzyonla yayılır.' },
  { text: 'Böylece insanlar olası sızıntıyı daha kolay fark edebilir.' },
];

const s25Segs = [
  { text: 'Şimdi öğrendiklerimizi kısaca bir araya getirelim.' },
  { text: 'Kinetik moleküler teori, gazların davranışlarını tanecik hareketleriyle açıklar.' },
  { text: 'Boyle, Charles, Gay-Lussac ve Avogadro yasaları gaz değişkenleri arasındaki ilişkileri tanımlar.' },
  { text: 'Bu yasalar birleştirilerek ideal gaz eşitliği elde edilir.' },
  { text: 'Difüzyon gazların birbirine yayılması, efüzyon ise küçük bir delikten dışarı çıkmasıdır.' },
  { text: "Graham Yasası'na göre hafif gazlar aynı sıcaklıkta daha hızlı yayılır." },
];

const s26Segs = [
  { text: 'Bir kontrol sorusu çözelim.' },
  { text: 'Sıcaklığı sabit tutulan bir gazın basıncı iki atmosfer, hacmi dört litre olsun.' },
  { text: 'Gazın hacmi iki litreye düşürülürse yeni basıncı kaç atmosfer olur?', pauseAfterSec: 3 },
  { text: "Boyle Yasası'na göre başlangıç basıncıyla başlangıç hacminin çarpımı, son basınçla son hacmin çarpımına eşittir." },
  { text: 'İki çarpı dört eşittir yeni basınç çarpı iki.' },
  { text: 'Buradan yeni basıncı dört atmosfer olarak buluruz.' },
];

const s27Segs = [
  { text: 'Bir başka soruyla devam edelim.' },
  { text: 'Bir gazın sıcaklığı üç yüz Kelvin iken hacmi iki litredir.' },
  { text: "Sıcaklık altı yüz Kelvin'e çıkarılırsa, basınç sabitken hacim kaç litre olur?", pauseAfterSec: 3 },
  { text: "Charles Yasası'na göre hacim bölü sıcaklık oranı sabittir." },
  { text: 'İki bölü üç yüz eşittir yeni hacim bölü altı yüz.' },
  { text: 'İşlemi yaptığımızda yeni hacmi dört litre buluruz.' },
];

const s28Segs = [
  { text: "Son olarak Graham Yasası'nı düşünelim." },
  { text: 'Aynı sıcaklıkta iki gazdan birinin mol kütlesi diğerinin dört katı olsun.' },
  { text: 'Mol kütlesi küçük olan gaz mı, büyük olan gaz mı daha hızlı yayılır?', pauseAfterSec: 3 },
  { text: "Graham Yasası'na göre yayılma hızı mol kütlesinin kareköküyle ters orantılıdır." },
  { text: 'Mol kütlesi dört kat büyük olan gazın yayılma hızı diğerinin yarısıdır.' },
  { text: 'Yani daha hafif gaz iki kat hızlı yayılır.' },
];

const s29Segs = [
  { text: 'Şimdi günlük hayatla bağlantılı bir düşünme sorusu.' },
  { text: 'Doğal gaza metil merkaptan gibi uyarıcı bir koku eklenmeseydi gaz sızıntısını fark etmek zorlaşabilirdi.' },
  { text: 'Peki, endüstriyel tesislerde ve evlerde gaz güvenliğini sağlamak için hangi alternatif yöntemler geliştirilebilirdi?', pauseAfterSec: 4 },
  { text: 'Gaz taneciklerinin sürekli hareket etmesi ve ortamda yayılması, gaz algılayıcıların tasarımında yararlanılabilecek özelliklerdir.' },
  { text: 'Gaz sensörleri, ortam havasındaki belirli gazların varlığını algılayarak uyarı verebilir.' },
  { text: 'Bilimsel modelleri günlük yaşam problemlerine uygulamak, kimyanın en önemli amaçlarından biridir.' },
];

export const gazYasalariIdealGazYasasiVeDifuzyonProject: PreviewLessonProject = {
  id: 'preview-gaz-yasalari-ideal-gaz-yasasi-ve-difuzyon',
  slug: 'gaz-yasalari-ideal-gaz-yasasi-ve-difuzyon',
  gradeLabel: '10. Sınıf',
  subjectLabel: 'Kimya',
  unitLabel: 'Etkileşim',
  topicTitle: 'Gaz Yasaları, İdeal Gaz Yasası ve Difüzyon',
  sourceRoute: '/10-sinif/kimya/etkilesim/gaz-yasalari-ideal-gaz-yasasi-ve-difuzyon',
  outcomes: [OUTCOME_1, OUTCOME_2, OUTCOME_3],
  chapters: [
    {
      id: 'bolum-a-mikroskobik-dunya',
      title: 'A. Gazların Mikroskobik Dünyası',
      subtitle: 'Kinetik moleküler teori, gazların genel özellikleri ve kinetik enerji',
      sceneIds: [
        'gas-intro-molecular-world',
        'gas-general-properties',
        'kinetic-molecular-principles',
        'equal-kinetic-energy',
      ],
    },
    {
      id: 'bolum-b-degiskenler-ve-yasalar',
      title: 'B. Gaz Değişkenleri ve Gaz Yasaları',
      subtitle: 'P, V, T, n değişkenleri; Boyle, Charles, Gay-Lussac ve Avogadro yasaları',
      sceneIds: [
        'four-gas-variables',
        'pressure-units',
        'kelvin-temperature',
        'boyle-law',
        'boyle-graph',
        'charles-law',
        'charles-graph',
        'gay-lussac-law',
        'avogadro-law',
        'gas-laws-comparison',
      ],
    },
    {
      id: 'bolum-c-ideal-gaz-esitligi',
      title: 'C. İdeal Gaz Eşitliği',
      subtitle: 'Yasaların birleşmesi, ideal-gerçek gaz ayrımı ve P·V = n·R·T',
      sceneIds: [
        'ideal-gas-derivation',
        'ideal-gas-model',
        'ideal-gas-equation',
      ],
    },
    {
      id: 'bolum-d-difuzyon-efuzyon-graham',
      title: 'D. Difüzyon, Efüzyon ve Graham Yasası',
      subtitle: 'Yayılma süreçleri, Graham bağıntısı, sıcaklık etkisi ve uygulamalar',
      sceneIds: [
        'diffusion-definition',
        'effusion-definition',
        'diffusion-effusion-comparison',
        'graham-law',
        'temperature-diffusion-speed',
        'uranium-isotope-diffusion',
        'natural-gas-odorant',
      ],
    },
    {
      id: 'bolum-e-ozet-ve-kontrol',
      title: 'E. Özet, Düşünme ve Kontrol',
      subtitle: 'Büyük özet, çözümlü kontrol soruları ve gaz güvenliği etkinliği',
      sceneIds: [
        'gas-laws-summary',
        'quiz-boyle',
        'quiz-charles',
        'quiz-graham',
        'gas-safety-thinking',
      ],
    },
  ],
  scenes: [
    // SAHNE 01
    {
      id: 'gas-intro-molecular-world',
      order: 0,
      title: 'Gazların Görünmeyen Dünyası',
      subtitle: 'Kinetik moleküler teoriye giriş',
      learningObjective: 'Gazların davranışlarının tanecik hareketleriyle açıklanabileceğini fark etmek.',
      curriculumOutcome: OUTCOME_1,
      phase: 'merak-uyandirma',
      durationSec: 21,
      transition: 'zoom-through',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0D9488',
      backgroundGradient: CHEM_BG,
      visualDescription: 'Şeffaf cam kap içinde hızla ve rastgele hareket eden gaz tanecikleri, kamera yakınlaşması ve konu başlığı bandı.',
      visualElements: [
        { id: 'glass-vessel', label: 'Şeffaf gaz kabı', role: 'hero' },
        { id: 'gas-particles', label: 'Hareketli gaz tanecikleri', role: 'diagram' },
      ],
      animations: [
        { id: 's01-zoom', target: 'glass-vessel', type: 'camera-zoom', startRatio: 0.4, endRatio: 0.9, description: 'Kamera kabın içine yaklaşır.' },
      ],
      onScreenTexts: ['Bir gazın içinde neler oluyor?', 'Kinetik Moleküler Teori', 'Gaz Yasaları ve Difüzyon'],
      narrationScript: joinSegments(s01Segs),
      narrationSegments: s01Segs,
    },
    // SAHNE 02
    {
      id: 'gas-general-properties',
      order: 1,
      title: 'Gazların Genel Özellikleri',
      subtitle: 'Sıkıştırılabilme, genleşme ve homojen karışma',
      learningObjective: 'Gazların sıkıştırılabilir, genleşebilir ve bulundukları kabın şeklini alabilir olduğunu açıklamak.',
      curriculumOutcome: OUTCOME_1,
      phase: 'kavram-ogretimi',
      durationSec: 23,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0D9488',
      backgroundGradient: CHEM_BG,
      visualDescription: 'Pistonlu kapta sıkıştırma, genleşme, iki gazın homojen karışması ve çeperlere basınç uygulaması.',
      visualElements: [
        { id: 'piston-vessel', label: 'Pistonlu gaz kabı', role: 'hero' },
        { id: 'pressure-arrows', label: 'Çeper basınç göstergeleri', role: 'effect' },
      ],
      animations: [
        { id: 's02-piston', target: 'piston-vessel', type: 'move', startRatio: 0.15, endRatio: 0.65, description: 'Piston sıkışır ve genleşir.' },
      ],
      onScreenTexts: ['Sıkıştırılabilir', 'Genleşebilir', 'Kabın şeklini alır', 'Homojen karışır', 'Her yöne basınç uygular'],
      narrationScript: joinSegments(s02Segs),
      narrationSegments: s02Segs,
    },
    // SAHNE 03
    {
      id: 'kinetic-molecular-principles',
      order: 2,
      title: 'Kinetik Moleküler Teorinin Temel İlkeleri',
      subtitle: 'Gaz davranışını açıklayan beş temel kabul',
      learningObjective: 'Kinetik moleküler teorinin beş temel kabulünü açıklamak.',
      curriculumOutcome: OUTCOME_1,
      phase: 'kavram-ogretimi',
      durationSec: 34,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0D9488',
      backgroundGradient: CHEM_BG,
      visualDescription: 'Beş ilkenin her biri için merkezi moleküler simülasyonda ölçek, doğrusal hareket, sıfır çekim, esnek çarpışma ve sıcaklık etkisi gösterilir.',
      visualElements: [
        { id: 'kmt-sim', label: 'Kinetik teori simülasyonu', role: 'hero' },
        { id: 'kmt-steps', label: '5 temel kabul listesi', role: 'supporting' },
      ],
      animations: [
        { id: 's03-sim', target: 'kmt-sim', type: 'transform', startRatio: 0, endRatio: 1, description: 'Her kabulde simülasyon davranışı değişir.' },
      ],
      onScreenTexts: ['Tanecik hacmi ihmal edilir', 'Sürekli ve rastgele hareket', 'Etkileşim kuvvetleri ihmal edilir', 'Esnek çarpışmalar', 'Ortalama kinetik enerji ∝ T'],
      narrationScript: joinSegments(s03Segs),
      narrationSegments: s03Segs,
    },
    // SAHNE 04
    {
      id: 'equal-kinetic-energy',
      order: 3,
      title: 'Aynı Sıcaklık, Aynı Ortalama Kinetik Enerji',
      subtitle: 'Kütle, hız ve kinetik enerji ayrımı',
      learningObjective: 'Farklı gazların aynı sıcaklıkta ortalama kinetik enerjilerinin eşit olduğunu, hızlarının ise farklı olabileceğini kavramak.',
      curriculumOutcome: OUTCOME_1,
      phase: 'karsilastirma',
      durationSec: 21,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#EA580C',
      backgroundGradient: CHEM_BG,
      visualDescription: 'Aynı sıcaklıktaki iki kapta ağır ve hafif gaz taneciklerinin eşit kinetik enerjiye karşılık farklı hız vektörleri.',
      visualElements: [
        { id: 'heavy-gas', label: 'Ağır gaz kabı', role: 'comparison' },
        { id: 'light-gas', label: 'Hafif gaz kabı', role: 'comparison' },
      ],
      animations: [
        { id: 's04-speed', target: 'light-gas', type: 'compare', startRatio: 0.2, endRatio: 0.9, description: 'Hız vektörleri farklılaşır.' },
      ],
      onScreenTexts: ['Aynı sıcaklık', 'Eşit ortalama kinetik enerji', 'Farklı tanecik hızları'],
      narrationScript: joinSegments(s04Segs),
      narrationSegments: s04Segs,
    },
    // SAHNE 05
    {
      id: 'four-gas-variables',
      order: 4,
      title: 'Dört Temel Gaz Değişkeni',
      subtitle: 'Basınç (P), Hacim (V), Sıcaklık (T) ve Mol (n)',
      learningObjective: 'Basınç, hacim, sıcaklık ve madde miktarını tanımak.',
      curriculumOutcome: OUTCOME_2,
      phase: 'kavram-ogretimi',
      durationSec: 25,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#1D4ED8',
      backgroundGradient: CHEM_BG,
      visualDescription: 'Merkezdeki gaz sisteminde P, V, T ve n değişkenlerinin fiziksel karşılıkları sırayla gösterilir.',
      visualElements: [
        { id: 'var-vessel', label: 'Merkezi gaz sistemi', role: 'hero' },
        { id: 'var-cards', label: 'P, V, T, n kartları', role: 'supporting' },
      ],
      animations: [
        { id: 's05-vars', target: 'var-vessel', type: 'reveal', startRatio: 0.1, endRatio: 0.95, description: 'Dört değişken sırayla etkinleşir.' },
      ],
      onScreenTexts: ['P = Basınç', 'V = Hacim', 'T = Sıcaklık', 'n = Mol sayısı'],
      narrationScript: joinSegments(s05Segs),
      narrationSegments: s05Segs,
    },
    // SAHNE 06
    {
      id: 'pressure-units',
      order: 5,
      title: 'Basınç Birimleri',
      subtitle: 'atm, cmHg ve mmHg dönüşümü',
      learningObjective: 'Atmosfer, santimetre cıva ve milimetre cıva arasındaki dönüşümü öğrenmek.',
      curriculumOutcome: OUTCOME_2,
      phase: 'konu-anlatimi',
      durationSec: 18,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#1D4ED8',
      backgroundGradient: CHEM_BG,
      visualDescription: 'Gerçek laboratuvar manometresi fotoğrafı ve dijital basınç birimi dönüşüm paneli.',
      visualElements: [
        { id: 'manometer-photo', label: 'Manometre fotoğrafı', role: 'hero' },
        { id: 'unit-converter', label: 'Birim dönüşüm paneli', role: 'diagram' },
      ],
      animations: [
        { id: 's06-units', target: 'unit-converter', type: 'transform', startRatio: 0.1, endRatio: 0.9, description: '1 atm = 76 cmHg = 760 mmHg eşitliği kurulur.' },
      ],
      onScreenTexts: ['1 atm', '76 cmHg', '760 mmHg', '1 atm = 76 cmHg = 760 mmHg'],
      narrationScript: joinSegments(s06Segs),
      narrationSegments: s06Segs,
    },
    // SAHNE 07
    {
      id: 'kelvin-temperature',
      order: 6,
      title: 'Kelvin Sıcaklık Dönüşümü',
      subtitle: 'Mutlak sıcaklık ölçeği: T(K) = t(°C) + 273',
      learningObjective: 'Gaz yasalarında mutlak sıcaklık kullanılması gerektiğini öğrenmek.',
      curriculumOutcome: OUTCOME_2,
      phase: 'konu-anlatimi',
      durationSec: 21,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#EA580C',
      backgroundGradient: CHEM_BG,
      visualDescription: 'Gerçek laboratuvar termometresi fotoğrafı ve 27 °C → 300 K dönüşüm akışı.',
      visualElements: [
        { id: 'thermometer-photo', label: 'Termometre fotoğrafı', role: 'hero' },
        { id: 'kelvin-flow', label: 'Kelvin dönüşüm denklemi', role: 'process' },
      ],
      animations: [
        { id: 's07-calc', target: 'kelvin-flow', type: 'transform', startRatio: 0.1, endRatio: 0.9, description: '27 °C değerine 273 eklenip 300 K elde edilir.' },
      ],
      onScreenTexts: ['T(K) = t(°C) + 273', '27 °C + 273', '300 K', 'Gaz yasalarında Kelvin kullanılır!'],
      narrationScript: joinSegments(s07Segs),
      narrationSegments: s07Segs,
    },
    // SAHNE 08
    {
      id: 'boyle-law',
      order: 7,
      title: 'Boyle Yasası: Basınç ve Hacim',
      subtitle: 'Sabit T ve n koşullarında ters orantı',
      learningObjective: 'Sabit sıcaklık ve madde miktarında basınç ile hacmin ters orantılı olduğunu açıklamak.',
      curriculumOutcome: OUTCOME_2,
      phase: 'kavram-ogretimi',
      durationSec: 27,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#1D4ED8',
      backgroundGradient: CHEM_BG,
      visualDescription: 'Gerçek gaz şırıngası fotoğrafı yanında animasyonlu pistonlu düzenek, çarpışma sayacı ve P₁V₁ = P₂V₂.',
      visualElements: [
        { id: 'syringe-photo', label: 'Gaz şırıngası', role: 'supporting' },
        { id: 'boyle-sim', label: 'Piston sıkıştırma simülasyonu', role: 'hero' },
      ],
      animations: [
        { id: 's08-compress', target: 'boyle-sim', type: 'move', startRatio: 0.15, endRatio: 0.85, description: 'Piston aşağı iner, basınç yükselir.' },
      ],
      onScreenTexts: ['T sabit', 'n sabit', 'V azalır', 'P artar', 'P₁V₁ = P₂V₂'],
      narrationScript: joinSegments(s08Segs),
      narrationSegments: s08Segs,
    },
    // SAHNE 09
    {
      id: 'boyle-graph',
      order: 8,
      title: 'Boyle Yasasının Grafiği',
      subtitle: 'Hiperbolik P–V ters orantı eğrisi',
      learningObjective: 'Basınç-hacim ilişkisinin grafiğini yorumlamak.',
      curriculumOutcome: OUTCOME_2,
      phase: 'konu-anlatimi',
      durationSec: 19,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#1D4ED8',
      backgroundGradient: CHEM_BG,
      visualDescription: 'P-V koordinat düzleminde hiperbolik eğrinin çizilmesi ve hareketli veri noktasının ilerlemesi.',
      visualElements: [
        { id: 'pv-graph', label: 'P-V grafiği', role: 'diagram' },
      ],
      animations: [
        { id: 's09-draw', target: 'pv-graph', type: 'draw', startRatio: 0.1, endRatio: 0.85, description: 'Hiperbolik eğri çizilir.' },
      ],
      onScreenTexts: ['P ∝ 1/V', 'Basınç', 'Hacim', 'T ve n sabit'],
      narrationScript: joinSegments(s09Segs),
      narrationSegments: s09Segs,
    },
    // SAHNE 10
    {
      id: 'charles-law',
      order: 9,
      title: 'Charles Yasası: Hacim ve Sıcaklık',
      subtitle: 'Sabit P ve n koşullarında doğru orantı',
      learningObjective: 'Sabit basınç ve madde miktarında gaz hacminin mutlak sıcaklıkla doğru orantılı olduğunu açıklamak.',
      curriculumOutcome: OUTCOME_2,
      phase: 'kavram-ogretimi',
      durationSec: 27,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0D9488',
      backgroundGradient: CHEM_BG,
      visualDescription: 'Soğuk ortamda büzüşen ve ılık ortamda genişleyen balon simülasyonu yanında gerçek balon deneyi fotoğrafı.',
      visualElements: [
        { id: 'balloon-sim', label: 'Balon hacim simülasyonu', role: 'hero' },
        { id: 'balloon-photo', label: 'Esnek balon deneyi', role: 'supporting' },
      ],
      animations: [
        { id: 's10-balloon', target: 'balloon-sim', type: 'transform', startRatio: 0.15, endRatio: 0.85, description: 'Balon önce küçülür, sonra genişler.' },
      ],
      onScreenTexts: ['P sabit', 'n sabit', 'V ∝ T', 'V₁/T₁ = V₂/T₂'],
      narrationScript: joinSegments(s10Segs),
      narrationSegments: s10Segs,
    },
    // SAHNE 11
    {
      id: 'charles-graph',
      order: 10,
      title: 'Charles Yasasının Grafiği',
      subtitle: 'Orijinden geçen doğrusal V–T(K) grafiği',
      learningObjective: 'Hacim ve Kelvin sıcaklığı arasındaki doğru orantıyı grafikle göstermek.',
      curriculumOutcome: OUTCOME_2,
      phase: 'konu-anlatimi',
      durationSec: 19,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0D9488',
      backgroundGradient: CHEM_BG,
      visualDescription: 'V-T(K) koordinat düzleminde orijinden başlayıp yükselen doğrusal grafik ve hareketli veri noktası.',
      visualElements: [
        { id: 'vt-graph', label: 'V-T(K) grafiği', role: 'diagram' },
      ],
      animations: [
        { id: 's11-draw', target: 'vt-graph', type: 'draw', startRatio: 0.1, endRatio: 0.85, description: 'Doğrusal grafik çizilir.' },
      ],
      onScreenTexts: ['V ∝ T', 'Hacim', 'Sıcaklık (K)', 'Doğru orantı'],
      narrationScript: joinSegments(s11Segs),
      narrationSegments: s11Segs,
    },
    // SAHNE 12
    {
      id: 'gay-lussac-law',
      order: 11,
      title: 'Gay-Lussac Yasası',
      subtitle: 'Sabit hacimde basınç ve sıcaklık ilişkisi',
      learningObjective: 'Sabit hacim ve madde miktarında basıncın mutlak sıcaklıkla doğru orantılı olduğunu açıklamak.',
      curriculumOutcome: OUTCOME_2,
      phase: 'kavram-ogretimi',
      durationSec: 22,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#EA580C',
      backgroundGradient: CHEM_BG,
      visualDescription: 'Rijit sabit hacimli kap ısıtıldıkça tanecikler hızlanır ve basınç göstergesi yükselir.',
      visualElements: [
        { id: 'rigid-vessel', label: 'Sabit hacimli rijit kap', role: 'hero' },
      ],
      animations: [
        { id: 's12-heat', target: 'rigid-vessel', type: 'transform', startRatio: 0.15, endRatio: 0.85, description: 'Isıtma ile tanecikler hızlanır ve basınç artar.' },
      ],
      onScreenTexts: ['V sabit', 'n sabit', 'P ∝ T', 'P₁/T₁ = P₂/T₂'],
      narrationScript: joinSegments(s12Segs),
      narrationSegments: s12Segs,
    },
    // SAHNE 13
    {
      id: 'avogadro-law',
      order: 12,
      title: 'Avogadro Yasası',
      subtitle: 'Sabit T ve P altında hacim ve mol sayısı',
      learningObjective: 'Sabit sıcaklık ve basınçta hacmin mol sayısıyla doğru orantılı olduğunu açıklamak.',
      curriculumOutcome: OUTCOME_2,
      phase: 'kavram-ogretimi',
      durationSec: 21,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#7C3AED',
      backgroundGradient: CHEM_BG,
      visualDescription: 'Esnek pistonlu kaba yeni gaz tanecikleri eklendikçe piston yükselir ve hacim artar.',
      visualElements: [
        { id: 'avogadro-piston', label: 'Pistonlu mol kabı', role: 'hero' },
        { id: 'vn-graph', label: 'V-n grafiği', role: 'diagram' },
      ],
      animations: [
        { id: 's13-add', target: 'avogadro-piston', type: 'move', startRatio: 0.2, endRatio: 0.85, description: 'Tanecikler eklenir ve piston yükselir.' },
      ],
      onScreenTexts: ['T sabit', 'P sabit', 'V ∝ n', 'V₁/n₁ = V₂/n₂'],
      narrationScript: joinSegments(s13Segs),
      narrationSegments: s13Segs,
    },
    // SAHNE 14
    {
      id: 'gas-laws-comparison',
      order: 13,
      title: 'Dört Gaz Yasasının Karşılaştırılması',
      subtitle: 'Değişenler ve sabit kalanlar',
      learningObjective: 'Dört temel gaz yasasının hangi değişkenler arasında ilişki kurduğunu ayırt etmek.',
      curriculumOutcome: OUTCOME_2,
      phase: 'karsilastirma',
      durationSec: 27,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#1D4ED8',
      backgroundGradient: CHEM_BG,
      visualDescription: 'Dört yasa (Boyle, Charles, Gay-Lussac, Avogadro) sırayla canlı mikro simülasyonlarıyla açılır.',
      visualElements: [
        { id: 'laws-grid', label: '4 gaz yasası karşılaştırma paneli', role: 'comparison' },
      ],
      animations: [
        { id: 's14-seq', target: 'laws-grid', type: 'reveal', startRatio: 0.1, endRatio: 0.95, description: 'Dört yasa sırayla simüle edilir.' },
      ],
      onScreenTexts: ['Boyle: P ∝ 1/V', 'Charles: V ∝ T', 'Gay-Lussac: P ∝ T', 'Avogadro: V ∝ n'],
      narrationScript: joinSegments(s14Segs),
      narrationSegments: s14Segs,
    },
    // SAHNE 15
    {
      id: 'ideal-gas-derivation',
      order: 14,
      title: 'Gaz Yasalarının Birleşmesi',
      subtitle: 'Ortak modele giden yol: P · V = n · R · T',
      learningObjective: 'Boyle, Charles ve Avogadro yasalarının birleştirilmesiyle ideal gaz eşitliğinin elde edildiğini kavramak.',
      curriculumOutcome: OUTCOME_2,
      phase: 'kavram-ogretimi',
      durationSec: 23,
      transition: 'zoom-through',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0F172A',
      backgroundGradient: CHEM_BG,
      visualDescription: 'Boyle, Charles ve Avogadro bağıntıları sırayla belirip birleşerek P·V = n·R·T eşitliğini oluşturur.',
      visualElements: [
        { id: 'derivation-flow', label: 'Formül birleştirme akışı', role: 'diagram' },
      ],
      animations: [
        { id: 's15-merge', target: 'derivation-flow', type: 'transform', startRatio: 0.15, endRatio: 0.9, description: 'Üç ilişki tek denklemde birleşir.' },
      ],
      onScreenTexts: ['Boyle', 'Charles', 'Avogadro', 'P · V = n · R · T'],
      narrationScript: joinSegments(s15Segs),
      narrationSegments: s15Segs,
    },
    // SAHNE 16
    {
      id: 'ideal-gas-model',
      order: 15,
      title: 'İdeal Gaz Modelinin Anlamı',
      subtitle: 'Kuramsal ideal gaz ile gerçek gaz arasındaki farklar',
      learningObjective: 'İdeal gaz ile gerçek gaz arasındaki temel varsayım farklarını anlamak.',
      curriculumOutcome: OUTCOME_2,
      phase: 'kavram-ayrimi',
      durationSec: 25,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: CHEM_BG,
      visualDescription: 'İdeal gaz (noktasal, etkileşimsiz) ve gerçek gaz (sonlu hacimli, zayıf etkileşimli) kaplarının karşılaştırması.',
      visualElements: [
        { id: 'ideal-vessel', label: 'İdeal gaz modeli', role: 'comparison' },
        { id: 'real-vessel', label: 'Gerçek gaz modeli', role: 'comparison' },
      ],
      animations: [
        { id: 's16-comp', target: 'real-vessel', type: 'compare', startRatio: 0.15, endRatio: 0.9, description: 'Tanecik boyutu ve etkileşim farkı gösterilir.' },
      ],
      onScreenTexts: ['İdeal gaz', 'İhmal edilen tanecik hacmi', 'İhmal edilen etkileşimler', 'Gerçek gaz', 'Sonlu tanecik hacmi'],
      narrationScript: joinSegments(s16Segs),
      narrationSegments: s16Segs,
    },
    // SAHNE 17
    {
      id: 'ideal-gas-equation',
      order: 16,
      title: 'İdeal Gaz Denklemi ve Değişkenleri',
      subtitle: 'Semboller ve fiziksel birimler',
      learningObjective: 'P·V = n·R·T eşitliğini ve sembollerin anlamlarını öğrenmek.',
      curriculumOutcome: OUTCOME_2,
      phase: 'konu-anlatimi',
      durationSec: 24,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#1E293B',
      backgroundGradient: CHEM_BG,
      visualDescription: 'Büyük P·V = n·R·T denklemi üzerinde her sembol sırayla vurgulanır ve ölçüm karşılığı açılır.',
      visualElements: [
        { id: 'pv-nrt-hero', label: 'P·V = n·R·T denklemi', role: 'hero' },
        { id: 'symbol-cards', label: 'Değişken kartları', role: 'supporting' },
      ],
      animations: [
        { id: 's17-highlight', target: 'pv-nrt-hero', type: 'highlight', startRatio: 0.1, endRatio: 0.95, description: 'P, V, n, T, R sırayla vurgulanır.' },
      ],
      onScreenTexts: ['P · V = n · R · T', 'P: Basınç (atm)', 'V: Hacim (L)', 'n: Mol', 'T: Sıcaklık (K)', 'R: İdeal gaz sabiti'],
      narrationScript: joinSegments(s17Segs),
      narrationSegments: s17Segs,
    },
    // SAHNE 18
    {
      id: 'diffusion-definition',
      order: 17,
      title: 'Difüzyon Nedir?',
      subtitle: 'Gazların kendiliğinden yayılması ve homojen karışması',
      learningObjective: 'Difüzyonu gaz taneciklerinin kendiliğinden yayılması olarak açıklamak.',
      curriculumOutcome: OUTCOME_3,
      phase: 'kavram-ogretimi',
      durationSec: 23,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#F97316',
      backgroundGradient: CHEM_BG,
      visualDescription: 'Gerçek parfüm şişesi fotoğrafı yanında püskürtülen taneciklerin hava tanecikleri arasına yayılıp homojenleşmesi.',
      visualElements: [
        { id: 'perfume-photo', label: 'Parfüm şişesi', role: 'supporting' },
        { id: 'diffusion-sim', label: 'Oda içi difüzyon simülasyonu', role: 'hero' },
      ],
      animations: [
        { id: 's18-spread', target: 'diffusion-sim', type: 'travel', startRatio: 0.15, endRatio: 0.9, description: 'Parfüm tanecikleri odanın tamamına yayılır.' },
      ],
      onScreenTexts: ['Yoğun bölge', 'Kendiliğinden yayılma', 'Homojen karışım', 'DİFÜZYON'],
      narrationScript: joinSegments(s18Segs),
      narrationSegments: s18Segs,
    },
    // SAHNE 19
    {
      id: 'effusion-definition',
      order: 18,
      title: 'Efüzyon Nedir?',
      subtitle: 'Basınçlı gazın küçük bir delikten dış ortama çıkışı',
      learningObjective: 'Efüzyonun küçük bir delikten gaz çıkışı olduğunu açıklamak.',
      curriculumOutcome: OUTCOME_3,
      phase: 'kavram-ogretimi',
      durationSec: 24,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0D9488',
      backgroundGradient: CHEM_BG,
      visualDescription: 'Basınçlı kaptaki gaz taneciklerinin duvar üzerindeki mikro delikten dış ortama kaçışı.',
      visualElements: [
        { id: 'effusion-vessel', label: 'Küçük delikli basınçlı kap', role: 'hero' },
      ],
      animations: [
        { id: 's19-escape', target: 'effusion-vessel', type: 'travel', startRatio: 0.2, endRatio: 0.9, description: 'Tanecikler küçük delikten dışarı çıkar.' },
      ],
      onScreenTexts: ['Küçük delik', 'Basınçlı gaz', 'Dış ortama kaçış', 'EFÜZYON'],
      narrationScript: joinSegments(s19Segs),
      narrationSegments: s19Segs,
    },
    // SAHNE 20
    {
      id: 'diffusion-effusion-comparison',
      order: 19,
      title: 'Difüzyon ve Efüzyon Arasındaki Fark',
      subtitle: 'İki yayılma sürecinin yan yana karşılaştırılması',
      learningObjective: 'İki yayılma türünü fiziksel süreçleri açısından karşılaştırmak.',
      curriculumOutcome: OUTCOME_3,
      phase: 'karsilastirma',
      durationSec: 21,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0D9488',
      backgroundGradient: CHEM_BG,
      visualDescription: 'Sol tarafta gazların birbiri içinde yayılması (difüzyon), sağ tarafta küçük delikten çıkış (efüzyon).',
      visualElements: [
        { id: 'diff-panel', label: 'Difüzyon paneli', role: 'comparison' },
        { id: 'eff-panel', label: 'Efüzyon paneli', role: 'comparison' },
      ],
      animations: [
        { id: 's20-comp', target: 'eff-panel', type: 'compare', startRatio: 0.2, endRatio: 0.9, description: 'İki süreç yan yana çalışır.' },
      ],
      onScreenTexts: ['Difüzyon: Gazların karışması', 'Efüzyon: Küçük delikten çıkış', 'Farklı fiziksel süreçler'],
      narrationScript: joinSegments(s20Segs),
      narrationSegments: s20Segs,
    },
    // SAHNE 21
    {
      id: 'graham-law',
      order: 20,
      title: 'Graham Yasası',
      subtitle: 'Yayılma hızı ve mol kütlesi ilişkisi',
      learningObjective: 'Gazların yayılma hızlarının mol kütlesinin kareköküyle ters orantılı olduğunu kavramak.',
      curriculumOutcome: OUTCOME_3,
      phase: 'kavram-ogretimi',
      durationSec: 24,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#7C3AED',
      backgroundGradient: CHEM_BG,
      visualDescription: 'Hafif ve ağır gazların aynı sıcaklıkta yayılma yarışı ve v₁/v₂ = √(M₂/M₁) bağıntısı.',
      visualElements: [
        { id: 'graham-race', label: 'Hafif vs ağır gaz yarışı', role: 'hero' },
        { id: 'graham-formula', label: 'Graham formülü', role: 'diagram' },
      ],
      animations: [
        { id: 's21-race', target: 'graham-race', type: 'travel', startRatio: 0.2, endRatio: 0.9, description: 'Hafif gaz daha hızlı ilerler.' },
      ],
      onScreenTexts: ['Hafif gaz → Daha hızlı', 'Ağır gaz → Daha yavaş', 'v₁/v₂ = √(M₂/M₁)', 'v ∝ 1/√M'],
      narrationScript: joinSegments(s21Segs),
      narrationSegments: s21Segs,
    },
    // SAHNE 22
    {
      id: 'temperature-diffusion-speed',
      order: 21,
      title: 'Sıcaklığın Difüzyon Hızına Etkisi',
      subtitle: 'Yüksek sıcaklıkta daha hızlı yayılma',
      learningObjective: 'Sıcaklık artışının tanecik hareketini ve difüzyon hızını artırdığını açıklamak.',
      curriculumOutcome: OUTCOME_3,
      phase: 'karsilastirma',
      durationSec: 17,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#EA580C',
      backgroundGradient: CHEM_BG,
      visualDescription: 'Düşük ve yüksek sıcaklıktaki iki özdeş kapta tanecik hız vektörleri ve yayılma hızının karşılaştırması.',
      visualElements: [
        { id: 'cold-diff', label: 'Düşük sıcaklık kabı', role: 'comparison' },
        { id: 'hot-diff', label: 'Yüksek sıcaklık kabı', role: 'comparison' },
      ],
      animations: [
        { id: 's22-heat', target: 'hot-diff', type: 'compare', startRatio: 0.15, endRatio: 0.9, description: 'Sıcaklık arttıkça difüzyon hızı artar.' },
      ],
      onScreenTexts: ['Sıcaklık ↑', 'Ortalama kinetik enerji ↑', 'Tanecik hızı ↑', 'Difüzyon hızı ↑'],
      narrationScript: joinSegments(s22Segs),
      narrationSegments: s22Segs,
    },
    // SAHNE 23
    {
      id: 'uranium-isotope-diffusion',
      order: 22,
      title: 'Graham Yasasının Teknolojik Uygulaması',
      subtitle: 'Gözenekli engelden izotop ayrıştırma modeli',
      learningObjective: 'Graham ilkesinin uranyum izotoplarının gaz hâlindeki bileşiklerinin ayrılmasında nasıl kullanıldığını tanımak.',
      curriculumOutcome: OUTCOME_3,
      phase: 'derinlestirme',
      durationSec: 27,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: CHEM_BG,
      visualDescription: 'Gerçek gözenekli membran SEM fotoğrafı yanında 235UF₆ ve 236UF₆ moleküllerinin gözenekli engelden farklı geçiş hızları.',
      visualElements: [
        { id: 'membrane-photo', label: 'Gözenekli membran SEM görüntüsü', role: 'supporting' },
        { id: 'isotope-sim', label: '235UF₆ / 236UF₆ geçiş simülasyonu', role: 'hero' },
      ],
      animations: [
        { id: 's23-pass', target: 'isotope-sim', type: 'travel', startRatio: 0.2, endRatio: 0.95, description: 'Hafif izotop bileşiği engeli daha hızlı geçer.' },
      ],
      onScreenTexts: ['Uranyum hekzaflorür', '235UF₆', '236UF₆', 'Gözenekli engel', 'Farklı geçiş hızları'],
      narrationScript: joinSegments(s23Segs),
      narrationSegments: s23Segs,
    },
    // SAHNE 24
    {
      id: 'natural-gas-odorant',
      order: 23,
      title: 'Doğal Gazda Metil Merkaptan',
      subtitle: 'Difüzyonun günlük yaşam güvenliğindeki rolü',
      learningObjective: 'Kokusuz doğal gaza sızıntıların fark edilmesi için kokulu bileşik eklenmesini açıklamak.',
      curriculumOutcome: OUTCOME_3,
      phase: 'uygulama',
      durationSec: 23,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#D97706',
      backgroundGradient: CHEM_BG,
      visualDescription: 'Doğal gaz hattından sızan metil merkaptan bileşiğinin difüzyonla yayılması ve gerçek gaz dedektörü fotoğrafı.',
      visualElements: [
        { id: 'leak-sim', label: 'Sızıntı difüzyon simülasyonu', role: 'hero' },
        { id: 'detector-photo', label: 'Gaz dedektörü', role: 'supporting' },
      ],
      animations: [
        { id: 's24-odor', target: 'leak-sim', type: 'travel', startRatio: 0.2, endRatio: 0.9, description: 'Koku dalgaları ve tanecikler ortama yayılır.' },
      ],
      onScreenTexts: ['Doğal gaz: Kokusuz', 'Metil merkaptan', 'Sızıntı uyarısı', 'Difüzyon'],
      narrationScript: joinSegments(s24Segs),
      narrationSegments: s24Segs,
    },
    // SAHNE 25
    {
      id: 'gas-laws-summary',
      order: 24,
      title: 'Konunun Büyük Özeti',
      subtitle: 'Mikroskobik hareketten yasalara bütüncül bakış',
      learningObjective: 'Konunun temel kavramları arasındaki bağlantıyı kurmak.',
      curriculumOutcome: OUTCOME_1,
      phase: 'butuncul-ozet',
      durationSec: 26,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0F172A',
      backgroundGradient: CHEM_BG,
      visualDescription: 'Kinetik teoriden dört gaz yasasına, ideal gaz denklemine, difüzyon/efüzyon ve Graham yasasına uzanan sentez.',
      visualElements: [
        { id: 'summary-hub', label: 'Bütünleşik kavram haritası', role: 'diagram' },
      ],
      animations: [
        { id: 's25-seq', target: 'summary-hub', type: 'reveal', startRatio: 0.1, endRatio: 0.95, description: 'Kavramlar seslendirme sırasıyla açılır.' },
      ],
      onScreenTexts: ['Kinetik Moleküler Teori', 'Dört Gaz Yasası', 'P · V = n · R · T', 'Difüzyon', 'Efüzyon', 'Graham Yasası'],
      narrationScript: joinSegments(s25Segs),
      narrationSegments: s25Segs,
    },
    // SAHNE 26
    {
      id: 'quiz-boyle',
      order: 25,
      title: 'Çözümlü Kontrol Sorusu: Boyle Yasası',
      subtitle: 'Sayısal problem uygulaması',
      learningObjective: 'Boyle Yasası’nı sayısal bir problemde uygulamak.',
      curriculumOutcome: OUTCOME_2,
      phase: 'degerlendirme',
      durationSec: 26,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#1D4ED8',
      backgroundGradient: CHEM_BG,
      visualDescription: 'Soru, düşünme sayacı, yarıya inen piston simülasyonu ve adım adım P₁V₁ = P₂V₂ çözümü.',
      visualElements: [
        { id: 'quiz-boyle-sim', label: 'Şırınga/piston simülasyonu', role: 'hero' },
        { id: 'quiz-boyle-steps', label: 'Adım adım çözüm', role: 'diagram' },
      ],
      animations: [
        { id: 's26-solve', target: 'quiz-boyle-steps', type: 'reveal', startRatio: 0.5, endRatio: 0.95, description: 'Düşünme süresi sonrası çözüm adımları açılır.' },
      ],
      onScreenTexts: ['P₁ = 2 atm', 'V₁ = 4 L', 'V₂ = 2 L', 'P₁V₁ = P₂V₂', 'P₂ = 4 atm'],
      narrationScript: joinSegments(s26Segs),
      narrationSegments: s26Segs,
    },
    // SAHNE 27
    {
      id: 'quiz-charles',
      order: 26,
      title: 'Çözümlü Kontrol Sorusu: Charles Yasası',
      subtitle: 'Kelvin sıcaklığı ile hacim hesabı',
      learningObjective: 'Charles Yasası’nı Kelvin sıcaklığı kullanarak uygulamak.',
      curriculumOutcome: OUTCOME_2,
      phase: 'degerlendirme',
      durationSec: 24,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0D9488',
      backgroundGradient: CHEM_BG,
      visualDescription: '300 K → 600 K sıcaklık artışında 2 L → 4 L genleşen kap simülasyonu ve adım adım V₁/T₁ = V₂/T₂ çözümü.',
      visualElements: [
        { id: 'quiz-charles-sim', label: 'Genleşen kap simülasyonu', role: 'hero' },
        { id: 'quiz-charles-steps', label: 'Çözüm adımları', role: 'diagram' },
      ],
      animations: [
        { id: 's27-solve', target: 'quiz-charles-steps', type: 'reveal', startRatio: 0.5, endRatio: 0.95, description: 'Düşünme süresi sonrası çözüm açılır.' },
      ],
      onScreenTexts: ['T₁ = 300 K', 'V₁ = 2 L', 'T₂ = 600 K', 'V₁/T₁ = V₂/T₂', 'V₂ = 4 L'],
      narrationScript: joinSegments(s27Segs),
      narrationSegments: s27Segs,
    },
    // SAHNE 28
    {
      id: 'quiz-graham',
      order: 27,
      title: 'Çözümlü Kontrol Sorusu: Graham Yasası',
      subtitle: 'Mol kütlesi ve yayılma hızı karşılaştırması',
      learningObjective: 'Graham yasasının mol kütlesi ve yayılma hızı arasındaki ilişkiyi yorumlamak.',
      curriculumOutcome: OUTCOME_3,
      phase: 'degerlendirme',
      durationSec: 25,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#7C3AED',
      backgroundGradient: CHEM_BG,
      visualDescription: 'M₁ = 4M₂ kütle oranına sahip iki gazın hız karşılaştırması ve 2 kat hız farkı sonucu.',
      visualElements: [
        { id: 'quiz-graham-sim', label: 'Hız karşılaştırma düzeneği', role: 'hero' },
      ],
      animations: [
        { id: 's28-solve', target: 'quiz-graham-sim', type: 'compare', startRatio: 0.5, endRatio: 0.95, description: 'Hafif gaz 2 kat hızlı ilerler.' },
      ],
      onScreenTexts: ['M₁ = 4M₂', 'v ∝ 1/√M', 'Ağır gaz: Daha yavaş', 'Hafif gaz: 2 kat hızlı'],
      narrationScript: joinSegments(s28Segs),
      narrationSegments: s28Segs,
    },
    // SAHNE 29
    {
      id: 'gas-safety-thinking',
      order: 28,
      title: 'Kapanış Etkinliği: Gaz Güvenliği ve Bilimsel Düşünme',
      subtitle: 'Teorik bilginin gerçek yaşam problemine uygulanması',
      learningObjective: 'Kinetik moleküler teori ve difüzyon bilgisini yeni bir güvenlik problemine uygulamak.',
      curriculumOutcome: OUTCOME_3,
      phase: 'kapanis',
      durationSec: 32,
      transition: 'fade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0D9488',
      backgroundGradient: CHEM_BG,
      visualDescription: 'Kokusuz gaz senaryosundan gaz algılayıcı sensörlerin bilimsel çalışma ilkesine uzanan kapanış etkinliği.',
      visualElements: [
        { id: 'safety-sim', label: 'İç mekân gaz sensörü simülasyonu', role: 'hero' },
        { id: 'detector-card', label: 'Gerçek gaz dedektörü', role: 'supporting' },
      ],
      animations: [
        { id: 's29-sensor', target: 'safety-sim', type: 'scan', startRatio: 0.5, endRatio: 0.95, description: 'Sensör yayılan tanecikleri algılayıp uyarı verir.' },
      ],
      onScreenTexts: ['Gaz güvenliği', 'Gaz sensörleri', 'Sürekli tanecik hareketi', 'Difüzyon', 'Bilimsel düşünme'],
      narrationScript: joinSegments(s29Segs),
      narrationSegments: s29Segs,
    },
  ],
};
