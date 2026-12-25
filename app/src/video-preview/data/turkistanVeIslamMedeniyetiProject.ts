import type { PreviewLessonProject } from '../types';

export const SOFT_LIGHT_GRADIENT =
  'linear-gradient(135deg, #F4F6FA 0%, #EDF1F7 65%, #E6ECF5 100%)';

const SLUG =
  'turkistan-da-kurulan-ilk-turk-devletlerinin-medeniyetimize-katkilari-vii-xiii-yuzyillar-arasinda-islam-medeniyetinin-insanligin-ortak-mirasina-katkilari';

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
  visualLayers: {
    background: string;
    primaryVisual: string;
    secondaryVisual?: string;
    cameraBehavior: string;
  };
  typography: {
    headline?: string;
    labels: string[];
    estimatedWordCount: number;
  };
  motionDesign: {
    primaryAnimation: string;
    supportingAnimations: string[];
    easing: string;
    estimatedDurationSec: number;
  };
  soundDesign: {
    sfx: string[];
    ambientMusic: boolean;
    notes?: string;
  };
  transitionToNextScene: string;
  accessibilityNotes: string[];
}

export const TURKISTAN_SCENE_VISUAL_PLANS: SceneVisualPlan[] = [
  {
    sceneId: 'scene-01-turkistan-cografyasi',
    title: 'Türkistan: Tarihin Başladığı Coğrafya',
    learningObjective: 'SB.6.3.1 — Türkistan coğrafyasını ve ilk Türk devletlerinin ortaya çıktığı tarihsel ortamı kavratmak.',
    archetype: 'spatial-transformation',
    narrationScript:
      "Bir devletin mirası, yüzyıllar sonra başka bir medeniyetin bilimine nasıl ulaşır? Türklerin tarih sahnesindeki ilk büyük devletleri Orta Asya'da, Türkistan adı verilen geniş coğrafyada ortaya çıktı. Bu bölge, doğuda Kingan Dağları'ndan batıda Hazar Denizi'ne uzanan geniş bir alanı kapsıyordu. Ötüken ise Türk tarihi açısından önemli merkezlerden biriydi.",
    narrationSegments: [
      { id: 's01-hook', text: 'Bir devletin mirası, yüzyıllar sonra başka bir medeniyetin bilimine nasıl ulaşır?', pauseAfterSec: 1.5 },
      { id: 's01-body1', text: "Türklerin tarih sahnesindeki ilk büyük devletleri Orta Asya'da, Türkistan adı verilen geniş coğrafyada ortaya çıktı." },
      { id: 's01-body2', text: "Bu bölge, doğuda Kingan Dağları'ndan batıda Hazar Denizi'ne uzanan geniş bir alanı kapsıyordu." },
      { id: 's01-body3', text: 'Ötüken ise Türk tarihi açısından önemli merkezlerden biriydi.' },
    ],
    visualTransformation: {
      initialState: 'Solda bozkır yerleşimi simgesi, sağda Bağdat bilim merkezi ve arada henüz oluşmamış bağlantı çizgisi; ardından Orta Asya haritası.',
      action: 'Kanca sorusuyla bilgi rotası çizilir, lower-third başlık bandı geçer; kamera haritaya yaklaşır, Kingan Dağları–Hazar Denizi sınırı ve Ötüken çizilerek belirir.',
      finalState: 'Sınırları çizilmiş Türkistan coğrafyası üzerinde Ötüken ve ilk Türk devlet merkezleri görünür hâle gelir.',
      physicalMovement: 'SVG harita rotası çizimi, coğrafi alan genişlemesi, kontrollü push-in zoom.',
      educationalMeaning: 'Tarihsel başlangıcın ve devlet geleneğinin coğrafi bağlamını somutlaştırır.',
    },
    cueBeats: [
      { id: 'c01-1', phrase: 'Orta Asya', visualAction: 'Harita Orta Asya merkezine yaklaşır ve başlık bandı çekilir.', animationId: 'map-zoom', learningPurpose: 'Bölgenin konumunu kavratmak.' },
      { id: 'c01-2', phrase: 'Türkistan adı verilen', visualAction: 'İlk devlet merkezlerinin işaretleri belirir.', animationId: 'state-pins', learningPurpose: 'Tarihsel başlangıcı coğrafyayla bağlamak.' },
      { id: 'c01-3', phrase: 'Kingan Dağları', visualAction: 'Doğuda Kingan Dağları ile batıda Hazar Denizi arasında sınır hattı çizilir.', animationId: 'border-draw', learningPurpose: 'Türkistan coğrafyasının genişliğini göstermek.' },
      { id: 'c01-4', phrase: 'Ötüken ise', visualAction: 'Ötüken merkezi vurgulanır ve dalga halkası oluşur.', animationId: 'otuken-focus', learningPurpose: 'Önemli tarihî merkezi tanıtmak.' },
    ],
    visualLayers: {
      background: 'Açık #F4F6FA → #EDF1F7 koordinat çizgili harita dokusu.',
      primaryVisual: 'Orta Asya SVG haritası ve coğrafi sınır hatları.',
      secondaryVisual: '5–10 sn lower-third başlık bandı: ORTAK MİRASIMIZ · 6. Sınıf · Sosyal Bilgiler.',
      cameraBehavior: 'Kanca görünümünden Orta Asya merkezine yumuşak push-in.',
    },
    typography: { headline: 'Türkistan Coğrafyası', labels: ['Türkistan', 'Kingan Dağları', 'Hazar Denizi', 'Ötüken'], estimatedWordCount: 14 },
    motionDesign: { primaryAnimation: 'Coğrafi sınır çizimi ve alan dönüşümü', supportingAnimations: ['Lower-third bandı', 'Merkez işareti vurgusu'], easing: 'easeInOutCubic', estimatedDurationSec: 28 },
    soundDesign: { sfx: ['soft-whoosh'], ambientMusic: false, notes: 'Sadece haritaya yaklaşmada tek yumuşak geçiş sesi.' },
    transitionToNextScene: 'Haritadaki Ötüken noktası büyüyerek Asya Hun zaman çizgisine dönüşür.',
    accessibilityNotes: ['Yüksek kontrast koyu metin', 'Minimum 18px etiketler'],
  },
  {
    sceneId: 'scene-02-ilk-turk-devletleri',
    title: 'Asya Hun, Göktürk ve Uygur Devletleri',
    learningObjective: 'SB.6.3.1 — İlk Türk devletlerini, kurucularını ve tarihsel sıralamasını ayırt etmek.',
    archetype: 'timeline-map',
    narrationScript:
      "Tarihte bilinen ilk Türk devleti, geleneksel tarih anlatımında MÖ 220 yılında Teoman tarafından kurulan Asya Hun Devleti'dir. Mete Han döneminde Türk boyları birleştirildi ve Çin üzerinde siyasi ve ekonomik üstünlük sağlandı. Daha sonra Bumin Kağan tarafından Göktürk Devleti kuruldu; Mukan Kağan döneminde İpek Yolu'nun kontrolü önem kazandı. Türk adını devlet adı olarak kullanan ilk Türk devleti Göktürklerdi. II. Göktürk Devleti Kutluk Kağan tarafından kuruldu, İlteriş unvanını aldı ve bu dönemde Orhun Yazıtları dikildi. Uygurlar ise Kutluk Bilge Kül Kağan tarafından kuruldu, Karabalgasun önemli merkezlerinden biri oldu; daha sonra Kırgızların saldırılarıyla yıkıldı.",
    narrationSegments: [
      { id: 's02-1', text: "Tarihte bilinen ilk Türk devleti, geleneksel tarih anlatımında MÖ 220 yılında Teoman tarafından kurulan Asya Hun Devleti'dir." },
      { id: 's02-2', text: 'Mete Han döneminde Türk boyları birleştirildi ve Çin üzerinde siyasi ve ekonomik üstünlük sağlandı.' },
      { id: 's02-3', text: "Daha sonra Bumin Kağan tarafından Göktürk Devleti kuruldu; Mukan Kağan döneminde İpek Yolu'nun kontrolü önem kazandı. Türk adını devlet adı olarak kullanan ilk Türk devleti Göktürklerdi." },
      { id: 's02-4', text: 'II. Göktürk Devleti Kutluk Kağan tarafından kuruldu, İlteriş unvanını aldı ve bu dönemde Orhun Yazıtları dikildi.' },
      { id: 's02-5', text: 'Uygurlar ise Kutluk Bilge Kül Kağan tarafından kuruldu, Karabalgasun önemli merkezlerinden biri oldu; daha sonra Kırgızların saldırılarıyla yıkıldı.' },
    ],
    visualTransformation: {
      initialState: 'Üzerinde üç boş dönem bölgesi bulunan yatay zaman çizelgesi ve sade harita çerçevesi.',
      action: 'Zaman imleci ilerlerken her dönem aktifleşir; diğer dönemler geri plana çekilir. Mete Han ile boy düğümleri birleşir, Göktürklerle İpek Yolu hattı çizilir, II. Göktürklerle Orhun Yazıtları yükselir, Uygurlarla Karabalgasun ve Kırgız dönüm noktası belirir.',
      finalState: 'Sıralı, karışıklık yaratmayan üç büyük devletin zaman ve mekân haritası tamamlanır.',
      physicalMovement: 'Zaman ekseni kayışı, düğüm birleşmesi, rota çizimi ve dikili taş çizimi.',
      educationalMeaning: 'Devletlerin kronolojisini, kurucularını ve ayırt edici gelişmelerini tek bakışta netleştirir.',
    },
    cueBeats: [
      { id: 'c02-1', phrase: 'MÖ 220 yılında', visualAction: 'Zaman çizgisinde Asya Hun ve Teoman işareti belirir.', animationId: 'hun-open', learningPurpose: 'Tarihsel sıralamanın başlangıcını kurmak.' },
      { id: 'c02-2', phrase: 'Mete Han döneminde', visualAction: 'Dağınık boy düğümleri merkezde birleşir ve Çin etki çizgisi çizilir.', animationId: 'mete-merge', learningPurpose: 'Siyasi birlik kavramını göstermek.' },
      { id: 'c02-3', phrase: 'Bumin Kağan', visualAction: 'Göktürk bölgesi açılır, Mukan Kağan ve İpek Yolu hattı çizilir.', animationId: 'gokturk-open', learningPurpose: 'Türk adının resmî devlet adı oluşunu ve İpek Yolu önemini kavratmak.' },
      { id: 'c02-4', phrase: 'Orhun Yazıtları dikildi', visualAction: 'II. Göktürk (İlteriş) ve Orhun Yazıtları çizimi belirir.', animationId: 'orhun-rise', learningPurpose: 'Yazılı tarihî kaynakları konumlandırmak.' },
      { id: 'c02-5', phrase: 'Kutluk Bilge Kül Kağan', visualAction: 'Uygur bölgesi, Karabalgasun ve Kırgızlar son işareti belirir.', animationId: 'uygur-open', learningPurpose: 'Uygur dönemini ve tarihsel sonunu bağlamak.' },
    ],
    visualLayers: {
      background: 'Açık koordinat harita zemini.',
      primaryVisual: 'Üstte yatay kronoloji ekseni, ortada aktif dönemin dinamik harita/olay sahnesi.',
      cameraBehavior: 'Aktif dönem odağına kontrollü yatay pan.',
    },
    typography: { headline: 'İlk Türk Devletleri', labels: ['Asya Hun', 'Göktürk', 'II. Göktürk', 'Uygur'], estimatedWordCount: 16 },
    motionDesign: { primaryAnimation: 'Zaman çizgisi ilerleyişi ve aktif dönem dönüşümü', supportingAnimations: ['Boy birleşmesi', 'İpek Yolu çizimi', 'Orhun yazıtı çizimi'], easing: 'easeInOutCubic', estimatedDurationSec: 46 },
    soundDesign: { sfx: ['tick', 'soft-pop'], ambientMusic: false, notes: 'Sadece dönem geçişlerinde çok yumuşak vurgu.' },
    transitionToNextScene: 'Harita yakınlaşarak bozkırdaki konargöçer yaşama geçer.',
    accessibilityNotes: ['Aktif dönem dışı sadeleştirilerek bilişsel yük azaltılır'],
  },
  {
    sceneId: 'scene-03-konargocerden-yerlesige',
    title: 'Konargöçer Yaşamdan Yerleşik Hayata',
    learningObjective: 'SB.6.3.1 — Göktürk bozkır yaşamı ile Uygur yerleşik yaşamını neden-sonuç ilişkisiyle karşılaştırmak.',
    archetype: 'before-after',
    narrationScript:
      'Bozkırın iklimi ve coğrafyası, ilk Türk toplumlarında hayvancılığın önem kazanmasına yol açtı. Göktürklerde konargöçer yaşam yaygındı. Uygurlar döneminde ise ekonomik, coğrafi ve siyasi koşulların da etkisiyle yerleşik yaşam gelişti. Kalıcı evler, mabetler ve şehirler inşa edildi. Tarım ve sanat faaliyetleri de bu yaşam biçimiyle birlikte gelişti. Böylece günlük hayatın görünümü değişti.',
    narrationSegments: [
      { id: 's03-1', text: 'Bozkırın iklimi ve coğrafyası, ilk Türk toplumlarında hayvancılığın önem kazanmasına yol açtı.' },
      { id: 's03-2', text: 'Göktürklerde konargöçer yaşam yaygındı.' },
      { id: 's03-3', text: 'Uygurlar döneminde ise ekonomik, coğrafi ve siyasi koşulların da etkisiyle yerleşik yaşam gelişti.' },
      { id: 's03-4', text: 'Kalıcı evler, mabetler ve şehirler inşa edildi. Tarım ve sanat faaliyetleri de bu yaşam biçimiyle birlikte gelişti. Böylece günlük hayatın görünümü değişti.' },
    ],
    visualTransformation: {
      initialState: 'Geniş bozkır, mevsimsel göç hattı, otağ çadırları ve hareket hâlindeki sürü siluetleri.',
      action: 'Mevsimsel geçiş perde çizgisi sahneyi soldan sağa tarar; taşınabilir çadırlar yerini kerpiç/tuğla kalıcı evlere, mabetlere, tarım kanallarına ve düzenli sokak çizgilerine bırakır.',
      finalState: 'Sol yarıda konargöçer bozkır izi, sağda gelişmiş yerleşik Uygur şehir dokusu görünür.',
      physicalMovement: 'Clip-path dönüşüm perdesi, sürü hareketi, mimari yapıların yükselmesi.',
      educationalMeaning: 'Coğrafya–ekonomi–yaşam biçimi–mimari arasındaki neden-sonuç bağını fiziksel dönüşümle öğretir.',
    },
    cueBeats: [
      { id: 'c03-1', phrase: 'Bozkırın iklimi', visualAction: 'Bozkır topografyası ve mevsimsel yaylak–kışlak oku çizilir.', animationId: 'steppe-draw', learningPurpose: 'Doğal çevrenin etkisini göstermek.' },
      { id: 'c03-2', phrase: 'hayvancılığın önem', visualAction: 'Sürü siluetleri mevsimsel güzergâh boyunca ilerler.', animationId: 'herd-move', learningPurpose: 'Hareketli ekonomik yapıyı somutlaştırmak.' },
      { id: 'c03-3', phrase: 'konargöçer yaşam', visualAction: 'Otağ çadırları ve taşınabilir yaşam unsurları belirginleşir.', animationId: 'yurt-group', learningPurpose: 'Göktürk yaşam biçimini göstermek.' },
      { id: 'c03-4', phrase: 'yerleşik yaşam gelişti', visualAction: 'Dönüşüm çizgisi kayarak yerleşik Uygur kentini açar.', animationId: 'wipe-transform', learningPurpose: 'İki yaşam biçimi arasındaki farkı göstermek.' },
      { id: 'c03-5', phrase: 'Kalıcı evler, mabetler', visualAction: 'Evler, mabet çatıları ve tarım çizgileri yükselir.', animationId: 'city-rise', learningPurpose: 'Yerleşik yaşamın mimari ve ekonomik sonuçlarını göstermek.' },
    ],
    visualLayers: {
      background: 'Açık gökyüzü–bozkır gradyanı ve mimari kılavuz çizgileri.',
      primaryVisual: 'Konargöçer → Yerleşik canlı clip-path dönüşüm sahnesi.',
      cameraBehavior: 'Bozkır odağından hafif geri çekilerek dönüşümün bütününe açılma.',
    },
    typography: { headline: 'Konargöçerden Yerleşiğe', labels: ['Konargöçer Yaşam', 'Yerleşik Yaşam', 'Tarım & Mimari'], estimatedWordCount: 12 },
    motionDesign: { primaryAnimation: 'Canlı önce/sonra clip-path dönüşümü', supportingAnimations: ['Sürü hareketi', 'Tarım çizgileri', 'Mabet yükselmesi'], easing: 'easeInOutCubic', estimatedDurationSec: 30 },
    soundDesign: { sfx: ['soft-whoosh'], ambientMusic: false, notes: 'Yerleşik yaşama geçiş anında yumuşak geçiş sesi.' },
    transitionToNextScene: 'Mabet duvarına yaklaşılarak Manihaizm ve minyatür sanatına geçilir.',
    accessibilityNotes: ['Karakter içermez; siluet ve mimari odaklıdır'],
  },
  {
    sceneId: 'scene-04-manihaizm-ve-uygur-sanati',
    title: 'Manihaizm, Minyatür ve Uygur Sanatı',
    learningObjective: 'SB.6.3.1 — Uygurlarda inanç, yaşam biçimi ve sanat arasındaki ilişkiyi açıklamak.',
    archetype: 'macro-focus',
    narrationScript:
      'Uygurlar döneminde Bögü Kağan zamanında Manihaizm dini benimsendi. Bu dinin bazı mensupları için hayvansal gıdalara yönelik kısıtlamalar bulunuyordu. Yerleşik yaşamın diğer ekonomik ve coğrafi koşullarla birlikte gelişmesiyle kalıcı mimari eserler ve tarımsal faaliyetler önem kazandı. Duvar resimleri ve el yazması kitapları süsleyen minyatür sanatı da gelişti. Bezeklik Mağarası bu sanatın önemli örneklerini barındırır.',
    narrationSegments: [
      { id: 's04-1', text: 'Uygurlar döneminde Bögü Kağan zamanında Manihaizm dini benimsendi.' },
      { id: 's04-2', text: 'Bu dinin bazı mensupları için hayvansal gıdalara yönelik kısıtlamalar bulunuyordu.' },
      { id: 's04-3', text: 'Yerleşik yaşamın diğer ekonomik ve coğrafi koşullarla birlikte gelişmesiyle kalıcı mimari eserler ve tarımsal faaliyetler önem kazandı.' },
      { id: 's04-4', text: 'Duvar resimleri ve el yazması kitapları süsleyen minyatür sanatı da gelişti. Bezeklik Mağarası bu sanatın önemli örneklerini barındırır.' },
    ],
    visualTransformation: {
      initialState: 'Bezeklik Mağarası duvarını temsil eden stilize kemerli taş yüzey.',
      action: 'Kamera duvar yüzeyine yaklaşır; geometrik ve bitkisel Uygur desenleri katman katman çizilir, ardından neden-sonuç şeması inanç–tarım–sanat bağlantısını kurar.',
      finalState: 'Renkli stilize duvar resmi kesiti ve yanında dengeli yerleşik yaşam ilişki şeması.',
      physicalMovement: 'SVG path çizimi, zoom odaklanması ve katmanlı renk dolumu.',
      educationalMeaning: 'Yerleşik hayatı tek nedene indirgemeden inanç ile sanat arasındaki etkileşimi gösterir.',
    },
    cueBeats: [
      { id: 'c04-1', phrase: 'Bögü Kağan', visualAction: 'Dönem etiketi ve kemerli mağara çerçevesi açılır.', animationId: 'arch-open', learningPurpose: 'Tarihsel bağlamı kurmak.' },
      { id: 'c04-2', phrase: 'hayvansal gıdalara', visualAction: 'İnanç–tarım–yerleşik yaşam şema bağlantısı çizilir.', animationId: 'manichaeism-link', learningPurpose: 'Kısıtlamanın tarıma etkisini göstermek.' },
      { id: 'c04-3', phrase: 'yerleşik yaşamın', visualAction: 'Mabet ve tarım simgesi duvar yapısıyla ilişkilendirilir.', animationId: 'temple-link', learningPurpose: 'Çok nedenli gelişimi vurgulamak.' },
      { id: 'c04-4', phrase: 'minyatür sanatı da', visualAction: 'Özgün stilize duvar resmi desenleri katman katman boyanır.', animationId: 'fresco-draw', learningPurpose: 'Minyatür sanatının estetiğini göstermek.' },
      { id: 'c04-5', phrase: 'Bezeklik Mağarası', visualAction: 'Tarihî mekân etiketi belirginleşir.', animationId: 'bezeklik-tag', learningPurpose: 'Somut tarihî örneği tanıtmak.' },
    ],
    visualLayers: {
      background: 'Sıcak kâğıt/taş dokulu açık yüzey.',
      primaryVisual: 'Stilize Bezeklik duvar kemeri ve katmanlı geometrik minyatür paneli.',
      secondaryVisual: 'Sağda ince neden-sonuç bağlantı çizgileri.',
      cameraBehavior: 'Genel duvar kemerinden desen detayına kontrollü zoom.',
    },
    typography: { headline: 'Uygur Sanatı ve Bezeklik', labels: ['Bögü Kağan', 'Manihaizm', 'Minyatür', 'Bezeklik'], estimatedWordCount: 12 },
    motionDesign: { primaryAnimation: 'Katmanlı desen çizimi ve zoom odak', supportingAnimations: ['Şema bağlantı çizgisi'], easing: 'easeInOutCubic', estimatedDurationSec: 30 },
    soundDesign: { sfx: ['soft-pop'], ambientMusic: false, notes: 'Desen tamamlanmasında hafif onay sesi.' },
    transitionToNextScene: 'Duvar desenleri geometrik devlet yönetimi çizgilerine dönüşür.',
    accessibilityNotes: ['Stilize illüstrasyon olduğu etiketle belirtilir'],
  },
  {
    sceneId: 'scene-05-kut-kurultay-tore',
    title: 'Kut, Kurultay ve Töre: Devlet Nasıl Yönetilirdi?',
    learningObjective: 'SB.6.3.1 — Kut, kurultay (hatun dahil) ve töre (adalet, iyilik, eşitlik, insanlık, yargu) ilişkilerini kavramak.',
    archetype: 'process-flow',
    narrationScript:
      'İlk Türk devletlerinde hükümdarın yönetme yetkisinin Gök Tanrı tarafından verildiğine inanılırdı. Buna kut anlayışı denirdi. Ancak hükümdar devlet işlerinde tek başına hareket etmezdi. Kurultay veya toy adı verilen mecliste siyasi, askerî ve ekonomik meseleler görüşülürdü. Hükümdarın eşi hatun da devlet işlerinde önemli görevler üstlenirdi. Töre ise adalet, iyilik, eşitlik ve insanlık gibi ilkeleri içeren hukuk kurallarıydı; yarguda uygulanır ve hükümdarın yetkilerini de sınırlandırırdı.',
    narrationSegments: [
      { id: 's05-1', text: 'İlk Türk devletlerinde hükümdarın yönetme yetkisinin Gök Tanrı tarafından verildiğine inanılırdı. Buna kut anlayışı denirdi.' },
      { id: 's05-2', text: 'Ancak hükümdar devlet işlerinde tek başına hareket etmezdi. Kurultay veya toy adı verilen mecliste siyasi, askerî ve ekonomik meseleler görüşülürdü.' },
      { id: 's05-3', text: 'Hükümdarın eşi hatun da devlet işlerinde önemli görevler üstlenirdi.' },
      { id: 's05-4', text: 'Töre ise adalet, iyilik, eşitlik ve insanlık gibi ilkeleri içeren hukuk kurallarıydı; yarguda uygulanır ve hükümdarın yetkilerini de sınırlandırırdı.' },
    ],
    visualTransformation: {
      initialState: 'Merkezde sade kağanlık mührü ve çevresinde henüz bağlanmamış üç kavram noktası.',
      action: 'Üstten Kut ışını iner; solda Kurultay dairesi ve Hatun düğümü açılır; sağda Töre taş tableti üzerinde dört ilke ve yargu belirir. Sonunda hükümdardan çıkan yetki oku töre sınırında fiziksel olarak durur.',
      finalState: 'Yönetme yetkisi, danışma meclisi ve hukuk sınırı arasındaki denge diyagramı tamamlanır.',
      physicalMovement: 'Akış çizgileri, dairesel meclis açılışı ve yetki okunun sınır bariyerinde durması.',
      educationalMeaning: 'Kut (inanç/yetki) ile Töre (hukuk/sınır) arasındaki temel ayrımı netleştirir.',
    },
    cueBeats: [
      { id: 'c05-1', phrase: 'Gök Tanrı', visualAction: 'Kut ışını üstten kağanlık sembolüne bağlanır.', animationId: 'kut-beam', learningPurpose: 'Yetkinin kaynağını göstermek.' },
      { id: 'c05-2', phrase: 'Kurultay veya toy', visualAction: 'Dairesel meclis düzeni ve danışma okları açılır.', animationId: 'kurultay-ring', learningPurpose: 'Ortak danışma geleneğini göstermek.' },
      { id: 'c05-3', phrase: 'hatun da', visualAction: 'Hatun temsil düğümü meclis halkasına bağlanır.', animationId: 'hatun-link', learningPurpose: 'Hatunun siyasi rolünü vurgulamak.' },
      { id: 'c05-4', phrase: 'Töre ise adalet', visualAction: 'Töre ilkeleri (adalet, iyilik, eşitlik, insanlık) ve yargu açılır.', animationId: 'tore-tablet', learningPurpose: 'Hukuk düzeninin içeriğini tanıtmak.' },
      { id: 'c05-5', phrase: 'yetkilerini de sınırlandırırdı', visualAction: 'Yetki çizgisi töre bariyerine ulaşıp durur.', animationId: 'authority-stop', learningPurpose: 'Hukukun üstünlüğü ilkesini fiziksel olarak göstermek.' },
    ],
    visualLayers: {
      background: 'Açık gridli nötr yüzey.',
      primaryVisual: 'Merkezi kağanlık sembolü ve üç kollu denge diyagramı.',
      cameraBehavior: 'Sabit geniş çerçeve, aktif düğüm vurgulu.',
    },
    typography: { headline: 'Kut, Kurultay ve Töre', labels: ['Kut', 'Kurultay / Toy', 'Hatun', 'Töre', 'Yargu'], estimatedWordCount: 15 },
    motionDesign: { primaryAnimation: 'Yetki akışının töre sınırında durması', supportingAnimations: ['Meclis halkası çizimi', 'İlke düğümleri'], easing: 'easeOutCubic', estimatedDurationSec: 34 },
    soundDesign: { sfx: ['soft-impact'], ambientMusic: false, notes: 'Yetki okunun töre sınırında durduğu anda yumuşak vurgu.' },
    transitionToNextScene: 'Töre çizgileri 10×10 askerî birlik geometrisine dönüşür.',
    accessibilityNotes: ['Kut ve Töre renk ve şekil olarak açıkça ayrıştırılır'],
  },
  {
    sceneId: 'scene-06-onluk-sistem-ve-ordu',
    title: 'Onluk Sistem ve Türk Ordu Yapısı',
    learningObjective: 'SB.6.3.1 — Onluk sistemi, ordu-millet anlayışını ve Turan taktiğini şematik olarak açıklamak.',
    archetype: 'data-visualization',
    narrationScript:
      'Mete Han döneminde MÖ 209 yılıyla ilişkilendirilen onluk sistem, Türk ordusunun düzenli birliklere ayrılmasını sağladı. Askerî yapı on, yüz, bin ve tümen gibi bölümlere ayrılıyordu. İlk Türk toplumlarında ordu-millet anlayışı yaygındı. Savaşlarda kullanılan Turan taktiğinde ise sahte geri çekilme ve pusu önemli bir yer tutuyordu.',
    narrationSegments: [
      { id: 's06-1', text: 'Mete Han döneminde MÖ 209 yılıyla ilişkilendirilen onluk sistem, Türk ordusunun düzenli birliklere ayrılmasını sağladı.' },
      { id: 's06-2', text: 'Askerî yapı on, yüz, bin ve tümen gibi bölümlere ayrılıyordu.' },
      { id: 's06-3', text: 'İlk Türk toplumlarında ordu-millet anlayışı yaygındı.' },
      { id: 's06-4', text: 'Savaşlarda kullanılan Turan taktiğinde ise sahte geri çekilme ve pusu önemli bir yer tutuyordu.' },
    ],
    visualTransformation: {
      initialState: 'Açık zemin üzerinde 10 küçük nokta birimi.',
      action: 'Noktalar sırayla 10 (onluk), 100 (yüzlük), 1.000 (binlik) ve 10.000 (tümen) hiyerarşisine dönüşür; sağda Turan taktiğinde merkez birlik kontrollü geri çekilir, iki yan kanat kuşatma yayı çizer.',
      finalState: 'Sol tarafta kademeli onluk sistem grafiği, sağ tarafta şematik Turan taktiği hareketi.',
      physicalMovement: 'Geometrik birlik gruplaması ve vektörel kuşatma yolu animasyonu.',
      educationalMeaning: 'Örgütlenme mantığını ve taktiksel hareketi şiddet içermeden anlaşılır kılar.',
    },
    cueBeats: [
      { id: 'c06-1', phrase: 'onluk sistem', visualAction: '10 birimlik grup bir çerçevede birleşir ve MÖ 209 etiketi belirir.', animationId: 'ten-unit', learningPurpose: 'Sistemin temelini göstermek.' },
      { id: 'c06-2', phrase: 'on, yüz, bin ve tümen', visualAction: 'Hiyerarşi çubukları ve sayıları kademeli büyür.', animationId: 'hierarchy-grow', learningPurpose: 'Örgütlenme ölçeğini kavratmak.' },
      { id: 'c06-3', phrase: 'ordu-millet anlayışı', visualAction: 'Toplum–ordu birleşik etiketi ve çemberi belirir.', animationId: 'nation-army', learningPurpose: 'Sosyal bağı göstermek.' },
      { id: 'c06-4', phrase: 'sahte geri çekilme', visualAction: 'Merkez ok kontrollü geriye kayar.', animationId: 'retreat-move', learningPurpose: 'Taktik aşamasını canlandırmak.' },
      { id: 'c06-5', phrase: 'pusu önemli', visualAction: 'İki yan kanat yayı ileri kapanarak kuşatma alanını oluşturur.', animationId: 'pincer-close', learningPurpose: 'Hilal/Turan taktiğini somutlaştırmak.' },
    ],
    visualLayers: {
      background: 'Temiz teknik diyagram zemini.',
      primaryVisual: 'Sol: onluk sistem veri hiyerarşisi. Sağ: şematik Turan taktiği vektörleri.',
      cameraBehavior: 'Sol panelden sağ panele yumuşak odak geçişi.',
    },
    typography: { headline: 'Onluk Sistem ve Ordu', labels: ['MÖ 209', 'Onluk', 'Yüzlük', 'Binlik', 'Tümen', 'Turan Taktiği'], estimatedWordCount: 13 },
    motionDesign: { primaryAnimation: 'Nokta gruplaması ve vektörel kuşatma yayı', supportingAnimations: ['Bar büyümesi'], easing: 'easeInOutCubic', estimatedDurationSec: 28 },
    soundDesign: { sfx: ['tick', 'soft-whoosh'], ambientMusic: false, notes: 'Sadece taktik yay hareketinde hafif geçiş sesi.' },
    transitionToNextScene: 'Birim düzeni aileden devlete uzanan toplumsal yapıya dönüşür.',
    accessibilityNotes: ['Şiddet veya savaş sahnesi içermez'],
  },
  {
    sceneId: 'scene-07-toplum-ekonomi-balbal',
    title: 'Türk Toplumu, Ekonomi ve Balbal',
    learningObjective: 'SB.6.3.1 — Oguş–devlet yapısını, hayvancılık ve madenciliği, balbal ile taş heykel ayrımını kavratmak.',
    archetype: 'interface-simulation',
    narrationScript:
      'İlk Türk toplumlarında sosyal hayatın temeli oguş adı verilen aileydi. Ailelerin birleşmesiyle sülaleler, sülalelerin birleşmesiyle boylar, boyların birleşmesiyle millet ve milletin örgütlenmesiyle devlet oluşurdu. Bozkır koşulları at ve koyun yetiştiriciliğini önemli bir geçim kaynağı hâline getirmişti. Türkler demircilik ve madencilikte de gelişerek kılıç, mızrak ve temren üretti. Balballar ise ölen savaşçıların anısına dikilen taş anıtlarla ilişkiliydi; ancak her insan biçimli taş heykel balbal değildir.',
    narrationSegments: [
      { id: 's07-1', text: 'İlk Türk toplumlarında sosyal hayatın temeli oguş adı verilen aileydi.' },
      { id: 's07-2', text: 'Ailelerin birleşmesiyle sülaleler, sülalelerin birleşmesiyle boylar, boyların birleşmesiyle millet ve milletin örgütlenmesiyle devlet oluşurdu.' },
      { id: 's07-3', text: 'Bozkır koşulları at ve koyun yetiştiriciliğini önemli bir geçim kaynağı hâline getirmişti.' },
      { id: 's07-4', text: 'Türkler demircilik ve madencilikte de gelişerek kılıç, mızrak ve temren üretti.' },
      { id: 's07-5', text: 'Balballar ise ölen savaşçıların anısına dikilen taş anıtlarla ilişkiliydi; ancak her insan biçimli taş heykel balbal değildir.' },
    ],
    visualTransformation: {
      initialState: 'Sade bir tarih inceleme paneli içinde tek bir "Oguş (Aile)" halkası.',
      action: 'Sekmeler ilerledikçe halkalar birleşerek Devlet yapısını kurar; ikinci sekmede at/koyun ve metal işleme (kılıç, mızrak, temren) belirir; son sekmede yan yana yalın dikili balbal taşı ile işlenmiş taş heykel farkı çizilir.',
      finalState: 'Sosyal yapı, bozkır ekonomisi ve balbal–taş heykel karşılaştırma görünümü.',
      physicalMovement: 'İç içe halka birleşmesi, sekme geçişi, silah kontur çizimi ve taş anıt karşılaştırması.',
      educationalMeaning: 'Toplumsal bütünlüğü ve balbal kavramına dair yaygın kavram yanılgısını düzeltir.',
    },
    cueBeats: [
      { id: 'c07-1', phrase: 'oguş adı verilen', visualAction: 'Merkezdeki Oguş halkası açılır.', animationId: 'ogus-open', learningPurpose: 'Toplumsal temeli tanıtmak.' },
      { id: 'c07-2', phrase: 'boyların birleşmesiyle millet', visualAction: 'Sülale, Boy, Millet ve Devlet halkaları iç içe genişler.', animationId: 'rings-expand', learningPurpose: 'Devlete uzanan örgütlenmeyi göstermek.' },
      { id: 'c07-3', phrase: 'at ve koyun yetiştiriciliğini', visualAction: 'Ekonomi panelinde hayvancılık simgesi belirir.', animationId: 'pastoral-tab', learningPurpose: 'Temel geçim kaynağını göstermek.' },
      { id: 'c07-4', phrase: 'kılıç, mızrak ve temren', visualAction: 'Demircilik çiziminde kılıç, mızrak ve ok ucu (temren) çizilir.', animationId: 'smith-draw', learningPurpose: 'Maden işçiliğini somutlaştırmak.' },
      { id: 'c07-5', phrase: 'her insan biçimli taş heykel', visualAction: 'Balbal (yalın dikili taş) ile işlenmiş taş heykel ayrım çizgisi açılır.', animationId: 'balbal-compare', learningPurpose: 'Tarihsel kavram ayrımını sağlamak.' },
    ],
    visualLayers: {
      background: 'Açık araştırma arayüzü zemini.',
      primaryVisual: 'Üç aşamalı etkileşimli sekme görünümü (Toplum → Ekonomi → Balbal).',
      cameraBehavior: 'Sabit arayüz, sekme içi akışkan odak.',
    },
    typography: { headline: 'Toplum, Ekonomi ve Balbal', labels: ['Oguş', 'Boy', 'Devlet', 'Temren', 'Balbal', 'Taş Heykel'], estimatedWordCount: 16 },
    motionDesign: { primaryAnimation: 'Sekme bazlı dönüşüm ve iç içe halka büyümesi', supportingAnimations: ['Metal çizimi', 'Karşılaştırma ayrımı'], easing: 'easeOutCubic', estimatedDurationSec: 38 },
    soundDesign: { sfx: ['soft-pop'], ambientMusic: false, notes: 'Sekme geçişlerinde hafif ton.' },
    transitionToNextScene: 'Taş anıt çizgileri Mescid-i Nebevî mimari planına dönüşür.',
    accessibilityNotes: ['Balbal ve heykel farkı bilimsel temkinlilikle sunulur'],
  },
  {
    sceneId: 'scene-08-suffe-ve-kuttab',
    title: 'Suffe, Küttâb ve Eğitimin Kurumsallaşması',
    learningObjective: 'SB.6.3.2 — Erken dönem İslam medeniyetinde Suffe, Küttâb ve Tıbb-ı Nebevî (Hendek Savaşı sağlık çadırı) uygulamalarını açıklamak.',
    archetype: 'macro-focus',
    narrationScript:
      "İslam medeniyetinde eğitim faaliyetleri erken dönemlerden itibaren önem kazandı. Mescid-i Nebevî'nin arka kısmında bulunan Suffe, ilk İslam eğitim kurumlarından biri olarak kabul edilir; burada öğrenme faaliyetleri yürütülürdü. Küttâb adı verilen kurumlarda ise çocuklara okuma yazma ve temel dinî bilgiler öğretilirdi. Sağlık alanında da Tıbb-ı Nebevî anlayışı ve Hendek Savaşı sırasında yaralıların bakımının yapıldığı sağlık çadırı önemli örneklerdendir.",
    narrationSegments: [
      { id: 's08-1', text: "İslam medeniyetinde eğitim faaliyetleri erken dönemlerden itibaren önem kazandı." },
      { id: 's08-2', text: "Mescid-i Nebevî'nin arka kısmında bulunan Suffe, ilk İslam eğitim kurumlarından biri olarak kabul edilir; burada öğrenme faaliyetleri yürütülürdü." },
      { id: 's08-3', text: 'Küttâb adı verilen kurumlarda ise çocuklara okuma yazma ve temel dinî bilgiler öğretilirdi.' },
      { id: 's08-4', text: 'Sağlık alanında da Tıbb-ı Nebevî anlayışı ve Hendek Savaşı sırasında yaralıların bakımının yapıldığı sağlık çadırı önemli örneklerdendir.' },
    ],
    visualTransformation: {
      initialState: 'Mescid-i Nebevî’nin sade mimari kuşbakışı planı.',
      action: 'Kamera arka gölgelik bölümdeki Suffe’ye yaklaşır; ardından Küttâb yazı levhası ve kalemi belirir; son olarak kenarda Hendek Savaşı sağlık çadırı (Tıbb-ı Nebevî) simgesi açılır.',
      finalState: 'Eğitim ve erken sağlık uygulamalarının kurumsal yerlerini gösteren şematik görünüm.',
      physicalMovement: 'Mimari plan üzerinde zoom-in, alan vurgusu, yazı aracı çizimi.',
      educationalMeaning: 'Eğitim ve bakımın erken dönemde düzenli mekânlarda başladığını gösterir (modern hastaneyle özdeşleştirmeden).',
    },
    cueBeats: [
      { id: 'c08-1', phrase: 'Mescid-i Nebevî', visualAction: 'Sade mimari avlu ve revak planı çizilir.', animationId: 'mosque-plan', learningPurpose: 'Mekânsal bağlamı kurmak.' },
      { id: 'c08-2', phrase: 'arka kısmında bulunan Suffe', visualAction: 'Kamera Suffe alanına yaklaşır ve vurgu çemberi oluşur.', animationId: 'suffe-zoom', learningPurpose: 'Suffe’nin konumunu ve işlevini göstermek.' },
      { id: 'c08-3', phrase: 'Küttâb adı verilen', visualAction: 'Küttâb yazı levhası ve kamış kalem çizimi belirir.', animationId: 'kuttab-open', learningPurpose: 'Çocuk eğitimi kurumunu tanıtmak.' },
      { id: 'c08-4', phrase: 'Tıbb-ı Nebevî', visualAction: 'Hendek Savaşı sağlık çadırı sembolik şeması kenarda açılır.', animationId: 'tent-open', learningPurpose: 'Erken dönem sağlık uygulamasını doğru sınırla anlatmak.' },
    ],
    visualLayers: {
      background: 'İnce mimari kılavuz çizgili açık zemin.',
      primaryVisual: 'Mescid-i Nebevî planı → Suffe zoom → Küttâb → Sağlık çadırı.',
      cameraBehavior: 'Genel plandan Suffe’ye yaklaşma, sonra yatay açılma.',
    },
    typography: { headline: 'Suffe ve Küttâb', labels: ['Mescid-i Nebevî', 'Suffe', 'Küttâb', 'Tıbb-ı Nebevî'], estimatedWordCount: 11 },
    motionDesign: { primaryAnimation: 'Mimari plan üzerinde zoom ve kesit dönüşümü', supportingAnimations: ['Yazı aracı çizimi', 'Çadır açılımı'], easing: 'easeInOutCubic', estimatedDurationSec: 32 },
    soundDesign: { sfx: ['soft-whoosh'], ambientMusic: false, notes: 'Plan üzerinde yaklaşmada yumuşak geçiş.' },
    transitionToNextScene: 'Yazı yüzeyi açılarak Medine Vesikası belgesine dönüşür.',
    accessibilityNotes: ['Tarihî sağlık çadırı modern hastane gibi gösterilmez'],
  },
  {
    sceneId: 'scene-09-medine-vesikasi-dort-halife',
    title: 'Medine Vesikası ve Dört Halife Dönemi',
    learningObjective: 'SB.6.3.2 — Medine Vesikası’nı ve Dört Halife dönemindeki kurumsal gelişmeleri (622 Hicri takvim dahil) kavramak.',
    archetype: 'process-flow',
    narrationScript:
      "Medine Vesikası, Medine'de yaşayan farklı toplumsal ve dinî grupların ilişkilerini düzenleyen ilk yazılı anayasal belgelerden biri olarak kabul edilir; toplumsal barış ve ortak sorumlulukları esas alıyordu. Dört Halife döneminde devlet kurumları gelişti. Hz. Ebu Bekir döneminde Kur'an-ı Kerim kitap hâline getirildi, Hz. Osman döneminde çoğaltıldı. Hz. Ömer döneminde kadılık teşkilatı, Beytülmal ve 622 yılını başlangıç kabul eden Hicri takvim uygulaması önem kazandı.",
    narrationSegments: [
      { id: 's09-1', text: "Medine Vesikası, Medine'de yaşayan farklı toplumsal ve dinî grupların ilişkilerini düzenleyen ilk yazılı anayasal belgelerden biri olarak kabul edilir; toplumsal barış ve ortak sorumlulukları esas alıyordu." },
      { id: 's09-2', text: "Hz. Ebu Bekir döneminde Kur'an-ı Kerim kitap hâline getirildi, Hz. Osman döneminde çoğaltıldı." },
      { id: 's09-3', text: 'Hz. Ömer döneminde kadılık teşkilatı, Beytülmal ve 622 yılını başlangıç kabul eden Hicri takvim uygulaması önem kazandı.' },
    ],
    visualTransformation: {
      initialState: 'Açık parşömen belge ve kenarlarında henüz bağlanmamış üç topluluk düğümü.',
      action: 'Farklı topluluklar ortak sorumluluk ve barış hatlarıyla belgede birleşir. Ardından sağa kayarak Hz. Ebu Bekir (sayfaların tek Mushaf’ta toplanması), Hz. Osman (nüshaların çoğalması) ve Hz. Ömer (kadılık terazisi, Beytülmal sandığı, 622 Hicri takvim çizgisi) adımları akar.',
      finalState: 'Sol: Medine Vesikası ilişki ağı; Sağ: Dört Halife kurumsallaşma akışı.',
      physicalMovement: 'Bağlantı çizgisi çizimi, sayfaların birleşmesi ve nüsha çoğalması, 622 zaman işareti.',
      educationalMeaning: 'Toplumsal sözleşme ile devlet kurumlaşmasını tarihsel dönemleri karıştırmadan gösterir.',
    },
    cueBeats: [
      { id: 'c09-1', phrase: 'farklı toplumsal ve dinî', visualAction: 'Topluluk düğümleri arasındaki barış çizgileri çizilir.', animationId: 'vesika-lines', learningPurpose: 'Birlikte yaşama ilkesini göstermek.' },
      { id: 'c09-2', phrase: 'Hz. Ebu Bekir döneminde', visualAction: 'Dağınık yazılı yapraklar birleşip tek kitap olur.', animationId: 'quran-compile', learningPurpose: 'Cem (derleme) aşamasını göstermek.' },
      { id: 'c09-3', phrase: 'Hz. Osman döneminde çoğaltıldı', visualAction: 'Tek kitaptan çoğalan nüsha çizgileri açılır.', animationId: 'quran-copy', learningPurpose: 'Çoğaltma aşamasını ayırmak.' },
      { id: 'c09-4', phrase: 'kadılık teşkilatı, Beytülmal', visualAction: 'Terazi, hazine ve 622 Hicri takvim çizgisi açılır.', animationId: 'omar-institutions', learningPurpose: 'Hz. Ömer dönemi kurumlarını netleştirmek.' },
    ],
    visualLayers: {
      background: 'Açık parşömen dokulu zemin.',
      primaryVisual: 'Sol: Medine Vesikası şeması. Sağ: Dört Halife kurumsal akış diyagramı.',
      cameraBehavior: 'Belge merkezinden sağ kurumsal sütuna kontrollü pan.',
    },
    typography: { headline: 'Medine Vesikası ve Kurumlaşma', labels: ['Medine Vesikası', 'Kadılık', 'Beytülmal', 'Hicri 622'], estimatedWordCount: 14 },
    motionDesign: { primaryAnimation: 'Belge ağ çizimi ve kitap birleşmesi/çoğalması', supportingAnimations: ['622 takvim ekseni'], easing: 'easeOutCubic', estimatedDurationSec: 36 },
    soundDesign: { sfx: ['soft-pop'], ambientMusic: false, notes: 'Sadece kurumsal dönüşümde hafif vurgu.' },
    transitionToNextScene: '622 takvim çizgisi uzayarak Emevîler zaman haritasına bağlanır.',
    accessibilityNotes: ['"İlk yazılı anayasal belgelerden biri" temkinli ifadesi kullanılır'],
  },
  {
    sceneId: 'scene-10-emeviler-ve-endulus',
    title: 'Emevîler ve Endülüs Emevîleri',
    learningObjective: 'SB.6.3.2 — Emevîler (Abdülmelik, mevali politikası) ve Endülüs Emevîleri (Kurtuba Ulu Camii) gelişmelerini ayırt etmek.',
    archetype: 'timeline-map',
    narrationScript:
      "Emevîler döneminde devlet yönetiminde ve kültür hayatında önemli değişiklikler yaşandı. Abdülmelik döneminde ilk müstakil İslam parası bastırıldı ve Arapça resmî dil hâline getirildi. Emevîlerin İspanya'daki devamı olan Endülüs Emevîleri, kütüphaneleri ve bilimsel faaliyetleriyle tanındı. Kurtuba Ulu Camii, bu dönemin önemli mimari eserlerinden biridir. Emevîler dönemindeki mevali politikası ise Arap olmayan Müslümanların ayrımcılığa uğramasına neden oldu; Abbâsîler daha sonra bu eşitlikçi olmayan yaklaşımı terk etmiştir.",
    narrationSegments: [
      { id: 's10-1', text: 'Emevîler döneminde devlet yönetiminde ve kültür hayatında önemli değişiklikler yaşandı.' },
      { id: 's10-2', text: 'Abdülmelik döneminde ilk müstakil İslam parası bastırıldı ve Arapça resmî dil hâline getirildi.' },
      { id: 's10-3', text: "Emevîlerin İspanya'daki devamı olan Endülüs Emevîleri, kütüphaneleri ve bilimsel faaliyetleriyle tanındı. Kurtuba Ulu Camii, bu dönemin önemli mimari eserlerinden biridir." },
      { id: 's10-4', text: 'Emevîler dönemindeki mevali politikası ise Arap olmayan Müslümanların ayrımcılığa uğramasına neden oldu; Abbâsîler daha sonra bu eşitlikçi olmayan yaklaşımı terk etmiştir.' },
    ],
    visualTransformation: {
      initialState: 'Orta Doğu’dan İspanya’ya uzanan sade Akdeniz havzası haritası.',
      action: 'Doğu’da Abdülmelik para dairesi ve Arapça resmî belge belirir; harita batıya kayıp Kurtuba’ya ulaşır, Kurtuba Ulu Camii’nin çift katlı kemerleri çizilir; altta mevali ayrım şeması gösterilir.',
      finalState: 'Siyasi, kültürel ve mimari katmanların harita üzerinde yerleştiği Endülüs–Emevî özeti.',
      physicalMovement: 'Harita batı pan hareketi, para kabartma çizimi, kemer mimari çizimi.',
      educationalMeaning: 'Emevî idari yenilikleri ile Endülüs kültür mirasını ve mevali farkını netleştirir.',
    },
    cueBeats: [
      { id: 'c10-1', phrase: 'Abdülmelik döneminde', visualAction: 'Dönem imleci Şam/Orta Doğu merkezine oturur.', animationId: 'abdulmalik-pin', learningPurpose: 'Zaman ve yeri bağlamak.' },
      { id: 'c10-2', phrase: 'ilk müstakil İslam parası', visualAction: 'Altın dinar dairesi ve kaligrafik hat çizilir.', animationId: 'coin-draw', learningPurpose: 'Ekonomik bağımsızlık sembolünü göstermek.' },
      { id: 'c10-3', phrase: 'Arapça resmî dil', visualAction: 'Belge üzerinde yazı dili dönüşür.', animationId: 'lang-shift', learningPurpose: 'İdari bütünleşmeyi göstermek.' },
      { id: 'c10-4', phrase: 'Endülüs Emevîleri', visualAction: 'Rota Akdeniz üzerinden İspanya’ya uzanır.', animationId: 'andalus-route', learningPurpose: 'Coğrafi yayılmayı göstermek.' },
      { id: 'c10-5', phrase: 'Kurtuba Ulu Camii', visualAction: 'Kurtuba kemerleri ve kütüphane çizgisi belirir.', animationId: 'cordoba-draw', learningPurpose: 'Mimari mirası görselleştirmek.' },
    ],
    visualLayers: {
      background: 'Açık Akdeniz harita ızgarası.',
      primaryVisual: 'Şam–Kurtuba harita rotası, para ve Kurtuba kemer çizimi.',
      secondaryVisual: 'Altta sade mevali politika şeması.',
      cameraBehavior: 'Doğu merkezden batı Endülüs’e akıcı pan.',
    },
    typography: { headline: 'Emevîler ve Endülüs', labels: ['Abdülmelik', 'Endülüs', 'Kurtuba', 'Mevali'], estimatedWordCount: 13 },
    motionDesign: { primaryAnimation: 'Harita rotası ve Kurtuba kemer çizimi', supportingAnimations: ['Para çizimi', 'Mevali şeması'], easing: 'easeInOutCubic', estimatedDurationSec: 36 },
    soundDesign: { sfx: ['soft-whoosh'], ambientMusic: false, notes: 'Endülüs rotasında yumuşak geçiş.' },
    transitionToNextScene: 'Kurtuba kütüphane hatları Bağdat’taki Beytülhikme’ye akar.',
    accessibilityNotes: ['Mevali kavramı aşırı genelleme olmadan sade biçimde açıklanır'],
  },
  {
    sceneId: 'scene-11-beytulhikme',
    title: 'Beytülhikme: Bilgi Nasıl Ortak Miras Oldu?',
    learningObjective: 'SB.6.3.2 — Beytülhikme’de farklı medeniyet birikimlerinin korunması, tercümesi ve geliştirilmesini kavramak.',
    archetype: 'interface-simulation',
    narrationScript:
      "Abbâsîler döneminde Bağdat'ta kurulan Beytülhikme, önemli bir bilim ve tercüme merkeziydi. Burada farklı medeniyetlerden gelen eserler Arapçaya çevriliyor, inceleniyor ve bilimsel çalışmalar için kullanılıyordu. Yunan, Hint ve İran kültürlerinin bilgi birikimi korunuyor ve geliştiriliyordu. Böylece bilimsel bilgi farklı toplumlar arasında aktarılıyor ve insanlığın ortak mirasına dönüşüyordu.",
    narrationSegments: [
      { id: 's11-1', text: "Abbâsîler döneminde Bağdat'ta kurulan Beytülhikme, önemli bir bilim ve tercüme merkeziydi." },
      { id: 's11-2', text: 'Burada farklı medeniyetlerden gelen eserler Arapçaya çevriliyor, inceleniyor ve bilimsel çalışmalar için kullanılıyordu.' },
      { id: 's11-3', text: 'Yunan, Hint ve İran kültürlerinin bilgi birikimi korunuyor ve geliştiriliyordu.' },
      { id: 's11-4', text: 'Böylece bilimsel bilgi farklı toplumlar arasında aktarılıyor ve insanlığın ortak mirasına dönüşüyordu.' },
    ],
    visualTransformation: {
      initialState: 'Bağdat konum işaretinden açılan Beytülhikme tercüme masası; solda Yunanca, Hintçe ve İran kökenli üç kapalı el yazması.',
      action: 'Üç el yazması açılır; içlerinden geometrik şekiller, rakamlar ve astronomi sembolleri çıkarak merkezdeki Arapça tercüme yüzeyine akar; karşılaştırılır, yeni hesaplama çizgileri eklenir ve sağda genişleyen bir ortak bilim ağı oluşturur.',
      finalState: 'Tek bir kaynaktan değil, çoklu kültürlerin birleşiminden doğan canlı bilgi ağı.',
      physicalMovement: 'Kitap açılışı, veri/sembol akış çizgileri, ağ düğümlerinin çoğalması.',
      educationalMeaning: 'Bilimin tek bir toplumun değil, insanlığın ortak birikiminin ürünü olduğunu somutlaştırır.',
    },
    cueBeats: [
      { id: 'c11-1', phrase: 'Bağdat', visualAction: 'Harita işareti açılıp Beytülhikme tercüme masasına dönüşür.', animationId: 'baghdad-open', learningPurpose: 'Mekânsal başlangıcı göstermek.' },
      { id: 'c11-2', phrase: 'Beytülhikme', visualAction: 'Merkez tercüme ve inceleme alanı vurgulanır.', animationId: 'house-focus', learningPurpose: 'Kurumu öne çıkarmak.' },
      { id: 'c11-3', phrase: 'farklı medeniyetlerden gelen', visualAction: 'Yunan, Hint ve İran kaynak el yazmaları açılır.', animationId: 'books-open', learningPurpose: 'Çoklu bilgi kaynaklarını göstermek.' },
      { id: 'c11-4', phrase: 'Arapçaya çevriliyor', visualAction: 'Semboller tercüme masasına akıp Arapça katmanlara dönüşür.', animationId: 'translate-flow', learningPurpose: 'Tercüme sürecini görselleştirmek.' },
      { id: 'c11-5', phrase: 'korunuyor ve geliştiriliyordu', visualAction: 'Yeni bağlantılar çoğalarak geniş ortak miras ağını kurar.', animationId: 'network-grow', learningPurpose: 'Bilgi geliştirme ve aktarımını göstermek.' },
    ],
    visualLayers: {
      background: 'Açık kütüphane–çalışma masası gridi.',
      primaryVisual: 'Üç kaynak el yazması → merkez tercüme masası → sağda genişleyen bilgi ağı.',
      cameraBehavior: 'Sol kaynaklardan merkeze, sonra sağdaki ağa akış.',
    },
    typography: { headline: 'Beytülhikme Tercüme Ağı', labels: ['Yunan', 'Hint', 'İran', 'Arapça Tercüme', 'Ortak Bilgi Ağı'], estimatedWordCount: 14 },
    motionDesign: { primaryAnimation: 'Çoklu kaynaktan ortak ağa akış simülasyonu', supportingAnimations: ['El yazması açılması', 'Düğüm parlaması'], easing: 'easeInOutCubic', estimatedDurationSec: 34 },
    soundDesign: { sfx: ['soft-whoosh', 'soft-pop'], ambientMusic: false, notes: 'Ağın tamamlanmasında yumuşak onay sesi.' },
    transitionToNextScene: 'Bilgi ağından bir tıp el yazması ayrılıp İbn-i Sina’ya geçer.',
    accessibilityNotes: ['Karakter yok; kitap, sembol ve geometrik çizimler kullanılır'],
  },
  {
    sceneId: 'scene-12-ibni-sina-ve-tip',
    title: 'İbn-i Sina ve Tıp Bilimi',
    learningObjective: 'SB.6.3.2 — İbn-i Sina’nın el-Kânûn fi’t-Tıbb eserini, Avrupa’daki etkisini ve Abbâsî yargı kurumu Kâdı’l-kudâtlığı tanımak.',
    archetype: 'macro-focus',
    narrationScript:
      "Abbâsîler döneminde ve sonraki İslam medeniyeti çevrelerinde önemli bilim insanları yetişti. Bunlardan biri İbn-i Sina'ydı. El-Kânûn fi't-Tıbb adlı eseri, tıp bilgisini sistemli biçimde ele alıyordu. Bu eser Avrupa'daki üniversitelerde de uzun yıllar kullanıldı. Böylece İslam medeniyetinde geliştirilen bilimsel çalışmalar farklı toplumların tıp eğitimini de etkiledi. Aynı dönemde Abbâsî yargı düzeninde baş kadılık makamı olan kâdı'l-kudâtlık kurumu da gelişti.",
    narrationSegments: [
      { id: 's12-1', text: "Abbâsîler döneminde ve sonraki İslam medeniyeti çevrelerinde önemli bilim insanları yetişti. Bunlardan biri İbn-i Sina'ydı." },
      { id: 's12-2', text: "El-Kânûn fi't-Tıbb adlı eseri, tıp bilgisini sistemli biçimde ele alıyordu." },
      { id: 's12-3', text: "Bu eser Avrupa'daki üniversitelerde de uzun yıllar kullanıldı. Böylece İslam medeniyetinde geliştirilen bilimsel çalışmalar farklı toplumların tıp eğitimini de etkiledi." },
      { id: 's12-4', text: "Aynı dönemde Abbâsî yargı düzeninde baş kadılık makamı olan kâdı'l-kudâtlık kurumu da gelişti." },
    ],
    visualTransformation: {
      initialState: 'Kapalı tarihî tıp eseri kapağı.',
      action: 'Kapak açılarak sayfalarında sistemli tıp şemaları (gözlem, teşhis, tedavi) ve başlık bağlantıları belirir; ardından sağda harita üzerinde Avrupa üniversitelerine uzanan aktarım çizgisi yayılır.',
      finalState: 'Açık el-Kânûn fi’t-Tıbb sayfası ve Avrupa eğitim ağıyla bağlantısı.',
      physicalMovement: 'Kitap kapağı dönüşümü, şema çizimi ve harita yayılım yayı.',
      educationalMeaning: 'Bilimsel sistemleştirmenin kültürlerarası uzun süreli etkisini gösterir.',
    },
    cueBeats: [
      { id: 'c12-1', phrase: 'İbn-i Sina', visualAction: 'Kitap kapağında isim ve dönem bandı belirir.', animationId: 'avicenna-cover', learningPurpose: 'Bilim insanını tanıtmak.' },
      { id: 'c12-2', phrase: 'el-Kânûn fi', visualAction: 'El yazması iki sayfa hâlinde açılır.', animationId: 'book-spread', learningPurpose: 'Temel eseri görünür kılmak.' },
      { id: 'c12-3', phrase: 'sistemli biçimde', visualAction: 'Gözlem–teşhis–tedavi bağlantı şemaları çizilir.', animationId: 'medical-flow', learningPurpose: 'Bilimsel düzeni göstermek.' },
      { id: 'c12-4', phrase: 'Avrupa', visualAction: 'Harita üzerinde üniversitelere uzanan bilgi yayılım oku çizilir.', animationId: 'europe-arc', learningPurpose: 'Evrensel etkiyi somutlaştırmak.' },
      { id: 'c12-5', phrase: 'kâdı\'l-kudâtlık', visualAction: 'Abbâsî yargı köprüsü etiketi alt köşede açılır.', animationId: 'qadi-note', learningPurpose: 'Dönem içi kurumsal doğruluğu tamamlamak.' },
    ],
    visualLayers: {
      background: 'Açık parşömen–buz grisi zemin.',
      primaryVisual: 'Açık tıp kitabı ve bağlantılı Avrupa aktarım haritası.',
      cameraBehavior: 'Kapalı kitaba odak → açılma → harita yayılımına geri çekilme.',
    },
    typography: { headline: "el-Kânûn fi't-Tıbb", labels: ['İbn-i Sina', 'Sistemli Tıp', 'Avrupa', "Kâdı'l-kudâtlık"], estimatedWordCount: 12 },
    motionDesign: { primaryAnimation: 'Kitap açılışı ve kültürlerarası yayılım yayı', supportingAnimations: ['Tıp şema çizimi'], easing: 'easeInOutCubic', estimatedDurationSec: 34 },
    soundDesign: { sfx: ['soft-whoosh'], ambientMusic: false, notes: 'Sayfa açılışında yumuşak geçiş.' },
    transitionToNextScene: 'Sayfadaki altın desenler İslam sanatları ve mimarisine dönüşür.',
    accessibilityNotes: ['Portresiz tipografik/belgesel temsil kullanılır'],
  },
  {
    sceneId: 'scene-13-hat-tezhip-mimari',
    title: 'Hüsn-ü Hat, Tezhip ve Mimari',
    learningObjective: 'SB.6.3.2 — Hüsn-ü hat, tezhip, Samerra Ulu Camii (Abbâsî) ve Kurtuba Ulu Camii (Endülüs) eserlerini ayırt etmek.',
    archetype: 'spatial-transformation',
    narrationScript:
      "İslam medeniyetinde kitap ve süsleme sanatları da gelişti. Hüsn-ü hat, güzel yazı yazma sanatıdır. Tezhip ise el yazması eserleri altın ve çeşitli süsleme desenleriyle bezeme sanatıdır. Mimari alanda Abbâsîler döneminde yapılan Samerra Ulu Camii'nin sarmal minaresi dikkat çeker. Endülüs'teki Kurtuba Ulu Camii ise farklı bir tarihî ve mimari geleneği temsil eder.",
    narrationSegments: [
      { id: 's13-1', text: 'İslam medeniyetinde kitap ve süsleme sanatları da gelişti. Hüsn-ü hat, güzel yazı yazma sanatıdır.' },
      { id: 's13-2', text: 'Tezhip ise el yazması eserleri altın ve çeşitli süsleme desenleriyle bezeme sanatıdır.' },
      { id: 's13-3', text: "Mimari alanda Abbâsîler döneminde yapılan Samerra Ulu Camii'nin sarmal minaresi dikkat çeker. Endülüs'teki Kurtuba Ulu Camii ise farklı bir tarihî ve mimari geleneği temsil eder." },
    ],
    visualTransformation: {
      initialState: 'Boş bir el yazması sayfası.',
      action: 'Önce kaligrafik hüsn-ü hat kıvrımları çizilir; ardından altın tezhip geometrik yıldız ve kenar süsleri açılır; sayfa sola çekilirken sağda Samerra’nın sarmal minaresi yukarı doğru çizilir ve yanında Kurtuba’nın kemerli mimari silueti yükselir.',
      finalState: 'Kitap sanatları (hat & tezhip) ile iki farklı coğrafyadan mimari eser karşılaştırması.',
      physicalMovement: 'Stroke çizimi, yıldız motif açılımı, sarmal minare yükselmesi.',
      educationalMeaning: 'Sanat ve mimari geleneğin coğrafya ve dönemle şekillendiğini görsel olarak gösterir.',
    },
    cueBeats: [
      { id: 'c13-1', phrase: 'Hüsn-ü hat', visualAction: 'Özgün kaligrafik çizgi akışı sayfa üzerinde çizilir.', animationId: 'hat-stroke', learningPurpose: 'Güzel yazı sanatını göstermek.' },
      { id: 'c13-2', phrase: 'Tezhip ise', visualAction: 'Altın geometrik ve bitkisel tezhip çerçevesi açılır.', animationId: 'tezhip-bloom', learningPurpose: 'Kitap süsleme sanatını göstermek.' },
      { id: 'c13-3', phrase: 'Samerra Ulu Camii', visualAction: 'Sarmal minare katman katman yükselir (Abbâsî / Irak).', animationId: 'samarra-rise', learningPurpose: 'Sarmal mimari yapıyı tanıtmak.' },
      { id: 'c13-4', phrase: 'Kurtuba Ulu Camii', visualAction: 'Çift katlı kemerli Kurtuba kesiti yanında yükselir (Endülüs / İspanya).', animationId: 'cordoba-side', learningPurpose: 'İki farklı mimari geleneği ayırmak.' },
    ],
    visualLayers: {
      background: 'İnce kâğıt dokulu açık yüzey.',
      primaryVisual: 'Sol: Hat ve tezhip sayfası. Sağ: Samerra ve Kurtuba mimari çizimleri.',
      cameraBehavior: 'Sayfadan mimari karşılaştırmaya yatay açılma.',
    },
    typography: { headline: 'Sanat ve Mimari', labels: ['Hüsn-ü Hat', 'Tezhip', 'Samerra', 'Kurtuba'], estimatedWordCount: 10 },
    motionDesign: { primaryAnimation: 'Kaligrafi ve mimari sarmal çizimi', supportingAnimations: ['Geometrik tezhip açılımı'], easing: 'easeInOutCubic', estimatedDurationSec: 32 },
    soundDesign: { sfx: ['soft-pop'], ambientMusic: false, notes: 'Sarmal minare tamamlanınca hafif ton.' },
    transitionToNextScene: 'Geometrik çizgiler düşünme soruları sahnesine dönüşür.',
    accessibilityNotes: ['Her yapının dönemi ve coğrafyası açıkça etiketlenir'],
  },
  {
    sceneId: 'scene-14-bilgiyi-sorgula',
    title: 'Bilgiyi Sorgula: Tarihî Çıkarımlar',
    learningObjective: 'SB.6.3.1 & SB.6.3.2 — Karşılaştırma, neden-sonuç ve çıkarım becerilerini 3 düşünme sorusuyla pekiştirmek.',
    archetype: 'knowledge-challenge',
    narrationScript:
      "Şimdi öğrendiklerimizi üç kısa soruyla sorgulayalım. Birinci soru: Uygurların yerleşik hayata geçmesi mimari ve sanat alanlarında hangi değişimleri desteklemiştir? Düşün. Cevap: Kalıcı evler, mabetler ve şehirler inşa edilmiş; tarım, duvar resimleri ve minyatür sanatı gelişmiştir. İkinci soru: Kut anlayışı hükümdara yönetme yetkisi verirken töre neden hükümdarın yetkilerini sınırlandırmıştır? Düşün. Cevap: Çünkü töre, adalet, eşitlik ve toplum düzenini koruyan ortak hukuk kurallarıdır. Üçüncü soru: Farklı medeniyetlerden gelen eserlerin çevrilip geliştirilmesi insanlığın ortak mirasına nasıl katkı sağlar? Düşün. Cevap: Bilginin korunmasını, farklı toplumlara aktarılmasını ve yeni buluşlarla zenginleşmesini sağlar.",
    narrationSegments: [
      { id: 's14-q1', text: 'Şimdi öğrendiklerimizi üç kısa soruyla sorgulayalım. Birinci soru: Uygurların yerleşik hayata geçmesi mimari ve sanat alanlarında hangi değişimleri desteklemiştir?', pauseAfterSec: 4 },
      { id: 's14-a1', text: 'Cevap: Kalıcı evler, mabetler ve şehirler inşa edilmiş; tarım, duvar resimleri ve minyatür sanatı gelişmiştir.' },
      { id: 's14-q2', text: 'İkinci soru: Kut anlayışı hükümdara yönetme yetkisi verirken töre neden hükümdarın yetkilerini sınırlandırmıştır?', pauseAfterSec: 4 },
      { id: 's14-a2', text: 'Cevap: Çünkü töre, adalet, eşitlik ve toplum düzenini koruyan ortak hukuk kurallarıdır.' },
      { id: 's14-q3', text: 'Üçüncü soru: Farklı medeniyetlerden gelen eserlerin çevrilip geliştirilmesi insanlığın ortak mirasına nasıl katkı sağlar?', pauseAfterSec: 4 },
      { id: 's14-a3', text: 'Cevap: Bilginin korunmasını, farklı toplumlara aktarılmasını ve yeni buluşlarla zenginleşmesini sağlar.' },
    ],
    visualTransformation: {
      initialState: 'Soru 1: Konargöçer çadır ile yerleşik şehir görselleri, cevap kapalı.',
      action: 'Her soruda ThinkTimer düşünme süresini gösterir; cevap yalnızca ilgili cevap segmenti başladığında görsel dönüşümle açılır (1: çadır→mabet/minyatür, 2: yetki oku töre sınırında durur, 3: 3 kitap ortak ağa bağlanır).',
      finalState: 'Üç çıkarım sorusu sırayla görsel dönüşümle çözülmüş olur.',
      physicalMovement: 'Görsel dönüşüm cevapları ve ThinkTimer geri sayımı.',
      educationalMeaning: 'Ezber yerine sorgulama ve çıkarım yapmayı teşvik eder.',
    },
    cueBeats: [
      { id: 'c14-1', phrase: 'Kalıcı evler, mabetler', visualAction: '1. sorunun cevabı açılır: çadır yerini mabet ve minyatüre bırakır.', animationId: 'q1-reveal', learningPurpose: 'Yerleşik yaşam–sanat bağını doğrulamak.' },
      { id: 'c14-2', phrase: 'İkinci soru', visualAction: '2. soruya geçilir: Kut, Kurultay ve Töre gösterilir.', animationId: 'q2-enter', learningPurpose: 'Yeni soruya odaklanmak.' },
      { id: 'c14-3', phrase: 'Çünkü töre, adalet', visualAction: '2. sorunun cevabı açılır: yetki çizgisi töre sınırında durur.', animationId: 'q2-reveal', learningPurpose: 'Hukukla sınırlandırma ilkesini doğrulamak.' },
      { id: 'c14-4', phrase: 'Üçüncü soru', visualAction: '3. soruya geçilir: farklı dillerdeki kitaplar görünür.', animationId: 'q3-enter', learningPurpose: 'Son çıkarım sorusuna odaklanmak.' },
      { id: 'c14-5', phrase: 'Bilginin korunmasını', visualAction: '3. sorunun cevabı açılır: kitaplar ortak ağda birleşir.', animationId: 'q3-reveal', learningPurpose: 'Ortak bilgi birikimi fikrini doğrulamak.' },
    ],
    visualLayers: {
      background: 'Temiz yüksek kontrast açık yüzey.',
      primaryVisual: 'Her soruya özel tek odaklı görsel dönüşüm sahnesi.',
      secondaryVisual: 'ThinkTimer (y=582, açıklama metninden >=48px aşağıda).',
      cameraBehavior: 'Sorular arası yumuşak geçiş.',
    },
    typography: { headline: 'Bilgiyi Sorgula', labels: ['Soru 1', 'Soru 2', 'Soru 3'], estimatedWordCount: 18 },
    motionDesign: { primaryAnimation: 'Gecikmeli cevap dönüşümleri', supportingAnimations: ['ThinkTimer'], easing: 'easeOutCubic', estimatedDurationSec: 54 },
    soundDesign: { sfx: ['correct'], ambientMusic: false, notes: 'Her cevabın açıldığı anda hafif onay sesi.' },
    transitionToNextScene: 'Çıkarımlar bütünleşerek ortak miras haritasını oluşturur.',
    accessibilityNotes: ['Cevaplar düşünme süresi dolmadan asla gösterilmez'],
  },
  {
    sceneId: 'scene-15-ortak-miras-agi',
    title: 'Geçmişten Günümüze Ortak Miras',
    learningObjective: 'SB.6.3.1 & SB.6.3.2 — İki medeniyetin katkılarını tek bir insanlık birikimi ağında bütünleştirmek.',
    archetype: 'process-flow',
    narrationScript:
      "Türkistan'da kurulan ilk Türk devletleri yönetim, hukuk, askerlik, sanat ve toplumsal yaşam alanlarında önemli bir miras bıraktı. İslam medeniyeti ise eğitim kurumları, hukuk düzenlemeleri, bilimsel eserler, sanat ve mimari alanlarında insanlığın ortak birikimine katkı sundu. Farklı toplumların ürettiği bilgilerin korunması, paylaşılması ve geliştirilmesi günümüz dünyasının da temelini oluşturan önemli bir süreçtir.",
    narrationSegments: [
      { id: 's15-1', text: "Türkistan'da kurulan ilk Türk devletleri yönetim, hukuk, askerlik, sanat ve toplumsal yaşam alanlarında önemli bir miras bıraktı." },
      { id: 's15-2', text: 'İslam medeniyeti ise eğitim kurumları, hukuk düzenlemeleri, bilimsel eserler, sanat ve mimari alanlarında insanlığın ortak birikimine katkı sundu.' },
      { id: 's15-3', text: 'Farklı toplumların ürettiği bilgilerin korunması, paylaşılması ve geliştirilmesi günümüz dünyasının da temelini oluşturan önemli bir süreçtir.' },
    ],
    visualTransformation: {
      initialState: 'Türkistan, Medine, Bağdat ve Endülüs noktalarını içeren sade harita.',
      action: 'Sol merkezden Türk devlet katkıları (yönetim, hukuk, ordu, sanat) ve diğer merkezlerden İslam medeniyeti katkıları (eğitim, bilim, hukuk, sanat, mimari) çizgilerle merkeze akarak günümüz ortak miras ağını kurar.',
      finalState: 'Beş merkezli, birbirine bağlanmış küresel bilgi ve kültür ağı.',
      physicalMovement: 'Yay çizgileri, düğüm açılımı ve ağ genişlemesi.',
      educationalMeaning: 'Tarihî katkıları kopuk başlıklar yerine yaşayan ortak miras olarak birleştirir.',
    },
    cueBeats: [
      { id: 'c15-1', phrase: 'yönetim, hukuk, askerlik', visualAction: 'Türkistan katkı etiketleri ve çizgileri açılır.', animationId: 'turkic-nodes', learningPurpose: 'SB.6.3.1 özetini konumlandırmak.' },
      { id: 'c15-2', phrase: 'eğitim kurumları, hukuk düzenlemeleri', visualAction: 'Medine ve Bağdat eğitim/hukuk düğümleri belirir.', animationId: 'islam-inst', learningPurpose: 'Kurumsal katkıyı göstermek.' },
      { id: 'c15-3', phrase: 'bilimsel eserler, sanat ve mimari', visualAction: 'Bilim, hat, tezhip ve mimari düğümleri birleşir.', animationId: 'islam-art', learningPurpose: 'Bilimsel ve sanatsal katkıyı tamamlamak.' },
      { id: 'c15-4', phrase: 'korunması, paylaşılması ve geliştirilmesi', visualAction: 'Tüm düğümler ortak merkezde bağlanır.', animationId: 'merge-network', learningPurpose: 'Ortak miras sürecini görselleştirmek.' },
    ],
    visualLayers: {
      background: 'Açık koordinat harita zemini.',
      primaryVisual: 'Türkistan–Medine–Bağdat–Endülüs–Günümüz bilgi ağı.',
      cameraBehavior: 'Merkezlere odaktan geniş dünya ölçeğine yumuşak çekilme.',
    },
    typography: { headline: 'Ortak İnsanlık Mirası', labels: ['Türkistan', 'Medine', 'Bağdat', 'Endülüs', 'Ortak Miras'], estimatedWordCount: 11 },
    motionDesign: { primaryAnimation: 'Harita düğümlerinin küresel ağa bağlanması', supportingAnimations: ['Aktarım çizgileri'], easing: 'easeInOutCubic', estimatedDurationSec: 28 },
    soundDesign: { sfx: ['soft-whoosh'], ambientMusic: false, notes: 'Ağın birleşiminde yumuşak geçiş.' },
    transitionToNextScene: 'Ağ çizgileri kısa özet ve kontrol sorularına açılır.',
    accessibilityNotes: ['Yüksek kontrast, sade etiketler'],
  },
  {
    sceneId: 'scene-16-ozet-ve-kontrol',
    title: 'Kısa Özet ve Kazanım Kontrolü',
    learningObjective: 'SB.6.3.1 & SB.6.3.2 — 12 temel kavramı hızla hatırlamak ve 5 kontrol sorusuyla kazanımı değerlendirmek.',
    archetype: 'knowledge-challenge',
    narrationScript:
      "Kısa özet: Asya Hun ilk Türk devletidir. Göktürkler Türk adını devlet adı olarak kullandı. Uygurlar yerleşik yaşam ve minyatürle öne çıktı. Kut yönetme yetkisine ilişkin inançtır. Kurultay devlet meclisidir. Töre yazısız hukuktur. Suffe ilk İslam eğitim kurumlarından biridir. Medine Vesikası toplumsal ilişkileri düzenleyen önemli yazılı belgedir. Beytülhikme bilgi ve tercüme merkezidir. İbn-i Sina tıp alanında önemli bilim insanıdır. Hüsn-ü hat güzel yazı sanatıdır. Tezhip altınlama ve süslemedir. Şimdi beş kısa kontrol sorusu: Birinci soru: Türk adını resmî devlet adı olarak kullanan ilk Türk devleti hangisidir? A Asya Hun, B Göktürk, C Uygur. Doğru cevap B, Göktürk. Göktürkler, Türk adını devlet adı olarak kullanan ilk Türk devletidir. İkinci soru: Hükümdarın yetkilerini de sınırlandıran yazısız hukuk kuralları hangisidir? A Kut, B Töre, C Kurultay. Doğru cevap B, Töre. Töre, Türk toplumunun hukuk düzenini oluşturan kurallardır. Üçüncü soru: Abbâsîler döneminde Bağdat'ta kurulan önemli bilim ve tercüme merkezi hangisidir? A Suffe, B Beytülhikme, C Küttâb. Doğru cevap B, Beytülhikme. Beytülhikme farklı medeniyetlerden gelen eserlerin çevrildiği ve bilimsel çalışmaların yürütüldüğü merkezdir. Dördüncü soru: Aşağıdaki sanat eşleştirmelerinden hangisi doğrudur? A Hüsn-ü hat güzel yazı ve tezhip altınlama süsleme, B Hüsn-ü hat mimari ve tezhip askerî teşkilat, C Hüsn-ü hat hayvancılık ve tezhip hukuk. Doğru cevap A. Hüsn-ü hat güzel yazı sanatıdır; tezhip ise el yazması eserlerin süslenmesidir. Beşinci soru: Geçmiş medeniyetlerdeki bilimsel eserlerin çevrilmesi ve geliştirilmesi neden önemlidir? A Yalnızca tek bir toplumun bilgisini korumak için, B Bilginin farklı toplumlara aktarılmasını ve gelişmesini sağlamak için, C Eski eserlerin kullanılmasını engellemek için. Doğru cevap B. Bilgi farklı toplumların katkılarıyla korunur, paylaşılır ve geliştirilir. Geçmişten gelen bilgi, paylaşıldıkça insanlığın ortak mirasına dönüşür.",
    narrationSegments: [
      { id: 's16-sum', text: 'Kısa özet: Asya Hun ilk Türk devletidir. Göktürkler Türk adını devlet adı olarak kullandı. Uygurlar yerleşik yaşam ve minyatürle öne çıktı. Kut yönetme yetkisine ilişkin inançtır. Kurultay devlet meclisidir. Töre yazısız hukuktur. Suffe ilk İslam eğitim kurumlarından biridir. Medine Vesikası toplumsal ilişkileri düzenleyen önemli yazılı belgedir. Beytülhikme bilgi ve tercüme merkezidir. İbn-i Sina tıp alanında önemli bilim insanıdır. Hüsn-ü hat güzel yazı sanatıdır. Tezhip altınlama ve süslemedir.' },
      { id: 's16-q1', text: 'Birinci soru: Türk adını resmî devlet adı olarak kullanan ilk Türk devleti hangisidir? A Asya Hun, B Göktürk, C Uygur.', pauseAfterSec: 3.5 },
      { id: 's16-a1', text: 'Doğru cevap B, Göktürk. Göktürkler, Türk adını devlet adı olarak kullanan ilk Türk devletidir.' },
      { id: 's16-q2', text: 'İkinci soru: Hükümdarın yetkilerini de sınırlandıran yazısız hukuk kuralları hangisidir? A Kut, B Töre, C Kurultay.', pauseAfterSec: 3.5 },
      { id: 's16-a2', text: 'Doğru cevap B, Töre. Töre, Türk toplumunun hukuk düzenini oluşturan kurallardır.' },
      { id: 's16-q3', text: "Üçüncü soru: Abbâsîler döneminde Bağdat'ta kurulan önemli bilim ve tercüme merkezi hangisidir? A Suffe, B Beytülhikme, C Küttâb.", pauseAfterSec: 3.5 },
      { id: 's16-a3', text: 'Doğru cevap B, Beytülhikme. Beytülhikme farklı medeniyetlerden gelen eserlerin çevrildiği ve bilimsel çalışmaların yürütüldüğü merkezdir.' },
      { id: 's16-q4', text: 'Dördüncü soru: Aşağıdaki sanat eşleştirmelerinden hangisi doğrudur? A Hüsn-ü hat güzel yazı ve tezhip altınlama süsleme, B Hüsn-ü hat mimari ve tezhip askerî teşkilat, C Hüsn-ü hat hayvancılık ve tezhip hukuk.', pauseAfterSec: 3.5 },
      { id: 's16-a4', text: 'Doğru cevap A. Hüsn-ü hat güzel yazı sanatıdır; tezhip ise el yazması eserlerin süslenmesidir.' },
      { id: 's16-q5', text: 'Beşinci soru: Geçmiş medeniyetlerdeki bilimsel eserlerin çevrilmesi ve geliştirilmesi neden önemlidir? A Yalnızca tek bir toplumun bilgisini korumak için, B Bilginin farklı toplumlara aktarılmasını ve gelişmesini sağlamak için, C Eski eserlerin kullanılmasını engellemek için.', pauseAfterSec: 3.5 },
      { id: 's16-a5', text: 'Doğru cevap B. Bilgi farklı toplumların katkılarıyla korunur, paylaşılır ve geliştirilir.' },
      { id: 's16-end', text: 'Geçmişten gelen bilgi, paylaşıldıkça insanlığın ortak mirasına dönüşür.' },
    ],
    visualTransformation: {
      initialState: 'Tek odaklı özet kartında ilk kavram: Asya Hun.',
      action: '12 kavram sırayla birbirinin yerini alarak akar; ardından 5 kontrol sorusu tek tek açılır, her soruda ThinkTimer çalışır ve doğru cevap yalnızca ilgili cevap cümlesi başladığında vurgulanıp açıklanır.',
      finalState: 'Sade ve güçlü kapanış mesajı: "Geçmişten gelen bilgi, paylaşıldıkça insanlığın ortak mirasına dönüşür."',
      physicalMovement: 'Kavram akışı, ThinkTimer sayacı, seçenek vurgusu ve kapanış bandı.',
      educationalMeaning: 'Kazanımların tamamını kısa ve etkileşimli bir değerlendirmeyle kapatır.',
    },
    cueBeats: [
      { id: 'c16-1', phrase: 'Doğru cevap B, Göktürk', visualAction: '1. soruda B seçeneği doğru olarak vurgulanır.', animationId: 'q1-ok', learningPurpose: 'Göktürk bilgisini pekiştirmek.' },
      { id: 'c16-2', phrase: 'Doğru cevap B, Töre', visualAction: '2. soruda B seçeneği doğru olarak vurgulanır.', animationId: 'q2-ok', learningPurpose: 'Töre kavramını pekiştirmek.' },
      { id: 'c16-3', phrase: 'Doğru cevap B, Beytülhikme', visualAction: '3. soruda B seçeneği doğru olarak vurgulanır.', animationId: 'q3-ok', learningPurpose: 'Beytülhikme bilgisini pekiştirmek.' },
      { id: 'c16-4', phrase: 'Doğru cevap A', visualAction: '4. soruda A seçeneği doğru olarak vurgulanır.', animationId: 'q4-ok', learningPurpose: 'Sanat eşleştirmesini pekiştirmek.' },
      { id: 'c16-5', phrase: 'Geçmişten gelen bilgi', visualAction: 'Kapanış mesajı sade kompozisyonla ekrana yerleşir.', animationId: 'closing', learningPurpose: 'Dersin ana fikrini kalıcı kılmak.' },
    ],
    visualLayers: {
      background: 'Temiz yüksek kontrast açık yüzey.',
      primaryVisual: 'Tek odaklı kavram kartı → tek odaklı soru ekranı → kapanış mesajı.',
      secondaryVisual: 'ThinkTimer (y=582).',
      cameraBehavior: 'Sabit sade kadraj.',
    },
    typography: { headline: 'Özet ve Kontrol', labels: ['Özet', 'Soru 1–5', 'Kapanış'], estimatedWordCount: 16 },
    motionDesign: { primaryAnimation: 'Sıralı kavram değişimi ve gecikmeli cevap açılışı', supportingAnimations: ['ThinkTimer'], easing: 'easeOutCubic', estimatedDurationSec: 120 },
    soundDesign: { sfx: ['correct'], ambientMusic: false, notes: 'Doğru cevap ve kapanışta yumuşak onay sesi.' },
    transitionToNextScene: 'Video tamamlanır.',
    accessibilityNotes: ['Tüm sorular cevaplanmadan önce ThinkTimer çalışır'],
  },
];

export const turkistanVeIslamMedeniyetiProject: PreviewLessonProject = {
  id: 'preview-turkistan-ve-islam-medeniyeti-ortak-miras',
  slug: SLUG,
  gradeLabel: '6. Sınıf',
  subjectLabel: 'Sosyal Bilgiler',
  unitLabel: 'Ortak Mirasımız',
  topicTitle:
    "Türkistan'da İlk Türk Devletleri ve İslam Medeniyetinin Ortak Mirasa Katkıları",
  sourceRoute: `https://www.derstakip.net/6-sinif/sosyal-bilgiler/ortak-mirasimiz/${SLUG}`,
  outcomes: [
    "SB.6.3.1 — Türkistan'da kurulan ilk Türk devletlerinin medeniyetimize katkılarını sorgulayabilme.",
    'SB.6.3.2 — VII–XIII. yüzyıllar arasında İslam medeniyetinin insanlığın ortak mirasına katkılarına dair akıl yürütebilme.',
  ],
  chapters: [
    {
      id: 'chapter-1-turkistan',
      title: "Türkistan'daki İlk Türk Devletleri",
      subtitle: 'Coğrafya, yönetim, ordu, toplum ve sanat',
      sceneIds: [
        'scene-01-turkistan-cografyasi',
        'scene-02-ilk-turk-devletleri',
        'scene-03-konargocerden-yerlesige',
        'scene-04-manihaizm-ve-uygur-sanati',
        'scene-05-kut-kurultay-tore',
        'scene-06-onluk-sistem-ve-ordu',
        'scene-07-toplum-ekonomi-balbal',
      ],
    },
    {
      id: 'chapter-2-islam-ve-ortak-miras',
      title: 'İslam Medeniyeti ve Ortak Miras',
      subtitle: 'Eğitim, hukuk, bilim, sanat ve değerlendirme',
      sceneIds: [
        'scene-08-suffe-ve-kuttab',
        'scene-09-medine-vesikasi-dort-halife',
        'scene-10-emeviler-ve-endulus',
        'scene-11-beytulhikme',
        'scene-12-ibni-sina-ve-tip',
        'scene-13-hat-tezhip-mimari',
        'scene-14-bilgiyi-sorgula',
        'scene-15-ortak-miras-agi',
        'scene-16-ozet-ve-kontrol',
      ],
    },
  ],
  scenes: TURKISTAN_SCENE_VISUAL_PLANS.map((plan, idx) => ({
    id: plan.sceneId,
    order: idx + 1,
    title: plan.title,
    subtitle: plan.typography.labels.join(' · '),
    learningObjective: plan.learningObjective,
    curriculumOutcome: idx < 7 ? 'SB.6.3.1' : idx < 13 ? 'SB.6.3.2' : 'SB.6.3.1 • SB.6.3.2',
    phase:
      idx === 0
        ? 'merak-uyandirma'
        : idx === 13 || idx === 15
          ? 'dusunme-ve-degerlendirme'
          : idx === 14
            ? 'butuncul-ozet'
            : idx === 2 || idx === 6
              ? 'karsilastirma'
              : 'konu-anlatimi',
    durationSec: plan.motionDesign.estimatedDurationSec,
    transition: idx === 0 ? 'crossfade' : idx % 3 === 0 ? 'zoom-through' : 'slide-left',
    visualDescription: `${plan.visualTransformation.initialState} ${plan.visualTransformation.action}`,
    visualElements: [
      { id: `${plan.sceneId}-primary`, label: plan.visualLayers.primaryVisual, role: 'hero' },
      ...(plan.visualLayers.secondaryVisual
        ? [{ id: `${plan.sceneId}-secondary`, label: plan.visualLayers.secondaryVisual, role: 'supporting' as const }]
        : []),
    ],
    animations: plan.cueBeats.map((beat, bi) => ({
      id: beat.animationId,
      target: `${plan.sceneId}-primary`,
      type: bi === 0 ? 'reveal' : 'transform',
      startRatio: Number((bi / Math.max(1, plan.cueBeats.length)).toFixed(2)),
      endRatio: Number(((bi + 1) / Math.max(1, plan.cueBeats.length)).toFixed(2)),
      description: beat.visualAction,
    })),
    onScreenTexts: plan.typography.labels,
    narrationScript: plan.narrationScript,
    narrationSegments: plan.narrationSegments.map((s) => ({
      text: s.text,
      ...(typeof s.pauseAfterSec === 'number' ? { pauseAfterSec: s.pauseAfterSec } : {}),
    })),
    accentColor: idx < 7 ? '#0F766E' : '#0E7490',
    backgroundGradient: SOFT_LIGHT_GRADIENT,
    badgeLabel: `${String(idx + 1).padStart(2, '0')} · ${plan.archetype}`,
  })),
};
