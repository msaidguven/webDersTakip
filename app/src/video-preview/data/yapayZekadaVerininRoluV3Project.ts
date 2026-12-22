import type { PreviewLessonProject } from '../types';

const LAB_BG = 'linear-gradient(135deg, #060d1f 0%, #0b1736 52%, #101e42 100%)';
const BADGE_LABEL = '6. Sınıf · Bilişim Teknolojileri ve Yazılım · 14. Hafta';

export const yapayZekadaVerininRoluV3Project: PreviewLessonProject = {
  id: 'preview-yapay-zekada-verinin-rolu-v3',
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
      id: 'scene-00-giris-ve-hedefler',
      order: 0,
      title: 'Yapay Zekâda Verinin Rolü',
      subtitle: 'Neler öğreneceğiz ve nereden başlıyoruz?',
      learningObjective:
        'Dersin başlığını, temel öğrenme hedeflerini ve yapay zekâda verinin rolü yolculuğuna hangi adımdan başlanacağını görmek.',
      curriculumOutcome: 'BTY.6.5.1 — Yapay zekâ girdileri hakkında bilgi toplayabilme.',
      phase: 'giris',
      durationSec: 20,
      transition: 'crossfade',
      badgeLabel: 'Giriş • Ders Başlangıcı',
      accentColor: '#06b6d4',
      backgroundGradient:
        'linear-gradient(135deg, #f8fbff 0%, #eef5fc 55%, #e2edf8 100%)',
      visualDescription:
        'Ders başlığı kartı, 3 öğrenme hedefi kartı ve ilk başlangıç adımını gösteren yol haritası şeridi.',
      visualElements: [
        { id: 'lesson-title', label: 'Ders başlığı', role: 'hero' },
        { id: 'learning-goals', label: 'Öğrenme hedefleri', role: 'concept' },
        { id: 'start-roadmap', label: 'Başlangıç adımı', role: 'annotation' },
      ],
      animations: [
        { id: 'a0-1', target: 'lesson-title', type: 'reveal', startRatio: 0, endRatio: 0.25, description: 'Ders başlığı belirir.' },
        { id: 'a0-2', target: 'learning-goals', type: 'slide-in', startRatio: 0.25, endRatio: 0.72, description: 'Üç öğrenme hedefi görünür.' },
        { id: 'a0-3', target: 'start-roadmap', type: 'highlight', startRatio: 0.72, endRatio: 1, description: 'Başlangıç adımı gösterilir.' },
      ],
      onScreenTexts: [
        'Yapay Zekâda Verinin Rolü',
        'Bu Derste Neler Öğreneceğiz?',
        'Nereden Başlıyoruz?',
      ],
      narrationScript:
        'Merhaba! Bu dersimizde yapay zekâ sistemlerinin neden verilere ihtiyaç duyduğunu, bilgiyi nasıl toplayıp doğrulayacağımızı ve verileri tablo ile grafiklerle nasıl yorumlayacağımızı öğreneceğiz. Hazırsan, yapay zekâ laboratuvarımıza adım atalım!',
    },
    {
      id: 'v3-scene-01-yapay-zeka-nasil-ogrenir',
      order: 1,
      title: 'Bir Yapay Zekâ Nasıl Öğrenir?',
      subtitle: 'Yapay zekâ nasıl öğrenir, doğru bilgiye nasıl ulaşır?',
      learningObjective:
        'Yapay zekâ sistemlerinin insan gibi bilinçli düşünmediğini, sonuç üretebilmek için verilere ihtiyaç duyduğunu kavramak.',
      curriculumOutcome: 'BTY.6.5.1 — Merak uyandırma ve temel mantık',
      phase: 'merak-uyandirma',
      durationSec: 34,
      transition: 'zoom-through',
      badgeLabel: BADGE_LABEL,
      accentColor: '#22d3ee',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Karanlık dijital laboratuvarda kamera merkezdeki 2.5D yapay zekâ işlem merkezine yaklaşır. Bir öğrenci ekrandan bitki fotoğrafı gönderir, sistem görüntüyü tarayıp analiz eder. Ekranda soru belirir, ardından fotoğraflar, yazılar, sayılar ve ses dalgaları merkeze akar ve konu başlığı ortaya çıkar.',
      visualElements: [
        { id: 'ai-hub', label: 'Yapay zekâ işlem merkezi', role: 'hero' },
        { id: 'student-screen', label: 'Öğrenci ekranı ve bitki fotoğrafı', role: 'input' },
        { id: 'data-stream', label: 'Veri parçacıkları akışı', role: 'effect' },
        { id: 'title-banner', label: 'Konu başlığı ve hedefler', role: 'concept' },
      ],
      animations: [
        { id: 'a1-1', target: 'student-screen', type: 'move', startRatio: 0.05, endRatio: 0.28, description: 'Öğrenci bitki fotoğrafını işlem merkezine gönderir ve tarama başlar.' },
        { id: 'a1-2', target: 'ai-hub', type: 'camera-zoom', startRatio: 0.25, endRatio: 0.55, description: 'Soru belirir ve kamera işlem merkezine yaklaşır.' },
        { id: 'a1-3', target: 'data-stream', type: 'travel', startRatio: 0.42, endRatio: 0.78, description: 'Fotoğraf, yazı, sayı ve ses dalgaları merkeze akar.' },
        { id: 'a1-4', target: 'title-banner', type: 'reveal', startRatio: 0.72, endRatio: 0.98, description: 'Konu başlığı ve alt başlık ortaya çıkar.' },
      ],
      onScreenTexts: [
        'Bir bilgisayar, gördüğü şeyin ne olduğunu nasıl öğrenir?',
        'YAPAY ZEKÂDA VERİNİN ROLÜ',
        'Yapay zekâ nasıl öğrenir, doğru bilgiye nasıl ulaşır?',
      ],
      narrationScript:
        'Bir yapay zekâ laboratuvarına hoş geldin! Ekrandaki öğrenci sisteme bir bitki fotoğrafı gönderiyor. Sistem görüntüyü tarayıp bitkinin ne olduğunu bulmaya çalışıyor. Peki bir bilgisayar, gördüğü şeyin ne olduğunu nasıl öğrenir? Yapay zekâ insan gibi kendi kendine düşünmez; sonuç üretebilmek için ona sağlanan fotoğraflara, yazılara, sayılara ve seslere, yani verilere ihtiyaç duyar. Şimdi yapay zekânın bu verilerle nasıl öğrendiğini keşfedelim.',
    },
    {
      id: 'v3-scene-02-veri-girdi-etiketleme',
      order: 2,
      title: 'Veri, Girdi ve Etiketleme',
      subtitle: 'Ham veriden etiketli öğrenmeye',
      learningObjective:
        'Veri, girdi, etiketleme ve doğrulama kavramlarını ayırt etmek; yanlış etiketlemenin hatalı öğrenmeye yol açtığını görmek.',
      curriculumOutcome: 'BTY.6.5.1 — Temel kavramlar ve etiketleme',
      phase: 'kavram-ayrimi',
      durationSec: 46,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#a855f7',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Kedi, köpek ve kuş fotoğraf kartlarına etiketler yerleşir. Ardından aynı fotoğrafın bilgisayarda saklanan hâli Veri, yapay zekâya tanıması için gönderilen hâli Girdi olarak aktarılır. Altta yanlışlıkla Köpek etiketi verilen kedi fotoğrafının sisteme yanlış öğrettiği gösterilir ve düşünme sorusu sorulur.',
      visualElements: [
        { id: 'animal-cards', label: 'Kedi, Köpek, Kuş kartları', role: 'example' },
        { id: 'data-vs-input', label: 'Veri → Girdi aktarımı', role: 'comparison' },
        { id: 'wrong-label-sim', label: 'Yanlış etiket simülasyonu', role: 'warning' },
      ],
      animations: [
        { id: 'a2-1', target: 'animal-cards', type: 'reveal', startRatio: 0.04, endRatio: 0.28, description: 'Etiketsiz kartlara Kedi, Köpek ve Kuş etiketleri yerleşir.' },
        { id: 'a2-2', target: 'data-vs-input', type: 'travel', startRatio: 0.28, endRatio: 0.54, description: 'Bilgisayardaki veri fotoğrafı sisteme girdi olarak aktarılır.' },
        { id: 'a2-3', target: 'wrong-label-sim', type: 'compare', startRatio: 0.54, endRatio: 0.96, description: 'Yanlış etiketlenen kedi fotoğrafı düzeltilir ve soru cevaplanır.' },
      ],
      onScreenTexts: [
        'Veri: Ham bilgi veya değer',
        'Girdi: Sisteme işlenmek üzere sağlanan veri',
        'Etiketleme: Veriye doğru tanımlayıcı isim verme',
        'Doğrulama: Bilginin güvenilir kaynaklardan kontrol edilmesi',
      ],
      narrationScript:
        'Karşımızda üç fotoğraf var. Onlara Kedi, Köpek ve Kuş gibi doğru tanımlayıcı isimler vermeye etiketleme diyoruz. Peki veri ile girdi aynı şey midir? Bir fotoğraf bilgisayarımızda dururken işlenebilen ham bir bilgidir, yani veridir. Aynı fotoğrafı tanıması için yapay zekâya gönderdiğimizde ise girdi işlevi görür. Sistem bu girdiyi işler, örüntüleri öğrenir ve sonuç üretir. Şimdi dikkat: Bir kedi fotoğrafının altına yanlışlıkla köpek yazarsak yapay zekâ ne öğrenebilir? Düşün. Cevap: Kediyi köpek sanmayı öğrenir! Bu yüzden verilerin doğru etiketlenmesi ve güvenilir kaynaklardan doğrulanması çok önemlidir.',
      narrationSegments: [
        {
          text: 'Karşımızda üç fotoğraf var. Onlara Kedi, Köpek ve Kuş gibi doğru tanımlayıcı isimler vermeye etiketleme diyoruz. Peki veri ile girdi aynı şey midir? Bir fotoğraf bilgisayarımızda dururken işlenebilen ham bir bilgidir, yani veridir. Aynı fotoğrafı tanıması için yapay zekâya gönderdiğimizde ise girdi işlevi görür. Sistem bu girdiyi işler, örüntüleri öğrenir ve sonuç üretir. Şimdi dikkat: Bir kedi fotoğrafının altına yanlışlıkla köpek yazarsak yapay zekâ ne öğrenebilir? Düşün.',
          pauseAfterSec: 3,
        },
        {
          text: 'Cevap: Kediyi köpek sanmayı öğrenir! Bu yüzden verilerin doğru etiketlenmesi ve güvenilir kaynaklardan doğrulanması çok önemlidir.',
        },
      ],
    },
    {
      id: 'v3-scene-03-bes-farkli-girdi',
      order: 3,
      title: 'Yapay Zekânın Beş Farklı Girdisi',
      subtitle: 'Metin · Görsel · Ses · Sayısal · Sensör',
      learningObjective:
        'Metin, görsel, ses, sayısal veri ve sensör girdilerini günlük yaşam simülasyonlarıyla tanımak ve birden fazla girdinin birlikte kullanılabildiğini görmek.',
      curriculumOutcome: 'BTY.6.5.1 — Yapay zekâ girdi türleri',
      phase: 'kavram-ogretimi',
      durationSec: 52,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#06b6d4',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Beş girdi türü için ayrı canlı simülasyon panelleri: sohbet ekranında yazılan hatırlatma komutu, kamera ile bitki taraması, mikrofondan gelen ses dalgası, sayısal ölçüm değerleri (24, 28, 31, 35) ve akıllı sera sensörleri. Sonunda beşi birden merkezdeki işlem ünitesine akar.',
      visualElements: [
        { id: 'sim-text', label: 'Metin girdisi sohbet simülasyonu', role: 'input' },
        { id: 'sim-visual', label: 'Görsel girdi kamera taraması', role: 'input' },
        { id: 'sim-audio', label: 'Ses girdisi dalga formu', role: 'input' },
        { id: 'sim-numeric', label: 'Sayısal veri değerleri', role: 'input' },
        { id: 'sim-sensor', label: 'Akıllı sera sensörleri', role: 'input' },
      ],
      animations: [
        { id: 'a3-1', target: 'sim-text', type: 'draw', startRatio: 0.05, endRatio: 0.22, description: 'Metin komutu yazılır ve veri parçacığına dönüşür.' },
        { id: 'a3-2', target: 'sim-visual', type: 'scan', startRatio: 0.22, endRatio: 0.4, description: 'Kamera bitkiyi tarar.' },
        { id: 'a3-3', target: 'sim-audio', type: 'pulse', startRatio: 0.4, endRatio: 0.58, description: 'Ses dalgaları sisteme ilerler.' },
        { id: 'a3-4', target: 'sim-numeric', type: 'move', startRatio: 0.58, endRatio: 0.74, description: '24, 28, 31, 35 değerleri akar.' },
        { id: 'a3-5', target: 'sim-sensor', type: 'travel', startRatio: 0.74, endRatio: 0.98, description: 'Akıllı sera sensörleri ve beş girdinin birleşimi.' },
      ],
      onScreenTexts: [
        'Yarın saat 14.00’te kütüphaneye gitmemi hatırlat.',
        'Bugün hava nasıl?',
        '24 · 28 · 31 · 35',
        'Bir yapay zekâ, birden fazla girdi türünü birlikte kullanabilir.',
      ],
      narrationScript:
        'Yapay zekâ farklı türde girdilerle çalışır. Sohbet ekranına yazdığın cümleler ve komutlar metin girdisidir. Kameranın çektiği bir bitki fotoğrafı veya yüz tanıma sistemi görsel girdi kullanır. Mikrofona sorduğun “Bugün hava nasıl?” sorusu ses dalgalarıyla ses girdisine dönüşür. Yirmi dört, yirmi sekiz, otuz bir, otuz beş gibi sıcaklık ölçümleri veya anket puanları sayısal veridir. Bir akıllı seradaki sıcaklık, nem ve ışık ölçen araçlar ise çevre bilgisini sensör girdisi olarak aktarır. Üstelik bir yapay zekâ, birden fazla girdi türünü aynı anda birlikte kullanabilir.',
    },
    {
      id: 'v3-scene-04-veri-kalitesi-ve-egitim-seti',
      order: 4,
      title: 'Veri Kalitesi ve Eğitim Veri Seti',
      subtitle: 'Çok veri değil, kaliteli ve çeşitli veri!',
      learningObjective:
        'Doğruluk, çeşitlilik, güncellik ve doğru etiketleme ölçütlerini kavramak; eğitim veri setinde miktarın tek başına yeterli olmadığını anlamak.',
      curriculumOutcome: 'BTY.6.5.1 — Veri kalitesi ve miktar yanılgısını giderme',
      phase: 'yanilgi-giderme',
      durationSec: 48,
      transition: 'wipe-up',
      badgeLabel: BADGE_LABEL,
      accentColor: '#10b981',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Bitki tanıma sisteminde güneşli hava fotoğrafları ile bulutlu, gölgeli ve farklı açılı fotoğraflar karşılaştırılır. Dört kalite ölçütü (Doğruluk, Çeşitlilik, Güncellik, Doğru Etiketleme) ayrı kutularda canlanır. Altta Eğitim Veri Seti havuzu ve temsili 100 ile 500.000 fotoğraf karşılaştırması yer alır.',
      visualElements: [
        { id: 'sun-vs-cloud', label: 'Güneşli vs çeşitli hava fotoğrafları', role: 'comparison' },
        { id: 'quality-pillars', label: '4 veri kalite ölçütü', role: 'concept' },
        { id: 'training-pool', label: 'Eğitim veri seti havuzu', role: 'diagram' },
      ],
      animations: [
        { id: 'a4-1', target: 'sun-vs-cloud', type: 'compare', startRatio: 0.05, endRatio: 0.32, description: 'Güneşli fotoğraflar ile bulutlu/gölgeli fotoğraflar karşılaştırılır.' },
        { id: 'a4-2', target: 'quality-pillars', type: 'reveal', startRatio: 0.32, endRatio: 0.65, description: 'Doğruluk, çeşitlilik, güncellik ve doğru etiketleme gösterilir.' },
        { id: 'a4-3', target: 'training-pool', type: 'transform', startRatio: 0.65, endRatio: 0.98, description: '100 ve 500.000 temsili karşılaştırması ve hatalı etiket uyarısı.' },
      ],
      onScreenTexts: [
        'Doğruluk · Çeşitlilik · Güncellik · Doğru Etiketleme',
        'EĞİTİM VERİ SETİ',
        'Çok veri değil, kaliteli ve çeşitli veri!',
      ],
      narrationScript:
        'Bir bitki tanıma sistemi kurduğumuzu düşünelim. Sisteme yalnızca güneşli havada çekilmiş fotoğraflar verirsek, bulutlu veya gölgeli bir günde bitkiyi tanıyamayabilir. Kaliteli veri için dört unsur gerekir: doğruluk, farklı açı ve ışık koşullarını kapsayan çeşitlilik, zamanla değişen bilgilerde güncellik ve doğru etiketleme. Tüm bu örneklerin toplandığı havuza eğitim veri seti denir. Örneğin yüz yerine beş yüz bin doğru ve çeşitli fotoğraf kullanmak sistemi güçlendirebilir; ancak unutma, yanlış etiketli veya tekrarlı çok sayıda veri başarıyı garanti etmez, aksine sistemi yanıltır.',
    },
    {
      id: 'v3-scene-05-bilgiye-ulasma-ve-araclar',
      order: 5,
      title: 'Bilgiye Ulaşma ve Araştırma Araçları',
      subtitle: 'Doğru aracı ve etkili anahtar sözcüğü seç',
      learningObjective:
        'Bilgi toplamak için uygun araçları seçmek ve arama motorlarında etkili anahtar sözcükler kullanmak.',
      curriculumOutcome: 'BTY.6.5.1.a & BTY.6.5.1.b — Araç belirleme ve bilgi bulma',
      phase: 'bilgi-arama',
      durationSec: 44,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#22d3ee',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Üstte tarayıcı simülasyonu: önce “Girdi” aramasıyla dağılan ilgisiz sonuçlar, ardından “Yapay zekâ girdi türleri” aramasıyla netleşen sonuçlar karşılaştırılır. Altta 9 araştırma aracı kartı ve arama motoru ile yapay zekâ araçlarına dair doğrulama notu gösterilir.',
      visualElements: [
        { id: 'browser-sim', label: 'Arama motoru karşılaştırması', role: 'tool' },
        { id: 'research-tools', label: '9 araştırma aracı', role: 'source' },
        { id: 'caution-note', label: 'Doğrulama uyarısı', role: 'warning' },
      ],
      animations: [
        { id: 'a5-1', target: 'browser-sim', type: 'draw', startRatio: 0.06, endRatio: 0.42, description: 'Girdi ile Yapay zekâ girdi türleri aramaları karşılaştırılır.' },
        { id: 'a5-2', target: 'research-tools', type: 'reveal', startRatio: 0.42, endRatio: 0.78, description: '9 araştırma aracı işlevleriyle görünür.' },
        { id: 'a5-3', target: 'caution-note', type: 'highlight', startRatio: 0.78, endRatio: 0.98, description: 'Arama motoru ve yapay zekâ doğrulama uyarısı belirir.' },
      ],
      onScreenTexts: [
        'Girdi  vs  Yapay zekâ girdi türleri',
        'Farklı kaynaklardan araştır',
        'Arama motoru ve yapay zekâ çıktıları kontrol edilmelidir',
      ],
      narrationScript:
        'Görevin, yapay zekâda kullanılacak bitki verileri hakkında bilgi toplamak olsun. Arama motoruna yalnızca “girdi” yazarsan konu dışı pek çok sonuç çıkar. Ama “yapay zekâ girdi türleri” yazdığında doğrudan aradığın bilgilere ulaşırsın. Araştırmada arama motorlarının yanında resmî kurum siteleri, akademik yayınlar, üniversite tezleri, kütüphane kitapları, istatistik ekranları, anket formları, tablolama programları ve yapay zekâ araçlarından yararlanabilirsin. Ancak unutma: Arama motorları ve yapay zekâ araçları hızlı ön bilgi sağlar ama doğruluğu garanti etmez; farklı kaynaklardan kontrol etmen gerekir.',
    },
    {
      id: 'v3-scene-06-bilgiyi-dogrulama-ve-turleri',
      order: 6,
      title: 'Bilgiyi Doğrulama ve Bilgi Türleri',
      subtitle: 'Nesnel, öznel ve yanlış bilgiyi ayırt et',
      learningObjective:
        'Bilgi doğrulama adımlarını uygulamak, resmî/akademik kaynakları tanımak ve nesnel, öznel, yanlış bilgiyi ayırt etmek.',
      curriculumOutcome: 'BTY.6.5.1.c — Ulaşılan bilgileri doğrular',
      phase: 'dogrulama',
      durationSec: 50,
      transition: 'fade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#f59e0b',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Üstte sosyal medyadaki bilimsel iddianın 5 adımlı doğrulama akışı ve özgün AFAD, Sağlık Bakanlığı, BTK ile Üniversite kartları yer alır. Altta Kaktüs, Lale ve Mantar bilgi kartları düşünme süresi sonrasında Nesnel, Öznel ve Yanlış bilgi etiketlerini alır.',
      visualElements: [
        { id: 'verify-flow', label: '5 adımlı doğrulama akışı', role: 'process' },
        { id: 'official-cards', label: 'Resmî ve akademik kaynaklar', role: 'source' },
        { id: 'info-type-cards', label: 'Kaktüs, Lale, Mantar kartları', role: 'comparison' },
      ],
      animations: [
        { id: 'a6-1', target: 'verify-flow', type: 'travel', startRatio: 0.04, endRatio: 0.34, description: 'Sosyal medya iddiası 5 doğrulama adımından geçer.' },
        { id: 'a6-2', target: 'official-cards', type: 'reveal', startRatio: 0.2, endRatio: 0.45, description: 'AFAD, Sağlık Bakanlığı, BTK ve Üniversite kartları gösterilir.' },
        { id: 'a6-3', target: 'info-type-cards', type: 'compare', startRatio: 0.46, endRatio: 0.98, description: 'Düşünme süresi sonrası Nesnel, Öznel ve Yanlış etiketleri açılır.' },
      ],
      onScreenTexts: [
        'Kaktüsler çöl iklimine uyum sağlayabilir.',
        'Lale en güzel çiçektir.',
        'Mantarlar bitkidir.',
      ],
      narrationScript:
        'Sosyal medyada ilginç bir bilimsel iddia gördüğünde, onu yapay zekâya aktarmadan önce ne yapmalısın? Önce kaynağını incelemeli, afetlerde AFAD, sağlıkta Sağlık Bakanlığı, dijital güvenlikte BTK gibi resmî kurumlarla akademik yayınlardan karşılaştırmalısın. Şimdi şu üç ifadeyi ayırt edelim: “Kaktüsler çöl iklimine uyum sağlayabilir.”, “Lale en güzel çiçektir.” ve “Mantarlar bitkidir.” Hangisi nesnel, hangisi öznel, hangisi yanlış? Düşün. Cevap: Kaktüs ifadesi kanıtlanabilir nesnel bilgidir. Lale ifadesi kişisel görüşe dayalı öznel bilgidir; öznel veriler beğeni analizinde kullanılabilir ama bilimsel gerçek değildir. Mantarların bitki olduğu ise yanlış bilgidir ve eğitim veri setine zarar verir.',
      narrationSegments: [
        {
          text: 'Sosyal medyada ilginç bir bilimsel iddia gördüğünde, onu yapay zekâya aktarmadan önce ne yapmalısın? Önce kaynağını incelemeli, afetlerde AFAD, sağlıkta Sağlık Bakanlığı, dijital güvenlikte BTK gibi resmî kurumlarla akademik yayınlardan karşılaştırmalısın. Şimdi şu üç ifadeyi ayırt edelim: “Kaktüsler çöl iklimine uyum sağlayabilir.”, “Lale en güzel çiçektir.” ve “Mantarlar bitkidir.” Hangisi nesnel, hangisi öznel, hangisi yanlış? Düşün.',
          pauseAfterSec: 4,
        },
        {
          text: 'Cevap: Kaktüs ifadesi kanıtlanabilir nesnel bilgidir. Lale ifadesi kişisel görüşe dayalı öznel bilgidir; öznel veriler beğeni analizinde kullanılabilir ama bilimsel gerçek değildir. Mantarların bitki olduğu ise yanlış bilgidir ve eğitim veri setine zarar verir.',
        },
      ],
    },
    {
      id: 'v3-scene-07-kaydetme-ve-tablolama',
      order: 7,
      title: 'Verileri Kaydetme ve Tablolama',
      subtitle: 'Satır, sütun ve hücre düzeni',
      learningObjective:
        'Doğrulanmış verileri kaynak adı ve erişim tarihiyle birlikte tablolama programında düzenli biçimde kaydetmek.',
      curriculumOutcome: 'BTY.6.5.1.ç — Ulaşılan bilgileri kaydeder',
      phase: 'veri-duzenleme',
      durationSec: 34,
      transition: 'wipe-up',
      badgeLabel: BADGE_LABEL,
      accentColor: '#22d3ee',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Dağınık bilgi kartları sürüklenerek Veri, Kategori, Kaynak ve Erişim tarihi sütunlarından oluşan düzenli tabloya yerleşir. Yanlış kategorideki bir kayıt doğru sütuna taşınır, eksik kaynak uyarısı tamamlanır ve satır, sütun, hücre vurgulanır.',
      visualElements: [
        { id: 'scattered-cards', label: 'Dağınık veri kartları', role: 'input' },
        { id: 'data-table', label: 'Düzenli veri tablosu', role: 'diagram' },
        { id: 'missing-warning', label: 'Eksik kaynak uyarısı', role: 'warning' },
      ],
      animations: [
        { id: 'a7-1', target: 'scattered-cards', type: 'move', startRatio: 0.06, endRatio: 0.42, description: 'Dağınık kartlar tablo hücrelerine yerleşir.' },
        { id: 'a7-2', target: 'missing-warning', type: 'highlight', startRatio: 0.42, endRatio: 0.72, description: 'Yanlış sütun düzeltilir ve eksik kaynak tamamlanır.' },
        { id: 'a7-3', target: 'data-table', type: 'reveal', startRatio: 0.7, endRatio: 0.98, description: 'Sütun, satır ve hücre açıklamaları vurgulanır.' },
      ],
      onScreenTexts: [
        'Sütun: Bilginin türü · Satır: Tekil kayıt · Hücre: Veri alanı',
        'Kaynak adı ve erişim tarihi mutlaka yazılmalıdır',
      ],
      narrationScript:
        'Doğruladığımız bilgileri düzenli bir tablolama programına kaydedelim. Dağınık kartlar sırayla tablodaki yerini alıyor. Tabloda her sütun bilginin türünü, her satır tek bir veri kaydını, kesiştikleri kutucuklar ise hücreleri gösterir. Eğer bir kaydın kategorisi yanlışsa düzeltir, eksik kaynak bilgisini hemen tamamlarız. Kaynak adını ve erişim tarihini eklemek, verinin nereden ve ne zaman alındığını takip etmemizi sağlar.',
    },
    {
      id: 'v3-scene-08-grafiklerle-gorsellestirme',
      order: 8,
      title: 'Grafiklerle Verileri Görselleştirme',
      subtitle: 'Sütun grafiği, pasta grafiği ve veri dengesi',
      learningObjective:
        'Sütun ve pasta grafiklerini amacına uygun kullanmak, veri setindeki dengesizlikleri grafikler üzerinden yorumlamak.',
      curriculumOutcome: 'BTY.6.5.1 — Grafikle kontrol ve veri dengesizliği',
      phase: 'uygulama',
      durationSec: 44,
      transition: 'zoom-through',
      badgeLabel: BADGE_LABEL,
      accentColor: '#10b981',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Sol tarafta Kedi (90) ve Köpek (10) örnek veri seti sıfırdan yükselen sütun grafiğiyle, sağ tarafta merkezden açılan pasta grafiğiyle (%90 kedi, %10 köpek) gösterilir. Ardından eksik köpek fotoğrafları eklenince iki grafik de dengeli hâle güncellenir ve grafiğin doğrulama yerine geçmediği vurgulanır.',
      visualElements: [
        { id: 'bar-chart', label: 'Hareketli sütun grafiği', role: 'visualization' },
        { id: 'pie-chart', label: 'Hareketli pasta grafiği', role: 'visualization' },
        { id: 'balance-update', label: 'Veri seti dengeleme animasyonu', role: 'feedback' },
      ],
      animations: [
        { id: 'a8-1', target: 'bar-chart', type: 'draw', startRatio: 0.06, endRatio: 0.36, description: 'Sütunlar 90 ve 10 değerlerine yükselir.' },
        { id: 'a8-2', target: 'pie-chart', type: 'draw', startRatio: 0.25, endRatio: 0.52, description: 'Pasta dilimleri %90 ve %10 oranında açılır.' },
        { id: 'a8-3', target: 'balance-update', type: 'transform', startRatio: 0.55, endRatio: 0.96, description: 'Yeni köpek verileri eklenir ve grafikler dengelenir.' },
      ],
      onScreenTexts: [
        'Temsili Örnek Veri: 90 Kedi · 10 Köpek',
        'Grafikler eksiklik ve dengesizlikleri görmemize yardımcı olur',
        'Grafik çizmek, veri doğrulamanın yerini almaz!',
      ],
      narrationScript:
        'Verilerimizi grafiklerle görselleştirelim. Temsili veri setimizde doksan kedi ve on köpek fotoğrafı olsun. Sütun grafiği miktarları kolayca karşılaştırmamızı sağlar. Pasta grafiği ise her kategorinin bütün içindeki yüzdesini gösterir. Bakın, verilerin yüzde doksanı kedi olunca sistem köpekleri öğrenmekte zorlanır. Eksik köpek fotoğrafları eklediğimizde grafikler dengelenir. Ancak unutma: Grafikler veri setindeki eksiklikleri görmemize yardım eder ama tek başına verinin doğruluğunu kanıtlamaz.',
    },
    {
      id: 'v3-scene-09-kapanis-ve-degerlendirme',
      order: 9,
      title: 'Özet ve Değerlendirme',
      subtitle: 'Veri yolculuğunun tamamı ve kapanış sorusu',
      learningObjective:
        'Tüm veri toplama, doğrulama, kaydetme ve görselleştirme adımlarını bütüncül olarak özetlemek ve temel kavramları pekiştirmek.',
      curriculumOutcome: 'BTY.6.5.1 — Bütüncül özet ve değerlendirme',
      phase: 'kapanis',
      durationSec: 46,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#a855f7',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Üstte 8 adımlı veri akışı (Bilgiye ulaş → Veriyi topla → Doğrula → Etiketle → Kaydet → Düzenle → Görselleştir → Kontrol et), ortada 10 temel kavram rozeti ve altta kapanış sorusu ile düşünme sonrası açıklama ve Ders Takip kapanış mesajı.',
      visualElements: [
        { id: 'eight-steps', label: '8 adımlı öğrenme akışı', role: 'diagram' },
        { id: 'concept-chips', label: '10 temel kavram kartı', role: 'concept' },
        { id: 'closing-question', label: 'Kapanış değerlendirme sorusu', role: 'feedback' },
      ],
      animations: [
        { id: 'a9-1', target: 'eight-steps', type: 'travel', startRatio: 0.04, endRatio: 0.35, description: '8 adım sırayla birbirine bağlanır.' },
        { id: 'a9-2', target: 'concept-chips', type: 'reveal', startRatio: 0.25, endRatio: 0.52, description: '10 temel kavram kartı netleşir.' },
        { id: 'a9-3', target: 'closing-question', type: 'reveal', startRatio: 0.52, endRatio: 0.98, description: 'Kapanış sorusu, cevabı ve Ders Takip final mesajı görünür.' },
      ],
      onScreenTexts: [
        'Bilgiye ulaş → Veriyi topla → Doğrula → Etiketle → Kaydet → Düzenle → Görselleştir → Kontrol et',
        'Yapay zekânın başarısı, ona sağladığımız verinin kalitesiyle yakından ilişkilidir.',
      ],
      narrationScript:
        'Harika bir yolculuktu! Özetlersek: Bilgiye ulaş, veriyi topla, doğrula, etiketle, kaydet, düzenle, görselleştir ve kontrol et. Şimdi son sorumuz: Sence bir yapay zekâ sisteminin hatalı kararlar vermesinde en büyük pay yanlış verilere mi, yoksa eksik veri miktarına mı aittir? Düşün. Cevap: Her ikisi de önemlidir! Yanlış veriler hatalı öğrenmeye yol açar, eksik veya çeşitliliği az veriler ise öğrenmeyi zorlaştırır. Unutma: Yapay zekânın başarısı, ona sağladığımız verinin kalitesiyle yakından ilişkilidir.',
      narrationSegments: [
        {
          text: 'Harika bir yolculuktu! Özetlersek: Bilgiye ulaş, veriyi topla, doğrula, etiketle, kaydet, düzenle, görselleştir ve kontrol et. Şimdi son sorumuz: Sence bir yapay zekâ sisteminin hatalı kararlar vermesinde en büyük pay yanlış verilere mi, yoksa eksik veri miktarına mı aittir? Düşün.',
          pauseAfterSec: 4,
        },
        {
          text: 'Cevap: Her ikisi de önemlidir! Yanlış veriler hatalı öğrenmeye yol açar, eksik veya çeşitliliği az veriler ise öğrenmeyi zorlaştırır. Unutma: Yapay zekânın başarısı, ona sağladığımız verinin kalitesiyle yakından ilişkilidir.',
        },
      ],
    },
  ],
};
