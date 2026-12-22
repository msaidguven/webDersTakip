import type { PreviewLessonProject } from '../types';

const LAB_BG = 'linear-gradient(135deg, #E4ECF7 0%, #DCE6F3 55%, #D2DFEF 100%)';
const BADGE_LABEL = '6. Sınıf • Bilişim Teknolojileri ve Yazılım • 14. Hafta';

export const yapayZekadaVerininRoluV4Project: PreviewLessonProject = {
  id: 'preview-yapay-zekada-verinin-rolu-v4',
  slug: 'yapay-zekada-verinin-rolu',
  gradeLabel: '6. Sınıf',
  subjectLabel: 'Bilişim Teknolojileri ve Yazılım',
  unitLabel: 'Yapay Zekâ',
  topicTitle: 'Yapay Zekâda Verinin Rolü',
  sourceRoute:
    'https://www.derstakip.net/6-sinif/bilisim-teknolojileri-ve-yazilim/yapay-zeka/yapay-zekada-verinin-rolu',
  outcomes: [
    'BTY.6.5.1.a — Yapay zekâ girdileriyle ilgili gerekli bilgilere ulaşmak için kullanacağı araçları belirler.',
    'BTY.6.5.1.b — Belirlediği araçları kullanarak yapay zekâ girdileri hakkındaki bilgileri bulur.',
    'BTY.6.5.1.c — Yapay zekâ girdileri hakkındaki ulaşılan bilgileri doğrular.',
    'BTY.6.5.1.ç — Yapay zekâ girdileri hakkındaki ulaşılan bilgileri kaydeder.',
  ],
  scenes: [
    {
      id: 'v4-scene-00-acilis-yanlis-tahmin',
      order: 0,
      title: 'Yanlış Tahmin: Sorun Nerede?',
      subtitle: 'Yapay Zekâda Verinin Rolü',
      learningObjective:
        'Bir yapay zekâ sisteminin yanlış karar vermesinin arkasında hatalı veya yetersiz verilerin olabileceğini fark etmek.',
      curriculumOutcome: 'BTY.6.5.1 — Görsel problem ile merak uyandırma',
      phase: 'merak-uyandirma',
      durationSec: 20,
      transition: 'zoom-through',
      badgeLabel: BADGE_LABEL,
      accentColor: '#FFB547',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Kaktüs fotoğrafı bitki tanıma sistemine gönderilir ve sistem "Domates" etiketi üretir. Düşünme sorusunun ardından kamera yanlış etikete yaklaşır ve konu başlığı belirir.',
      visualElements: [
        { id: 'cactus-photo', label: 'Kaktüs fotoğrafı', role: 'input' },
        { id: 'wrong-prediction', label: 'Domates yanlış etiketi', role: 'warning' },
        { id: 'topic-title', label: 'Yapay Zekâda Verinin Rolü', role: 'concept' },
      ],
      animations: [
        { id: 'a0-1', target: 'cactus-photo', type: 'slide-in', startRatio: 0, endRatio: 0.2, description: 'Fotoğraf sisteme gider.' },
        { id: 'a0-2', target: 'wrong-prediction', type: 'reveal', startRatio: 0.25, endRatio: 0.45, description: 'Yanlış etiket belirir.' },
        { id: 'a0-3', target: 'wrong-prediction', type: 'camera-zoom', startRatio: 0.66, endRatio: 0.82, description: 'Kamera yanlış etikete yaklaşır.' },
        { id: 'a0-4', target: 'topic-title', type: 'reveal', startRatio: 0.82, endRatio: 1, description: 'Konu başlığı açılır.' },
      ],
      onScreenTexts: [
        'Sence yapay zekâ neden yanlış karar verdi?',
        'Yetersiz veri? / Yanlış etiket?',
        'Yapay Zekâda Verinin Rolü',
      ],
      narrationScript:
        'Bir yapay zekâya bir bitkinin fotoğrafını gösterdik. Ama sistem onu tamamen yanlış tanıdı. Peki, sorun yapay zekânın kendisinde mi, yoksa ona öğretilen bilgilerde mi? Bu sorunun cevabı, yapay zekânın öğrendiği verilerde saklı.',
      narrationSegments: [
        {
          text: 'Bir yapay zekâya bir bitkinin fotoğrafını gösterdik. Ama sistem onu tamamen yanlış tanıdı. Peki, sorun yapay zekânın kendisinde mi, yoksa ona öğretilen bilgilerde mi?',
          pauseAfterSec: 2,
        },
        {
          text: 'Bu sorunun cevabı, yapay zekânın öğrendiği verilerde saklı.',
        },
      ],
    },
    {
      id: 'v4-scene-01-yapay-zeka-nasil-ogrenir',
      order: 1,
      title: 'Yapay Zekâ Nasıl Öğrenir?',
      subtitle: 'Veri → İşleme → Sonuç',
      learningObjective:
        'Yapay zekânın insan gibi bilinçli düşünmediğini; verileri işleyerek örüntüleri öğrendiğini ve tahmin/sınıflandırma yaptığını kavramak.',
      curriculumOutcome: 'BTY.6.5.1 — Yapay zekâ, veri ve girdi ilişkisi',
      phase: 'sistem-mantigi',
      durationSec: 24,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#3987FF',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Bitki fotoğrafı, ses dalgası ve metin komutu sırayla 2.5D yapay zekâ işlem merkezine akar. Merkez örüntüleri işleyip sonuç kartı üretir.',
      visualElements: [
        { id: 'ai-core', label: 'Yapay zekâ işlem merkezi', role: 'hero' },
        { id: 'input-packets', label: 'Fotoğraf, ses ve metin', role: 'input' },
        { id: 'result-card', label: 'Sonuç kartı', role: 'output' },
      ],
      animations: [
        { id: 'a1-1', target: 'input-packets', type: 'travel', startRatio: 0.1, endRatio: 0.68, description: 'Veri paketleri sisteme akar.' },
        { id: 'a1-2', target: 'result-card', type: 'reveal', startRatio: 0.72, endRatio: 0.92, description: 'Sonuç kartı oluşur.' },
      ],
      onScreenTexts: ['Veri → İşleme → Sonuç'],
      narrationScript:
        'Yapay zekâ sistemleri, kendilerine sunulan verileri işleyerek belirli görevleri yerine getirir. Örneğin bir bitkinin fotoğrafını inceleyebilir, bir sesli komutu anlayabilir veya yazdığımız soruya cevap üretebilir. Peki, bütün bu işlemlerin başlayabilmesi için sisteme ne sağlamamız gerekir? İşte burada girdi ve veri kavramları karşımıza çıkar.',
    },
    {
      id: 'v4-scene-02-veri-ve-girdi-farki',
      order: 2,
      title: 'Veri ve Girdi Arasındaki Fark',
      subtitle: '28 °C örneği ve düşünme sorusu',
      learningObjective:
        'Veri ile girdi arasındaki işlevsel farkı açıklamak.',
      curriculumOutcome: 'BTY.6.5.1 — Veri ve girdi ayrımı',
      phase: 'kavram-ayrimi',
      durationSec: 32,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#32D6C0',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Termometre 28 °C verisini üretir; veri kartı yapay zekâya ulaşınca Girdi etiketini alır. Ardından fotoğraf sorusu ve 2 saniye düşünme süresiyle cevap gelir.',
      visualElements: [
        { id: 'thermometer', label: 'Termometre 28 °C', role: 'source' },
        { id: 'data-card', label: 'Veri / Girdi kartı', role: 'hero' },
        { id: 'question-box', label: 'Fotoğraf sorusu', role: 'feedback' },
      ],
      animations: [
        { id: 'a2-1', target: 'data-card', type: 'move', startRatio: 0.2, endRatio: 0.48, description: 'Veri kartı sisteme taşınır ve girdi olur.' },
        { id: 'a2-2', target: 'question-box', type: 'reveal', startRatio: 0.58, endRatio: 0.95, description: 'Soru ve cevap sırayla açılır.' },
      ],
      onScreenTexts: ['Veri: 28 °C', 'Sisteme aktarıldığında: Girdi'],
      narrationScript:
        'Veri, işlenebilecek ham bilgi veya değerlerdir. Örneğin bir termometrenin ölçtüğü 28 derece bir veridir. Bu değer yapay zekâ sistemine işlenmesi için gönderildiğinde ise girdi hâline gelir. Yani veri, kullanılabilecek bilgidir; girdi ise bu bilginin sisteme sunulmuş hâlidir. Peki, bir fotoğraf bilgisayarda kayıtlı duruyorsa veri midir, yoksa girdi midir? Fotoğraf tek başına veridir. Bir yapay zekâ sistemine analiz edilmesi için gönderildiğinde girdi olur.',
      narrationSegments: [
        {
          text: 'Veri, işlenebilecek ham bilgi veya değerlerdir. Örneğin bir termometrenin ölçtüğü 28 derece bir veridir. Bu değer yapay zekâ sistemine işlenmesi için gönderildiğinde ise girdi hâline gelir. Yani veri, kullanılabilecek bilgidir; girdi ise bu bilginin sisteme sunulmuş hâlidir.',
        },
        {
          text: 'Bir fotoğraf bilgisayarda kayıtlı duruyorsa veri midir, yoksa girdi midir?',
          pauseAfterSec: 2,
        },
        {
          text: 'Fotoğraf tek başına veridir. Bir yapay zekâ sistemine analiz edilmesi için gönderildiğinde girdi olur.',
        },
      ],
    },
    {
      id: 'v4-scene-03-etiketleme',
      order: 3,
      title: 'Etiketleme: Doğru İsimleri Öğretmek',
      subtitle: 'Etiketleme = Veriye doğru isim verme',
      learningObjective:
        'Doğru etiketlemenin yapay zekânın öğrenme sürecindeki önemini kavramak.',
      curriculumOutcome: 'BTY.6.5.1 — Etiketleme işlemi',
      phase: 'kavram-ogretimi',
      durationSec: 22,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#32D6C0',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Kaktüs, Papatya ve Lale fotoğraflarının altındaki karışık etiketler kırmızı hata verir; ardından sürüklenerek doğru fotoğraflara yerleşip turkuaz onay alır.',
      visualElements: [
        { id: 'plant-cards', label: 'Kaktüs, Papatya, Lale', role: 'hero' },
        { id: 'moving-labels', label: 'Taşınan etiketler', role: 'process' },
      ],
      animations: [
        { id: 'a3-1', target: 'moving-labels', type: 'move', startRatio: 0.38, endRatio: 0.68, description: 'Etiketler doğru görsellere taşınır.' },
      ],
      onScreenTexts: ['Etiketleme = Veriye doğru isim verme'],
      narrationScript:
        'Yapay zekânın bir fotoğrafı doğru tanıyabilmesi için o fotoğrafın neyi gösterdiğini bilmesi gerekir. İşte verilerin doğru isimlerle tanımlanmasına etiketleme denir. Kaktüs fotoğrafına papatya etiketi koyarsak sisteme yanlış bilgi öğretmiş oluruz. Bu nedenle doğru etiketleme, yapay zekânın öğrenme sürecinde çok önemlidir.',
    },
    {
      id: 'v4-scene-04-bes-girdi-turu',
      order: 4,
      title: 'Yapay Zekâ Hangi Girdileri Kullanır?',
      subtitle: 'Metin, Görsel, Ses, Sayısal Veri ve Sensör Bilgisi',
      learningObjective:
        'Beş temel girdi türünü örneklerle açıklamak ve birden fazla girdinin birlikte kullanılabileceğini görmek.',
      curriculumOutcome: 'BTY.6.5.1 — Girdi türleri',
      phase: 'arac-turleri',
      durationSec: 44,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#3987FF',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Her girdi türü sırayla ayrı görsel bölümde canlandırılır; sonunda akıllı serada sıcaklık, nem ve ışık verileri aynı anda kontrol sistemine ulaşır.',
      visualElements: [
        { id: 'text-input', label: 'Metin girdisi', role: 'input' },
        { id: 'sensor-greenhouse', label: 'Akıllı sera sensörleri', role: 'example' },
        { id: 'ai-core', label: 'Kontrol sistemi', role: 'hero' },
      ],
      animations: [
        { id: 'a4-1', target: 'text-input', type: 'reveal', startRatio: 0, endRatio: 0.16, description: 'Metin yazılır.' },
        { id: 'a4-2', target: 'sensor-greenhouse', type: 'travel', startRatio: 0.64, endRatio: 1, description: 'Sensör sinyalleri sisteme gider.' },
      ],
      onScreenTexts: ['Metin', 'Görsel', 'Ses', 'Sayısal Veri', 'Sensör Bilgisi', 'Birden fazla girdi, birlikte kullanılabilir.'],
      narrationScript:
        'Metin girdisi; yazılı sorular, cümleler ve komutlardan oluşur. Sohbet robotlarına yazdığımız mesajlar buna örnektir. Görsel girdisi fotoğraflar, resimler ve kamera görüntüleridir. Bitki tanıma ve yüz tanıma uygulamaları görsellerden yararlanır. Ses girdisi konuşmalar ve ses kayıtlarıdır. Sesli asistanlar söylediğimiz komutları bu şekilde işler. Sayısal veriler, ölçüm sonuçları ve anket puanları gibi sayılarla ifade edilen bilgilerdir. Sensör bilgileri ise çevreden ölçülen sıcaklık, nem, ışık ve hareket gibi değerlerdir. Akıllı seralarda bu bilgiler bitkilerin ihtiyaçlarını takip etmek için kullanılabilir. Bir yapay zekâ sistemi yalnızca tek bir girdi türü kullanmak zorunda değildir. Birden fazla veri türünü birlikte işleyebilir.',
    },
    {
      id: 'v4-scene-05-veri-kalitesi',
      order: 5,
      title: 'Veri Kalitesi: Neden Her Veri Faydalı Değildir?',
      subtitle: 'Doğruluk • Çeşitlilik • Güncellik',
      learningObjective:
        'Veri kalitesinin yapay zekâ sonuçlarını nasıl etkilediğini doğruluk, çeşitlilik ve güncellik ilkeleriyle açıklamak.',
      curriculumOutcome: 'BTY.6.5.1 — Veri kalitesi ilkeleri',
      phase: 'kavram-ogretimi',
      durationSec: 32,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#32D6C0',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Güneşli kaktüs örneklerinden çeşitli örneklere geçiş; ardından Doğruluk, Çeşitlilik ve Güncellik ayrı görsel adımlarla gösterilir.',
      visualElements: [
        { id: 'cactus-set', label: 'Kaktüs örnekleri', role: 'comparison' },
        { id: 'quality-steps', label: 'Doğruluk, Çeşitlilik, Güncellik', role: 'concept' },
      ],
      animations: [
        { id: 'a5-1', target: 'cactus-set', type: 'compare', startRatio: 0, endRatio: 0.44, description: 'Tek tip vs çeşitli örnekler.' },
        { id: 'a5-2', target: 'quality-steps', type: 'reveal', startRatio: 0.44, endRatio: 1, description: 'Üç kalite unsuru sırayla görünür.' },
      ],
      onScreenTexts: ['Doğruluk', 'Çeşitlilik', 'Güncellik'],
      narrationScript:
        'Yapay zekânın başarısı yalnızca veri sayısına değil, verilerin kalitesine de bağlıdır. Örneğin bir bitkiyi sadece güneşli havada çekilmiş fotoğraflarla öğretirsek, farklı ışık koşullarında onu tanımakta zorlanabilir. Farklı ortamlardan ve açılardan gelen örnekler, sistemin daha çeşitli durumları öğrenmesine yardımcı olur. Kaliteli veriler doğru olmalı, farklı örnekleri kapsamalı ve gerektiğinde güncel bilgileri yansıtmalıdır.',
    },
    {
      id: 'v4-scene-06-veri-miktari-ve-komut',
      order: 6,
      title: 'Veri Miktarı ve Etkili Komutlar',
      subtitle: 'Eğitim veri seti ve net komut ilişkisi',
      learningObjective:
        'Veri miktarı ile veri kalitesi arasındaki ilişkiyi değerlendirmek ve net komutların belirsizliği nasıl azalttığını görmek.',
      curriculumOutcome: 'BTY.6.5.1 — Eğitim veri seti ve net komut',
      phase: 'uygulamali-karsilastirma',
      durationSec: 28,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#3987FF',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Az örnekli set ile çeşitli eğitim veri seti karşılaştırılır. Ardından sanal asistan ekranında belirsiz ve net komutlar kıyaslanır.',
      visualElements: [
        { id: 'dataset-pool', label: 'Eğitim veri seti havuzu', role: 'visualization' },
        { id: 'prompt-compare', label: 'Komut karşılaştırması', role: 'comparison' },
      ],
      animations: [
        { id: 'a6-1', target: 'dataset-pool', type: 'travel', startRatio: 0, endRatio: 0.5, description: 'Örnekler havuza akar.' },
        { id: 'a6-2', target: 'prompt-compare', type: 'compare', startRatio: 0.5, endRatio: 1, description: 'Komutlar karşılaştırılır.' },
      ],
      onScreenTexts: ['Eğitim Veri Seti', 'Net komut = Daha az belirsizlik'],
      narrationScript:
        'Yapay zekânın öğrenmek için kullandığı örneklerin tamamına eğitim veri seti denir. Uygun ve doğru etiketlenmiş örneklerin artması, sistemin farklı durumları tanımasına yardımcı olabilir. Ancak çok sayıda yanlış veya birbirinin aynısı olan veri, başarıyı garanti etmez. Komutlarımızda da aynı durum geçerlidir. Yarın gel demek, zaman ve yer bakımından belirsizdir. Ancak yarın saat 14.00’te kütüphaneye gel dediğimizde, isteğimizi daha açık ifade etmiş oluruz.',
    },
    {
      id: 'v4-scene-07-bilgiye-ulasma-araclari',
      order: 7,
      title: 'Bilgiye Ulaşma Araçları',
      subtitle: 'Araştırma araçları ve kaynak seçimi',
      learningObjective:
        'Bilgi toplamak için uygun araç ve kaynakları belirlemek.',
      curriculumOutcome: 'BTY.6.5.1.a — Bilgiye ulaşma araçlarını belirler',
      phase: 'bilgi-arama',
      durationSec: 28,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#3987FF',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Dijital araştırma masasında arama motorları, resmî siteler, akademik yayınlar, kütüphane, istatistik, anket, tablolama ve dikkat uyarılı yapay zekâ araçları gruplar hâlinde tanıtılır.',
      visualElements: [
        { id: 'research-desk', label: 'Dijital araştırma masası', role: 'hero' },
        { id: 'ai-warning', label: 'Yapay zekâ dikkat uyarısı', role: 'warning' },
      ],
      animations: [
        { id: 'a7-1', target: 'research-desk', type: 'reveal', startRatio: 0, endRatio: 0.72, description: 'Araç grupları sırayla gelir.' },
        { id: 'a7-2', target: 'ai-warning', type: 'highlight', startRatio: 0.72, endRatio: 1, description: 'Dikkat uyarısı vurgulanır.' },
      ],
      onScreenTexts: ['Resmî Kurumlar • Akademik Yayınlar • Kütüphane', 'Anket • Tablolama', 'Yapay Zekâ Araçlarını Kontrol Et!'],
      narrationScript:
        'Bir yapay zekâ sistemini eğitmek veya incelemek için önce doğru bilgilere ulaşmamız gerekir. Arama motorları hızlı sonuçlar sunar. Ancak her arama sonucu güvenilir değildir. Resmî kurumların yayınları, akademik çalışmalar ve kütüphane kaynakları bilgi toplarken yararlanabileceğimiz önemli araçlardır. Kendi verilerimizi toplamak için anketlerden yararlanabiliriz. Topladığımız verileri düzenlemek ve kaydetmek içinse tablolama programlarını kullanabiliriz. Yapay zekâ araçları da araştırmada yardımcı olabilir. Ancak ürettikleri bilgileri mutlaka başka kaynaklardan kontrol etmeliyiz.',
    },
    {
      id: 'v4-scene-08-dogru-arama',
      order: 8,
      title: 'Doğru Arama Nasıl Yapılır?',
      subtitle: 'Anahtar sözcük seçimi ve kaynak karşılaştırma',
      learningObjective:
        'Anahtar sözcüklerle etkili arama yapabilmek ve farklı kaynakları karşılaştırmak.',
      curriculumOutcome: 'BTY.6.5.1.b — Belirlediği araçlarla bilgileri bulur',
      phase: 'bilgi-arama',
      durationSec: 24,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#3987FF',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Özgün arama arayüzünde önce "Girdi" aramasıyla dağınık sonuçlar, ardından "Yapay zekâ girdi türleri" ile ilgili sonuçlar ve 3 farklı kaynağın karşılaştırması gösterilir.',
      visualElements: [
        { id: 'search-ui', label: 'Özgün arama arayüzü', role: 'tool' },
        { id: 'three-sources', label: 'Üç farklı kaynak kartı', role: 'source' },
      ],
      animations: [
        { id: 'a8-1', target: 'search-ui', type: 'compare', startRatio: 0, endRatio: 0.72, description: 'İki arama sonucu karşılaştırılır.' },
        { id: 'a8-2', target: 'three-sources', type: 'reveal', startRatio: 0.72, endRatio: 1, description: 'Üç kaynak yan yana gelir.' },
      ],
      onScreenTexts: ['Doğru anahtar sözcük + Farklı kaynaklar'],
      narrationScript:
        'Arama yaparken kullandığımız kelimeler sonuçları etkiler. Sadece girdi yazarsak birçok farklı konuda sonuçla karşılaşabiliriz. Ancak yapay zekâ girdi türleri gibi daha açık anahtar sözcükler kullanırsak aradığımız bilgiye daha kolay ulaşabiliriz. Ayrıca tek bir kaynağa bağlı kalmamalı, farklı kaynaklardan ulaştığımız bilgileri karşılaştırmalıyız.',
    },
    {
      id: 'v4-scene-09-bilgiyi-dogrulama',
      order: 9,
      title: 'Bilgiyi Doğrulama',
      subtitle: 'Resmî ve akademik kaynaklarla teyit',
      learningObjective:
        'Bilgileri resmî ve akademik kaynaklarla doğrulamanın önemini kavramak.',
      curriculumOutcome: 'BTY.6.5.1.c — Ulaşılan bilgileri doğrular',
      phase: 'dogrulama',
      durationSec: 30,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#32D6C0',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Kaynağı belirsiz bir iddia durdurulur; kaynak adı, yayın tarihi ve karşılaştırma adımlarından sonra AFAD, Sağlık Bakanlığı, BTK ve üniversite kaynakları gösterilir.',
      visualElements: [
        { id: 'unverified-claim', label: 'Kaynağı belirsiz iddia', role: 'warning' },
        { id: 'check-steps', label: 'Doğrulama adımları', role: 'process' },
        { id: 'official-sources', label: 'Resmî kurumlar', role: 'source' },
      ],
      animations: [
        { id: 'a9-1', target: 'unverified-claim', type: 'highlight', startRatio: 0, endRatio: 0.34, description: 'İddia sorgulanır.' },
        { id: 'a9-2', target: 'check-steps', type: 'reveal', startRatio: 0.34, endRatio: 0.66, description: 'Kontrol adımları tamamlanır.' },
        { id: 'a9-3', target: 'official-sources', type: 'reveal', startRatio: 0.66, endRatio: 1, description: 'Resmî kurum örnekleri gelir.' },
      ],
      onScreenTexts: ['Doğrulama = Güvenilir kaynaklarla teyit'],
      narrationScript:
        'İnternette karşılaştığımız her bilgi doğru değildir. Çok paylaşılan veya arama sonuçlarında üst sıralarda çıkan bir bilgi de yanlış olabilir. Bu nedenle verileri kullanmadan önce doğrulamamız gerekir. Örneğin afetlerle ilgili bilgileri AFAD’ın, sağlıkla ilgili bilgileri Sağlık Bakanlığının, dijital güvenlikle ilgili bilgileri ise BTK’nın yayınlarından kontrol edebiliriz. Akademik yayınlar ve üniversite çalışmaları da bilimsel bilgileri karşılaştırmamıza yardımcı olur.',
    },
    {
      id: 'v4-scene-10-nesnel-oznel-yanlis',
      order: 10,
      title: 'Nesnel, Öznel ve Yanlış Bilgi',
      subtitle: 'Bilgi türlerini ayırt etme',
      learningObjective:
        'Nesnel, öznel ve yanlış bilgiyi ayırt etmek ve eğitim veri setlerinde amaca uygun doğrulanmış bilgileri tercih etmek.',
      curriculumOutcome: 'BTY.6.5.1.c — Bilgi türleri ayrımı',
      phase: 'kavram-ayrimi',
      durationSec: 26,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#3987FF',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Üç örnek cümle sırayla Nesnel, Öznel ve Yanlış kategorilerinde tanıtılır; ardından kısa karşılaştırma ekranı görünür.',
      visualElements: [
        { id: 'classification-cards', label: 'Nesnel, Öznel, Yanlış kartları', role: 'comparison' },
      ],
      animations: [
        { id: 'a10-1', target: 'classification-cards', type: 'compare', startRatio: 0, endRatio: 1, description: 'Üç bilgi türü sırayla sınıflandırılır.' },
      ],
      onScreenTexts: ['Nesnel: Kanıtlanabilir', 'Öznel: Kişisel görüş', 'Yanlış: Gerçeğe aykırı'],
      narrationScript:
        'Bir kişinin düşüncesinden bağımsız olarak kanıtlanabilen bilgilere nesnel bilgi denir. Kişisel beğeni ve düşünceleri yansıtan ifadelere öznel bilgi denir. Bilimsel gerçeklere aykırı olan ifadelere ise yanlış bilgi denir. Örneğin mantarlar bitki değildir. Bir bilgiyi yapay zekâya aktarmadan önce dikkatle yaklaşmalıyız. Özellikle eğitim amaçlı veri setlerinde, amaca uygun ve doğruluğu kontrol edilmiş bilgiler kullanmalıyız.',
    },
    {
      id: 'v4-scene-11-verileri-kaydetme',
      order: 11,
      title: 'Verileri Kaydetme ve Düzenleme',
      subtitle: 'Tablolama ile kaynak ve tarih kaydı',
      learningObjective:
        'Verileri kaynak ve tarih bilgisiyle kaydetmek ve tablolama programlarının işlevini kavramak.',
      curriculumOutcome: 'BTY.6.5.1.ç — Ulaşılan bilgileri kaydeder',
      phase: 'veri-duzenleme',
      durationSec: 22,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#32D6C0',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Bitki, Özellik, Kaynak ve Erişim Tarihi sütunları yukarıdan gelir; örnek satırlar sırayla oluşur ve ilk satır vurgulanır.',
      visualElements: [
        { id: 'spreadsheet-table', label: 'Örnek veri tablosu', role: 'visualization' },
      ],
      animations: [
        { id: 'a11-1', target: 'spreadsheet-table', type: 'draw', startRatio: 0, endRatio: 0.72, description: 'Sütunlar ve satırlar oluşur.' },
      ],
      onScreenTexts: ['Sütun = Bilgi türü', 'Satır = Veri kaydı'],
      narrationScript:
        'Doğruladığımız bilgileri kaydetmek de çok önemlidir. Böylece bilginin nereden alındığını ve ne zaman kontrol edildiğini daha sonra bulabiliriz. Tablolama programlarında sütunlar bilgi türlerini, satırlar ise tek tek veri kayıtlarını temsil eder.',
    },
    {
      id: 'v4-scene-12-grafikler',
      order: 12,
      title: 'Grafiklerle Verileri Görmek',
      subtitle: 'Sütun grafiği, pasta grafiği ve veri dengesi',
      learningObjective:
        'Sütun ve pasta grafiklerini doğru amaçlarla kullanmak; eksiklik ve dengesizlikleri yorumlamak; grafiklerin doğrulamanın yerini tutmadığını bilmek.',
      curriculumOutcome: 'BTY.6.5.1.ç — Veri görselleştirme ve yorumlama',
      phase: 'uygulama',
      durationSec: 40,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#3987FF',
      backgroundGradient: LAB_BG,
      visualDescription:
        '90 kedi ve 10 köpek fotoğrafı öğretici örneği önce sütun grafiğiyle, sonra pasta grafiğiyle gösterilir. Dengesiz veri seti sorusu ve grafiklerin sınırı uyarısıyla biter.',
      visualElements: [
        { id: 'bar-chart', label: 'Sütun grafiği', role: 'visualization' },
        { id: 'pie-chart', label: 'Pasta grafiği', role: 'visualization' },
        { id: 'limit-warning', label: 'Grafik doğrulamanın yerini tutmaz', role: 'warning' },
      ],
      animations: [
        { id: 'a12-1', target: 'bar-chart', type: 'draw', startRatio: 0, endRatio: 0.28, description: 'Sütunlar yükselir.' },
        { id: 'a12-2', target: 'pie-chart', type: 'draw', startRatio: 0.28, endRatio: 0.54, description: 'Pasta grafiği çizilir.' },
        { id: 'a12-3', target: 'limit-warning', type: 'reveal', startRatio: 0.85, endRatio: 1, description: 'Uyarı gösterilir.' },
      ],
      onScreenTexts: ['Kedi: 90 • Köpek: 10', 'Grafik, doğrulamanın yerini tutmaz.'],
      narrationScript:
        'Farklı kategorilerdeki veri miktarlarını karşılaştırmak için sütun grafiği kullanabiliriz. Örneğimizde kedi fotoğrafları 90, köpek fotoğrafları ise 10 adettir. Pasta grafiği ise kategorilerin bütün içerisindeki oranlarını gösterir. Burada veri setinin yüzde 90’ı kedi, yüzde 10’u köpek fotoğraflarından oluşuyor. Bu veri setinde köpek fotoğrafları çok az olduğu için sistem köpekleri tanımakta zorlanabilir. Grafiği inceleyerek eksik olan kategoriyi fark edebilir ve veri setine daha fazla köpek fotoğrafı ekleyebiliriz. Bu veri setini daha dengeli hâle getirmek için ne yapmalıyız? Köpek fotoğraflarını artırmalı, doğru etiketlemeli ve farklı örnekler eklemeliyiz. Unutma, grafikler verilerin dağılımını ve eksikliklerini görmemizi sağlar. Ancak verilerin gerçekten doğru olup olmadığını anlamak için kaynaklarını ayrıca kontrol etmeliyiz.',
      narrationSegments: [
        {
          text: 'Farklı kategorilerdeki veri miktarlarını karşılaştırmak için sütun grafiği kullanabiliriz. Örneğimizde kedi fotoğrafları 90, köpek fotoğrafları ise 10 adettir. Pasta grafiği ise kategorilerin bütün içerisindeki oranlarını gösterir. Burada veri setinin yüzde 90’ı kedi, yüzde 10’u köpek fotoğraflarından oluşuyor. Bu veri setinde köpek fotoğrafları çok az olduğu için sistem köpekleri tanımakta zorlanabilir. Grafiği inceleyerek eksik olan kategoriyi fark edebilir ve veri setine daha fazla köpek fotoğrafı ekleyebiliriz.',
        },
        {
          text: 'Bu veri setini daha dengeli hâle getirmek için ne yapmalıyız?',
          pauseAfterSec: 2,
        },
        {
          text: 'Köpek fotoğraflarını artırmalı, doğru etiketlemeli ve farklı örnekler eklemeliyiz. Unutma, grafikler verilerin dağılımını ve eksikliklerini görmemizi sağlar. Ancak verilerin gerçekten doğru olup olmadığını anlamak için kaynaklarını ayrıca kontrol etmeliyiz.',
        },
      ],
    },
    {
      id: 'v4-scene-13-kapanis-surec',
      order: 13,
      title: 'Bütün Süreci Birleştir',
      subtitle: 'Bilgi Topla → Doğrula → Etiketle → Düzenle → Görselleştir',
      learningObjective:
        'Açılıştaki yanlış bitki tanıma probleminin doğru etiketleme ve veri çeşitliliğiyle nasıl çözüldüğünü görmek.',
      curriculumOutcome: 'BTY.6.5.1 — Bütüncül süreç',
      phase: 'kapanis',
      durationSec: 24,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#32D6C0',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Açılıştaki kaktüs örneği doğru etiket ve çeşitli fotoğraflarla tekrar analiz edilip doğru sonuca ulaşır; ardından 5 aşamalı süreç akışı sırayla belirir.',
      visualElements: [
        { id: 'fixed-cactus', label: 'Doğru etiketlenmiş kaktüs', role: 'hero' },
        { id: 'pipeline-flow', label: '5 aşamalı süreç akışı', role: 'process' },
      ],
      animations: [
        { id: 'a13-1', target: 'fixed-cactus', type: 'transform', startRatio: 0, endRatio: 0.55, description: 'Yanlış etiket düzelir ve sistem doğru tanır.' },
        { id: 'a13-2', target: 'pipeline-flow', type: 'reveal', startRatio: 0.56, endRatio: 1, description: '5 adım sırayla açılır.' },
      ],
      onScreenTexts: ['Bilgi Topla → Doğrula → Etiketle → Düzenle → Görselleştir'],
      narrationScript:
        'Başta bir bitkiyi yanlış tanıyan yapay zekâyı hatırlıyor musun? Sorunun kaynağı, ona sunulan verilerin yanlış etiketlenmesi ve yeterince çeşitli olmamasıydı. Verileri doğru etiketleyip çeşitlendirdiğimizde sistemin daha doğru sonuçlar üretmesine yardımcı olduk. İşte yapay zekânın başarısında verinin rolü bu kadar önemlidir.',
    },
    {
      id: 'v4-scene-14-konu-ozeti',
      order: 14,
      title: 'Konu Özeti',
      subtitle: '8 temel kavram',
      learningObjective:
        'Ders boyunca öğrenilen 8 temel kavramı görsel kartlarla pekiştirmek.',
      curriculumOutcome: 'BTY.6.5.1 — Konu özeti',
      phase: 'konu-ozeti',
      durationSec: 24,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#3987FF',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Sekiz temel kavramın her biri sırayla tek büyük görsel kart olarak sunulur.',
      visualElements: [
        { id: 'summary-card', label: 'Sıralı özet kartı', role: 'concept' },
      ],
      animations: [
        { id: 'a14-1', target: 'summary-card', type: 'reveal', startRatio: 0, endRatio: 1, description: '8 kavram sırayla gösterilir.' },
      ],
      onScreenTexts: ['Yapay zekâ • Girdi • Etiketleme • Veri kalitesi • Doğrulama • Eğitim veri seti • Sütun grafiği • Pasta grafiği'],
      narrationScript:
        'Şimdi öğrendiklerimizi kısaca özetleyelim. Yapay zekâ verileri işleyerek görev gerçekleştirir. Sisteme sunulan veriye girdi, veriye doğru isim vermeye etiketleme denir. Kaliteli veri doğru, çeşitli ve günceldir. Bilgiyi güvenilir kaynaklarla doğrulamalı, eğitim veri setimizi özenle hazırlamalıyız. Sütun grafiğiyle miktarları karşılaştırır, pasta grafiğiyle oranları görürüz.',
    },
    {
      id: 'v4-scene-15-kontrol-sorulari',
      order: 15,
      title: 'Kendini Kontrol Et',
      subtitle: '3 kontrol sorusu',
      learningObjective:
        'Etiketleme, pasta grafiği ve bilgi doğrulama kazanımlarını 3 soruyla ölçmek.',
      curriculumOutcome: 'BTY.6.5.1 — Değerlendirme',
      phase: 'dusunme-ve-degerlendirme',
      durationSec: 36,
      transition: 'fade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#32D6C0',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Üç kontrol sorusu sırayla seçenekleriyle gelir, 3 saniye düşünme süresinin ardından doğru seçenek vurgulanır ve final mesajı gösterilir.',
      visualElements: [
        { id: 'quiz-card', label: 'Kontrol sorusu kartı', role: 'feedback' },
      ],
      animations: [
        { id: 'a15-1', target: 'quiz-card', type: 'reveal', startRatio: 0, endRatio: 1, description: 'Sorular ve cevaplar sırayla ilerler.' },
      ],
      onScreenTexts: ['Doğru veriler, daha güvenilir sonuçların temelidir.'],
      narrationScript:
        'Şimdi öğrendiklerini kontrol edelim. Birinci soru: Bir yapay zekâya gönderilen bitki fotoğrafına yanlış isim yazılması hangi işlemin hatalı yapıldığını gösterir? A) Etiketleme, B) Grafik oluşturma, C) Veri kaydetme. Doğru cevap A şıkkı, etiketleme! İkinci soru: Bir bilgi setinde kedi fotoğrafları çok fazla, köpek fotoğrafları çok azsa bu durumu oran olarak görmek için hangi grafik kullanılabilir? A) Çizgi grafiği, B) Pasta grafiği, C) Akış şeması. Doğru cevap B şıkkı, pasta grafiği! Üçüncü soru: İnternette karşılaştığımız bir bilgiyi yapay zekâya aktarmadan önce ne yapmalıyız? A) Sadece paylaşım sayısına bakmalıyız, B) Arama sonuçlarında ilk çıkan bilgiyi almalıyız, C) Güvenilir kaynaklarla doğrulamalıyız. Doğru cevap C şıkkı, güvenilir kaynaklarla doğrulamalıyız! Unutma: Doğru veriler, daha güvenilir sonuçların temelidir.',
      narrationSegments: [
        {
          text: 'Şimdi öğrendiklerini kontrol edelim. Birinci soru: Bir yapay zekâya gönderilen bitki fotoğrafına yanlış isim yazılması hangi işlemin hatalı yapıldığını gösterir? A) Etiketleme, B) Grafik oluşturma, C) Veri kaydetme.',
          pauseAfterSec: 3,
        },
        {
          text: 'Doğru cevap A şıkkı, etiketleme! İkinci soru: Bir bilgi setinde kedi fotoğrafları çok fazla, köpek fotoğrafları çok azsa bu durumu oran olarak görmek için hangi grafik kullanılabilir? A) Çizgi grafiği, B) Pasta grafiği, C) Akış şeması.',
          pauseAfterSec: 3,
        },
        {
          text: 'Doğru cevap B şıkkı, pasta grafiği! Üçüncü soru: İnternette karşılaştığımız bir bilgiyi yapay zekâya aktarmadan önce ne yapmalıyız? A) Sadece paylaşım sayısına bakmalıyız, B) Arama sonuçlarında ilk çıkan bilgiyi almalıyız, C) Güvenilir kaynaklarla doğrulamalıyız.',
          pauseAfterSec: 3,
        },
        {
          text: 'Doğru cevap C şıkkı, güvenilir kaynaklarla doğrulamalıyız! Unutma: Doğru veriler, daha güvenilir sonuçların temelidir.',
        },
      ],
    },
  ],
};
