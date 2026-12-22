import type { PreviewLessonProject } from '../types';

const DARK_BG = 'linear-gradient(135deg, #071120 0%, #0b182d 55%, #091324 100%)';
const BADGE_LABEL = '6. Sınıf · Bilişim Teknolojileri ve Yazılım';

export const yapayZekadaVerininRoluV2Project: PreviewLessonProject = {
  id: 'preview-yapay-zekada-verinin-rolu-v2',
  slug: 'yapay-zekada-verinin-rolu',
  gradeLabel: '6. Sınıf',
  subjectLabel: 'Bilişim Teknolojileri ve Yazılım',
  unitLabel: '14. Hafta · Yapay Zekâ',
  topicTitle: 'Yapay Zekâda Verinin Rolü',
  sourceRoute:
    'https://www.derstakip.net/6-sinif/bilisim-teknolojileri-ve-yazilim/yapay-zeka/yapay-zekada-verinin-rolu',
  outcomes: [
    'BTY.6.5.1.a — Yapay zekâ girdileri hakkında bilgiye ulaşmak için kullanacağı araçları belirler.',
    'BTY.6.5.1.b — Belirlediği araçlarla yapay zekâ girdileri hakkındaki bilgileri bulur.',
    'BTY.6.5.1.c — Yapay zekâ girdileri hakkında ulaşılan bilgileri doğrular.',
    'BTY.6.5.1.ç — Yapay zekâ girdileri hakkında ulaşılan bilgileri kaydeder.',
  ],
  scenes: [
    {
      id: 'v2-scene-01-kedi-mi-kopek-mi',
      order: 1,
      title: 'Kedi mi, köpek mi?',
      subtitle: 'Hatalı sonucun arkasındaki ipucu',
      learningObjective:
        'Yapay zekâ sisteminin ürettiği hatalı sonucun kendi kendine düşünmesinden değil, öğrendiği veriden kaynaklandığını fark etmek ve ders hedeflerini görmek.',
      curriculumOutcome: 'BTY.6.5.1 — Giriş ve merak uyandırma',
      phase: 'merak-uyandirma',
      durationSec: 32,
      transition: 'zoom-through',
      badgeLabel: BADGE_LABEL,
      accentColor: '#38bdf8',
      backgroundGradient: DARK_BG,
      visualDescription:
        'Ortada tarayıcı ışınlı yapay zekâ kutusu, solda köpek çizimi, sağda KEDİ sonucu ve kırmızı çarpı; ardından kutunun içinde çok sayıda kedi ve az sayıda köpek kartı görünür gibi olup bulanıklaşır. Sorudan sonra konu başlığı ve Tanı, Doğrula, Kaydet simgeleri sırayla açılır.',
      visualElements: [
        { id: 'dog-card', label: 'Köpek görseli', role: 'input' },
        { id: 'ai-box', label: 'Yapay zekâ kutusu', role: 'hero' },
        { id: 'cat-result', label: 'Hatalı sonuç balonu', role: 'output' },
        { id: 'training-cards', label: 'İçteki veri kartları', role: 'detail' },
        { id: 'lesson-goals', label: 'Tanı, Doğrula, Kaydet hedefleri', role: 'concept' },
      ],
      animations: [
        { id: 'a1', target: 'dog-card', type: 'move', startRatio: 0.05, endRatio: 0.22, description: 'Köpek kutuya girer ve taranır.' },
        { id: 'a2', target: 'cat-result', type: 'reveal', startRatio: 0.2, endRatio: 0.34, description: 'KEDİ balonu ve kırmızı çarpı belirir.' },
        { id: 'a3', target: 'training-cards', type: 'reveal', startRatio: 0.38, endRatio: 0.56, description: 'Kutunun içi açılır, kedi ve köpek kartları görünüp bulanıklaşır.' },
        { id: 'a4', target: 'lesson-goals', type: 'slide-in', startRatio: 0.58, endRatio: 0.94, description: 'Konu başlığı ve Tanı, Doğrula, Kaydet hedefleri açılır.' },
      ],
      onScreenTexts: ['Neden yanıldı?', 'KEDİ ✕', 'Yapay Zekâda Verinin Rolü', 'Tanı', 'Doğrula', 'Kaydet'],
      narrationScript:
        'Merhaba! Bir yapay zekâya köpek fotoğrafı gösterdiğini düşün. ‘Bu bir kedi!’ diyor. Sence neden yanıldı? Cevap, onun neyle öğrendiğinde saklı: veride. Bugün yapay zekânın hangi girdileri kullandığını, bilgiyi nasıl bulup doğrulayacağımızı ve nasıl kaydedeceğimizi öğreneceğiz. Hazırsan ipuçlarını toplayalım!',
    },
    {
      id: 'v2-scene-02-veri-ve-girdi',
      order: 2,
      title: 'Veri ve girdi',
      subtitle: 'Ham bilgiden sistem girdisine',
      learningObjective:
        'Yapay zekâ, veri ve girdi kavramları arasındaki ilişkiyi ve ham bilginin sisteme aktarıldığında girdi adını aldığını kavramak.',
      curriculumOutcome: 'BTY.6.5.1 — Temel kavramlar',
      phase: 'kavram-ayrimi',
      durationSec: 38,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#38bdf8',
      backgroundGradient: DARK_BG,
      visualDescription:
        'Soldan sağa akış: dağınık ölçüm değerleri VERİ etiketi alır, yapay zekâ sistemine girerken GİRDİ etiketine dönüşür ve sonuç üretir. Sesli asistan, yüz tanıma ve öneri simgeleri görünür. Veri verilmezse akış kesilir; sorudan sonra 3 saniyelik düşünme sayacı ardından cevap açılır.',
      visualElements: [
        { id: 'raw-data', label: 'Ölçüm değerleri (VERİ)', role: 'input' },
        { id: 'input-label', label: 'GİRDİ dönüşümü', role: 'process' },
        { id: 'ai-unit', label: 'Yapay Zekâ', role: 'hero' },
        { id: 'output-box', label: 'Sonuç', role: 'output' },
      ],
      animations: [
        { id: 'a1', target: 'raw-data', type: 'reveal', startRatio: 0.04, endRatio: 0.25, description: 'Örnek simgeler ve dağınık ölçüm değerleri belirir.' },
        { id: 'a2', target: 'input-label', type: 'transform', startRatio: 0.28, endRatio: 0.5, description: 'VERİ etiketi sisteme girerken GİRDİ olur.' },
        { id: 'a3', target: 'output-box', type: 'fade-out', startRatio: 0.55, endRatio: 0.72, description: 'Veri kesilince sonuç kutusu boş kalır.' },
        { id: 'a4', target: 'output-box', type: 'reveal', startRatio: 0.75, endRatio: 0.96, description: '3 saniyelik düşünme sonrası cevap görünür.' },
      ],
      onScreenTexts: ['Veri → Girdi → Yapay Zekâ → Sonuç'],
      narrationScript:
        'Yapay zekâ, verilerden öğrenebilen ve karar verebilen sistemlerdir. Sesli asistanlar ve öneri sistemleri buna örnektir. Ham bilgilere veri deriz. Bu veriyi işlenmesi için sisteme verdiğimizde adı girdi olur. Yapay zekâ insan gibi kendi kendine düşünmez. Veri verilmezse doğru karar veremez. Sence ham bir sıcaklık ölçümü ne zaman girdi olur? Düşün. Cevap: İşlenmek üzere sisteme verildiğinde.',
      narrationSegments: [
        {
          text: 'Yapay zekâ, verilerden öğrenebilen ve karar verebilen sistemlerdir. Sesli asistanlar ve öneri sistemleri buna örnektir. Ham bilgilere veri deriz. Bu veriyi işlenmesi için sisteme verdiğimizde adı girdi olur. Yapay zekâ insan gibi kendi kendine düşünmez. Veri verilmezse doğru karar veremez. Sence ham bir sıcaklık ölçümü ne zaman girdi olur? Düşün.',
          pauseAfterSec: 3,
        },
        {
          text: 'Cevap: İşlenmek üzere sisteme verildiğinde.',
        },
      ],
    },
    {
      id: 'v2-scene-03-bes-girdi-turu',
      order: 3,
      title: 'Beş girdi türü',
      subtitle: 'Metin · Görsel · Ses · Sayısal · Sensör',
      learningObjective:
        'Yapay zekâ sistemlerine sağlanan metin, görsel, ses, sayısal ve sensör girdi türlerini örneklerle ayırt etmek.',
      curriculumOutcome: 'BTY.6.5.1 — Girdi türleri',
      phase: 'kavram-ogretimi',
      durationSec: 46,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#38bdf8',
      backgroundGradient: DARK_BG,
      visualDescription:
        'Ortada yapay zekâ çekirdeği, çevresinde beş kapı (Metin, Görsel, Ses, Sayısal, Sensör). Her tür söylenirken ilgili kapı canlanıp merkeze veri yollar; sonunda akıllı sera kesitinde üç sensör birlikte veri gönderir. Sorudan sonra 3 saniye beklenir ve cevap açılır.',
      visualElements: [
        { id: 'gate-text', label: 'Metin kapısı', role: 'input' },
        { id: 'gate-image', label: 'Görsel kapısı', role: 'input' },
        { id: 'gate-audio', label: 'Ses kapısı', role: 'input' },
        { id: 'gate-numeric', label: 'Sayısal kapısı', role: 'input' },
        { id: 'gate-sensor', label: 'Sensör kapısı', role: 'input' },
        { id: 'smart-greenhouse', label: 'Akıllı sera kesiti', role: 'example' },
      ],
      animations: [
        { id: 'a1', target: 'gate-text', type: 'travel', startRatio: 0.06, endRatio: 0.18, description: 'Metin kapısı canlanır.' },
        { id: 'a2', target: 'gate-image', type: 'travel', startRatio: 0.18, endRatio: 0.3, description: 'Görsel kapısı taranır.' },
        { id: 'a3', target: 'gate-audio', type: 'travel', startRatio: 0.3, endRatio: 0.42, description: 'Ses dalgaları akar.' },
        { id: 'a4', target: 'gate-numeric', type: 'travel', startRatio: 0.42, endRatio: 0.54, description: 'Sayısal değerler akar.' },
        { id: 'a5', target: 'gate-sensor', type: 'travel', startRatio: 0.54, endRatio: 0.66, description: 'Sensör göstergeleri değişir.' },
        { id: 'a6', target: 'smart-greenhouse', type: 'reveal', startRatio: 0.66, endRatio: 0.96, description: 'Akıllı sera ve 3 saniyelik düşünme sorusu.' },
      ],
      onScreenTexts: ['Metin · Görsel · Ses · Sayısal · Sensör'],
      narrationScript:
        'Girdiler farklı türlerde olabilir. Sohbet robotuna yazdığın soru metin girdisidir. Bir bitkinin fotoğrafı görsel girdidir. Sesli asistana söylediklerin ses girdisidir. Sıcaklık değeri ya da anket puanı sayısal veridir. Ortamdaki sıcaklık, nem, ışık ve hareketi ölçen araçların gönderdiği bilgi ise sensör bilgisidir. Akıllı serada olduğu gibi, bir sistem birden fazla girdiyi birlikte kullanabilir. Yüz tanıma ve bitki teşhis uygulamaları da görsel girdiyle çalışır. Şimdi sen söyle: Sesli asistan hangi girdiyi kullanır? Cevap: Ses girdisi.',
      narrationSegments: [
        {
          text: 'Girdiler farklı türlerde olabilir. Sohbet robotuna yazdığın soru metin girdisidir. Bir bitkinin fotoğrafı görsel girdidir. Sesli asistana söylediklerin ses girdisidir. Sıcaklık değeri ya da anket puanı sayısal veridir. Ortamdaki sıcaklık, nem, ışık ve hareketi ölçen araçların gönderdiği bilgi ise sensör bilgisidir. Akıllı serada olduğu gibi, bir sistem birden fazla girdiyi birlikte kullanabilir. Yüz tanıma ve bitki teşhis uygulamaları da görsel girdiyle çalışır. Şimdi sen söyle: Sesli asistan hangi girdiyi kullanır?',
          pauseAfterSec: 3,
        },
        {
          text: 'Cevap: Ses girdisi.',
        },
      ],
    },
    {
      id: 'v2-scene-04-kaliteli-veri',
      order: 4,
      title: 'Kaliteli veri',
      subtitle: 'Doğru · Çeşitli · Güncel · Net',
      learningObjective:
        'Yapay zekâ başarısının verinin doğruluğu, çeşitliliği, güncelliği ve netliğine bağlı olduğunu kavramak.',
      curriculumOutcome: 'BTY.6.5.1 — Veri kalitesi ölçütleri',
      phase: 'kavram-ogretimi',
      durationSec: 26,
      transition: 'wipe-up',
      badgeLabel: BADGE_LABEL,
      accentColor: '#10b981',
      backgroundGradient: DARK_BG,
      visualDescription:
        'Üç istasyonlu kalite filtresi ve güneş–bulut karşılaştırma ekranı. Hatalı bilgi doğrulukta durur; yalnızca güneşli fotoğraflarla eğitilen sistem bulutlu havada soru işareti verir, çeşitli örnekler eklenince tanır; eski tarihli kart güncellikte sarı uyarı alır.',
      visualElements: [
        { id: 'accuracy-filter', label: 'Doğruluk filtresi', role: 'process' },
        { id: 'diversity-split', label: 'Güneş–Bulut çeşitlilik karşılaştırması', role: 'comparison' },
        { id: 'recency-filter', label: 'Güncellik ve netlik filtresi', role: 'warning' },
      ],
      animations: [
        { id: 'a1', target: 'accuracy-filter', type: 'scan', startRatio: 0.1, endRatio: 0.35, description: 'Doğruluk filtresi hatalı veriyi durdurur.' },
        { id: 'a2', target: 'diversity-split', type: 'compare', startRatio: 0.35, endRatio: 0.72, description: 'Güneşli vs bulutlu hava karşılaştırması.' },
        { id: 'a3', target: 'recency-filter', type: 'reveal', startRatio: 0.72, endRatio: 0.96, description: 'Eski tarihli kart sarı uyarı alır, netlik onaylanır.' },
      ],
      onScreenTexts: ['Doğru · Çeşitli · Güncel · Net'],
      narrationScript:
        'Yapay zekânın başarısı verinin kalitesine bağlıdır. Veri doğru olmalı, yani gerçeği yansıtmalı. Çeşitli olmalı. Yalnızca güneşli havada çekilmiş fotoğraflarla öğrenen sistem, bulutlu havada zorlanır. Güncel olmalı, bugünkü durumu göstermeli. Bir de net olmalı.',
    },
    {
      id: 'v2-scene-05-etiket-ve-miktar',
      order: 5,
      title: 'Etiket ve miktar',
      subtitle: 'Eğitim veri seti · 100 → 500.000 doğru etiketli resim',
      learningObjective:
        'Etiketlemenin ne olduğunu anlamak ve çok sayıda verinin ancak doğru etiketlendiğinde güvenilirliği artırdığını kavramak.',
      curriculumOutcome: 'BTY.6.5.1 — Veri etiketleme ve miktar yanılgısını giderme',
      phase: 'yanilgi-giderme',
      durationSec: 30,
      transition: 'zoom-through',
      badgeLabel: BADGE_LABEL,
      accentColor: '#38bdf8',
      backgroundGradient: DARK_BG,
      visualDescription:
        'Etiket masasında yaprak fotoğraflarına bitki adları yapışır; yanlış etiket düzeltilir. Ardından iki veri yığını ve sayaç 100’den 500.000’e çıkar; doğru etiketli mührü kalkınca güven göstergesi düşer.',
      visualElements: [
        { id: 'label-table', label: 'Etiket masası', role: 'process' },
        { id: 'counter', label: '100 → 500.000 sayacı', role: 'visualization' },
        { id: 'trust-meter', label: 'Güven göstergesi', role: 'feedback' },
      ],
      animations: [
        { id: 'a1', target: 'label-table', type: 'reveal', startRatio: 0.05, endRatio: 0.4, description: 'Yaprak fotoğrafları etiketlenir, yanlış etiket düzeltilir.' },
        { id: 'a2', target: 'counter', type: 'draw', startRatio: 0.42, endRatio: 0.78, description: 'Sayaç 100’den 500.000’e yükselir.' },
        { id: 'a3', target: 'trust-meter', type: 'compare', startRatio: 0.78, endRatio: 0.98, description: 'Mühür kalkınca güven göstergesi düşer.' },
      ],
      onScreenTexts: ['Eğitim veri seti', '100 → 500.000 doğru etiketli resim'],
      narrationScript:
        'Verilere doğru isim vermeye etiketleme denir. Yanlış etiket, yanlış öğretir. Öğrenmede kullanılan verilerin tamamı eğitim veri setidir. Bitki tanıyan bir sisteme yüz yerine beş yüz bin doğru etiketli resim vermek, güvenilirliğini belirgin biçimde artırır. Ama dikkat: Verinin yalnız çok olması yetmez, doğru da etiketlenmelidir.',
    },
    {
      id: 'v2-scene-06-net-komut',
      order: 6,
      title: 'Net komut',
      subtitle: 'Belirsiz ifade ile açık komut farkı',
      learningObjective:
        'Sisteme verilen komutta gereken ayrıntıları eklemenin ve gereksiz bilgileri çıkarmanın sonucu nasıl netleştirdiğini görmek.',
      curriculumOutcome: 'BTY.6.5.1 — Açık ve net girdi hazırlama',
      phase: 'karsilastirma',
      durationSec: 22,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#38bdf8',
      backgroundGradient: DARK_BG,
      visualDescription:
        'İki özgün koyu sohbet ekranı: Solda “Yarın gel” yazıldığında saat ve yer için soru işaretleri döner; sağda “Yarın saat 14.00’te kütüphaneye gel” yazıldığında saat ve konum parçaları yerine oturur.',
      visualElements: [
        { id: 'vague-chat', label: 'Belirsiz komut ekranı', role: 'comparison' },
        { id: 'clear-chat', label: 'Net komut ekranı', role: 'comparison' },
      ],
      animations: [
        { id: 'a1', target: 'vague-chat', type: 'reveal', startRatio: 0.05, endRatio: 0.4, description: 'Yarın gel ve belirsizlik soru işaretleri.' },
        { id: 'a2', target: 'clear-chat', type: 'highlight', startRatio: 0.38, endRatio: 0.92, description: 'Saat ve konum parçaları yerine oturur.' },
      ],
      onScreenTexts: ['Yarın gel', 'Yarın saat 14.00’te kütüphaneye gel'],
      narrationScript:
        '‘Yarın gel’ dersen sistem saati ve yeri bilemez. ‘Yarın saat on dörtte kütüphaneye gel’ dersen belirsizlik ortadan kalkar. Gereken ayrıntıyı ekle, gereksiz olanı çıkar. Veriyi farklı kaynaklardan toplamak da önemlidir.',
    },
    {
      id: 'v2-scene-07-aracini-sec',
      order: 7,
      title: 'Aracını seç',
      subtitle: 'Bilgi toplama araçları',
      learningObjective:
        'Bilgiye ulaşmak için amaca uygun aracı (arama motoru, resmî kurum, akademik yayın ve tez, kütüphane kitabı, istatistik, anket, tablo, yapay zekâ aracı) seçmek.',
      curriculumOutcome: 'BTY.6.5.1.a — Bilgiye ulaşmak için kullanacağı araçları belirler.',
      phase: 'arac-turleri',
      durationSec: 30,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#38bdf8',
      backgroundGradient: DARK_BG,
      visualDescription:
        'Sekiz araçlık dijital araç çantası ve üç görev kartı eşleşmesi: Sınıfın en sevdiği meyve → Anket, Deprem verisi → Resmî kurum sitesi, Topladığımı düzenle → Tablolama programı. Yapay zekâ aracı üstünde doğrula uyarısı.',
      visualElements: [
        { id: 'toolbox', label: 'Araç çantası', role: 'tool' },
        { id: 'task-matches', label: 'Görev eşleşmeleri', role: 'example' },
        { id: 'ai-warning', label: 'Doğrula uyarısı', role: 'warning' },
      ],
      animations: [
        { id: 'a1', target: 'toolbox', type: 'reveal', startRatio: 0.05, endRatio: 0.65, description: 'Araçlar adları geçtikçe çantadan öne çıkar.' },
        { id: 'a2', target: 'task-matches', type: 'travel', startRatio: 0.45, endRatio: 0.85, description: 'Görev kartları uygun araçla eşleşir.' },
        { id: 'a3', target: 'ai-warning', type: 'highlight', startRatio: 0.78, endRatio: 0.98, description: 'Yapay zekâ aracı üstünde doğrula uyarısı belirir.' },
      ],
      onScreenTexts: [
        'Arama motoru',
        'Resmî kurum sitesi',
        'Akademik yayın ve tez',
        'Kütüphane kitabı',
        'İstatistik ekranı',
        'Anket',
        'Tablolama programı',
        'Yapay zekâ aracı',
      ],
      narrationScript:
        'Bilgi toplamadan önce aracını seç. Arama motoru hızlıdır ama doğruluğu garanti etmez. Resmî kurum siteleri, akademik yayınlar, tezler, kitaplar ve istatistik ekranları güvenilir kaynaklardır. Kendi verini anketle toplayabilir, tabloyla düzenleyebilirsin. Yapay zekâ araçları ön bilgi verir, ama söylediklerini de doğrulaman gerekir.',
    },
    {
      id: 'v2-scene-08-anahtar-sozcuk',
      order: 8,
      title: 'Anahtar sözcük',
      subtitle: 'Aramayı daraltma ve çoklu kaynak',
      learningObjective:
        'Konuyla doğrudan ilgili anahtar sözcükler seçerek aramayı daraltmayı ve birden fazla kaynağı karşılaştırmayı uygulamak.',
      curriculumOutcome: 'BTY.6.5.1.b — Belirlediği araçlarla bilgileri bulur.',
      phase: 'bilgi-arama',
      durationSec: 20,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#38bdf8',
      backgroundGradient: DARK_BG,
      visualDescription:
        'Kurgusal koyu arama arayüzü. İlk aşamada “girdi” yazılınca ilgisiz konu kartları dağılır; “yapay zekâ girdi türleri” yazılınca ilgili kartlar öne gelir ve iki farklı kaynak yan yana karşılaştırılır.',
      visualElements: [
        { id: 'search-bar', label: 'Arama çubuğu', role: 'tool' },
        { id: 'broad-results', label: 'Geniş arama sonuçları', role: 'example' },
        { id: 'focused-results', label: 'Daraltılmış sonuçlar', role: 'comparison' },
      ],
      animations: [
        { id: 'a1', target: 'search-bar', type: 'draw', startRatio: 0.05, endRatio: 0.35, description: 'girdi sözcüğü yazılır, ilgisiz kartlar dağılır.' },
        { id: 'a2', target: 'focused-results', type: 'reveal', startRatio: 0.38, endRatio: 0.78, description: 'yapay zekâ girdi türleri yazılır, ilgili kartlar öne gelir.' },
        { id: 'a3', target: 'focused-results', type: 'compare', startRatio: 0.75, endRatio: 0.98, description: 'İki farklı kaynak yan yana karşılaştırılır.' },
      ],
      onScreenTexts: ['girdi', 'yapay zekâ girdi türleri'],
      narrationScript:
        'Yalnızca ‘girdi’ yazarsan konu dışı sonuçlar da gelebilir. ‘Yapay zekâ girdi türleri’ yazarsan aradığına daha kolay ulaşırsın. Konuyla doğrudan ilgili sözcükler seç ve tek kaynakla yetinme.',
    },
    {
      id: 'v2-scene-09-dogrulama-kapisi',
      order: 9,
      title: 'Doğrulama kapısı',
      subtitle: 'Çok paylaşılmış ≠ Doğru',
      learningObjective:
        'Üst sırada çıkan veya çok paylaşılan bilginin doğru olmayabileceğini bilerek bilgiyi resmî ve bilimsel kaynaklarla doğrulamak.',
      curriculumOutcome: 'BTY.6.5.1.c — Ulaşılan bilgileri doğrular.',
      phase: 'dogrulama',
      durationSec: 34,
      transition: 'fade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#10b981',
      backgroundGradient: DARK_BG,
      visualDescription:
        'İddia kartı, kaynak karşılaştırma masası ve doğrulama kapısı. Beğeni sayısı artsa da kapı açılmaz; resmî veya akademik kaynakla karşılaştırılınca uyuşmayan kırmızı ✕, uyuşan yeşil ✓ alır. Afet → AFAD, Sağlık → Sağlık Bakanlığı, Dijital güvenlik → BTK eşleşmeleri ve sosyal medya örneği.',
      visualElements: [
        { id: 'claim-card', label: 'Popüler iddia kartı', role: 'example' },
        { id: 'verify-gate', label: 'Doğrulama kapısı', role: 'process' },
        { id: 'official-matches', label: 'Resmî kurum eşleşmeleri', role: 'source' },
      ],
      animations: [
        { id: 'a1', target: 'claim-card', type: 'move', startRatio: 0.05, endRatio: 0.28, description: 'Beğeni sayısı artsa da kapı açılmaz.' },
        { id: 'a2', target: 'verify-gate', type: 'scan', startRatio: 0.28, endRatio: 0.5, description: 'Resmî ve bilimsel kaynakla karşılaştırma.' },
        { id: 'a3', target: 'official-matches', type: 'reveal', startRatio: 0.5, endRatio: 0.96, description: 'AFAD, Sağlık Bakanlığı, BTK ve sosyal medya kontrolü belirir.' },
      ],
      onScreenTexts: ['Çok paylaşılmış ≠ Doğru', 'Afet → AFAD', 'Sağlık → Sağlık Bakanlığı', 'Dijital güvenlik → BTK'],
      narrationScript:
        'Üst sırada çıkan ya da çok paylaşılan bir bilgi yanlış olabilir. Doğrulamak, bilgiyi resmî ve bilimsel kaynaklarla karşılaştırmaktır. Afet konusunda AFAD’a, sağlık konusunda Sağlık Bakanlığı’na, dijital güvenlik konusunda BTK’ye bakabilirsin. Doğrulamak senin sorumluluğun. Sosyal medyada ilginç bir bilimsel iddia görürsen ne yaparsın? Onu yapay zekâya vermeden önce resmî ve akademik kaynaklardan kontrol et.',
    },
    {
      id: 'v2-scene-10-nesnel-oznel-yanlis',
      order: 10,
      title: 'Nesnel, öznel, yanlış',
      subtitle: 'İfade türlerini ayır ve düşün',
      learningObjective:
        'Nesnel bilgi, öznel görüş ve yanlış bilgiyi ayırt etmek; görüşlerin kanıtlanmış bilgi gibi eğitim verisine eklenmemesi gerektiğini kavramak.',
      curriculumOutcome: 'BTY.6.5.1.c — Bilgi doğrulama ve kavram yanılgısı giderme',
      phase: 'degerlendirme',
      durationSec: 36,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#f59e0b',
      backgroundGradient: DARK_BG,
      visualDescription:
        'Üç kutu (Nesnel, Öznel, Yanlış) ve kaktüs, lale, mantar çizimli üç hareketli kart. Her kart için 3 saniyelik düşünme sayacı ardından kart doğru kutuya uçar.',
      visualElements: [
        { id: 'cactus-card', label: 'Kaktüs kartı', role: 'example' },
        { id: 'tulip-card', label: 'Lale kartı', role: 'example' },
        { id: 'mushroom-card', label: 'Mantar kartı', role: 'example' },
        { id: 'boxes', label: 'Nesnel / Öznel / Yanlış kutuları', role: 'output' },
      ],
      animations: [
        { id: 'a1', target: 'cactus-card', type: 'move', startRatio: 0.14, endRatio: 0.34, description: '3 sn sayaç sonrası kaktüs Nesnel kutusuna gider.' },
        { id: 'a2', target: 'tulip-card', type: 'move', startRatio: 0.36, endRatio: 0.56, description: '3 sn sayaç sonrası lale Öznel kutusuna gider.' },
        { id: 'a3', target: 'mushroom-card', type: 'move', startRatio: 0.58, endRatio: 0.78, description: '3 sn sayaç sonrası mantar Yanlış kutusuna gider.' },
      ],
      onScreenTexts: [
        'Kaktüs çöl iklimine uyum sağlar.',
        'Lale en güzel çiçektir.',
        'Mantarlar bitkidir.',
      ],
      narrationScript:
        'Sıra sende. ‘Kaktüs çöl iklimine uyum sağlar.’ Bu nesnel bilgidir, kanıtlanabilir. ‘Lale en güzel çiçektir.’ Bu öznel, yani kişisel görüştür. ‘Mantarlar bitkidir.’ Bu yanlış, çünkü mantarlar bitki değildir. Bir yapay zekâya gerçekleri öğretirken doğrulanmış nesnel bilgi kullanmalıyız. Görüşleri gerçek gibi sunmamalıyız.',
      narrationSegments: [
        {
          text: 'Sıra sende. ‘Kaktüs çöl iklimine uyum sağlar.’',
          pauseAfterSec: 3,
        },
        {
          text: 'Bu nesnel bilgidir, kanıtlanabilir. ‘Lale en güzel çiçektir.’',
          pauseAfterSec: 3,
        },
        {
          text: 'Bu öznel, yani kişisel görüştür. ‘Mantarlar bitkidir.’',
          pauseAfterSec: 3,
        },
        {
          text: 'Bu yanlış, çünkü mantarlar bitki değildir. Bir yapay zekâya gerçekleri öğretirken doğrulanmış nesnel bilgi kullanmalıyız. Görüşleri gerçek gibi sunmamalıyız.',
        },
      ],
    },
    {
      id: 'v2-scene-11-kaydet-ve-duzenle',
      order: 11,
      title: 'Kaydet ve düzenle',
      subtitle: 'Sütun = bilgi türü · Satır = tek kayıt',
      learningObjective:
        'Doğrulanan bilgileri kaynak adı ve erişim tarihiyle düzenli bir tabloya kaydetmek.',
      curriculumOutcome: 'BTY.6.5.1.ç — Ulaşılan bilgileri kaydeder.',
      phase: 'veri-duzenleme',
      durationSec: 21,
      transition: 'wipe-up',
      badgeLabel: BADGE_LABEL,
      accentColor: '#38bdf8',
      backgroundGradient: DARK_BG,
      visualDescription:
        'Bilgi, Tür, Kaynak, Erişim tarihi sütunlarından oluşan tablo. Örnek satırlar yerleşir; kaynağı boş satır sarı uyarı verip tamamlanır. Sütun ve satır vurguları gösterilir.',
      visualElements: [
        { id: 'table-headers', label: 'Tablo sütun başlıkları', role: 'diagram' },
        { id: 'table-rows', label: 'Örnek kayıt satırları', role: 'detail' },
        { id: 'missing-source', label: 'Eksik kaynak uyarısı', role: 'warning' },
      ],
      animations: [
        { id: 'a1', target: 'table-headers', type: 'reveal', startRatio: 0.05, endRatio: 0.25, description: 'Sütun başlıkları belirir.' },
        { id: 'a2', target: 'table-rows', type: 'slide-in', startRatio: 0.25, endRatio: 0.7, description: 'Örnek kayıt satırları yerleşir, boş kaynak tamamlanır.' },
        { id: 'a3', target: 'table-headers', type: 'highlight', startRatio: 0.65, endRatio: 0.98, description: 'Sütun ve satır açıklamaları vurgulanır.' },
      ],
      onScreenTexts: ['Sütun = bilgi türü · Satır = tek kayıt'],
      narrationScript:
        'Doğruladığın bilgiyi kaynak adı ve erişim tarihiyle kaydet. Böylece nereden ve ne zaman aldığını bilirsin. Tabloda her sütun bir bilgi türünü gösterir. Her satıra ise tek bir kayıt yazılır.',
    },
    {
      id: 'v2-scene-12-grafik-ipucu',
      order: 12,
      title: 'Grafik ipucu',
      subtitle: '%90 kedi · %10 köpek → %50 · %50',
      learningObjective:
        'Sütun ve pasta grafikleriyle veri dengesizliğini fark etmek ve dengeli, doğru etiketli veriyle açılıştaki hatanın nasıl çözüldüğünü görmek.',
      curriculumOutcome: 'BTY.6.5.1 — Grafikle kontrol ve kavram yanılgısı giderme',
      phase: 'uygulama',
      durationSec: 32,
      transition: 'zoom-through',
      badgeLabel: BADGE_LABEL,
      accentColor: '#10b981',
      backgroundGradient: DARK_BG,
      visualDescription:
        'Üstte Örnek veri etiketi, solda sütun ve pasta grafiği (%90 kedi, %10 köpek → %50 · %50), sağda Sahne 1’deki yapay zekâ kutusu. Çeşitli köpek fotoğrafları eklenince aynı köpek taranır ve Bu örnekte KÖPEK sonucu çıkar.',
      visualElements: [
        { id: 'bar-chart', label: 'Sütun grafiği', role: 'visualization' },
        { id: 'pie-chart', label: 'Pasta grafiği', role: 'visualization' },
        { id: 'ai-retest', label: 'Yeniden tarama ve KÖPEK sonucu', role: 'output' },
      ],
      animations: [
        { id: 'a1', target: 'bar-chart', type: 'draw', startRatio: 0.08, endRatio: 0.45, description: 'Sütun ve pasta grafiği %90–%10 olarak çizilir.' },
        { id: 'a2', target: 'pie-chart', type: 'transform', startRatio: 0.48, endRatio: 0.78, description: 'Köpek verileri eklenir ve oran %50–%50 olur.' },
        { id: 'a3', target: 'ai-retest', type: 'reveal', startRatio: 0.75, endRatio: 0.98, description: 'Yapay zekâ kutusu aynı köpeği KÖPEK olarak tanır.' },
      ],
      onScreenTexts: ['Örnek veri', '%90 kedi · %10 köpek → %50 · %50', 'Bu örnekte: KÖPEK ✓'],
      narrationScript:
        'İşte ipucumuz! Sütun grafiği kategorilerin miktarını karşılaştırır. Pasta grafiği her birinin bütün içindeki payını gösterir. Verilerin yüzde doksanı kedi, yüzde onu köpek olursa sistem köpekleri tanımakta zorlanabilir. Çeşitli ve doğru köpek fotoğrafları ekleyerek dengeyi iyileştiririz. Unutma, grafik çizmek verileri doğrulamanın yerini tutmaz.',
    },
    {
      id: 'v2-scene-13-veri-yolculugu-ve-soru',
      order: 13,
      title: 'Veri yolculuğu ve soru',
      subtitle: 'Araç seç → Bul → Doğrula → Kaydet → Grafikle kontrol et → Yapay zekâya ver',
      learningObjective:
        'Veri hazırlama sürecini bütüncül olarak özetlemek ve yanlış veri ile eksik verinin etkisini örneklerle tartışmak.',
      curriculumOutcome: 'BTY.6.5.1 — Bütüncül özet ve açık uçlu düşünme sorusu',
      phase: 'butuncul-ozet',
      durationSec: 24,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#38bdf8',
      backgroundGradient: DARK_BG,
      visualDescription:
        'Altı duraklı veri yolculuğu: Araç seç → Bul → Doğrula → Kaydet → Grafikle kontrol et → Yapay zekâya ver. Veri kartı durakları geçer; sonunda dengede kalan “Yanlış veri mi, eksik veri mi?” terazisi 4 saniye ekranda kalır.',
      visualElements: [
        { id: 'roadmap', label: 'Veri yolculuğu durakları', role: 'diagram' },
        { id: 'data-card', label: 'Hareketli veri kartı', role: 'hero' },
        { id: 'balance-scale', label: 'Dengede terazi ve soru', role: 'feedback' },
      ],
      animations: [
        { id: 'a1', target: 'data-card', type: 'travel', startRatio: 0.05, endRatio: 0.45, description: 'Veri kartı altı durağı sırayla geçer.' },
        { id: 'a2', target: 'balance-scale', type: 'reveal', startRatio: 0.48, endRatio: 1, description: 'Dengede terazi ve son düşünme sorusu 4 saniye ekranda kalır.' },
      ],
      onScreenTexts: [
        'Araç seç',
        'Bul',
        'Doğrula',
        'Kaydet',
        'Grafikle kontrol et',
        'Yapay zekâya ver',
        'Yanlış veri mi, eksik veri mi?',
      ],
      narrationScript:
        'Aracını seç, bilgiyi bul, doğrula ve kaydet. Grafikle kontrol ettikten sonra yapay zekâya ver. Şimdi düşün: Hatalı kararlarda yanlış veri mi daha etkilidir, eksik veri mi? Cevabını bir örnekle açıkla.',
      narrationSegments: [
        {
          text: 'Aracını seç, bilgiyi bul, doğrula ve kaydet. Grafikle kontrol ettikten sonra yapay zekâya ver. Şimdi düşün: Hatalı kararlarda yanlış veri mi daha etkilidir, eksik veri mi? Cevabını bir örnekle açıkla.',
          pauseAfterSec: 4,
        },
      ],
    },
    {
      id: 'v2-scene-14-kendini-dene',
      order: 14,
      title: 'Kendini dene',
      subtitle: 'Üç kontrol sorusu ile öğrendiklerini pekiştir',
      learningObjective:
        'Sensör bilgisi, kaynak ve erişim tarihiyle kaydetme ve pasta grafiğinin kullanım amacını geri çağırmak.',
      curriculumOutcome: 'BTY.6.5.1 — Öğrenme kontrolü ve kapanış',
      phase: 'kapanis',
      durationSec: 40,
      transition: 'fade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#10b981',
      backgroundGradient: DARK_BG,
      visualDescription:
        'Sırayla açılan üç soru kartı; her kartta 4 saniyelik düşünme halkası ve ardından dönen cevap kartı. Bitişte üç doğru işareti konu başlığında birleşir.',
      visualElements: [
        { id: 'quiz-card-1', label: '1. Kontrol sorusu', role: 'example' },
        { id: 'quiz-card-2', label: '2. Kontrol sorusu', role: 'example' },
        { id: 'quiz-card-3', label: '3. Kontrol sorusu', role: 'example' },
        { id: 'closing-title', label: 'Kapanış başlığı ve 3 onay işareti', role: 'hero' },
      ],
      animations: [
        { id: 'a1', target: 'quiz-card-1', type: 'reveal', startRatio: 0.05, endRatio: 0.3, description: '1. soru ve 4 sn düşünme halkası sonrası cevap.' },
        { id: 'a2', target: 'quiz-card-2', type: 'reveal', startRatio: 0.32, endRatio: 0.58, description: '2. soru ve 4 sn düşünme halkası sonrası cevap.' },
        { id: 'a3', target: 'quiz-card-3', type: 'reveal', startRatio: 0.6, endRatio: 0.86, description: '3. soru ve 4 sn düşünme halkası sonrası cevap.' },
        { id: 'a4', target: 'closing-title', type: 'highlight', startRatio: 0.86, endRatio: 1, description: 'Üç doğru işareti konu başlığında birleşir.' },
      ],
      onScreenTexts: [
        'Sensör bilgisi',
        'Kaynak adı ve erişim tarihi',
        'Pasta grafiği',
        'Yapay Zekâda Verinin Rolü',
      ],
      narrationScript:
        'Kendini deneyelim. Birinci soru: Bir sensörün ölçtüğü nem değeri hangi girdi türüdür? Cevap: Sensör bilgisi. İkinci soru: Bir bilgiyi kaydederken yanına ne yazmalıyız? Cevap: Kaynak adı ve erişim tarihi. Üçüncü soru: Bir kategorinin payını görmek için hangi grafiği kullanırız? Cevap: Pasta grafiği. Harika, veri yolculuğunu tamamladın!',
      narrationSegments: [
        {
          text: 'Kendini deneyelim. Birinci soru: Bir sensörün ölçtüğü nem değeri hangi girdi türüdür?',
          pauseAfterSec: 4,
        },
        {
          text: 'Cevap: Sensör bilgisi. İkinci soru: Bir bilgiyi kaydederken yanına ne yazmalıyız?',
          pauseAfterSec: 4,
        },
        {
          text: 'Cevap: Kaynak adı ve erişim tarihi. Üçüncü soru: Bir kategorinin payını görmek için hangi grafiği kullanırız?',
          pauseAfterSec: 4,
        },
        {
          text: 'Cevap: Pasta grafiği. Harika, veri yolculuğunu tamamladın!',
        },
      ],
    },
  ],
};
