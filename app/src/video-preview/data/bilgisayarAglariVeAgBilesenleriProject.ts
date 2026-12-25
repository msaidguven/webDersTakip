import type { PreviewLessonProject } from '../types';

const LAB_BG = 'linear-gradient(135deg, #F4F6FA 0%, #EDF1F7 60%, #E5ECF6 100%)';
const BADGE_LABEL = '5. Sınıf • Bilişim Teknolojileri ve Yazılım • 14. Hafta';
const OUTCOME = 'BTY.5.3.1 — Bilgisayar ağları ve bileşenlerini sorgulayabilme';

export const bilgisayarAglariVeAgBilesenleriProject: PreviewLessonProject = {
  id: 'preview-bilgisayar-aglari-ve-ag-bilesenleri',
  slug: 'bilgisayar-aglari-ve-ag-bilesenleri',
  gradeLabel: '5. Sınıf',
  subjectLabel: 'Bilişim Teknolojileri ve Yazılım',
  unitLabel: 'Bilgisayar Ağları ve İletişim',
  topicTitle: 'Bilgisayar Ağları ve Ağ Bileşenleri',
  sourceRoute:
    '/5-sinif/bilisim-teknolojileri-ve-yazilim/bilgisayar-aglari-ve-iletisim/bilgisayar-aglari-ve-ag-bilesenleri',
  outcomes: [OUTCOME],
  chapters: [
    {
      id: 'ch-1-iletisim-ve-ag',
      title: '1. İletişimin Yolculuğu ve Bilgisayar Ağı',
      subtitle: 'Tarihsel iletişimden ağların kullanım amaçlarına',
      sceneIds: [
        'network-opening',
        'smoke-communication',
        'letter-telegraph',
        'telephone-to-digital',
        'network-definition',
        'network-file-sharing',
        'network-printer-sharing',
        'network-communication',
      ],
    },
    {
      id: 'ch-2-ag-bilesenleri',
      title: '2. Temel Ağ Bileşenleri',
      subtitle: 'Yerel ağ, ethernet kartı, sunucu, istemci, modem ve yazılım',
      sceneIds: [
        'local-network-without-internet',
        'ethernet-card',
        'server-definition',
        'client-definition',
        'server-client-relationship',
        'modem-definition',
        'wired-wireless-transmission',
        'network-software',
      ],
    },
    {
      id: 'ch-3-veri-iletisimi-ve-cevre',
      title: '3. Veri Paketleri, Trafik ve Dijital Çevre',
      subtitle: 'Paketleme, yönlendirme, gecikme ve dijital karbon ayak izi',
      sceneIds: [
        'data-packet',
        'packet-routing',
        'packet-reassembly',
        'network-traffic',
        'data-center-energy',
        'digital-carbon-footprint',
        'reduce-digital-footprint',
      ],
    },
    {
      id: 'ch-4-sorgulama-ozet-ve-sorular',
      title: '4. Sorgulama, Özet ve Kontrol Soruları',
      subtitle: 'Araştırma, doğrulama, çıkarım ve çözümlü sorular',
      sceneIds: [
        'network-inquiry',
        'information-verification',
        'logical-inference',
        'network-summary',
        'quiz-network-definition',
        'quiz-server-client',
        'quiz-data-packet',
        'quiz-digital-footprint',
        'network-final-activity',
      ],
    },
  ],
  scenes: [
    // SAHNE 01
    {
      id: 'network-opening',
      order: 0,
      title: 'Bir Mesaj Nasıl Bu Kadar Hızlı Ulaşır?',
      subtitle: 'Bir Mesajın Yolculuğu',
      learningObjective:
        'Öğrencinin geçmişteki iletişim yöntemleriyle günümüz bilgisayar ağları arasında merak uyandıran bir bağlantı kurmasını sağlamak.',
      curriculumOutcome: OUTCOME,
      phase: 'merak-uyandirma',
      durationSec: 21,
      transition: 'zoom-through',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Mesaj balonu ekranda oluşur, fiziksel mektuba dönüşüp uzun yolculuğa çıkar; ardından sahne iki cihaz arasında ışık noktalarıyla akan modern dijital ağa dönüşür.',
      visualElements: [
        { id: 'message-bubble', label: 'Gönderilen mesaj balonu', role: 'input' },
        { id: 'letter-travel', label: 'Mektup yolculuğu', role: 'comparison' },
        { id: 'digital-link', label: 'Dijital ağ bağlantısı', role: 'output' },
      ],
      animations: [
        { id: 's01-1', target: 'message-bubble', type: 'reveal', startRatio: 0, endRatio: 0.25, description: 'Mesaj ekranda belirir.' },
        { id: 's01-2', target: 'letter-travel', type: 'transform', startRatio: 0.35, endRatio: 0.65, description: 'Mektuba dönüşür.' },
        { id: 's01-3', target: 'digital-link', type: 'travel', startRatio: 0.68, endRatio: 1, description: 'Dijital veri aktarımı başlar.' },
      ],
      onScreenTexts: ['Bir Mesajın Yolculuğu', 'Bilgisayar Ağları ve Ağ Bileşenleri'],
      narrationScript:
        'Bir arkadaşına mesaj gönderdin. Peki, bu mesaj dünyanın başka bir ucuna nasıl bu kadar hızlı ulaşıyor? Eskiden bir haberin ulaşması günler sürebiliyordu. Bugünse bilgisayar ağları sayesinde bilgiler saniyeler içinde yol alabiliyor. Gel, bu görünmeyen yolculuğun nasıl gerçekleştiğini keşfedelim.',
      narrationSegments: [
        { text: 'Bir arkadaşına mesaj gönderdin.' },
        { text: 'Peki, bu mesaj dünyanın başka bir ucuna nasıl bu kadar hızlı ulaşıyor?', pauseAfterSec: 1.5 },
        { text: 'Eskiden bir haberin ulaşması günler sürebiliyordu.' },
        { text: 'Bugünse bilgisayar ağları sayesinde bilgiler saniyeler içinde yol alabiliyor.' },
        { text: 'Gel, bu görünmeyen yolculuğun nasıl gerçekleştiğini keşfedelim.' },
      ],
    },
    // SAHNE 02
    {
      id: 'smoke-communication',
      order: 1,
      title: 'İlk Haberleşme Yöntemlerinden Biri',
      subtitle: 'Dumanla Haberleşme',
      learningObjective: 'Dumanla iletişimin nasıl gerçekleştiğini ve hava koşullarından nasıl etkilendiğini kavramak.',
      curriculumOutcome: OUTCOME,
      phase: 'giris',
      durationSec: 16,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Gerçek duman kulesi fotoğrafı üzerinde yarı saydam duman parçacıkları yükselir; yağmur ve rüzgâr katmanıyla duman görüş alanından dağılır.',
      visualElements: [
        { id: 'smoke-photo', label: 'Tarihsel duman kulesi', role: 'hero' },
        { id: 'smoke-plume', label: 'Yükselen duman ve rüzgâr', role: 'effect' },
      ],
      animations: [
        { id: 's02-1', target: 'smoke-photo', type: 'camera-zoom', startRatio: 0, endRatio: 0.4, description: 'Kuleye yaklaşma' },
        { id: 's02-2', target: 'smoke-plume', type: 'move', startRatio: 0.4, endRatio: 1, description: 'Yağmur ve rüzgârla dağılma' },
      ],
      onScreenTexts: ['Dumanla Haberleşme', 'Hava Koşullarına Bağlı'],
      narrationScript:
        'İnsanlar eskiden uzaktaki kişilere haber göndermek için duman işaretlerinden yararlanıyordu. Yükselen duman, açık havada uzaktan görülebiliyordu. Ancak yağmur, rüzgâr ve sis bu yöntemi zorlaştırıyordu.',
      narrationSegments: [
        { text: 'İnsanlar eskiden uzaktaki kişilere haber göndermek için duman işaretlerinden yararlanıyordu.' },
        { text: 'Yükselen duman, açık havada uzaktan görülebiliyordu.' },
        { text: 'Ancak yağmur, rüzgâr ve sis bu yöntemi zorlaştırıyordu.' },
      ],
    },
    // SAHNE 03
    {
      id: 'letter-telegraph',
      order: 2,
      title: 'Bilgi Daha Hızlı Nasıl Ulaştı?',
      subtitle: 'Mektup ve Telgraf',
      learningObjective: 'Mektup ve telgraf arasındaki iletim farkını anlamak.',
      curriculumOutcome: OUTCOME,
      phase: 'karsilastirma',
      durationSec: 20,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Tarih çizgisi üzerinde mektup yavaşça yol alırken telgraf makinesine geçilir ve kablo boyunca elektrik sinyalleri hızla ilerler.',
      visualElements: [
        { id: 'letter-photo', label: 'Tarihsel mektup', role: 'comparison' },
        { id: 'telegraph-photo', label: 'Mors telgraf makinesi', role: 'hero' },
      ],
      animations: [
        { id: 's03-1', target: 'letter-photo', type: 'move', startRatio: 0.1, endRatio: 0.5, description: 'Mektup ilerler.' },
        { id: 's03-2', target: 'telegraph-photo', type: 'travel', startRatio: 0.55, endRatio: 1, description: 'Elektrik sinyalleri ilerler.' },
      ],
      onScreenTexts: ['Mektup: Yavaş', 'Telgraf: Elektrik Sinyalleri'],
      narrationScript:
        'Yazının gelişmesiyle birlikte insanlar mektuplarla haberleşmeye başladı. Mektuplar kalıcı bir iletişim sağlıyordu ancak günler, hatta haftalar sürebiliyordu. On dokuzuncu yüzyılda telgrafın geliştirilmesiyle mesajlar elektrik sinyalleri kullanılarak kablolar üzerinden çok daha hızlı iletilmeye başladı.',
      narrationSegments: [
        { text: 'Yazının gelişmesiyle birlikte insanlar mektuplarla haberleşmeye başladı.' },
        { text: 'Mektuplar kalıcı bir iletişim sağlıyordu ancak günler, hatta haftalar sürebiliyordu.' },
        { text: 'On dokuzuncu yüzyılda telgrafın geliştirilmesiyle mesajlar elektrik sinyalleri kullanılarak kablolar üzerinden çok daha hızlı iletilmeye başladı.' },
      ],
    },
    // SAHNE 04
    {
      id: 'telephone-to-digital',
      order: 3,
      title: 'Sesten Dijital Veriye',
      subtitle: 'Telefon ve Dijital İletişim',
      learningObjective:
        'Telefonun uzaktan anlık konuşma imkânı sağladığını ve bilgisayar ağlarının iletişim tarihinin dijital devamı olduğunu kavramak.',
      curriculumOutcome: OUTCOME,
      phase: 'kavram-ogretimi',
      durationSec: 18,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Eski kablolu telefon fotoğrafından çıkan ses dalgaları kablo boyunca ilerleyip iki bilgisayar arasında akan dijital veri noktalarına dönüşür.',
      visualElements: [
        { id: 'telephone-photo', label: 'Eski kablolu telefon', role: 'source' },
        { id: 'digital-network', label: 'Dijital veri iletişimi', role: 'output' },
      ],
      animations: [
        { id: 's04-1', target: 'telephone-photo', type: 'pulse', startRatio: 0, endRatio: 0.45, description: 'Ses dalgaları yayılır.' },
        { id: 's04-2', target: 'digital-network', type: 'transform', startRatio: 0.5, endRatio: 1, description: 'Ses dalgaları dijital veriye dönüşür.' },
      ],
      onScreenTexts: ['İletişimin Dijital Dönüşümü'],
      narrationScript:
        'Telefon, insanların seslerini teller aracılığıyla birbirine ulaştırarak uzaktan anlık konuşabilmesini sağladı. Böylece iletişim daha da kolaylaştı. Günümüzde bilgisayar ağları, geçmişteki haberleşme çabalarının dijital ortamdaki devamıdır.',
      narrationSegments: [
        { text: 'Telefon, insanların seslerini teller aracılığıyla birbirine ulaştırarak uzaktan anlık konuşabilmesini sağladı.' },
        { text: 'Böylece iletişim daha da kolaylaştı.' },
        { text: 'Günümüzde bilgisayar ağları, geçmişteki haberleşme çabalarının dijital ortamdaki devamıdır.' },
      ],
    },
    // SAHNE 05
    {
      id: 'network-definition',
      order: 4,
      title: 'Bilgisayar Ağı Nasıl Oluşur?',
      subtitle: 'Bilgisayar Ağı Nedir?',
      learningObjective: 'Ağ ve bilgisayar ağı kavramlarını anlamak.',
      curriculumOutcome: OUTCOME,
      phase: 'kavram-ogretimi',
      durationSec: 21,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: LAB_BG,
      visualDescription:
        'İki bilgisayar arasında bağlantı çizgisi kurulur, ardından tablet, telefon ve yazıcı ağa katılır; en az iki bilgisayar vurgulanır.',
      visualElements: [
        { id: 'two-pcs', label: 'En az iki bilgisayar', role: 'hero' },
        { id: 'network-devices', label: 'Tablet, telefon ve yazıcı', role: 'supporting' },
      ],
      animations: [
        { id: 's05-1', target: 'two-pcs', type: 'draw', startRatio: 0, endRatio: 0.4, description: 'Bağlantı çizgisi çizilir.' },
        { id: 's05-2', target: 'network-devices', type: 'reveal', startRatio: 0.4, endRatio: 1, description: 'Diğer cihazlar ağa eklenir.' },
      ],
      onScreenTexts: ['Bilgisayar Ağı = Bağlantı + Paylaşım'],
      narrationScript:
        'Birden fazla cihazın bilgi, veri ve kaynak paylaşmak için birbirine bağlanmasına ağ denir. Bu cihazlar bilgisayar, tablet, akıllı telefon veya yazıcı olabilir. İki veya daha fazla bilgisayarın veri ve donanım paylaşmak amacıyla bağlanmasıyla bilgisayar ağı oluşur. Yani bilgisayar ağı kurmak için en az iki bilgisayar yeterlidir.',
      narrationSegments: [
        { text: 'Birden fazla cihazın bilgi, veri ve kaynak paylaşmak için birbirine bağlanmasına ağ denir.' },
        { text: 'Bu cihazlar bilgisayar, tablet, akıllı telefon veya yazıcı olabilir.' },
        { text: 'İki veya daha fazla bilgisayarın veri ve donanım paylaşmak amacıyla bağlanmasıyla bilgisayar ağı oluşur.' },
        { text: 'Yani bilgisayar ağı kurmak için en az iki bilgisayar yeterlidir.' },
      ],
    },
    // SAHNE 06
    {
      id: 'network-file-sharing',
      order: 5,
      title: 'Dosyalar Nasıl Paylaşılır?',
      subtitle: 'Veri Paylaşımı',
      learningObjective: 'Bilgisayar ağlarının veri paylaşımı amacıyla kullanıldığını kavramak.',
      curriculumOutcome: OUTCOME,
      phase: 'sistem-mantigi',
      durationSec: 18,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: LAB_BG,
      visualDescription:
        'İmleç bir bilgisayardaki belgeyi seçip Paylaş butonuna tıklar; dosya harici bellek olmadan ağ hattı üzerinden diğer bilgisayara ulaşır.',
      visualElements: [
        { id: 'sender-ui', label: 'Gönderici bilgisayar ekranı', role: 'input' },
        { id: 'receiver-ui', label: 'Alıcı bilgisayar ekranı', role: 'output' },
      ],
      animations: [
        { id: 's06-1', target: 'sender-ui', type: 'move', startRatio: 0.1, endRatio: 0.45, description: 'İmleç dosyayı seçer.' },
        { id: 's06-2', target: 'receiver-ui', type: 'travel', startRatio: 0.5, endRatio: 0.95, description: 'Dosya ağ üzerinden alıcıya gider.' },
      ],
      onScreenTexts: ['Ağ Üzerinden Dosya Paylaşımı'],
      narrationScript:
        'Bilgisayar ağlarının önemli amaçlarından biri veri paylaşımıdır. Örneğin bir bilgisayardaki belge, fotoğraf veya video, harici belleğe ihtiyaç duymadan ağdaki başka bir bilgisayara gönderilebilir. Böylece dosyalar cihazlar arasında kolayca paylaşılır.',
      narrationSegments: [
        { text: 'Bilgisayar ağlarının önemli amaçlarından biri veri paylaşımıdır.' },
        { text: 'Örneğin bir bilgisayardaki belge, fotoğraf veya video, harici belleğe ihtiyaç duymadan ağdaki başka bir bilgisayara gönderilebilir.' },
        { text: 'Böylece dosyalar cihazlar arasında kolayca paylaşılır.' },
      ],
    },
    // SAHNE 07
    {
      id: 'network-printer-sharing',
      order: 6,
      title: 'Tek Yazıcı, Birçok Bilgisayar',
      subtitle: 'Donanım Paylaşımı',
      learningObjective: 'Ağların ortak donanım kullanımını sağlayarak maliyet ve yer tasarrufu sağladığını anlamak.',
      curriculumOutcome: OUTCOME,
      phase: 'uygulamali-karsilastirma',
      durationSec: 19,
      transition: 'wipe-up',
      badgeLabel: BADGE_LABEL,
      accentColor: '#059669',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Başlangıçta her bilgisayarın yanında ayrı yazıcı varken fazlalıklar sahneden çekilir ve tüm bilgisayarlar ortak tek bir yazıcıya bağlanır.',
      visualElements: [
        { id: 'separate-printers', label: 'Her bilgisayara ayrı yazıcı', role: 'comparison' },
        { id: 'shared-printer', label: 'Ortak ağ yazıcısı', role: 'hero' },
      ],
      animations: [
        { id: 's07-1', target: 'separate-printers', type: 'fade-out', startRatio: 0.2, endRatio: 0.48, description: 'Fazla yazıcılar kalkar.' },
        { id: 's07-2', target: 'shared-printer', type: 'draw', startRatio: 0.5, endRatio: 0.95, description: 'Ortak yazıcıya bağlantı kurulur.' },
      ],
      onScreenTexts: ['Tek Yazıcı, Ortak Kullanım'],
      narrationScript:
        'Bilgisayar ağları sayesinde donanımlar da ortak kullanılabilir. Örneğin bir okulda bütün bilgisayarlar için ayrı ayrı yazıcı almak yerine tek bir yazıcı ağa bağlanabilir. Böylece herkes aynı yazıcıdan çıktı alabilir. Bu yöntem maliyet ve yer tasarrufu sağlar.',
      narrationSegments: [
        { text: 'Bilgisayar ağları sayesinde donanımlar da ortak kullanılabilir.' },
        { text: 'Örneğin bir okulda bütün bilgisayarlar için ayrı ayrı yazıcı almak yerine tek bir yazıcı ağa bağlanabilir.' },
        { text: 'Böylece herkes aynı yazıcıdan çıktı alabilir.' },
        { text: 'Bu yöntem maliyet ve yer tasarrufu sağlar.' },
      ],
    },
    // SAHNE 08
    {
      id: 'network-communication',
      order: 7,
      title: 'Ağlar Birlikte Çalışmayı Kolaylaştırır',
      subtitle: 'Ağlar ve İletişim',
      learningObjective: 'Ağların anlık iletişim ve ortak çalışma imkânlarını anlamak.',
      curriculumOutcome: OUTCOME,
      phase: 'kavram-ogretimi',
      durationSec: 17,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: LAB_BG,
      visualDescription:
        'İki cihaz arasında anlık mesajlar gönderilir ve ortak belge alanı eş zamanlı düzenlenir.',
      visualElements: [
        { id: 'chat-flow', label: 'Anlık mesaj akışı', role: 'input' },
        { id: 'shared-doc', label: 'Ortak çalışma belgesi', role: 'output' },
      ],
      animations: [
        { id: 's08-1', target: 'chat-flow', type: 'travel', startRatio: 0.15, endRatio: 0.55, description: 'Anlık mesaj karşıya ulaşır.' },
        { id: 's08-2', target: 'shared-doc', type: 'highlight', startRatio: 0.55, endRatio: 0.95, description: 'Ortak belge düzenlenir.' },
      ],
      onScreenTexts: ['Veri + Donanım + İletişim'],
      narrationScript:
        'Bilgisayar ağlarının bir diğer amacı iletişim kurmaktır. Ağ üzerinden kullanıcılar birbirlerine anlık mesajlar gönderebilir ve ortak çalışmalar yapabilir. Böylece farklı cihazlardaki kişiler aynı iletişim ortamında buluşabilir.',
      narrationSegments: [
        { text: 'Bilgisayar ağlarının bir diğer amacı iletişim kurmaktır.' },
        { text: 'Ağ üzerinden kullanıcılar birbirlerine anlık mesajlar gönderebilir ve ortak çalışmalar yapabilir.' },
        { text: 'Böylece farklı cihazlardaki kişiler aynı iletişim ortamında buluşabilir.' },
      ],
    },
    // SAHNE 09
    {
      id: 'local-network-without-internet',
      order: 8,
      title: 'Her Ağ İnternet Bağlantısı Gerektirir mi?',
      subtitle: 'İnternet Olmadan da Ağ Kurulabilir',
      learningObjective: 'Bilgisayar ağlarının internet bağlantısı olmadan da kendi içinde çalışabileceğini kavramak.',
      curriculumOutcome: OUTCOME,
      phase: 'yanilgi-giderme',
      durationSec: 23,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#D97706',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Soru sorulduktan ve 2 sn düşünme süresinden sonra internet bulut bağlantısı kesilir; ancak okul laboratuvarındaki yerel ağ üzerinden dosya ve yazıcı paylaşımı çalışmaya devam eder.',
      visualElements: [
        { id: 'internet-cloud', label: 'İnternet bağlantısı', role: 'warning' },
        { id: 'local-lan', label: 'Çalışan yerel ağ', role: 'hero' },
      ],
      animations: [
        { id: 's09-1', target: 'internet-cloud', type: 'fade-out', startRatio: 0.35, endRatio: 0.5, description: 'İnternet bağlantısı kesilir.' },
        { id: 's09-2', target: 'local-lan', type: 'travel', startRatio: 0.5, endRatio: 0.95, description: 'Yerel ağ çalışmaya devam eder.' },
      ],
      onScreenTexts: ['DİKKAT: Her Ağ İnternet Değildir!'],
      narrationScript:
        'Bir bilgisayar ağı kurmak için mutlaka internet bağlantısı gerekir mi? Hayır! Bilgisayarlar internet olmadan da birbirine bağlanabilir. Örneğin okul laboratuvarındaki bilgisayarlar, yerel ağ üzerinden dosya ve yazıcı paylaşabilir. Evdeki Wi-Fi ve cep telefonlarının kullandığı mobil ağlar da günlük hayattan ağ örnekleridir.',
      narrationSegments: [
        { text: 'Bir bilgisayar ağı kurmak için mutlaka internet bağlantısı gerekir mi?', pauseAfterSec: 2 },
        { text: 'Hayır!' },
        { text: 'Bilgisayarlar internet olmadan da birbirine bağlanabilir.' },
        { text: 'Örneğin okul laboratuvarındaki bilgisayarlar, yerel ağ üzerinden dosya ve yazıcı paylaşabilir.' },
        { text: 'Evdeki Wi-Fi ve cep telefonlarının kullandığı mobil ağlar da günlük hayattan ağ örnekleridir.' },
      ],
    },
    // SAHNE 10
    {
      id: 'ethernet-card',
      order: 9,
      title: 'Bilgisayarın Ağa Açılan Kapısı',
      subtitle: 'Ethernet Kartı',
      learningObjective: 'Ethernet kartının bilgisayarın ağa bağlanmasını ve veri iletmesini sağlayan donanım olduğunu kavramak.',
      curriculumOutcome: OUTCOME,
      phase: 'arac-turleri',
      durationSec: 18,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Gerçek ethernet kartı fotoğrafına yaklaşılır; RJ45 bağlantı portu vurgulanır ve port üzerinden çift yönlü veri ışıkları akar.',
      visualElements: [
        { id: 'nic-photo', label: 'Gerçek ethernet kartı', role: 'hero' },
        { id: 'nic-port', label: 'Bağlantı portu ve veri akışı', role: 'detail' },
      ],
      animations: [
        { id: 's10-1', target: 'nic-photo', type: 'camera-zoom', startRatio: 0.15, endRatio: 0.5, description: 'Ethernet kartına yaklaşılır.' },
        { id: 's10-2', target: 'nic-port', type: 'travel', startRatio: 0.5, endRatio: 0.95, description: 'Veri giriş ve çıkış ışıkları akar.' },
      ],
      onScreenTexts: ['Ethernet Kartı = Ağ Bağlantısı'],
      narrationScript:
        'Bilgisayarın ağa bağlanmasını sağlayan önemli donanımlardan biri ethernet kartıdır. Ağ kartı olarak da bilinen bu parça, bilgisayar ile ağ arasındaki iletişim kapısıdır. Bilgisayarın ağ üzerinden veri göndermesine ve almasına yardımcı olur.',
      narrationSegments: [
        { text: 'Bilgisayarın ağa bağlanmasını sağlayan önemli donanımlardan biri ethernet kartıdır.' },
        { text: 'Ağ kartı olarak da bilinen bu parça, bilgisayar ile ağ arasındaki iletişim kapısıdır.' },
        { text: 'Bilgisayarın ağ üzerinden veri göndermesine ve almasına yardımcı olur.' },
      ],
    },
    // SAHNE 11
    {
      id: 'server-definition',
      order: 10,
      title: 'Ağın Hizmet Sağlayıcısı',
      subtitle: 'Sunucu',
      learningObjective: 'Sunucunun ağdaki diğer cihazlara veri, kaynak ve hizmet sunan güçlü bilgisayar olduğunu anlamak.',
      curriculumOutcome: OUTCOME,
      phase: 'arac-turleri',
      durationSec: 18,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Gerçek sunucu rafı fotoğrafı üzerinde çalışma ışıkları belirginleşir; sunucudan birden fazla istemci cihaza veri akışı gösterilir.',
      visualElements: [
        { id: 'server-photo', label: 'Gerçek sunucu rafı', role: 'hero' },
        { id: 'client-nodes', label: 'Hizmet alan cihazlar', role: 'output' },
      ],
      animations: [
        { id: 's11-1', target: 'server-photo', type: 'camera-zoom', startRatio: 0.1, endRatio: 0.45, description: 'Sunucu rafına yaklaşılır.' },
        { id: 's11-2', target: 'client-nodes', type: 'travel', startRatio: 0.45, endRatio: 0.95, description: 'Sunucu veri gönderir.' },
      ],
      onScreenTexts: ['Sunucu = Hizmet Sağlayan Bilgisayar'],
      narrationScript:
        'Ağ üzerindeki diğer cihazlara veri, kaynak ve hizmet sunan güçlü bilgisayarlara sunucu denir. Sunucular yüksek kapasitelidir ve kesintisiz hizmet vermek üzere tasarlanmıştır. İnternet sitelerinin içerikleri de sunucularda saklanabilir.',
      narrationSegments: [
        { text: 'Ağ üzerindeki diğer cihazlara veri, kaynak ve hizmet sunan güçlü bilgisayarlara sunucu denir.' },
        { text: 'Sunucular yüksek kapasitelidir ve kesintisiz hizmet vermek üzere tasarlanmıştır.' },
        { text: 'İnternet sitelerinin içerikleri de sunucularda saklanabilir.' },
      ],
    },
    // SAHNE 12
    {
      id: 'client-definition',
      order: 11,
      title: 'Hizmet İsteyen Cihaz',
      subtitle: 'İstemci',
      learningObjective: 'İstemci kavramını ve sunucuyla ilişkisini kavramak.',
      curriculumOutcome: OUTCOME,
      phase: 'arac-turleri',
      durationSec: 17,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#059669',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Tablet ekranında imleç site adresine tıklar; istek paketi sunucuya gider ve yanıt dönünce web sayfası tablette açılır.',
      visualElements: [
        { id: 'tablet-client', label: 'İstemci tablet ekranı', role: 'hero' },
        { id: 'web-response', label: 'Yüklenen web sayfası', role: 'output' },
      ],
      animations: [
        { id: 's12-1', target: 'tablet-client', type: 'move', startRatio: 0.15, endRatio: 0.5, description: 'İmleç siteye tıklar.' },
        { id: 's12-2', target: 'web-response', type: 'reveal', startRatio: 0.6, endRatio: 0.95, description: 'Web sayfası yüklenir.' },
      ],
      onScreenTexts: ['İstemci = Hizmet Talep Eden Cihaz'],
      narrationScript:
        'Sunucudan veri veya hizmet talep eden cihazlara istemci denir. Örneğin bir tabletle internet sitesini ziyaret ettiğinde tabletin istemci olarak görev yapar. İstemci istekte bulunur, sunucu ise gerekli bilgiyi gönderir.',
      narrationSegments: [
        { text: 'Sunucudan veri veya hizmet talep eden cihazlara istemci denir.' },
        { text: 'Örneğin bir tabletle internet sitesini ziyaret ettiğinde tabletin istemci olarak görev yapar.' },
        { text: 'İstemci istekte bulunur, sunucu ise gerekli bilgiyi gönderir.' },
      ],
    },
    // SAHNE 13
    {
      id: 'server-client-relationship',
      order: 12,
      title: 'İstek ve Yanıt Nasıl Gerçekleşir?',
      subtitle: 'Sunucu ve İstemci İlişkisi',
      learningObjective: 'Sunucu ve istemci arasındaki temel iletişim ilişkisini bütün olarak anlamak.',
      curriculumOutcome: OUTCOME,
      phase: 'sistem-mantigi',
      durationSec: 18,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Soldaki istemci bilgisayardan sağdaki sunucuya istek oku hareket eder; sunucuda kısa işlem sonrası yanıt oku geri döner ve içerik açılır.',
      visualElements: [
        { id: 'request-arrow', label: 'İstek oku', role: 'input' },
        { id: 'response-arrow', label: 'Yanıt oku', role: 'output' },
      ],
      animations: [
        { id: 's13-1', target: 'request-arrow', type: 'travel', startRatio: 0.2, endRatio: 0.55, description: 'İstek sunucuya gider.' },
        { id: 's13-2', target: 'response-arrow', type: 'travel', startRatio: 0.55, endRatio: 0.95, description: 'Yanıt istemciye döner.' },
      ],
      onScreenTexts: ['İstemci → İstek', 'Sunucu → Yanıt'],
      narrationScript:
        'Bir bilgisayar ağında istemci ve sunucu birlikte çalışır. İstemci bir bilgiye ihtiyaç duyduğunda sunucuya istek gönderir. Sunucu bu isteği değerlendirir ve gerekli veriyi istemciye iletir. Böylece kullanıcı istediği hizmete ulaşır.',
      narrationSegments: [
        { text: 'Bir bilgisayar ağında istemci ve sunucu birlikte çalışır.' },
        { text: 'İstemci bir bilgiye ihtiyaç duyduğunda sunucuya istek gönderir.' },
        { text: 'Sunucu bu isteği değerlendirir ve gerekli veriyi istemciye iletir.' },
        { text: 'Böylece kullanıcı istediği hizmete ulaşır.' },
      ],
    },
    // SAHNE 14
    {
      id: 'modem-definition',
      order: 13,
      title: 'Modem Ne İşe Yarar?',
      subtitle: 'Modem',
      learningObjective: 'Modemin dış hatlardan gelen sinyalleri cihazların anlayabileceği dijital forma dönüştüren aygıt olduğunu kavramak.',
      curriculumOutcome: OUTCOME,
      phase: 'arac-turleri',
      durationSec: 18,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Gerçek modem fotoğrafına yaklaşılır; dış hattan gelen analog dalga sinyalleri modemden geçerek 0-1 dijital veri noktalarına dönüşür.',
      visualElements: [
        { id: 'modem-photo', label: 'Gerçek modem cihazı', role: 'hero' },
        { id: 'signal-convert', label: 'Sinyalden dijital veriye dönüşüm', role: 'process' },
      ],
      animations: [
        { id: 's14-1', target: 'modem-photo', type: 'camera-zoom', startRatio: 0.1, endRatio: 0.45, description: 'Modeme yaklaşılır.' },
        { id: 's14-2', target: 'signal-convert', type: 'transform', startRatio: 0.45, endRatio: 0.95, description: 'Sinyal dijital veriye dönüşür.' },
      ],
      onScreenTexts: ['Modem = Sinyal Dönüştürücü'],
      narrationScript:
        'Modem, bilgisayarların iletişim hatları üzerinden ağa ve internete bağlanmasına yardımcı olan çevirici cihazdır. Dışarıdan gelen sinyalleri cihazların anlayabileceği dijital forma dönüştürür. Böylece farklı iletişim ortamları arasında veri aktarımı mümkün olur.',
      narrationSegments: [
        { text: 'Modem, bilgisayarların iletişim hatları üzerinden ağa ve internete bağlanmasına yardımcı olan çevirici cihazdır.' },
        { text: 'Dışarıdan gelen sinyalleri cihazların anlayabileceği dijital forma dönüştürür.' },
        { text: 'Böylece farklı iletişim ortamları arasında veri aktarımı mümkün olur.' },
      ],
    },
    // SAHNE 15
    {
      id: 'wired-wireless-transmission',
      order: 14,
      title: 'Veriler Nasıl Taşınır?',
      subtitle: 'Kablolu ve Kablosuz İletim',
      learningObjective: 'Verilerin ağ kabloları veya kablosuz radyo dalgaları aracılığıyla iletilebildiğini anlamak.',
      curriculumOutcome: OUTCOME,
      phase: 'karsilastirma',
      durationSec: 23,
      transition: 'wipe-up',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Gerçek RJ45 ethernet kablosu fotoğrafı üzerinde akan veri ışıklarından radyo dalgalarına ve gerçek kablosuz USB Wi-Fi adaptörüne geçiş yapılır.',
      visualElements: [
        { id: 'cable-photo', label: 'RJ45 ethernet kablosu', role: 'comparison' },
        { id: 'wifi-photo', label: 'Kablosuz ağ adaptörü', role: 'hero' },
      ],
      animations: [
        { id: 's15-1', target: 'cable-photo', type: 'travel', startRatio: 0.1, endRatio: 0.45, description: 'Kablo boyunca veri akar.' },
        { id: 's15-2', target: 'wifi-photo', type: 'reveal', startRatio: 0.5, endRatio: 0.95, description: 'Radyo dalgaları ve adaptör görünür.' },
      ],
      onScreenTexts: ['Kablolu: Kablo', 'Kablosuz: Radyo Dalgaları'],
      narrationScript:
        'Ağ üzerindeki veriler iki temel yolla taşınabilir. Kablolu bağlantılarda bilgiler fiziksel ağ kabloları üzerinden iletilir. Kablosuz bağlantılarda ise radyo dalgalarından yararlanılır. Ancak kablo bulunmaması, donanıma ihtiyaç olmadığı anlamına gelmez. Kablosuz ağlarda da modem ve kablosuz ağ adaptörleri kullanılır.',
      narrationSegments: [
        { text: 'Ağ üzerindeki veriler iki temel yolla taşınabilir.' },
        { text: 'Kablolu bağlantılarda bilgiler fiziksel ağ kabloları üzerinden iletilir.' },
        { text: 'Kablosuz bağlantılarda ise radyo dalgalarından yararlanılır.' },
        { text: 'Ancak kablo bulunmaması, donanıma ihtiyaç olmadığı anlamına gelmez.' },
        { text: 'Kablosuz ağlarda da modem ve kablosuz ağ adaptörleri kullanılır.' },
      ],
    },
    // SAHNE 16
    {
      id: 'network-software',
      order: 15,
      title: 'Ağın Görünmeyen Yönetimi',
      subtitle: 'Ağ Yazılımı ve Bileşenlerin Önemi',
      learningObjective: 'Ağ yazılımının iletişim kurallarını ve veri trafiğini yönettiğini, ağ bileşenlerinin birlikte çalışması gerektiğini anlamak.',
      curriculumOutcome: OUTCOME,
      phase: 'sistem-mantigi',
      durationSec: 20,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Donanımlar üzerinde ağ yazılımı kontrol katmanı belirir ve veri paketlerini düzenler; ardından bir bileşen devre dışı kalınca iletişim duraksar.',
      visualElements: [
        { id: 'software-layer', label: 'Ağ yazılımı kontrol katmanı', role: 'process' },
        { id: 'broken-link', label: 'Eksik bileşen uyarısı', role: 'warning' },
      ],
      animations: [
        { id: 's16-1', target: 'software-layer', type: 'reveal', startRatio: 0.2, endRatio: 0.65, description: 'Yazılım trafiği yönetir.' },
        { id: 's16-2', target: 'broken-link', type: 'highlight', startRatio: 0.7, endRatio: 1, description: 'Bileşen eksikliğinde akış durur.' },
      ],
      onScreenTexts: ['Donanım + Yazılım = Çalışan Ağ'],
      narrationScript:
        'Bir ağın çalışması için yalnızca donanımlar yeterli değildir. Ağ yazılımları, cihazlar arasındaki iletişim kurallarını belirler ve veri trafiğini yönetir. Ağ kartı, bağlantı cihazları ve yazılımlar birlikte çalışır. Bu bileşenlerden biri eksik olduğunda ağ bağlantısı veya veri aktarımı aksayabilir.',
      narrationSegments: [
        { text: 'Bir ağın çalışması için yalnızca donanımlar yeterli değildir.' },
        { text: 'Ağ yazılımları, cihazlar arasındaki iletişim kurallarını belirler ve veri trafiğini yönetir.' },
        { text: 'Ağ kartı, bağlantı cihazları ve yazılımlar birlikte çalışır.' },
        { text: 'Bu bileşenlerden biri eksik olduğunda ağ bağlantısı veya veri aktarımı aksayabilir.' },
      ],
    },
    // SAHNE 17
    {
      id: 'data-packet',
      order: 16,
      title: 'Büyük Bilgi Küçük Parçalara Ayrılır',
      subtitle: 'Veri Paketi',
      learningObjective: 'Veri paketinin ne olduğunu ve adres ile sıra numarası taşıdığını kavramak.',
      curriculumOutcome: OUTCOME,
      phase: 'kavram-ogretimi',
      durationSec: 18,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Büyük bir dosya kontrollü biçimde 3 parçaya ayrılır; her paketin üzerinde gönderici adresi, alıcı adresi ve sıra numarası etiketleri belirir.',
      visualElements: [
        { id: 'whole-file', label: 'Büyük dosya', role: 'input' },
        { id: 'packets', label: 'Adresli veri paketleri', role: 'hero' },
      ],
      animations: [
        { id: 's17-1', target: 'whole-file', type: 'transform', startRatio: 0.15, endRatio: 0.5, description: 'Dosya küçük parçalara ayrılır.' },
        { id: 's17-2', target: 'packets', type: 'reveal', startRatio: 0.5, endRatio: 0.95, description: 'Adres ve sıra numarası etiketleri eklenir.' },
      ],
      onScreenTexts: ['Veri Paketi = Adreslenmiş Küçük Parça'],
      narrationScript:
        'Ağ üzerinden gönderilen büyük bir dosya tek parça hâlinde taşınmaz. Önce küçük parçalara ayrılır. Bu küçük parçalara veri paketi denir. Her paketin üzerine gönderici adresi, alıcı adresi ve sıra numarası gibi bilgiler eklenir.',
      narrationSegments: [
        { text: 'Ağ üzerinden gönderilen büyük bir dosya tek parça hâlinde taşınmaz.' },
        { text: 'Önce küçük parçalara ayrılır.' },
        { text: 'Bu küçük parçalara veri paketi denir.' },
        { text: 'Her paketin üzerine gönderici adresi, alıcı adresi ve sıra numarası gibi bilgiler eklenir.' },
      ],
    },
    // SAHNE 18
    {
      id: 'packet-routing',
      order: 17,
      title: 'Paketler Hedefi Nasıl Bulur?',
      subtitle: 'Yönlendirme',
      learningObjective: 'Yönlendiricilerin veri paketleri için uygun rotaları belirlediğini anlamak.',
      curriculumOutcome: OUTCOME,
      phase: 'sistem-mantigi',
      durationSec: 17,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Gerçek yönlendirici fotoğrafı ve ağ topolojisi üzerinde veri paketleri farklı rotalara ayrılarak hedef cihaza ulaşır.',
      visualElements: [
        { id: 'router-photo', label: 'Yönlendirici donanımı', role: 'hero' },
        { id: 'route-paths', label: 'Alternatif ağ rotaları', role: 'process' },
      ],
      animations: [
        { id: 's18-1', target: 'router-photo', type: 'highlight', startRatio: 0.2, endRatio: 0.5, description: 'Yönlendirici vurgulanır.' },
        { id: 's18-2', target: 'route-paths', type: 'travel', startRatio: 0.45, endRatio: 0.95, description: 'Paketler farklı rotalardan ilerler.' },
      ],
      onScreenTexts: ['Yönlendirme = Hedefe Uygun Rota'],
      narrationScript:
        'Veri paketleri gönderildikten sonra hedeflerine ulaşmak için yönlendirilir. Ağ üzerindeki yönlendiriciler, paketlerin hangi yoldan ilerleyeceğini belirler. Bazen farklı paketler hedefe farklı yollardan ulaşabilir.',
      narrationSegments: [
        { text: 'Veri paketleri gönderildikten sonra hedeflerine ulaşmak için yönlendirilir.' },
        { text: 'Ağ üzerindeki yönlendiriciler, paketlerin hangi yoldan ilerleyeceğini belirler.' },
        { text: 'Bazen farklı paketler hedefe farklı yollardan ulaşabilir.' },
      ],
    },
    // SAHNE 19
    {
      id: 'packet-reassembly',
      order: 18,
      title: 'Parçalar Yeniden Bir Araya Geliyor',
      subtitle: 'Paketlerin Birleştirilmesi',
      learningObjective: 'Alıcıya ulaşan paketlerin sıra numaralarına göre kontrol edilip birleştirilerek özgün verinin oluşturulduğunu kavramak.',
      curriculumOutcome: OUTCOME,
      phase: 'sistem-mantigi',
      durationSec: 17,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#059669',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Farklı sırayla gelen 3, 1, 2 numaralı paketler sıra numarasına göre 1-2-3 şeklinde dizilip birleşerek özgün dosyayı oluşturur.',
      visualElements: [
        { id: 'unordered-packets', label: 'Gelen karışık paketler', role: 'input' },
        { id: 'reassembled-file', label: 'Birleşen özgün dosya', role: 'output' },
      ],
      animations: [
        { id: 's19-1', target: 'unordered-packets', type: 'move', startRatio: 0.15, endRatio: 0.55, description: 'Paketler sıra numarasına göre dizilir.' },
        { id: 's19-2', target: 'reassembled-file', type: 'transform', startRatio: 0.55, endRatio: 0.95, description: 'Dosya yeniden oluşur.' },
      ],
      onScreenTexts: ['Paketler Birleşir, Dosya Oluşur'],
      narrationScript:
        'Paketler hedef cihaza ulaştığında sıra numaralarına göre kontrol edilir. Daha sonra doğru sırayla birleştirilir. Böylece başlangıçta parçalara ayrılan dosya yeniden oluşturulur ve alıcı tarafından kullanılabilir hâle gelir.',
      narrationSegments: [
        { text: 'Paketler hedef cihaza ulaştığında sıra numaralarına göre kontrol edilir.' },
        { text: 'Daha sonra doğru sırayla birleştirilir.' },
        { text: 'Böylece başlangıçta parçalara ayrılan dosya yeniden oluşturulur ve alıcı tarafından kullanılabilir hâle gelir.' },
      ],
    },
    // SAHNE 20
    {
      id: 'network-traffic',
      order: 19,
      title: 'İnternet Neden Yavaşlar?',
      subtitle: 'Ağ Trafiği ve Gecikme',
      learningObjective: 'Ağ trafiği ve yoğunluğun veri iletiminde gecikmeye neden olduğunu anlamak.',
      curriculumOutcome: OUTCOME,
      phase: 'veri-duzenleme',
      durationSec: 19,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#D97706',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Çok sayıda cihazdan gelen paketler yönlendirici önünde kuyruk oluşturur; trafik yoğunluğu göstergesi yükselir ve video oynatımı duraksar.',
      visualElements: [
        { id: 'traffic-queue', label: 'Yoğun paket kuyruğu', role: 'visualization' },
        { id: 'buffering-ui', label: 'Yavaşlayan sayfa / video', role: 'effect' },
      ],
      animations: [
        { id: 's20-1', target: 'traffic-queue', type: 'move', startRatio: 0.15, endRatio: 0.6, description: 'Paketler kuyruk oluşturur.' },
        { id: 's20-2', target: 'buffering-ui', type: 'highlight', startRatio: 0.6, endRatio: 0.95, description: 'Gecikme ve duraksama görünür.' },
      ],
      onScreenTexts: ['Yoğun Trafik = Gecikme'],
      narrationScript:
        'Aynı anda çok sayıda cihaz ağ üzerinden veri gönderdiğinde ağ trafiği oluşur. Trafik yoğunlaştığında veri iletim noktalarında yığılmalar yaşanabilir. Bunun sonucunda web sayfaları geç açılır veya videolar duraklayabilir. İşte bu durum ağ gecikmesine örnektir.',
      narrationSegments: [
        { text: 'Aynı anda çok sayıda cihaz ağ üzerinden veri gönderdiğinde ağ trafiği oluşur.' },
        { text: 'Trafik yoğunlaştığında veri iletim noktalarında yığılmalar yaşanabilir.' },
        { text: 'Bunun sonucunda web sayfaları geç açılır veya videolar duraklayabilir.' },
        { text: 'İşte bu durum ağ gecikmesine örnektir.' },
      ],
    },
    // SAHNE 21
    {
      id: 'data-center-energy',
      order: 20,
      title: 'İnternetin Görünmeyen Enerji İhtiyacı',
      subtitle: 'Veri Merkezleri ve Enerji',
      learningObjective: 'Ağların ve internet hizmetlerinin arkasında enerji tüketen sunucular, modemler ve soğutma sistemleri bulunduğunu anlamak.',
      curriculumOutcome: OUTCOME,
      phase: 'derinlestirme',
      durationSec: 19,
      transition: 'wipe-up',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Gerçek veri merkezi ve soğutma kulesi fotoğrafları üzerinde enerji akışı ve soğutma hava akımı animasyonu gösterilir.',
      visualElements: [
        { id: 'datacenter-photo', label: 'Gerçek veri merkezi', role: 'hero' },
        { id: 'cooling-photo', label: 'Soğutma altyapısı', role: 'supporting' },
      ],
      animations: [
        { id: 's21-1', target: 'datacenter-photo', type: 'camera-pan', startRatio: 0, endRatio: 0.55, description: 'Veri merkezi incelenir.' },
        { id: 's21-2', target: 'cooling-photo', type: 'reveal', startRatio: 0.55, endRatio: 0.95, description: 'Soğutma ve enerji göstergesi belirir.' },
      ],
      onScreenTexts: ['Dijital Hizmetler de Enerji Tüketir'],
      narrationScript:
        'Bilgisayar ağları ve internet sürekli çalışabilmek için elektrik enerjisine ihtiyaç duyar. Gönderdiğimiz veriler dünya genelindeki büyük sunucu merkezlerinde saklanabilir. Sunucuların, modemlerin, iletim cihazlarının ve soğutma sistemlerinin çalışması enerji tüketir.',
      narrationSegments: [
        { text: 'Bilgisayar ağları ve internet sürekli çalışabilmek için elektrik enerjisine ihtiyaç duyar.' },
        { text: 'Gönderdiğimiz veriler dünya genelindeki büyük sunucu merkezlerinde saklanabilir.' },
        { text: 'Sunucuların, modemlerin, iletim cihazlarının ve soğutma sistemlerinin çalışması enerji tüketir.' },
      ],
    },
    // SAHNE 22
    {
      id: 'digital-carbon-footprint',
      order: 21,
      title: 'Dijital Dünyanın Çevreye Etkisi',
      subtitle: 'Dijital Karbon Ayak İzi',
      learningObjective: 'Dijital teknolojilerin kullanımı sırasında harcanan enerjinin çevre üzerindeki etkisini anlamak.',
      curriculumOutcome: OUTCOME,
      phase: 'etik-guvenlik',
      durationSec: 18,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#D97706',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Cihaz ve veri merkezi enerji tüketimi arttıkça atmosfere yükselen etki göstergesi ve dijital karbon ayak izi grafiği yükselir.',
      visualElements: [
        { id: 'energy-flow', label: 'Enerji tüketimi', role: 'input' },
        { id: 'carbon-gauge', label: 'Dijital karbon ayak izi göstergesi', role: 'visualization' },
      ],
      animations: [
        { id: 's22-1', target: 'energy-flow', type: 'travel', startRatio: 0.1, endRatio: 0.55, description: 'Enerji akışı artar.' },
        { id: 's22-2', target: 'carbon-gauge', type: 'draw', startRatio: 0.55, endRatio: 0.95, description: 'Etki göstergesi yükselir.' },
      ],
      onScreenTexts: ['Dijital Karbon Ayak İzi'],
      narrationScript:
        'Dijital aygıtların, internet servislerinin ve veri iletiminin kullanımı sırasında enerji harcanır. Bu enerji tüketimi nedeniyle atmosfere salınan sera gazlarının çevresel etkisine dijital karbon ayak izi denir. İnternet ve ağ kullanımı arttıkça bu etki de büyüyebilir.',
      narrationSegments: [
        { text: 'Dijital aygıtların, internet servislerinin ve veri iletiminin kullanımı sırasında enerji harcanır.' },
        { text: 'Bu enerji tüketimi nedeniyle atmosfere salınan sera gazlarının çevresel etkisine dijital karbon ayak izi denir.' },
        { text: 'İnternet ve ağ kullanımı arttıkça bu etki de büyüyebilir.' },
      ],
    },
    // SAHNE 23
    {
      id: 'reduce-digital-footprint',
      order: 22,
      title: 'Küçük Alışkanlıklar, Daha Az Enerji',
      subtitle: 'Dijital Karbon Ayak İzini Azaltmak',
      learningObjective: 'Gereksiz veri tüketimini azaltmanın ve cihazları kapatmanın dijital karbon ayak izini küçültmeye yardımcı olduğunu kavramak.',
      curriculumOutcome: OUTCOME,
      phase: 'tutumlarin-karsilastirilmasi',
      durationSec: 21,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#059669',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Açık unutulan video ve sekmeler tek tek kapatılır, gereksiz dosyalar temizlenir ve enerji tüketim göstergesi yeşile düşer.',
      visualElements: [
        { id: 'open-tabs', label: 'Gereksiz sekmeler ve video', role: 'comparison' },
        { id: 'clean-state', label: 'Düşen enerji göstergesi', role: 'output' },
      ],
      animations: [
        { id: 's23-1', target: 'open-tabs', type: 'fade-out', startRatio: 0.35, endRatio: 0.75, description: 'Sekmeler ve video kapatılır.' },
        { id: 's23-2', target: 'clean-state', type: 'highlight', startRatio: 0.75, endRatio: 1, description: 'Enerji tüketimi azalır.' },
      ],
      onScreenTexts: ['Gereksiz Kullanımı Azalt!'],
      narrationScript:
        'Gereksiz videoları açık bırakmak, kullanılmayan dosyaları sunucularda saklamak ve büyük dosyaları gereksiz yere göndermek enerji tüketimini artırabilir. Kullanmadığımız sekmeleri kapatmak, gereksiz dosyaları temizlemek ve cihazları tamamen kapatmak ise dijital karbon ayak izini küçültmeye yardımcı olur.',
      narrationSegments: [
        { text: 'Gereksiz videoları açık bırakmak, kullanılmayan dosyaları sunucularda saklamak ve büyük dosyaları gereksiz yere göndermek enerji tüketimini artırabilir.' },
        { text: 'Kullanmadığımız sekmeleri kapatmak, gereksiz dosyaları temizlemek ve cihazları tamamen kapatmak ise dijital karbon ayak izini küçültmeye yardımcı olur.' },
      ],
    },
    // SAHNE 24
    {
      id: 'network-inquiry',
      order: 23,
      title: 'Doğru Bilgiye Nasıl Ulaşırız?',
      subtitle: 'Araştırma ve Doğru Soru Sorma',
      learningObjective: 'BTY.5.3.1 kazanımının merak ettiği konuları tanımlama ve soru sorma süreç bileşenlerini gerçekleştirmek.',
      curriculumOutcome: OUTCOME,
      phase: 'bilgi-arama',
      durationSec: 20,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Öğrencinin araştırma ekranında merak edilen iki net soru sırayla yazılır ve araştırma başlıklarına dönüşür.',
      visualElements: [
        { id: 'inquiry-editor', label: 'Araştırma soru ekranı', role: 'hero' },
        { id: 'question-cards', label: 'Odak araştırma soruları', role: 'output' },
      ],
      animations: [
        { id: 's24-1', target: 'inquiry-editor', type: 'reveal', startRatio: 0.1, endRatio: 0.5, description: 'Birinci soru yazılır.' },
        { id: 's24-2', target: 'question-cards', type: 'reveal', startRatio: 0.5, endRatio: 0.95, description: 'İkinci soru ve yönlendirme oluşur.' },
      ],
      onScreenTexts: ['Merak Et → Soru Sor → Araştır'],
      narrationScript:
        'Bilgisayar ağlarını öğrenirken önce neyi merak ettiğimizi belirlemeliyiz. Ardından doğru sorular sormalıyız. Örneğin modem olmadan kablosuz ağ çalışır mı? Ağ bileşenlerinden biri bozulursa veri aktarımı nasıl etkilenir? Açık ve anlaşılır sorular, araştırmamıza yön verir.',
      narrationSegments: [
        { text: 'Bilgisayar ağlarını öğrenirken önce neyi merak ettiğimizi belirlemeliyiz.' },
        { text: 'Ardından doğru sorular sormalıyız.' },
        { text: 'Örneğin modem olmadan kablosuz ağ çalışır mı?' },
        { text: 'Ağ bileşenlerinden biri bozulursa veri aktarımı nasıl etkilenir?' },
        { text: 'Açık ve anlaşılır sorular, araştırmamıza yön verir.' },
      ],
    },
    // SAHNE 25
    {
      id: 'information-verification',
      order: 24,
      title: 'İnternetteki Her Bilgi Doğru mu?',
      subtitle: 'Bilgiyi Toplama ve Doğrulama',
      learningObjective: 'Toplanan bilgilerin doğruluğunu değerlendirmek ve güvenilir kaynaklardan yararlanmak.',
      curriculumOutcome: OUTCOME,
      phase: 'dogrulama',
      durationSec: 23,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Araştırma ekranında iki yanlış iddia kanıtlarla incelenir: internetsiz yerel ağ animasyonu ve gerçek modem/adaptör fotoğrafları yanlış iddiaları çürütür.',
      visualElements: [
        { id: 'claim-1', label: 'İnternet gereklidir iddiası', role: 'warning' },
        { id: 'claim-2', label: 'Kablosuzda donanım yoktur iddiası', role: 'comparison' },
      ],
      animations: [
        { id: 's25-1', target: 'claim-1', type: 'compare', startRatio: 0.3, endRatio: 0.65, description: 'Birinci iddia çürütülür.' },
        { id: 's25-2', target: 'claim-2', type: 'compare', startRatio: 0.65, endRatio: 0.98, description: 'İkinci iddia fotoğrafla çürütülür.' },
      ],
      onScreenTexts: ['Bilgiyi Araştır, Karşılaştır, Doğrula'],
      narrationScript:
        'Araştırma yaparken kitaplardan, güvenilir internet sitelerinden ve uzmanlardan bilgi toplayabiliriz. Ancak internette gördüğümüz her bilgi doğru değildir. Örneğin bilgisayar ağı kurmak için mutlaka internet gerektiği söylenirse bunu sorgulamalıyız. Çünkü bilgisayarlar internet olmadan da yerel ağ kurabilir. Kablosuz ağlarda hiçbir donanım kullanılmadığı iddiası da yanlıştır.',
      narrationSegments: [
        { text: 'Araştırma yaparken kitaplardan, güvenilir internet sitelerinden ve uzmanlardan bilgi toplayabiliriz.' },
        { text: 'Ancak internette gördüğümüz her bilgi doğru değildir.' },
        { text: 'Örneğin bilgisayar ağı kurmak için mutlaka internet gerektiği söylenirse bunu sorgulamalıyız.' },
        { text: 'Çünkü bilgisayarlar internet olmadan da yerel ağ kurabilir.' },
        { text: 'Kablosuz ağlarda hiçbir donanım kullanılmadığı iddiası da yanlıştır.' },
      ],
    },
    // SAHNE 26
    {
      id: 'logical-inference',
      order: 25,
      title: 'Bilgiler Bize Ne Söyler?',
      subtitle: 'Bilgilerden Çıkarım Yapmak',
      learningObjective: 'Doğrulanmış bilgilerden hareketle mantıklı sonuçlara ulaşmayı ve günlük hayatta çıkarım yapmayı öğrenmek.',
      curriculumOutcome: OUTCOME,
      phase: 'uygulama',
      durationSec: 23,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Gerçek modem fotoğrafının gösterge ışıklarına yaklaşılır; sönük ışıklar üzerinden olası sorun noktaları (hat, modem, ağ kartı, kablo, sunucu) sırayla değerlendirilir.',
      visualElements: [
        { id: 'modem-lights', label: 'Modem durum ışıkları', role: 'hero' },
        { id: 'diagnostic-tree', label: 'Mantıksal çıkarım adımları', role: 'process' },
      ],
      animations: [
        { id: 's26-1', target: 'modem-lights', type: 'camera-zoom', startRatio: 0.3, endRatio: 0.65, description: 'Modem ışıklarına yaklaşılır.' },
        { id: 's26-2', target: 'diagnostic-tree', type: 'highlight', startRatio: 0.65, endRatio: 0.98, description: 'Olası nedenler sırayla vurgulanır.' },
      ],
      onScreenTexts: ['Bilgi + Mantık = Çıkarım'],
      narrationScript:
        'Topladığımız ve doğruladığımız bilgileri kullanarak yeni sonuçlara ulaşabiliriz. Buna çıkarım yapmak denir. Örneğin evde internet kesildiğinde önce modemin durum ışıklarına bakabiliriz. Modemin görevini bildiğimiz için ışıkların sönük olması bağlantı hattında veya cihazda bir sorun olabileceğini düşündürür. Veri yavaşladığında da yalnızca interneti değil, ağ kartını, kabloyu veya sunucu yoğunluğunu değerlendirmeliyiz.',
      narrationSegments: [
        { text: 'Topladığımız ve doğruladığımız bilgileri kullanarak yeni sonuçlara ulaşabiliriz.' },
        { text: 'Buna çıkarım yapmak denir.' },
        { text: 'Örneğin evde internet kesildiğinde önce modemin durum ışıklarına bakabiliriz.' },
        { text: 'Modemin görevini bildiğimiz için ışıkların sönük olması bağlantı hattında veya cihazda bir sorun olabileceğini düşündürür.' },
        { text: 'Veri yavaşladığında da yalnızca interneti değil, ağ kartını, kabloyu veya sunucu yoğunluğunu değerlendirmeliyiz.' },
      ],
    },
    // SAHNE 27
    {
      id: 'network-summary',
      order: 26,
      title: 'Öğrendiklerimizi Birleştirelim',
      subtitle: 'Genel Konu Özeti',
      learningObjective: 'Konunun temel kavramlarını sentezleyerek öğrenmenin kalıcılığını sağlamak.',
      curriculumOutcome: OUTCOME,
      phase: 'butuncul-ozet',
      durationSec: 26,
      transition: 'wipe-up',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Bütüncül bilgisayar ağı şeması üzerinde ethernet kartı, sunucu-istemci, modem, veri paketleri, ağ trafiği ve dijital karbon ayak izi sırayla vurgulanır.',
      visualElements: [
        { id: 'system-diagram', label: 'Bütüncül ağ sistemi', role: 'hero' },
        { id: 'concept-tags', label: 'Temel kavram vurguları', role: 'annotation' },
      ],
      animations: [
        { id: 's27-1', target: 'system-diagram', type: 'draw', startRatio: 0, endRatio: 0.5, description: 'Ağ sistemi bağlanır.' },
        { id: 's27-2', target: 'concept-tags', type: 'highlight', startRatio: 0.2, endRatio: 0.98, description: 'Kavramlar sırayla vurgulanır.' },
      ],
      onScreenTexts: ['Bağlantı', 'Paylaşım', 'İletim', 'Çevre'],
      narrationScript:
        'Şimdi öğrendiklerimizi hatırlayalım. Bilgisayar ağı, cihazların veri ve kaynak paylaşmak için birbirine bağlanmasıdır. Ethernet kartı bağlantıyı sağlar. Sunucu hizmet sunar, istemci hizmet ister. Modem sinyalleri dönüştürür. Veriler küçük paketlere ayrılarak yönlendirilir ve alıcıda birleştirilir. Ağ trafiği gecikmeye neden olabilir. Dijital teknolojilerin enerji tüketimi ise dijital karbon ayak izini etkiler.',
      narrationSegments: [
        { text: 'Şimdi öğrendiklerimizi hatırlayalım.' },
        { text: 'Bilgisayar ağı, cihazların veri ve kaynak paylaşmak için birbirine bağlanmasıdır.' },
        { text: 'Ethernet kartı bağlantıyı sağlar.' },
        { text: 'Sunucu hizmet sunar, istemci hizmet ister.' },
        { text: 'Modem sinyalleri dönüştürür.' },
        { text: 'Veriler küçük paketlere ayrılarak yönlendirilir ve alıcıda birleştirilir.' },
        { text: 'Ağ trafiği gecikmeye neden olabilir.' },
        { text: 'Dijital teknolojilerin enerji tüketimi ise dijital karbon ayak izini etkiler.' },
      ],
    },
    // SAHNE 28
    {
      id: 'quiz-network-definition',
      order: 27,
      title: 'Bilgisayar Ağı Nasıl Oluşur?',
      subtitle: 'Kontrol Sorusu 1',
      learningObjective: 'Bilgisayar ağı tanımını doğru biçimde hatırlamak.',
      curriculumOutcome: OUTCOME,
      phase: 'degerlendirme',
      durationSec: 21,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Üç seçenekli soru ekranında 3 saniyelik düşünme süresinin ardından B seçeneği vurgulanır ve iki bilgisayar arasındaki bağlantı kurulur.',
      visualElements: [
        { id: 'quiz1-options', label: 'A, B, C seçenekleri', role: 'hero' },
        { id: 'quiz1-answer', label: 'Doğru cevap B vurgusu', role: 'feedback' },
      ],
      animations: [
        { id: 's28-1', target: 'quiz1-options', type: 'reveal', startRatio: 0.1, endRatio: 0.5, description: 'Seçenekler görünür.' },
        { id: 's28-2', target: 'quiz1-answer', type: 'highlight', startRatio: 0.72, endRatio: 1, description: 'Düşünme sonrası B vurgulanır.' },
      ],
      onScreenTexts: ['Bilgisayar Ağı İçin En Az İki Bilgisayar'],
      narrationScript:
        'Bir bilgisayar ağı oluşturmak için aşağıdakilerden hangisi gereklidir? A: Yalnızca bir bilgisayar. B: En az iki bilgisayarın birbirine bağlanması. C: Mutlaka internet bağlantısı. Biraz düşün! Doğru cevap B seçeneğidir. Bilgisayar ağı, en az iki bilgisayarın veri ve kaynak paylaşmak amacıyla bağlanmasıyla oluşur.',
      narrationSegments: [
        { text: 'Bir bilgisayar ağı oluşturmak için aşağıdakilerden hangisi gereklidir?' },
        { text: 'A: Yalnızca bir bilgisayar.' },
        { text: 'B: En az iki bilgisayarın birbirine bağlanması.' },
        { text: 'C: Mutlaka internet bağlantısı.' },
        { text: 'Biraz düşün!', pauseAfterSec: 3 },
        { text: 'Doğru cevap B seçeneğidir.' },
        { text: 'Bilgisayar ağı, en az iki bilgisayarın veri ve kaynak paylaşmak amacıyla bağlanmasıyla oluşur.' },
      ],
    },
    // SAHNE 29
    {
      id: 'quiz-server-client',
      order: 28,
      title: 'Sunucu ve İstemciyi Ayırt Et',
      subtitle: 'Kontrol Sorusu 2',
      learningObjective: 'Sunucu ve istemci kavramlarını birbirinden ayırmak.',
      curriculumOutcome: OUTCOME,
      phase: 'degerlendirme',
      durationSec: 18,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#059669',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Tabletten sunucuya giden istek animasyonu gösterilir; 3 saniye düşünme süresinin ardından tablet İstemci olarak işaretlenir.',
      visualElements: [
        { id: 'quiz2-tablet', label: 'Tablet ve sunucu ilişkisi', role: 'hero' },
        { id: 'quiz2-answer', label: 'İstemci etiketi', role: 'feedback' },
      ],
      animations: [
        { id: 's29-1', target: 'quiz2-tablet', type: 'travel', startRatio: 0.1, endRatio: 0.45, description: 'Tablet istek gönderir.' },
        { id: 's29-2', target: 'quiz2-answer', type: 'reveal', startRatio: 0.65, endRatio: 1, description: 'İstemci cevabı açıklanır.' },
      ],
      onScreenTexts: ['Tablet = İstemci'],
      narrationScript:
        'Bir öğrenci tabletinden bir internet sitesini açıyor. Peki, tablet sunucu mudur, istemci midir? Biraz düşün! Doğru cevap istemcidir. Çünkü tablet, sunucudan bilgi ve hizmet talep etmektedir. Sunucu ise istenen bilgiyi sağlar.',
      narrationSegments: [
        { text: 'Bir öğrenci tabletinden bir internet sitesini açıyor.' },
        { text: 'Peki, tablet sunucu mudur, istemci midir?' },
        { text: 'Biraz düşün!', pauseAfterSec: 3 },
        { text: 'Doğru cevap istemcidir.' },
        { text: 'Çünkü tablet, sunucudan bilgi ve hizmet talep etmektedir.' },
        { text: 'Sunucu ise istenen bilgiyi sağlar.' },
      ],
    },
    // SAHNE 30
    {
      id: 'quiz-data-packet',
      order: 29,
      title: 'Veri Paketleri Nasıl Çalışır?',
      subtitle: 'Kontrol Sorusu 3',
      learningObjective: 'Veri paketleme ve birleştirme sürecini değerlendirmek.',
      curriculumOutcome: OUTCOME,
      phase: 'degerlendirme',
      durationSec: 23,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Büyük dosya ve üç seçenek gösterilir; düşünme süresinin ardından B seçeneği vurgulanarak dosyanın paketlenip birleştirilmesi canlandırılır.',
      visualElements: [
        { id: 'quiz3-options', label: 'A, B, C seçenekleri', role: 'hero' },
        { id: 'quiz3-packets', label: 'Paketleme ve birleştirme', role: 'feedback' },
      ],
      animations: [
        { id: 's30-1', target: 'quiz3-options', type: 'reveal', startRatio: 0.1, endRatio: 0.5, description: 'Seçenekler sıralanır.' },
        { id: 's30-2', target: 'quiz3-packets', type: 'transform', startRatio: 0.72, endRatio: 1, description: 'B seçilir ve paketler birleşir.' },
      ],
      onScreenTexts: ['Doğru Cevap: B'],
      narrationScript:
        'Bir bilgisayardan büyük bir dosya gönderiliyor. Bu dosya ağ üzerinden nasıl taşınır? A: Tek parça hâlinde. B: Küçük ve adreslenmiş veri paketleri hâlinde. C: Yalnızca resimlere dönüştürülerek. Düşünmek için birkaç saniyen var! Doğru cevap B seçeneğidir. Dosya küçük paketlere ayrılır, hedefe ulaştığında sıra numaralarına göre birleştirilir.',
      narrationSegments: [
        { text: 'Bir bilgisayardan büyük bir dosya gönderiliyor.' },
        { text: 'Bu dosya ağ üzerinden nasıl taşınır?' },
        { text: 'A: Tek parça hâlinde.' },
        { text: 'B: Küçük ve adreslenmiş veri paketleri hâlinde.' },
        { text: 'C: Yalnızca resimlere dönüştürülerek.' },
        { text: 'Düşünmek için birkaç saniyen var!', pauseAfterSec: 3 },
        { text: 'Doğru cevap B seçeneğidir.' },
        { text: 'Dosya küçük paketlere ayrılır, hedefe ulaştığında sıra numaralarına göre birleştirilir.' },
      ],
    },
    // SAHNE 31
    {
      id: 'quiz-digital-footprint',
      order: 30,
      title: 'Çevre İçin Hangisi Daha Doğru?',
      subtitle: 'Kontrol Sorusu 4',
      learningObjective: 'Dijital karbon ayak izini azaltmaya yönelik davranışları değerlendirmek.',
      curriculumOutcome: OUTCOME,
      phase: 'degerlendirme',
      durationSec: 21,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#059669',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Arka planda oynayan video ve üç seçenek ekranda yer alır; düşünme süresinin ardından B seçeneği vurgulanır ve video kapatılıp enerji göstergesi düşer.',
      visualElements: [
        { id: 'quiz4-video', label: 'Arka planda video ve seçenekler', role: 'hero' },
        { id: 'quiz4-answer', label: 'Videoyu kapatma işlemi', role: 'feedback' },
      ],
      animations: [
        { id: 's31-1', target: 'quiz4-video', type: 'reveal', startRatio: 0.1, endRatio: 0.5, description: 'Seçenekler görünür.' },
        { id: 's31-2', target: 'quiz4-answer', type: 'fade-out', startRatio: 0.72, endRatio: 1, description: 'Video kapatılır, tüketim düşer.' },
      ],
      onScreenTexts: ['Kullanmadığın Videoyu Kapat!'],
      narrationScript:
        'Bilgisayarda kullanmadığın yüksek çözünürlüklü bir video arka planda açık kalmış. Çevreye olan etkiyi azaltmak için ne yapmalısın? A: Videoyu açık bırakmalısın. B: Videoyu kapatmalısın. C: Daha fazla video açmalısın. Biraz düşün! Doğru cevap B seçeneğidir. Kullanılmayan videoları kapatmak gereksiz veri aktarımını ve enerji tüketimini azaltmaya yardımcı olur.',
      narrationSegments: [
        { text: 'Bilgisayarda kullanmadığın yüksek çözünürlüklü bir video arka planda açık kalmış.' },
        { text: 'Çevreye olan etkiyi azaltmak için ne yapmalısın?' },
        { text: 'A: Videoyu açık bırakmalısın.' },
        { text: 'B: Videoyu kapatmalısın.' },
        { text: 'C: Daha fazla video açmalısın.' },
        { text: 'Biraz düşün!', pauseAfterSec: 3 },
        { text: 'Doğru cevap B seçeneğidir.' },
        { text: 'Kullanılmayan videoları kapatmak gereksiz veri aktarımını ve enerji tüketimini azaltmaya yardımcı olur.' },
      ],
    },
    // SAHNE 32
    {
      id: 'network-final-activity',
      order: 31,
      title: 'Bir Okulda Tek Yazıcı Yeterli mi?',
      subtitle: 'Kapanış Etkinliği',
      learningObjective: 'Bilgisayar ağlarının donanım paylaşımı, maliyet ve kaynak tasarrufu üzerindeki etkilerini değerlendirmek.',
      curriculumOutcome: OUTCOME,
      phase: 'kapanis',
      durationSec: 25,
      transition: 'fade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Gerçek bilgisayar laboratuvarı fotoğrafı ve ortak ağ şeması birlikte gösterilir; 4 saniyelik düşünme süresinin ardından bilgisayarlar tek yazıcıya bağlanıp çıktı alır.',
      visualElements: [
        { id: 'lab-photo', label: 'Okul bilgisayar laboratuvarı', role: 'hero' },
        { id: 'shared-solution', label: 'Ortak ağ çözümü', role: 'output' },
      ],
      animations: [
        { id: 's32-1', target: 'lab-photo', type: 'camera-zoom', startRatio: 0, endRatio: 0.45, description: 'Laboratuvar ve tek yazıcı vurgulanır.' },
        { id: 's32-2', target: 'shared-solution', type: 'draw', startRatio: 0.65, endRatio: 1, description: 'Ağ bağlantıları kurulur ve çıktı alınır.' },
      ],
      onScreenTexts: ['Tek Yazıcı, Ortak Ağ, Kaynak Tasarrufu'],
      narrationScript:
        'Şimdi son bir düşünme sorusu! Bir okulda birçok bilgisayar var ama yalnızca bir yazıcı bulunuyor. Sence bütün bilgisayarların bu yazıcıdan çıktı alabilmesi için nasıl bir çözüm uygulanabilir? Biraz düşün! Bilgisayarları ve yazıcıyı aynı ağa bağlayabiliriz. Böylece herkes tek yazıcıyı ortak kullanabilir. Bu yöntem hem eğitim sürecini kolaylaştırır hem de maliyet ve yer tasarrufu sağlar.',
      narrationSegments: [
        { text: 'Şimdi son bir düşünme sorusu!' },
        { text: 'Bir okulda birçok bilgisayar var ama yalnızca bir yazıcı bulunuyor.' },
        { text: 'Sence bütün bilgisayarların bu yazıcıdan çıktı alabilmesi için nasıl bir çözüm uygulanabilir?' },
        { text: 'Biraz düşün!', pauseAfterSec: 4 },
        { text: 'Bilgisayarları ve yazıcıyı aynı ağa bağlayabiliriz.' },
        { text: 'Böylece herkes tek yazıcıyı ortak kullanabilir.' },
        { text: 'Bu yöntem hem eğitim sürecini kolaylaştırır hem de maliyet ve yer tasarrufu sağlar.' },
      ],
    },
  ],
};
