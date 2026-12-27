import type { PreviewLessonProject, PreviewNarrationSegment } from '../types';

const CHEM_BG = 'linear-gradient(135deg, #F4F6FA 0%, #EDF1F7 55%, #E4ECF5 100%)';
const BADGE_LABEL = '11. Sınıf • Kimya • 14. Hafta';

const OUTCOME_1 = 'KİM.11.2.1 — Tersinir tepkimeleri ve kimyasal dengenin dinamik doğasını açıklayabilme.';
const OUTCOME_2 = 'KİM.11.2.2 — Derişimler türünden denge sabitini (Kc) ve homojen-heterojen dengeyi yazabilme.';
const OUTCOME_3 = 'KİM.11.2.3 — Tepkime oranı (Qc) ile Kc karşılaştırması yaparak tepkime yönünü tahmin edebilme.';
const OUTCOME_4 = 'KİM.11.2.4 — Le Chatelier ilkesini kullanarak derişim, hacim, basınç ve sıcaklık etkilerini yorumlayabilme.';
const OUTCOME_5 = 'KİM.11.2.5 — Katalizörün dengeye ulaşma süresi ve denge sabiti üzerindeki etkisini değerlendirebilme.';

function joinSegments(segments: PreviewNarrationSegment[]): string {
  return segments.map((s) => s.text).join(' ');
}

function estimateDuration(segments: PreviewNarrationSegment[]): number {
  const chars = segments.reduce((acc, s) => acc + s.text.length, 0);
  const pauses = segments.reduce((acc, s) => acc + (s.pauseAfterSec ?? 0), 0);
  return Math.max(16, Math.round(chars / 13.2 + pauses + 2));
}

// BÖLÜM A – TERSİNİR TEPKİMELER VE DENGE KAVRAMI
const s01Segs: PreviewNarrationSegment[] = [
  { text: 'Bir deney tüpünde iki maddeyi bir araya getirdiğimizi düşünelim.' },
  { text: 'Zaman geçtikçe yeni maddeler oluşuyor.' },
  { text: 'Peki ya oluşan bu maddeler, yeniden başlangıçtaki maddelere dönüşmeye başlarsa?', pauseAfterSec: 1.0 },
  { text: 'Bir süre sonra sistemde hiçbir değişiklik görmediğimizi düşünelim.' },
  { text: 'Acaba tepkime gerçekten durmuş mudur, yoksa gözlerimizin göremediği bir hareket devam mı ediyordur?' },
  { text: 'İşte bugün kimyasal dengenin bu ilginç dünyasını keşfedeceğiz.' },
];

const s02Segs: PreviewNarrationSegment[] = [
  { text: 'Normalde bir kimyasal tepkimede başlangıç maddeleri ürünlere dönüşür.' },
  { text: 'Ancak bazı tepkimelerde olay yalnızca bu yönde ilerlemez.' },
  { text: 'Oluşan ürünler de yeniden başlangıç maddelerine dönüşebilir.' },
  { text: 'İşte hem ileri hem geri yönde gerçekleşebilen bu tepkimelere tersinir tepkime denir.' },
  { text: 'Kimyasal denge kurabilmek için tepkimenin tersinir olması gerekir.' },
];

const s03Segs: PreviewNarrationSegment[] = [
  { text: 'Şimdi iki farklı tepkimeyi karşılaştıralım.' },
  { text: 'Metanın yanması, bu ders kapsamında tersinmez tepkimeye örnektir.' },
  { text: 'Tepkime tek yönde ilerler.' },
  { text: 'Buna karşılık kükürt dioksit, oksijenle tepkimeye girerek kükürt trioksit oluşturabilir.' },
  { text: 'Bu süreç tersinir olarak gerçekleşebilir.' },
  { text: 'Aralarındaki temel fark, ürünlerin yeniden başlangıç maddelerine dönüşebilmesidir.' },
  { text: 'Tersinmez tepkimelerde denge kurulamazken tersinir tepkimelerde uygun koşullarda dinamik denge oluşabilir.' },
];

const s04Segs: PreviewNarrationSegment[] = [
  { text: 'Denge yalnızca kimyasal tepkimelerde görülmez.' },
  { text: 'Maddelerin kimyasal yapısı değişmeden fiziksel hâlleri arasında da denge kurulabilir.' },
  { text: 'Örneğin kapalı bir kapta bulunan sıvı, buharlaşarak gaz hâline geçerken buharın bir kısmı da yeniden sıvıya dönüşür.' },
  { text: 'Sıcaklık sabit tutulduğunda bu iki dönüşümün hızları eşitlenebilir.' },
  { text: 'Buna fiziksel denge denir.' },
];

const s05Segs: PreviewNarrationSegment[] = [
  { text: 'Şimdi kimyasal dengeyi tanımlayalım.' },
  { text: 'Tersinir bir tepkimede başlangıç maddeleri ürünlere dönüşürken ürünler de yeniden başlangıç maddelerine dönüşür.' },
  { text: 'İleri tepkime hızı ile geri tepkime hızı birbirine eşitlendiğinde kimyasal denge oluşur.' },
  { text: 'Bu sırada sistem kapalıdır, sıcaklık sabittir ve maddelerin derişimleri zamanla değişmeden kalır.' },
];

const s06Segs: PreviewNarrationSegment[] = [
  { text: 'Kimyasal dengede çok önemli bir ayrıntı vardır.' },
  { text: 'Dengeye ulaşan sistemde tepkime durmaz.' },
  { text: 'Dışarıdan baktığımızda maddelerin miktarları değişmiyor gibi görünür.' },
  { text: 'Bu makroskopik düzeydeki durumdur.' },
  { text: 'Ancak mikroskopik düzeyde moleküller hâlâ çarpışır, bağlar kopar ve yeni bağlar oluşur.' },
  { text: 'İleri ve geri tepkimeler eşit hızda devam eder.' },
  { text: 'Bu nedenle kimyasal dengeye dinamik denge denir.' },
];

const s07Segs: PreviewNarrationSegment[] = [
  { text: 'Bir kimyasal tepkimenin gerçekleşmesi için taneciklerin uygun şekilde çarpışması gerekir.' },
  { text: 'Tepkimenin başlangıcında tepken tanecikleri daha fazla olduğundan ileri tepkime hızı genellikle yüksektir.' },
  { text: 'Ürünler oluştukça geri tepkime de hızlanır.' },
  { text: 'Zamanla iki yönün hızları eşitlenir.' },
  { text: 'Taneciklerin dönüşümü devam etse de birim zamanda ileri ve geri yönde gerçekleşen olayların sayısı eşit olur.' },
];

// BÖLÜM B – DENGE SABİTİ VE DENGE BAĞINTILARI
const s08Segs: PreviewNarrationSegment[] = [
  { text: 'Kimyasal denge tepkimelerinde maddelerin fiziksel hâlleri de önemlidir.' },
  { text: 'Tepkimedeki bütün maddeler aynı fiziksel fazdaysa buna homojen denge denir.' },
  { text: 'Örneğin bütün maddelerin gaz hâlinde olduğu bir tepkime homojen denge oluşturabilir.' },
  { text: 'Eğer maddelerden en az biri farklı bir fiziksel fazdaysa heterojen denge söz konusudur.' },
  { text: 'Katı ve gaz maddelerin birlikte bulunduğu bir tepkime buna örnektir.' },
];

const s09Segs: PreviewNarrationSegment[] = [
  { text: 'Kimyasal dengeye ulaşan bir tepkimede maddelerin derişimleri sabitlenir.' },
  { text: 'Bu denge derişimlerini kullanarak özel bir matematiksel oran hesaplayabiliriz.' },
  { text: 'Ürünlerin denge derişimlerinin çarpımını, tepkenlerin denge derişimlerinin çarpımına böleriz.' },
  { text: 'Elde ettiğimiz bu değere derişimler türünden denge sabiti, yani Kc denir.' },
];

const s10Segs: PreviewNarrationSegment[] = [
  { text: 'Şimdi denge bağıntısını doğru yazmanın önemli bir kuralını öğrenelim.' },
  { text: 'Genel bir tepkimede tepkenlerin ve ürünlerin önündeki katsayılar, derişim ifadelerinin üzerine üs olarak yazılır.' },
  { text: 'Örneğin iki A maddesi ile bir B maddesi birleşerek iki C maddesini oluşturuyorsa, Kc bağıntısında A ve C derişimleri ikinci kuvvete yükseltilir.' },
  { text: "B'nin katsayısı bir olduğu için üssü de bir olur." },
];

const s11Segs: PreviewNarrationSegment[] = [
  { text: 'Denge bağıntısını yazarken her maddeyi kullanmayız.' },
  { text: 'Gaz hâlindeki maddeler ve sulu çözeltide bulunan maddeler bağıntıya alınır.' },
  { text: 'Saf katılar ve saf sıvılar ise bağıntıda yer almaz.' },
  { text: 'Çünkü belirli sıcaklık ve basınç koşullarında saf katı ve saf sıvıların derişimleri sabit kabul edilir.' },
  { text: 'Bu nedenle denge bağıntısına dahil edilmezler.' },
];

const s12Segs: PreviewNarrationSegment[] = [
  { text: 'Bir sistemin derişimini değiştirdik veya kabın hacmini artırdık.' },
  { text: 'Peki Kc değeri de değişir mi?', pauseAfterSec: 2.2 },
  { text: 'Hayır. Bu değişiklikler denge konumunu etkileyebilir ancak Kc değerinin sayısal büyüklüğünü değiştirmez.' },
  { text: 'Kc değerini değiştiren tek faktör sıcaklıktır.' },
  { text: 'Bu nedenle denge sabitini değerlendirirken sıcaklık bilgisini mutlaka dikkate almalıyız.' },
];

// BÖLÜM C – TEPKİME ORANI VE DENGE TAHMİNİ
const s13Segs: PreviewNarrationSegment[] = [
  { text: 'Bir kimyasal sistemin dengeye ulaşıp ulaşmadığını anlamak için yalnızca başlangıçtaki veya son durumdaki derişimlere bakmayız.' },
  { text: 'Sistemin herhangi bir anındaki derişim değerlerini kullanabiliriz.' },
  { text: 'Kc ile aynı matematiksel biçimde hesaplanan ancak o andaki derişimleri kullanan bu orana tepkime oranı, yani Qc denir.' },
  { text: 'Qc değerini Kc ile karşılaştırarak sistemin durumunu belirleyebiliriz.' },
];

const s14Segs: PreviewNarrationSegment[] = [
  { text: 'Hesapladığımız Qc değeri, bilinen Kc değerine eşitse sistem dengededir.' },
  { text: 'Çünkü o andaki derişimler denge koşulunu sağlamaktadır.' },
  { text: 'Bu durumda ileri ve geri tepkime hızları eşittir.' },
  { text: 'Sistem dinamik olarak çalışmaya devam eder ancak maddelerin derişimleri değişmez.' },
];

const s15Segs: PreviewNarrationSegment[] = [
  { text: "Şimdi Qc değerinin Kc'den küçük olduğunu düşünelim." },
  { text: 'Bu durumda sistem henüz dengede değildir.' },
  { text: "Qc değerinin büyüyerek Kc'ye ulaşması gerekir." },
  { text: 'Bunun için ürün derişimlerinin artması ve tepken derişimlerinin azalması yönünde bir değişim gerçekleşir.' },
  { text: 'Yani tepkime ürünler yönüne ilerler.' },
];

const s16Segs: PreviewNarrationSegment[] = [
  { text: "Bu kez Qc değerinin Kc'den büyük olduğunu düşünelim." },
  { text: 'Sistemde ürünlerin göreceli miktarı denge durumuna göre fazladır.' },
  { text: "Qc değerinin küçülerek Kc'ye ulaşması gerekir." },
  { text: 'Bunun için ürünler tüketilir ve tepkenler yeniden oluşur.' },
  { text: 'Dolayısıyla sistem tepkenler yönüne ilerler.' },
];

// BÖLÜM D – LE CHATELIER İLKESİ VE DENGEYE ETKİ EDEN FAKTÖRLER
const s17Segs: PreviewNarrationSegment[] = [
  { text: 'Dengedeki bir sisteme dışarıdan müdahale edildiğini düşünelim.' },
  { text: 'Örneğin kaba yeni bir madde ekledik veya sıcaklığı değiştirdik.' },
  { text: 'Sistem bu değişikliğin etkisini azaltacak yönde tepki verir.' },
  { text: 'Bu davranış Le Chatelier ilkesi olarak adlandırılır.' },
  { text: 'Başka bir ifadeyle denge, yapılan dış etkiye karşı sistemi yeniden dengeye ulaştıracak yönde kayar.' },
];

const s18Segs: PreviewNarrationSegment[] = [
  { text: 'Dengedeki bir sisteme tepkenlerden birini eklediğimizi düşünelim.' },
  { text: 'Bu maddenin derişimi artar.' },
  { text: 'Sistem, eklenen maddenin etkisini azaltmak için onu tüketen yöne doğru ilerler. Yani ürünler oluşur.' },
  { text: 'Eğer sistemden bir madde çekersek bu kez eksilen maddeyi yeniden oluşturacak yönde denge kayar.' },
  { text: 'Unutmayalım, sıcaklık sabitse bu değişimler Kc değerini değiştirmez.' },
];

const s19Segs: PreviewNarrationSegment[] = [
  { text: 'Gazların bulunduğu bir denge kabını düşünelim.' },
  { text: 'Kabın hacmini artırdığımızda gaz tanecikleri daha geniş bir alana yayılır.' },
  { text: 'Birim hacimdeki tanecik sayısı ve toplam basınç azalır.' },
  { text: 'Sistem bu etkiyi azaltmak için gaz katsayıları toplamı fazla olan tarafa kayar.' },
  { text: 'Hacmi küçülttüğümüzde ise gazlar daha dar alana sıkışır ve basınç artar.' },
  { text: 'Bu kez sistem gaz katsayıları toplamı az olan tarafa ilerler.' },
  { text: 'İki taraftaki gaz katsayıları toplamı eşitse hacim değişimi denge konumunu etkilemez.' },
];

const s20Segs: PreviewNarrationSegment[] = [
  { text: 'Basınç ve hacim değişimleri gazların bulunduğu denge sistemlerinde birbiriyle ilişkilidir.' },
  { text: 'Sabit sıcaklıkta hacim küçüldüğünde basınç artar.' },
  { text: 'Sistem bu artışı azaltmak için gaz katsayıları toplamı daha az olan tarafa yönelir.' },
  { text: 'Hacim büyüdüğünde basınç azalır ve bu kez gaz katsayıları toplamı daha fazla olan taraf tercih edilir.' },
  { text: 'Eğer iki taraftaki gaz katsayıları toplamı eşitse bu değişim denge konumunu etkilemez.' },
];

const s21Segs: PreviewNarrationSegment[] = [
  { text: 'Sıcaklık değişimi diğer denge etkilerinden farklıdır.' },
  { text: 'Çünkü sıcaklık değiştiğinde sistem yalnızca denge konumunu değiştirmez, Kc değerini de değiştirir.' },
  { text: 'Sıcaklık artırıldığında sistem verilen ısıyı azaltmak için ısı alan, yani endotermik yöne ilerler.' },
  { text: 'Sıcaklık düşürüldüğünde ise sistem ısı veren, yani ekzotermik yöne kayar.' },
];

const s22Segs: PreviewNarrationSegment[] = [
  { text: 'Şimdi sıcaklığın Kc değerine etkisini iki ayrı durumda inceleyelim.' },
  { text: 'Endotermik tepkimelerde ileri yön ısı alır. Sıcaklık artırıldığında bu yönde ilerleme desteklenir ve Kc değeri artar.' },
  { text: 'Ekzotermik tepkimelerde ise ileri yön ısı verir. Sıcaklık artırıldığında denge ters yöne kayar ve Kc değeri azalır.' },
  { text: 'Yani sıcaklık artışının Kc üzerindeki etkisi tepkimenin ısı alışverişine bağlıdır.' },
];

const s23Segs: PreviewNarrationSegment[] = [
  { text: 'Katalizörler kimyasal tepkimelerin daha hızlı gerçekleşmesini sağlar.' },
  { text: 'Ancak önemli bir ayrıntı var: Katalizör yalnızca ileri tepkimeyi hızlandırmaz.' },
  { text: 'Hem ileri hem geri tepkimenin aktivasyon enerjisini aynı miktarda düşürür.' },
  { text: 'Böylece iki yönün hızını eşit oranda artırır.' },
  { text: 'Sistem dengeye daha kısa sürede ulaşır.' },
  { text: 'Fakat denge konumu, denge derişimleri ve Kc değeri değişmez.' },
];

// BÖLÜM E – SENTEZ VE KONTROL
const s24Segs: PreviewNarrationSegment[] = [
  { text: 'Şimdi öğrendiklerimizi birlikte toparlayalım.' },
  { text: 'Derişim değiştiğinde sistem eklenen veya çıkarılan maddeye karşılık verir.' },
  { text: 'Hacim değiştiğinde gaz katsayıları toplamı önem kazanır.' },
  { text: 'Basınç değişimi de gazların bulunduğu sistemlerde hacimle ilişkilidir.' },
  { text: 'Sıcaklık değiştiğinde denge yönüyle birlikte Kc değeri de değişir.' },
  { text: 'Katalizör ise ileri ve geri tepkimeleri hızlandırarak dengeye ulaşma süresini kısaltır ama denge konumunu değiştirmez.' },
];

const s25Segs: PreviewNarrationSegment[] = [
  { text: 'Kimyasal dengeyi anlamak için önce tersinir tepkimeleri tanımalıyız.' },
  { text: 'İleri ve geri tepkime hızları eşitlendiğinde dinamik denge oluşur.' },
  { text: 'Denge anındaki derişimlerle Kc hesaplanır.' },
  { text: 'Herhangi bir andaki derişimlerle ise Qc bulunur ve Kc ile karşılaştırılır.' },
  { text: 'Dengedeki sisteme yapılan dış müdahaleler Le Chatelier ilkesiyle açıklanır.' },
  { text: 'Derişim, hacim ve basınç denge konumunu etkileyebilir.' },
  { text: 'Sıcaklık hem denge konumunu hem Kc değerini değiştirir.' },
  { text: 'Katalizör ise yalnızca dengeye ulaşma süresini kısaltır.' },
];

const s26Segs: PreviewNarrationSegment[] = [
  { text: 'Şimdi öğrendiklerimizi bir soruyla deneyelim.' },
  { text: 'Bir tepkime için denge sabiti Kc eşittir 4, hesaplanan tepkime oranı Qc ise 2 olsun.' },
  { text: 'Sistem dengede midir?', pauseAfterSec: 3.0 },
  { text: 'Önce iki değeri karşılaştıralım. İki, dörtten küçüktür. Yani Qc küçüktür Kc.' },
  { text: 'Bu durumda sistem ürünler yönüne ilerleyerek Qc değerini artırır ve dengeye ulaşır.' },
];

const s27Segs: PreviewNarrationSegment[] = [
  { text: 'Bir kimyasal denge sistemine katalizör eklendiğini düşünelim.' },
  { text: 'Bu durumda denge sabiti Kc artar mı? Birkaç saniye düşünelim.', pauseAfterSec: 3.0 },
  { text: 'Hayır, artmaz. Katalizör hem ileri hem geri tepkimenin aktivasyon enerjisini aynı miktarda düşürür.' },
  { text: 'İki yönün hızını artırır ve sistemin dengeye daha kısa sürede ulaşmasını sağlar.' },
  { text: 'Ancak denge konumu ve Kc değişmez.' },
];

const s28Segs: PreviewNarrationSegment[] = [
  { text: 'Son olarak biraz daha geniş düşünelim.' },
  { text: 'Kapalı bir ekosistemde canlıların sayıları zaman içinde belirli koşullarda dengelenebilir.' },
  { text: 'Kimyasal dengede de ileri ve geri tepkimelerin hızları eşitlenir.' },
  { text: 'İki durumda da sistemin zaman içindeki davranışını anlamak için değişimleri gözlemlememiz gerekir.' },
  { text: 'Peki bu iki denge türünün benzer ve farklı yönleri nelerdir?' },
  { text: 'Kimyasal dengede taneciklerin dönüşümü sürerken ekosistemde canlıların doğum, ölüm ve etkileşim süreçleri devam eder.' },
  { text: 'Bu iki sistemi hangi yönlerden karşılaştırabiliriz?', pauseAfterSec: 6.0 },
];

const scenes = [
  {
    id: 'chemical-equilibrium-hook',
    order: 1,
    title: 'Bir Tepkime Gerçekten Hiç Durmadan Sürebilir mi?',
    subtitle: 'Kimyasal Tepkimelerde İki Yönlü Hareket',
    learningObjective: 'Öğrencide kimyasal dengenin dinamik doğasına ilişkin merak uyandırmak.',
    curriculumOutcome: OUTCOME_1,
    phase: 'merak-uyandirma' as const,
    durationSec: estimateDuration(s01Segs),
    transition: 'fade' as const,
    visualDescription: 'Kapalı şeffaf deney kabında tepken ve ürün moleküllerinin çift yönlü dönüşümü.',
    visualElements: [
      { id: 'vessel', label: 'Kapalı Deney Kabı', role: 'hero' as const },
      { id: 'molecules', label: 'İleri/Geri Moleküller', role: 'process' as const },
    ],
    animations: [
      { id: 'fwd', target: 'molecules', type: 'travel' as const, startRatio: 0.15, endRatio: 0.45, description: 'İleri yönlü dönüşüm' },
      { id: 'rev', target: 'molecules', type: 'transform' as const, startRatio: 0.45, endRatio: 0.85, description: 'Geri yönlü dönüşüm ve yakınlaşma' },
    ],
    onScreenTexts: ['Kimyasal denge', 'İleri yön', 'Geri yön', 'Hareket devam ediyor'],
    narrationScript: joinSegments(s01Segs),
    narrationSegments: s01Segs,
    accentColor: '#0284C7',
    backgroundGradient: CHEM_BG,
    badgeLabel: BADGE_LABEL,
  },
  {
    id: 'reversible-reaction',
    order: 2,
    title: 'Tepkimeler İki Yönde Gerçekleşebilir',
    subtitle: 'Tersinir Tepkime Nedir?',
    learningObjective: 'Tersinir tepkimeyi tanımlamak ve çift yönlü ok sembolünü anlamak.',
    curriculumOutcome: OUTCOME_1,
    phase: 'kavram-ogretimi' as const,
    durationSec: estimateDuration(s02Segs),
    transition: 'slide-left' as const,
    visualDescription: 'A+B ⇌ C+D tersinir tepkimesinin iki yönlü moleküler akışı.',
    visualElements: [
      { id: 'reactants', label: 'A ve B Molekülleri', role: 'input' as const },
      { id: 'products', label: 'C ve D Molekülleri', role: 'output' as const },
    ],
    animations: [
      { id: 'eq-arrows', target: 'reactants', type: 'reveal' as const, startRatio: 0.1, endRatio: 0.9, description: 'Çift yönlü ok ve moleküler geçiş' },
    ],
    onScreenTexts: ['A + B ⇌ C + D', 'Tersinir tepkime'],
    narrationScript: joinSegments(s02Segs),
    narrationSegments: s02Segs,
    accentColor: '#0284C7',
    backgroundGradient: CHEM_BG,
    badgeLabel: BADGE_LABEL,
  },
  {
    id: 'reversible-irreversible-comparison',
    order: 3,
    title: 'Her Tepkime Dengeye Ulaşır mı?',
    subtitle: 'Tersinir ve Tersinmez Tepkimeler',
    learningObjective: 'Metanın yanması ve kükürt dioksidin oksijenle tepkimesi üzerinden iki tepkime türünü karşılaştırmak.',
    curriculumOutcome: OUTCOME_1,
    phase: 'karsilastirma' as const,
    durationSec: estimateDuration(s03Segs),
    transition: 'crossfade' as const,
    visualDescription: 'Sol tarafta metan yanması fotoğrafı ve tek yönlü ok; sağ tarafta SO2/SO3 moleküler modelleri ve çift yönlü denge.',
    visualElements: [
      { id: 'methane', label: 'Metan Yanması', role: 'comparison' as const },
      { id: 'so2-so3', label: 'SO₂ + O₂ ⇌ SO₃', role: 'comparison' as const },
    ],
    animations: [
      { id: 'compare-arrows', target: 'so2-so3', type: 'compare' as const, startRatio: 0.2, endRatio: 0.9, description: 'Tek yön vs çift yön karşılaştırması' },
    ],
    onScreenTexts: ['Metan yanması', 'Tersinmez', 'Kükürt dioksit', 'Tersinir'],
    narrationScript: joinSegments(s03Segs),
    narrationSegments: s03Segs,
    accentColor: '#0284C7',
    backgroundGradient: CHEM_BG,
    badgeLabel: BADGE_LABEL,
  },
  {
    id: 'physical-equilibrium',
    order: 4,
    title: 'Kimyasal Yapı Değişmeden Denge',
    subtitle: 'Fiziksel Denge',
    learningObjective: 'Fiziksel dengeyi sıvı-buhar ve doymuş çözelti örneği üzerinden açıklamak.',
    curriculumOutcome: OUTCOME_1,
    phase: 'kavram-ayrimi' as const,
    durationSec: estimateDuration(s04Segs),
    transition: 'slide-left' as const,
    visualDescription: 'Kapalı cam kapta sıvı-buhar dengesi ve eşit buharlaşma/yoğuşma hızları.',
    visualElements: [
      { id: 'liquid-vapor', label: 'Sıvı-Buhar Kabı', role: 'hero' as const },
      { id: 'crystal-photo', label: 'Çözelti Dengesi', role: 'supporting' as const },
    ],
    animations: [
      { id: 'evap-cond', target: 'liquid-vapor', type: 'move' as const, startRatio: 0.15, endRatio: 0.9, description: 'Buharlaşma ve yoğuşma akışı' },
    ],
    onScreenTexts: ['Sıvı', 'Buhar', 'Buharlaşma', 'Yoğuşma', 'Fiziksel denge'],
    narrationScript: joinSegments(s04Segs),
    narrationSegments: s04Segs,
    accentColor: '#0284C7',
    backgroundGradient: CHEM_BG,
    badgeLabel: BADGE_LABEL,
  },
  {
    id: 'chemical-equilibrium-definition',
    order: 5,
    title: 'İleri ve Geri Tepkime Hızları Eşitlenirse',
    subtitle: 'Kimyasal Denge',
    learningObjective: 'Kimyasal dengeyi tepkime hızları ve sabit derişimler üzerinden tanımlamak.',
    curriculumOutcome: OUTCOME_1,
    phase: 'kavram-ogretimi' as const,
    durationSec: estimateDuration(s05Segs),
    transition: 'slide-left' as const,
    visualDescription: 'Hız-zaman ve derişim-zaman grafiklerinin denge anında sabitlenmesi.',
    visualElements: [
      { id: 'rate-graph', label: 'Hız-Zaman Grafiği', role: 'diagram' as const },
      { id: 'conc-graph', label: 'Derişim-Zaman Grafiği', role: 'diagram' as const },
    ],
    animations: [
      { id: 'draw-curves', target: 'rate-graph', type: 'draw' as const, startRatio: 0.1, endRatio: 0.85, description: 'Hız eğrilerinin kesişmesi' },
    ],
    onScreenTexts: ['v_ileri = v_geri', 'Derişimler sabit'],
    narrationScript: joinSegments(s05Segs),
    narrationSegments: s05Segs,
    accentColor: '#0284C7',
    backgroundGradient: CHEM_BG,
    badgeLabel: BADGE_LABEL,
  },
  {
    id: 'dynamic-equilibrium',
    order: 6,
    title: 'Denge Demek Tepkime Durdu Demek Değildir',
    subtitle: 'Dinamik Denge',
    learningObjective: 'Makroskopik ve mikroskopik düzey arasındaki farkı açıklamak.',
    curriculumOutcome: OUTCOME_1,
    phase: 'derinlestirme' as const,
    durationSec: estimateDuration(s06Segs),
    transition: 'zoom-through' as const,
    visualDescription: 'Kapalı cam reaksiyon kabına kamera yakınlaşmasıyla makroskopik sabitlik ve mikroskopik bağ hareketi.',
    visualElements: [
      { id: 'macro-vessel', label: 'Makroskopik Kap', role: 'hero' as const },
      { id: 'micro-zoom', label: 'Mikroskopik Çarpışma', role: 'detail' as const },
    ],
    animations: [
      { id: 'zoom-in', target: 'micro-zoom', type: 'camera-zoom' as const, startRatio: 0.35, endRatio: 0.75, description: 'Mikroskopik düzeye yakınlaşma' },
    ],
    onScreenTexts: ['Makroskopik: Değişim gözlenmez', 'Mikroskopik: Hareket sürer', 'Dinamik denge'],
    narrationScript: joinSegments(s06Segs),
    narrationSegments: s06Segs,
    accentColor: '#0284C7',
    backgroundGradient: CHEM_BG,
    badgeLabel: BADGE_LABEL,
  },
  {
    id: 'collision-theory-equilibrium',
    order: 7,
    title: 'Moleküller Denge Anında Ne Yapar?',
    subtitle: 'Çarpışma Kuramı ve Tepkime Hızları',
    learningObjective: 'Denge sürecini çarpışma kuramıyla ilişkilendirmek.',
    curriculumOutcome: OUTCOME_1,
    phase: 'sistem-mantigi' as const,
    durationSec: estimateDuration(s07Segs),
    transition: 'slide-left' as const,
    visualDescription: 'Uygun çarpışma yapan moleküller ve ileri-geri olay sayaçlarının eşitlenmesi.',
    visualElements: [
      { id: 'collisions', label: 'Moleküler Çarpışmalar', role: 'hero' as const },
      { id: 'rate-bars', label: 'İleri/Geri Hız Sayaçları', role: 'visualization' as const },
    ],
    animations: [
      { id: 'collide', target: 'collisions', type: 'move' as const, startRatio: 0.1, endRatio: 0.9, description: 'Çarpışma ve hız eşitlenmesi' },
    ],
    onScreenTexts: ['Uygun çarpışma', 'İleri hız', 'Geri hız', 'Eşit hız'],
    narrationScript: joinSegments(s07Segs),
    narrationSegments: s07Segs,
    accentColor: '#0284C7',
    backgroundGradient: CHEM_BG,
    badgeLabel: BADGE_LABEL,
  },
  {
    id: 'homogeneous-heterogeneous-equilibrium',
    order: 8,
    title: 'Aynı Fazda mı, Farklı Fazlarda mı?',
    subtitle: 'Homojen ve Heterojen Denge',
    learningObjective: 'Homojen ve heterojen dengeyi fiziksel fazlarına göre ayırt etmek.',
    curriculumOutcome: OUTCOME_2,
    phase: 'kavram-ayrimi' as const,
    durationSec: estimateDuration(s08Segs),
    transition: 'crossfade' as const,
    visualDescription: 'Tek fazlı gaz dengesi ile katı+gaz heterojen dengesinin karşılaştırılması.',
    visualElements: [
      { id: 'homogeneous', label: 'Homojen Denge (Gaz)', role: 'comparison' as const },
      { id: 'heterogeneous', label: 'Heterojen Denge (Katı + Gaz)', role: 'comparison' as const },
    ],
    animations: [
      { id: 'phase-split', target: 'heterogeneous', type: 'compare' as const, startRatio: 0.4, endRatio: 0.85, description: 'Faz ayrımı' },
    ],
    onScreenTexts: ['Homojen: Aynı faz', 'Heterojen: Farklı faz'],
    narrationScript: joinSegments(s08Segs),
    narrationSegments: s08Segs,
    accentColor: '#0284C7',
    backgroundGradient: CHEM_BG,
    badgeLabel: BADGE_LABEL,
  },
  {
    id: 'kc-definition',
    order: 9,
    title: 'Denge Sabiti Bize Ne Söyler?',
    subtitle: 'Kc Nedir?',
    learningObjective: 'Kc kavramının ürün ve tepken denge derişimleri arasındaki oran olduğunu açıklamak.',
    curriculumOutcome: OUTCOME_2,
    phase: 'kavram-ogretimi' as const,
    durationSec: estimateDuration(s09Segs),
    transition: 'slide-left' as const,
    visualDescription: 'Denge derişimlerinin pay ve paydaya yerleşerek Kc formülünü oluşturması.',
    visualElements: [
      { id: 'kc-formula', label: 'Kc Oran Formülü', role: 'diagram' as const },
    ],
    animations: [
      { id: 'build-ratio', target: 'kc-formula', type: 'reveal' as const, startRatio: 0.2, endRatio: 0.85, description: 'Pay ve payda yerleşimi' },
    ],
    onScreenTexts: ['Kc = Ürünlerin denge derişimleri / Tepkenlerin denge derişimleri'],
    narrationScript: joinSegments(s09Segs),
    narrationSegments: s09Segs,
    accentColor: '#0284C7',
    backgroundGradient: CHEM_BG,
    badgeLabel: BADGE_LABEL,
  },
  {
    id: 'kc-stoichiometric-powers',
    order: 10,
    title: 'Tepkime Katsayıları Üs Olur',
    subtitle: 'Kc Bağıntısında Katsayılar',
    learningObjective: 'Tepkime katsayılarının denge bağıntısında üs olarak yazıldığını göstermek.',
    curriculumOutcome: OUTCOME_2,
    phase: 'uygulama' as const,
    durationSec: estimateDuration(s10Segs),
    transition: 'slide-left' as const,
    visualDescription: '2A + B ⇌ 2C denklemindeki katsayıların Kc bağıntısında üs konumuna taşınması.',
    visualElements: [
      { id: 'equation', label: '2A + B ⇌ 2C', role: 'input' as const },
      { id: 'powers', label: 'Kc = [C]² / ([A]²[B])', role: 'output' as const },
    ],
    animations: [
      { id: 'move-coeffs', target: 'powers', type: 'transform' as const, startRatio: 0.2, endRatio: 0.85, description: 'Katsayıların üsse dönüşmesi' },
    ],
    onScreenTexts: ['2A + B ⇌ 2C', 'Kc = [C]² / ([A]²[B])'],
    narrationScript: joinSegments(s10Segs),
    narrationSegments: s10Segs,
    accentColor: '#0284C7',
    backgroundGradient: CHEM_BG,
    badgeLabel: BADGE_LABEL,
  },
  {
    id: 'kc-pure-solids-liquids',
    order: 11,
    title: 'Her Madde Kc Bağıntısına Girmez',
    subtitle: 'Saf Katı ve Saf Sıvılar Neden Yazılmaz?',
    learningObjective: 'Saf katı ve saf sıvıların denge bağıntısına neden alınmadığını açıklamak.',
    curriculumOutcome: OUTCOME_2,
    phase: 'yanilgi-giderme' as const,
    durationSec: estimateDuration(s11Segs),
    transition: 'slide-left' as const,
    visualDescription: 'Gaz ve sulu çözeltilerin Kc bağıntısına dahil edilmesi, saf katı ve sıvıların hariç tutulması.',
    visualElements: [
      { id: 'phase-filter', label: 'Faz Süzgeci', role: 'diagram' as const },
    ],
    animations: [
      { id: 'filter-phases', target: 'phase-filter', type: 'highlight' as const, startRatio: 0.2, endRatio: 0.85, description: 'Dahil ve hariç fazlar' },
    ],
    onScreenTexts: ['Gaz: Dahil', 'Sulu çözelti: Dahil', 'Saf katı: Hariç', 'Saf sıvı: Hariç'],
    narrationScript: joinSegments(s11Segs),
    narrationSegments: s11Segs,
    accentColor: '#0284C7',
    backgroundGradient: CHEM_BG,
    badgeLabel: BADGE_LABEL,
  },
  {
    id: 'kc-temperature-only',
    order: 12,
    title: 'Kc Değişir mi?',
    subtitle: 'Kc Değerini Neler Değiştirir?',
    learningObjective: 'Kc değerini değiştiren tek değişkenin sıcaklık olduğunu kavratmak.',
    curriculumOutcome: OUTCOME_2,
    phase: 'degerlendirme' as const,
    durationSec: estimateDuration(s12Segs),
    transition: 'crossfade' as const,
    visualDescription: 'Derişim ve hacim değişiminde sabit kalan Kc göstergesi; sıcaklık değişiminde güncellenen Kc.',
    visualElements: [
      { id: 'kc-meter', label: 'Kc Sabit Göstergesi', role: 'visualization' as const },
    ],
    animations: [
      { id: 'temp-shift', target: 'kc-meter', type: 'transform' as const, startRatio: 0.3, endRatio: 0.85, description: 'Sıcaklık ile Kc değişimi' },
    ],
    onScreenTexts: ['Derişim: Kc değişmez', 'Hacim: Kc değişmez', 'Sıcaklık: Kc değişir'],
    narrationScript: joinSegments(s12Segs),
    narrationSegments: s12Segs,
    accentColor: '#0284C7',
    backgroundGradient: CHEM_BG,
    badgeLabel: BADGE_LABEL,
  },
  {
    id: 'qc-definition',
    order: 13,
    title: 'Sistem Şu Anda Dengede mi?',
    subtitle: 'Qc Nedir?',
    learningObjective: 'Qc kavramını herhangi bir andaki derişimlerle ilişkilendirmek.',
    curriculumOutcome: OUTCOME_3,
    phase: 'kavram-ogretimi' as const,
    durationSec: estimateDuration(s13Segs),
    transition: 'slide-left' as const,
    visualDescription: 'Anlık derişimlerin girildiği ve Qc değerinin hesaplandığı interaktif laboratuvar arayüzü.',
    visualElements: [
      { id: 'qc-calc', label: 'Qc Hesaplama Arayüzü', role: 'tool' as const },
    ],
    animations: [
      { id: 'calc-qc', target: 'qc-calc', type: 'scan' as const, startRatio: 0.2, endRatio: 0.85, description: 'Anlık derişim girişi ve Qc hesabı' },
    ],
    onScreenTexts: ['Kc: Denge sabiti', 'Qc: Anlık tepkime oranı'],
    narrationScript: joinSegments(s13Segs),
    narrationSegments: s13Segs,
    accentColor: '#0284C7',
    backgroundGradient: CHEM_BG,
    badgeLabel: BADGE_LABEL,
  },
  {
    id: 'qc-equals-kc',
    order: 14,
    title: 'Sistem Dengedeyse',
    subtitle: 'Qc = Kc',
    learningObjective: 'Qc ve Kc eşitliğinin denge durumunu gösterdiğini açıklamak.',
    curriculumOutcome: OUTCOME_3,
    phase: 'sistem-mantigi' as const,
    durationSec: estimateDuration(s14Segs),
    transition: 'slide-left' as const,
    visualDescription: 'Qc göstergesinin Kc çizgisiyle çakışması ve hızların eşitlenmesi.',
    visualElements: [
      { id: 'qc-kc-eq', label: 'Qc = Kc Terazi/Ölçek', role: 'visualization' as const },
    ],
    animations: [
      { id: 'align-eq', target: 'qc-kc-eq', type: 'transform' as const, startRatio: 0.2, endRatio: 0.8, description: 'Qc ve Kc hizalanması' },
    ],
    onScreenTexts: ['Qc = Kc', 'Dengede'],
    narrationScript: joinSegments(s14Segs),
    narrationSegments: s14Segs,
    accentColor: '#059669',
    backgroundGradient: CHEM_BG,
    badgeLabel: BADGE_LABEL,
  },
  {
    id: 'qc-less-than-kc',
    order: 15,
    title: 'Ürün Oluşumu Yönünde İlerleme',
    subtitle: 'Qc < Kc',
    learningObjective: "Qc'nin Kc'den küçük olması durumunda denge kaymasının ürünler yönünde olduğunu öğretmek.",
    curriculumOutcome: OUTCOME_3,
    phase: 'sistem-mantigi' as const,
    durationSec: estimateDuration(s15Segs),
    transition: 'slide-left' as const,
    visualDescription: "Qc'nin Kc'nin altından yukarı doğru tırmanışı ve ileri yönlü ürün artışı.",
    visualElements: [
      { id: 'qc-up', label: 'Ürünler Yönü Akışı', role: 'process' as const },
    ],
    animations: [
      { id: 'rise-qc', target: 'qc-up', type: 'travel' as const, startRatio: 0.2, endRatio: 0.85, description: 'Qc yükselerek Kc değerine ulaşır' },
    ],
    onScreenTexts: ['Qc < Kc', 'Ürünler yönü'],
    narrationScript: joinSegments(s15Segs),
    narrationSegments: s15Segs,
    accentColor: '#0284C7',
    backgroundGradient: CHEM_BG,
    badgeLabel: BADGE_LABEL,
  },
  {
    id: 'qc-greater-than-kc',
    order: 16,
    title: 'Tepkenler Yönünde İlerleme',
    subtitle: 'Qc > Kc',
    learningObjective: "Qc'nin Kc'den büyük olması durumunda sistemin tepkenler yönüne kaydığını öğretmek.",
    curriculumOutcome: OUTCOME_3,
    phase: 'sistem-mantigi' as const,
    durationSec: estimateDuration(s16Segs),
    transition: 'slide-left' as const,
    visualDescription: "Qc'nin Kc'nin üstünden aşağı inmesi ve geri yönlü tepken oluşumu.",
    visualElements: [
      { id: 'qc-down', label: 'Tepkenler Yönü Akışı', role: 'process' as const },
    ],
    animations: [
      { id: 'drop-qc', target: 'qc-down', type: 'travel' as const, startRatio: 0.2, endRatio: 0.85, description: 'Qc azalarak Kc değerine ulaşır' },
    ],
    onScreenTexts: ['Qc > Kc', 'Tepkenler yönü'],
    narrationScript: joinSegments(s16Segs),
    narrationSegments: s16Segs,
    accentColor: '#EA580C',
    backgroundGradient: CHEM_BG,
    badgeLabel: BADGE_LABEL,
  },
  {
    id: 'le-chatelier-principle',
    order: 17,
    title: 'Sistem Dış Etkiye Nasıl Karşılık Verir?',
    subtitle: 'Le Chatelier İlkesi',
    learningObjective: 'Le Chatelier ilkesini açıklamak.',
    curriculumOutcome: OUTCOME_4,
    phase: 'kavram-ogretimi' as const,
    durationSec: estimateDuration(s17Segs),
    transition: 'crossfade' as const,
    visualDescription: 'Dengedeki sisteme yapılan dış etkiye karşı yeni dengeye yönelen sistem yanıtı.',
    visualElements: [
      { id: 'le-chatelier', label: 'Etki-Tepki Dengesi', role: 'hero' as const },
    ],
    animations: [
      { id: 'disturb-recover', target: 'le-chatelier', type: 'transform' as const, startRatio: 0.2, endRatio: 0.85, description: 'Dış etki ve karşı tepki' },
    ],
    onScreenTexts: ['Dış etki → Etkiyi azaltan yön', 'Le Chatelier İlkesi'],
    narrationScript: joinSegments(s17Segs),
    narrationSegments: s17Segs,
    accentColor: '#0284C7',
    backgroundGradient: CHEM_BG,
    badgeLabel: BADGE_LABEL,
  },
  {
    id: 'concentration-effect',
    order: 18,
    title: 'Madde Eklersen Sistem Nasıl Tepki Verir?',
    subtitle: 'Derişim Etkisi',
    learningObjective: 'Madde ekleme ve çıkarma durumunda denge kaymasını açıklamak.',
    curriculumOutcome: OUTCOME_4,
    phase: 'uygulamali-karsilastirma' as const,
    durationSec: estimateDuration(s18Segs),
    transition: 'slide-left' as const,
    visualDescription: 'Arayüz üzerinden tepken ekleme ve ürün çekme işlemlerine göre canlı derişim grafiği.',
    visualElements: [
      { id: 'conc-sim', label: 'Derişim Simülasyonu', role: 'tool' as const },
    ],
    animations: [
      { id: 'add-remove', target: 'conc-sim', type: 'draw' as const, startRatio: 0.15, endRatio: 0.9, description: 'Ekleme ve çekme grafikleri' },
    ],
    onScreenTexts: ['Madde eklenirse: Tüketen yön', 'Madde çekilirse: Oluşturan yön', 'Kc değişmez'],
    narrationScript: joinSegments(s18Segs),
    narrationSegments: s18Segs,
    accentColor: '#0284C7',
    backgroundGradient: CHEM_BG,
    badgeLabel: BADGE_LABEL,
  },
  {
    id: 'volume-effect',
    order: 19,
    title: 'Gazların Bulunduğu Kabın Hacmi Değişirse',
    subtitle: 'Hacim Etkisi',
    learningObjective: 'Hacim değişiminin gaz derişimleri ve denge yönü üzerindeki etkisini açıklamak.',
    curriculumOutcome: OUTCOME_4,
    phase: 'sistem-mantigi' as const,
    durationSec: estimateDuration(s19Segs),
    transition: 'slide-left' as const,
    visualDescription: 'Hareketli pistonlu gaz düzeneğinde hacim artışı ve azalışına bağlı denge kayması.',
    visualElements: [
      { id: 'piston', label: 'Pistonlu Gaz Kabı', role: 'hero' as const },
      { id: 'piston-photo', label: 'Gaz Şırıngası', role: 'supporting' as const },
    ],
    animations: [
      { id: 'piston-move', target: 'piston', type: 'move' as const, startRatio: 0.15, endRatio: 0.85, description: 'Pistonun açılıp kapanması' },
    ],
    onScreenTexts: ['Hacim ↑ → Basınç ↓', 'Fazla gaz katsayısı yönü', 'Hacim ↓ → Basınç ↑', 'Az gaz katsayısı yönü'],
    narrationScript: joinSegments(s19Segs),
    narrationSegments: s19Segs,
    accentColor: '#0D9488',
    backgroundGradient: CHEM_BG,
    badgeLabel: BADGE_LABEL,
  },
  {
    id: 'pressure-effect',
    order: 20,
    title: 'Basınç Artarsa Denge Hangi Yöne Kayar?',
    subtitle: 'Basınç Etkisi',
    learningObjective: 'Basınç değişimi ve gaz mol sayısı ilişkisini kavratmak.',
    curriculumOutcome: OUTCOME_4,
    phase: 'karsilastirma' as const,
    durationSec: estimateDuration(s20Segs),
    transition: 'crossfade' as const,
    visualDescription: 'Yüksek basınç ve düşük basınç durumlarında gaz mol sayısı yönünün karşılaştırılması.',
    visualElements: [
      { id: 'pressure-comp', label: 'Basınç Karşılaştırması', role: 'comparison' as const },
    ],
    animations: [
      { id: 'pressure-gauge', target: 'pressure-comp', type: 'compare' as const, startRatio: 0.2, endRatio: 0.85, description: 'Basınç göstergesi ve yön seçimi' },
    ],
    onScreenTexts: ['Basınç ↑ → Az gaz katsayısı', 'Basınç ↓ → Fazla gaz katsayısı'],
    narrationScript: joinSegments(s20Segs),
    narrationSegments: s20Segs,
    accentColor: '#1D4ED8',
    backgroundGradient: CHEM_BG,
    badgeLabel: BADGE_LABEL,
  },
  {
    id: 'temperature-effect',
    order: 21,
    title: 'Isı Değişirse Sistem Ne Yapar?',
    subtitle: 'Sıcaklık Etkisi',
    learningObjective: 'Sıcaklık değişiminin endotermik ve ekzotermik yönlerle ilişkisini açıklamak.',
    curriculumOutcome: OUTCOME_4,
    phase: 'sistem-mantigi' as const,
    durationSec: estimateDuration(s21Segs),
    transition: 'slide-left' as const,
    visualDescription: 'NO₂/N₂O₄ sıcaklık denge tüpleri ve su banyosu eşliğinde ısı artışı/azalışı yönü.',
    visualElements: [
      { id: 'temp-tubes', label: 'NO₂ / N₂O₄ Tüpleri', role: 'hero' as const },
      { id: 'water-bath', label: 'Su Banyosu', role: 'supporting' as const },
    ],
    animations: [
      { id: 'heat-cool', target: 'temp-tubes', type: 'transform' as const, startRatio: 0.2, endRatio: 0.85, description: 'Isıtma ve soğutma tepkisi' },
    ],
    onScreenTexts: ['Sıcaklık ↑ → Endotermik yön', 'Sıcaklık ↓ → Ekzotermik yön', 'Kc değişir'],
    narrationScript: joinSegments(s21Segs),
    narrationSegments: s21Segs,
    accentColor: '#EA580C',
    backgroundGradient: CHEM_BG,
    badgeLabel: BADGE_LABEL,
  },
  {
    id: 'temperature-kc-comparison',
    order: 22,
    title: "Sıcaklık Kc'yi Nasıl Değiştirir?",
    subtitle: 'Endotermik ve Ekzotermik Tepkimelerde Kc',
    learningObjective: 'Endotermik ve ekzotermik tepkimelerde sıcaklık artışının Kc üzerindeki etkisini ayırt etmek.',
    curriculumOutcome: OUTCOME_4,
    phase: 'karsilastirma' as const,
    durationSec: estimateDuration(s22Segs),
    transition: 'crossfade' as const,
    visualDescription: 'Endotermik ve ekzotermik enerji profilleri üzerinde sıcaklık artışının Kc grafiğine etkisi.',
    visualElements: [
      { id: 'endo-exo', label: 'Endotermik vs Ekzotermik', role: 'diagram' as const },
    ],
    animations: [
      { id: 'kc-bars', target: 'endo-exo', type: 'draw' as const, startRatio: 0.2, endRatio: 0.9, description: 'Kc çubuk grafiği değişimi' },
    ],
    onScreenTexts: ['Endotermik: Sıcaklık ↑ → Kc artar', 'Ekzotermik: Sıcaklık ↑ → Kc azalır'],
    narrationScript: joinSegments(s22Segs),
    narrationSegments: s22Segs,
    accentColor: '#EA580C',
    backgroundGradient: CHEM_BG,
    badgeLabel: BADGE_LABEL,
  },
  {
    id: 'catalyst-effect',
    order: 23,
    title: 'Katalizör Dengeyi Değiştirir mi?',
    subtitle: 'Katalizör Etkisi',
    learningObjective: 'Katalizörün aktivasyon enerjisini düşürdüğünü ancak denge konumunu ve Kc değerini değiştirmediğini öğretmek.',
    curriculumOutcome: OUTCOME_5,
    phase: 'yanilgi-giderme' as const,
    durationSec: estimateDuration(s23Segs),
    transition: 'slide-left' as const,
    visualDescription: 'Aktivasyon enerjisi bariyerinin düşüşü ve ileri/geri hızların eşit oranda artışı.',
    visualElements: [
      { id: 'ea-curve', label: 'Aktivasyon Enerjisi Profili', role: 'diagram' as const },
    ],
    animations: [
      { id: 'lower-ea', target: 'ea-curve', type: 'transform' as const, startRatio: 0.25, endRatio: 0.85, description: 'Aktivasyon bariyeri alçalır' },
    ],
    onScreenTexts: ['Aktivasyon enerjisi ↓', 'İleri hız ↑', 'Geri hız ↑', 'Kc değişmez', 'Denge konumu değişmez'],
    narrationScript: joinSegments(s23Segs),
    narrationSegments: s23Segs,
    accentColor: '#7C3AED',
    backgroundGradient: CHEM_BG,
    badgeLabel: BADGE_LABEL,
  },
  {
    id: 'equilibrium-factors-summary',
    order: 24,
    title: 'Beş Faktör, Beş Farklı Etki',
    subtitle: 'Dengeye Etki Eden Faktörlerin Karşılaştırılması',
    learningObjective: 'Derişim, hacim, basınç, sıcaklık ve katalizör etkilerini karşılaştırmak.',
    curriculumOutcome: OUTCOME_4,
    phase: 'butuncul-ozet' as const,
    durationSec: estimateDuration(s24Segs),
    transition: 'slide-left' as const,
    visualDescription: 'Beş faktörün her birinin denge yönü, süre ve Kc üzerindeki etkisinin sırayla açılması.',
    visualElements: [
      { id: 'factors-grid', label: '5 Faktör Karşılaştırması', role: 'visualization' as const },
    ],
    animations: [
      { id: 'reveal-5', target: 'factors-grid', type: 'reveal' as const, startRatio: 0.1, endRatio: 0.9, description: 'Faktörlerin sırayla açılması' },
    ],
    onScreenTexts: [
      'Derişim → Denge konumu',
      'Hacim → Gaz katsayıları',
      'Basınç → Gaz katsayıları',
      'Sıcaklık → Kc değişir',
      'Katalizör → Süre kısalır',
    ],
    narrationScript: joinSegments(s24Segs),
    narrationSegments: s24Segs,
    accentColor: '#0284C7',
    backgroundGradient: CHEM_BG,
    badgeLabel: BADGE_LABEL,
  },
  {
    id: 'chemical-equilibrium-final-summary',
    order: 25,
    title: 'Kimyasal Dengeyi Birlikte Hatırlayalım',
    subtitle: 'Konu Özeti',
    learningObjective: 'Konunun bütün temel kavramlarını kısa ve tutarlı biçimde tekrar etmek.',
    curriculumOutcome: OUTCOME_1,
    phase: 'ozet' as const,
    durationSec: estimateDuration(s25Segs),
    transition: 'fade' as const,
    visualDescription: 'Tersinir tepkimeden Le Chatelier ilkesine tüm kavramların akış şeması.',
    visualElements: [
      { id: 'concept-flow', label: 'Kavram Akış Şeması', role: 'diagram' as const },
    ],
    animations: [
      { id: 'flow-steps', target: 'concept-flow', type: 'draw' as const, startRatio: 0.1, endRatio: 0.9, description: 'Kavram zinciri çizimi' },
    ],
    onScreenTexts: ['Tersinir tepkime', 'Dinamik denge', 'Kc', 'Qc', 'Le Chatelier', 'Sıcaklık', 'Katalizör'],
    narrationScript: joinSegments(s25Segs),
    narrationSegments: s25Segs,
    accentColor: '#0284C7',
    backgroundGradient: CHEM_BG,
    badgeLabel: BADGE_LABEL,
  },
  {
    id: 'equilibrium-solved-question-01',
    order: 26,
    title: 'Sistem Hangi Yönde İlerler?',
    subtitle: 'Çözümlü Kontrol Sorusu: Qc ve Kc',
    learningObjective: 'Qc ve Kc karşılaştırmasını uygulamak.',
    curriculumOutcome: OUTCOME_3,
    phase: 'pekiştirme' as const,
    durationSec: estimateDuration(s26Segs),
    transition: 'slide-left' as const,
    visualDescription: 'Kc = 4 ve Qc = 2 değerlerinin karşılaştırıldığı soru ve 3 saniyelik düşünme sonrası çözüm.',
    visualElements: [
      { id: 'q1-card', label: 'Soru ve Çözüm Alanı', role: 'hero' as const },
    ],
    animations: [
      { id: 'q1-solve', target: 'q1-card', type: 'reveal' as const, startRatio: 0.55, endRatio: 0.9, description: 'Düşünme sonrası çözüm açılışı' },
    ],
    onScreenTexts: ['Kc = 4', 'Qc = 2', 'Qc < Kc', 'Sonuç: Ürünler yönü'],
    narrationScript: joinSegments(s26Segs),
    narrationSegments: s26Segs,
    accentColor: '#059669',
    backgroundGradient: CHEM_BG,
    badgeLabel: BADGE_LABEL,
  },
  {
    id: 'equilibrium-solved-question-02',
    order: 27,
    title: 'Katalizör Dengeyi Değiştirir mi?',
    subtitle: 'Çözümlü Kontrol Sorusu: Katalizör',
    learningObjective: 'Katalizörün etkisini yorumlamak.',
    curriculumOutcome: OUTCOME_5,
    phase: 'pekiştirme' as const,
    durationSec: estimateDuration(s27Segs),
    transition: 'slide-left' as const,
    visualDescription: 'Katalizör eklendiğinde Kc artar mı sorusu ve enerji bariyeri animasyonuyla çözüm.',
    visualElements: [
      { id: 'q2-card', label: 'Soru ve Enerji Grafiği', role: 'hero' as const },
    ],
    animations: [
      { id: 'q2-solve', target: 'q2-card', type: 'reveal' as const, startRatio: 0.5, endRatio: 0.9, description: 'Düşünme sonrası çözüm açılışı' },
    ],
    onScreenTexts: ['Katalizör eklendi', 'Aktivasyon enerjisi ↓', 'Tepkime hızları ↑', 'Kc değişmez'],
    narrationScript: joinSegments(s27Segs),
    narrationSegments: s27Segs,
    accentColor: '#7C3AED',
    backgroundGradient: CHEM_BG,
    badgeLabel: BADGE_LABEL,
  },
  {
    id: 'chemical-equilibrium-ecosystem-activity',
    order: 28,
    title: 'Kimyasal Denge ve Ekosistem Dengesi',
    subtitle: 'Kapanış Düşünme Etkinliği',
    learningObjective: 'Kimyasal denge ile canlı popülasyon dengeleri arasında karşılaştırma yapabilmek.',
    curriculumOutcome: OUTCOME_1,
    phase: 'kapanis' as const,
    durationSec: estimateDuration(s28Segs),
    transition: 'fade' as const,
    visualDescription: 'Popülasyon dengesi ve kimyasal denge grafiklerinin yan yana karşılaştırılması ve kapanış sorusu.',
    visualElements: [
      { id: 'eco-vs-chem', label: 'Ekosistem vs Kimyasal Denge', role: 'comparison' as const },
    ],
    animations: [
      { id: 'dual-graphs', target: 'eco-vs-chem', type: 'compare' as const, startRatio: 0.25, endRatio: 0.85, description: 'İki sistemin paralel grafikleri' },
    ],
    onScreenTexts: ['Ekosistem dengesi', 'Kimyasal denge', 'Süreçler devam eder', 'Benzerlik ve farklılıklar?'],
    narrationScript: joinSegments(s28Segs),
    narrationSegments: s28Segs,
    accentColor: '#0284C7',
    backgroundGradient: CHEM_BG,
    badgeLabel: BADGE_LABEL,
  },
];

export const kimyasalDengeVeDengeyiEtkileyenFaktorlerProject: PreviewLessonProject = {
  id: 'kimyasal-denge-ve-dengeyi-etkileyen-faktorler',
  slug: 'kimyasal-denge-ve-dengeyi-etkileyen-faktorler',
  gradeLabel: '11. Sınıf',
  subjectLabel: 'Kimya',
  unitLabel: 'Çeşitlilik',
  topicTitle: 'Kimyasal Denge ve Dengeyi Etkileyen Faktörler',
  sourceRoute: '/11-sinif/kimya/cesitlilik/kimyasal-denge-ve-dengeyi-etkileyen-faktorler',
  outcomes: [OUTCOME_1, OUTCOME_2, OUTCOME_3, OUTCOME_4, OUTCOME_5],
  chapters: [
    {
      id: 'bolum-a',
      title: 'A. Tersinir Tepkimeler ve Denge',
      subtitle: 'Tersinirlik, fiziksel/kimyasal ve dinamik denge',
      sceneIds: [
        'chemical-equilibrium-hook',
        'reversible-reaction',
        'reversible-irreversible-comparison',
        'physical-equilibrium',
        'chemical-equilibrium-definition',
        'dynamic-equilibrium',
        'collision-theory-equilibrium',
      ],
    },
    {
      id: 'bolum-b',
      title: 'B. Denge Sabiti (Kc)',
      subtitle: 'Homojen-heterojen denge ve Kc bağıntısı',
      sceneIds: [
        'homogeneous-heterogeneous-equilibrium',
        'kc-definition',
        'kc-stoichiometric-powers',
        'kc-pure-solids-liquids',
        'kc-temperature-only',
      ],
    },
    {
      id: 'bolum-c',
      title: 'C. Tepkime Oranı (Qc)',
      subtitle: 'Qc ile denge yönü tahmini',
      sceneIds: ['qc-definition', 'qc-equals-kc', 'qc-less-than-kc', 'qc-greater-than-kc'],
    },
    {
      id: 'bolum-d',
      title: 'D. Le Chatelier İlkesi',
      subtitle: 'Derişim, hacim, basınç, sıcaklık ve katalizör',
      sceneIds: [
        'le-chatelier-principle',
        'concentration-effect',
        'volume-effect',
        'pressure-effect',
        'temperature-effect',
        'temperature-kc-comparison',
        'catalyst-effect',
      ],
    },
    {
      id: 'bolum-e',
      title: 'E. Sentez ve Kontrol',
      subtitle: 'Genel özet, çözümlü sorular ve kapanış',
      sceneIds: [
        'equilibrium-factors-summary',
        'chemical-equilibrium-final-summary',
        'equilibrium-solved-question-01',
        'equilibrium-solved-question-02',
        'chemical-equilibrium-ecosystem-activity',
      ],
    },
  ],
  scenes,
};
