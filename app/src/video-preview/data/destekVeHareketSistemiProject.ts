import type { PreviewLessonProject, PreviewNarrationSegment, PreviewSceneDefinition } from '../types';

const BIO_BG = 'linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)';
const BADGE_LABEL = '11. Sınıf · Biyoloji · Tepki';

function joinSegments(segments: PreviewNarrationSegment[]): string {
  return segments.map((s) => s.text.trim()).filter(Boolean).join(' ');
}

function estimateDurationSec(segments: PreviewNarrationSegment[], minSec = 18): number {
  const text = joinSegments(segments);
  const words = text.split(/\s+/).filter(Boolean).length;
  const pauses = segments.reduce((sum, s) => sum + (s.pauseAfterSec ?? 0), 0);
  return Math.max(minSec, Math.ceil(words / 2.05 + pauses + 2));
}

function makeScene(
  def: Omit<
    PreviewSceneDefinition,
    'narrationScript' | 'durationSec' | 'backgroundGradient' | 'badgeLabel'
  > & {
    narrationSegments: PreviewNarrationSegment[];
    durationSec?: number;
  }
): PreviewSceneDefinition {
  return {
    ...def,
    badgeLabel: BADGE_LABEL,
    backgroundGradient: BIO_BG,
    narrationScript: joinSegments(def.narrationSegments),
    durationSec: def.durationSec ?? estimateDurationSec(def.narrationSegments),
  };
}

export const destekVeHareketSistemiProject: PreviewLessonProject = {
  id: 'preview-destek-ve-hareket-sistemi',
  slug: 'destek-ve-hareket-sistemi',
  gradeLabel: '11. Sınıf',
  subjectLabel: 'Biyoloji',
  unitLabel: 'Tepki',
  topicTitle: 'Destek ve Hareket Sistemi',
  sourceRoute:
    'https://www.derstakip.net/11-sinif/biyoloji/tepki/destek-ve-hareket-sistemi',
  outcomes: [
    'BİY.11.1.9 — Harekete dayalı tepkinin oluşmasında iskelet, kas ve eklemlerin eş güdümlü çalışmasıyla ilgili eleştirel düşünebilme.',
    'BİY.11.1.10 — İskelet kaslarının kasılma ve gevşeme mekanizması ile ilgili bilimsel model oluşturabilme.',
  ],
  chapters: [
    {
      id: 'ch-1-iskelet-eklem-kas',
      title: '1. Bölüm: İskelet, Eklem ve Kas Eş Güdümü',
      subtitle: 'Üç temel yapı, dönme ekseni, kuvvet üretimi ve biyolojik kaldıraç',
      sceneIds: [
        'dhs-scene-01-gizli-mekanizma',
        'dhs-scene-02-uc-temel-yapi',
        'dhs-scene-03-eklemler-donme-noktasi',
        'dhs-scene-04-kaslar-kuvvet-uretir',
        'dhs-scene-05-biyolojik-kaldirac',
        'dhs-scene-06-gunluk-hareketler',
      ],
    },
    {
      id: 'ch-2-sinirsel-kontrol-ve-uyarilma',
      title: '2. Bölüm: Sinirsel Kontrol ve Kas Uyarılması',
      subtitle: 'Somatik sistem, eşik şiddeti, nöromüsküler kavşak ve asetilkolin',
      sceneIds: [
        'dhs-scene-07-sinir-sistemi-komutu',
        'dhs-scene-08-somatik-sinir-sistemi',
        'dhs-scene-09-kapi-mekanizmasi',
        'dhs-scene-10-esik-siddeti',
        'dhs-scene-11-ya-hep-ya-hic',
        'dhs-scene-12-noromuskuler-kavsak',
        'dhs-scene-13-asetilkolin-uyarim',
        'dhs-scene-14-botoks-etkisi',
      ],
    },
    {
      id: 'ch-3-egzersiz-ve-kas-mikro-hasari',
      title: '3. Bölüm: Egzersiz, Mikro Hasar ve Sentez',
      subtitle: 'Kas ağrısının gerçek nedeni, laktat yanılgısı ve bütüncül model',
      sceneIds: [
        'dhs-scene-15-egzersiz-sonrasi-kaslar',
        'dhs-scene-16-kas-mikro-hasari',
        'dhs-scene-17-laktat-yanilgisi',
        'dhs-scene-18-bilgileri-birlestirelim',
      ],
    },
    {
      id: 'ch-4-kontrol-ve-tasarim',
      title: '4. Bölüm: Kontrol Soruları ve Tasarım',
      subtitle: 'Çözümlü değerlendirme soruları ve biyolojiden teknolojiye transfer',
      sceneIds: [
        'dhs-scene-19-kontrol-sorusu-1',
        'dhs-scene-20-kontrol-sorusu-2',
        'dhs-scene-21-kapanis-robot-tasarimi',
      ],
    },
  ],
  scenes: [
    // SAHNE 01
    makeScene({
      id: 'dhs-scene-01-gizli-mekanizma',
      order: 1,
      title: 'Bir Hareketin Arkasındaki Gizli Mekanizma',
      subtitle: 'Elini kaldırmanı gerçekte ne sağlıyor?',
      learningObjective: 'Öğrencide merak uyandırmak ve hareketin tek bir organa bağlı olmadığını sorgulatmak.',
      curriculumOutcome: 'BİY.11.1.9',
      phase: 'merak-uyandirma',
      transition: 'zoom-through',
      accentColor: '#0D9488',
      visualDescription:
        'Masadaki kalemi almak için uzanan kol, dirseğe anatomik yakınlaşma ve yarı saydamlaşan kol içinde kemik, eklem ve kas yapılarının ortaya çıkışı.',
      visualElements: [
        { id: 'arm-reach', label: 'Kaleme uzanan kol', role: 'hero' },
        { id: 'bones-layer', label: 'Kemik yapısı', role: 'diagram' },
        { id: 'joint-axis', label: 'Eklem ekseni', role: 'diagram' },
        { id: 'muscle-layer', label: 'Kas dokusu', role: 'diagram' },
      ],
      animations: [
        { id: 'a01-1', target: 'arm-reach', type: 'move', startRatio: 0, endRatio: 0.35, description: 'El kaleme doğru uzanır.' },
        { id: 'a01-2', target: 'muscle-layer', type: 'reveal', startRatio: 0.35, endRatio: 0.6, description: 'Kas dokusu belirginleşir.' },
        { id: 'a01-3', target: 'bones-layer', type: 'reveal', startRatio: 0.6, endRatio: 0.85, description: 'Kemik ve eklem ayrışır.' },
        { id: 'a01-4', target: 'joint-axis', type: 'highlight', startRatio: 0.8, endRatio: 1, description: 'Üç yapının koordinasyonu vurgulanır.' },
      ],
      onScreenTexts: ['Elini kaldırmanı ne sağlıyor?', 'Destek ve Hareket Sistemi'],
      narrationSegments: [
        { text: 'Masadaki kalemi almak için elini uzattığını düşün.' },
        { text: 'Sence bu hareketi yalnızca kol kasların mı gerçekleştiriyor?' },
        { text: 'Kemiklerin ve eklemlerin bu sırada nasıl bir görevi var?' },
        { text: 'Aslında basit görünen bu hareketin arkasında birlikte çalışan üç temel yapı bulunuyor.' },
      ],
    }),

    // SAHNE 02
    makeScene({
      id: 'dhs-scene-02-uc-temel-yapi',
      order: 2,
      title: 'Hareketin Üç Temel Yapısı',
      subtitle: 'Kemik, eklem ve kas eş güdümü',
      learningObjective: 'Kemik, kas ve eklemin farklı görevlerini açıklamak.',
      curriculumOutcome: 'BİY.11.1.9',
      phase: 'kavram-ogretimi',
      transition: 'slide-left',
      accentColor: '#0284C7',
      visualDescription:
        'İnsan kolunun anatomik görünümünde kemik, eklem ve kas katmanlarının sırasıyla ayrışıp vurgulanması ve görevlerinin eşleştirilmesi.',
      visualElements: [
        { id: 'bone-layer', label: 'Kemik: Mekanik destek', role: 'hero' },
        { id: 'joint-layer', label: 'Eklem: Bağlantı ve hareket', role: 'diagram' },
        { id: 'muscle-layer', label: 'Kas: Kuvvet üretimi', role: 'diagram' },
      ],
      animations: [
        { id: 'a02-1', target: 'bone-layer', type: 'highlight', startRatio: 0.15, endRatio: 0.4, description: 'Kemikler belirginleşir.' },
        { id: 'a02-2', target: 'joint-layer', type: 'camera-zoom', startRatio: 0.4, endRatio: 0.65, description: 'Eklem bağlantısı yakınlaşır.' },
        { id: 'a02-3', target: 'muscle-layer', type: 'reveal', startRatio: 0.65, endRatio: 0.85, description: 'Kas tabakası görünür.' },
        { id: 'a02-4', target: 'bone-layer', type: 'compare', startRatio: 0.85, endRatio: 1, description: 'Üç yapı birlikte gösterilir.' },
      ],
      onScreenTexts: [
        'Kemik: Mekanik destek',
        'Eklem: Bağlantı ve hareket',
        'Kas: Kuvvet üretimi',
      ],
      narrationSegments: [
        { text: 'İnsan vücudunda hareketin oluşabilmesi için kemikler, kaslar ve eklemler birlikte çalışır.' },
        { text: 'Kemikler vücuda mekanik destek sağlar.' },
        { text: 'Eklemler kemikleri birbirine bağlar ve hareket edebilmelerine imkân tanır.' },
        { text: 'Kaslar ise kasılıp gevşeyerek kemiklere kuvvet uygular.' },
        { text: 'Bu üç yapıdan herhangi birinin görevini yerine getirememesi, hareketin gerçekleşmesini zorlaştırır.' },
      ],
    }),

    // SAHNE 03
    makeScene({
      id: 'dhs-scene-03-eklemler-donme-noktasi',
      order: 3,
      title: 'Eklemler Hareketin Dönme Noktasıdır',
      subtitle: 'Humerus, radius ve ulna bağlantısı',
      learningObjective: 'Eklemlerin hareket mekanizmasındaki görevini açıklamak.',
      curriculumOutcome: 'BİY.11.1.9',
      phase: 'kavram-ogretimi',
      transition: 'slide-left',
      accentColor: '#0D9488',
      visualDescription:
        'Dirsek ekleminin gerçek anatomik görseli üzerinde humerus, radius ve ulna kemiklerinin bağlantısı ve bükülme sırasında dönme ekseni açısının değişimi.',
      visualElements: [
        { id: 'elbow-anatomy', label: 'Dirsek eklemi anatomisi', role: 'hero' },
        { id: 'rotation-axis', label: 'Dönme ekseni ve açı', role: 'diagram' },
      ],
      animations: [
        { id: 'a03-1', target: 'elbow-anatomy', type: 'camera-zoom', startRatio: 0, endRatio: 0.35, description: 'Eklem bağlantısına yaklaşılır.' },
        { id: 'a03-2', target: 'rotation-axis', type: 'move', startRatio: 0.35, endRatio: 0.75, description: 'Kol bükülür ve açı değişir.' },
        { id: 'a03-3', target: 'rotation-axis', type: 'highlight', startRatio: 0.75, endRatio: 1, description: 'Dönme ekseni vurgulanır.' },
      ],
      onScreenTexts: ['Eklem = Bağlantı ve hareket ekseni'],
      narrationSegments: [
        { text: 'Eklemler, kemiklerin birbirine bağlandığı bölgelerdir.' },
        { text: 'Dirseğini büktüğünde kol kemiklerin eklem çevresinde hareket eder.' },
        { text: 'Böylece kolun açısı değişir.' },
        { text: 'Eklemler yalnızca kemikleri bir arada tutmaz; aynı zamanda hareketin hangi eksende ve hangi yönde gerçekleşeceğini de belirler.' },
      ],
    }),

    // SAHNE 04
    makeScene({
      id: 'dhs-scene-04-kaslar-kuvvet-uretir',
      order: 4,
      title: 'Kaslar Hareket İçin Kuvvet Üretir',
      subtitle: 'Biseps ve triseps kaslarının eş güdümü',
      learningObjective: 'Kas kasılması ile kemik hareketi arasındaki ilişkiyi açıklamak.',
      curriculumOutcome: 'BİY.11.1.9',
      phase: 'karsilastirma',
      transition: 'slide-left',
      accentColor: '#E11D48',
      visualDescription:
        'Biseps ve triseps kaslarının gerçek anatomik görseli ile düz koldan bükülmüş kola geçiş; bisepsin kısalıp kalınlaşması ve trisepsin gevşemesi.',
      visualElements: [
        { id: 'biceps-triceps', label: 'Biseps ve triseps anatomisi', role: 'hero' },
        { id: 'arm-flexion', label: 'Düz kol → Bükülmüş kol', role: 'comparison' },
      ],
      animations: [
        { id: 'a04-1', target: 'biceps-triceps', type: 'reveal', startRatio: 0, endRatio: 0.3, description: 'Düz kol ve kas dokusu görünür.' },
        { id: 'a04-2', target: 'arm-flexion', type: 'transform', startRatio: 0.3, endRatio: 0.75, description: 'Biseps kasılır ve kısalır, triseps gevşer.' },
        { id: 'a04-3', target: 'arm-flexion', type: 'move', startRatio: 0.7, endRatio: 1, description: 'Ön kol yukarı doğru bükülür.' },
      ],
      onScreenTexts: ['Kasılma: Kuvvet üretimi', 'Gevşeme: Hareketin eş güdümü'],
      narrationSegments: [
        { text: 'Kaslar, kasılma ve gevşeme özellikleri sayesinde hareket için gerekli kuvveti üretir.' },
        { text: 'Örneğin dirseğini bükerken biseps kası kasılır ve kısalır.' },
        { text: 'Triseps kasının görevi ise bu hareketle eş zamanlı olarak uygun şekilde gevşemektir.' },
        { text: 'Kolun hareketi, kasların kemiklere uyguladığı kuvvetle gerçekleşir.' },
      ],
    }),

    // SAHNE 05
    makeScene({
      id: 'dhs-scene-05-biyolojik-kaldirac',
      order: 5,
      title: 'Vücudumuzdaki Biyolojik Kaldıraç',
      subtitle: 'Eklem, kemik ve kasın fiziksel modeli',
      learningObjective: 'Kemik, kas ve eklemlerin kaldıraç sistemleriyle ilişkisini kurmak.',
      curriculumOutcome: 'BİY.11.1.9',
      phase: 'sistem-mantigi',
      transition: 'slide-left',
      accentColor: '#0284C7',
      visualDescription:
        'Biyolojik kol modelinden fiziksel kaldıraç modeline dönüşüm; dirsek eklemi destek noktası, kemik kaldıraç kolu ve kas kuvvet uygulayıcı olarak eşleştirilir.',
      visualElements: [
        { id: 'bio-arm', label: 'Biyolojik kol modeli', role: 'hero' },
        { id: 'lever-model', label: 'Mekanik kaldıraç modeli', role: 'diagram' },
      ],
      animations: [
        { id: 'a05-1', target: 'bio-arm', type: 'transform', startRatio: 0.15, endRatio: 0.45, description: 'Biyolojik kol mekanik kaldıraç modeline dönüşür.' },
        { id: 'a05-2', target: 'lever-model', type: 'highlight', startRatio: 0.45, endRatio: 0.7, description: 'Destek noktası ve kaldıraç kolu vurgulanır.' },
        { id: 'a05-3', target: 'lever-model', type: 'move', startRatio: 0.7, endRatio: 1, description: 'Kas çekme kuvveti uygulanır.' },
      ],
      onScreenTexts: ['Eklem = Destek', 'Kemik = Kaldıraç kolu', 'Kas = Kuvvet'],
      narrationSegments: [
        { text: 'Vücudumuzdaki kemik, kas ve eklem ilişkisi, fizik bilimindeki kaldıraç sistemlerine benzer.' },
        { text: 'Bu modelde eklem destek noktasını temsil eder.' },
        { text: 'Kemik kaldıraç kolu gibi görev yapar.' },
        { text: 'Kas ise bu sisteme kuvvet uygular.' },
        { text: 'Böylece kasların oluşturduğu kuvvet, kemiklerin hareket etmesini sağlar.' },
      ],
    }),

    // SAHNE 06
    makeScene({
      id: 'dhs-scene-06-gunluk-hareketler',
      order: 6,
      title: 'Kaldıraç Sisteminin Günlük Hareketlerdeki Rolü',
      subtitle: 'Kaldırma, yürüme ve baş hareketi',
      learningObjective: 'Biyolojik kaldıraç modelinin farklı hareketlerdeki rolünü somutlaştırmak.',
      curriculumOutcome: 'BİY.11.1.9',
      phase: 'uygulama',
      transition: 'slide-left',
      accentColor: '#0D9488',
      visualDescription:
        'Nesne kaldıran kol, yürüyen bacak (diz eklemi) ve başını çeviren boyun omurları anatomik hareketlerinin sırayla vurgulanması.',
      visualElements: [
        { id: 'arm-lift', label: 'Kaldırma hareketi', role: 'example' },
        { id: 'leg-walk', label: 'Yürüme hareketi', role: 'example' },
        { id: 'neck-turn', label: 'Baş hareketi', role: 'example' },
      ],
      animations: [
        { id: 'a06-1', target: 'arm-lift', type: 'reveal', startRatio: 0.15, endRatio: 0.4, description: 'Kol kaldırma hareketi gösterilir.' },
        { id: 'a06-2', target: 'leg-walk', type: 'reveal', startRatio: 0.4, endRatio: 0.65, description: 'Yürüme sırasında diz/bacak vurgulanır.' },
        { id: 'a06-3', target: 'neck-turn', type: 'reveal', startRatio: 0.65, endRatio: 0.85, description: 'Boyun bölgesindeki hareket gösterilir.' },
        { id: 'a06-4', target: 'arm-lift', type: 'compare', startRatio: 0.85, endRatio: 1, description: 'Üç hareket eş güdümle karşılaştırılır.' },
      ],
      onScreenTexts: ['Kaldırma', 'Yürüme', 'Baş hareketi'],
      narrationSegments: [
        { text: 'Vücudumuzdaki kaldıraç mekanizmaları farklı hareketlerde görev alır.' },
        { text: 'Bir nesneyi kaldırırken kolumuzdaki kemik, kas ve eklemler birlikte çalışır.' },
        { text: 'Yürürken bacaklarımızdaki kaslar ve eklemler hareketi sağlar.' },
        { text: 'Başımızı çevirdiğimizde ise boyun bölgesindeki kaslar ve eklemler devreye girer.' },
        { text: 'Hareketler farklı olsa da temel prensip, yapıların eş güdümlü çalışmasıdır.' },
      ],
    }),

    // SAHNE 07
    makeScene({
      id: 'dhs-scene-07-sinir-sistemi-komutu',
      order: 7,
      title: 'Sinir Sistemi Kaslara Nasıl Komut Verir?',
      subtitle: 'Duyu nöronu → Ara nöron → Motor nöron → İskelet kası',
      learningObjective: 'Sinir sistemi ile kasların hareket üzerindeki koordinasyonunu açıklamak.',
      curriculumOutcome: 'BİY.11.1.9',
      phase: 'sistem-mantigi',
      transition: 'slide-left',
      accentColor: '#D97706',
      visualDescription:
        'Duyu nöronu, ara nöron, motor nöron ve iskelet kası arasındaki sinirsel iletim akışının seslendirmeyle sırayla kurulması.',
      visualElements: [
        { id: 'sensory-neuron', label: 'Duyu nöronu', role: 'input' },
        { id: 'interneuron', label: 'Ara nöron', role: 'process' },
        { id: 'motor-neuron', label: 'Motor nöron', role: 'process' },
        { id: 'skeletal-muscle', label: 'İskelet kası', role: 'output' },
      ],
      animations: [
        { id: 'a07-1', target: 'sensory-neuron', type: 'reveal', startRatio: 0.2, endRatio: 0.45, description: 'Duyu nöronu uyarısı başlar.' },
        { id: 'a07-2', target: 'interneuron', type: 'travel', startRatio: 0.45, endRatio: 0.65, description: 'Ara nöron bilgisi işlenir.' },
        { id: 'a07-3', target: 'motor-neuron', type: 'travel', startRatio: 0.65, endRatio: 0.85, description: 'Motor nöron komutu taşır.' },
        { id: 'a07-4', target: 'skeletal-muscle', type: 'highlight', startRatio: 0.85, endRatio: 1, description: 'İskelet kası uyarılır.' },
      ],
      onScreenTexts: ['Duyu nöronu', 'Ara nöron', 'Motor nöron', 'İskelet kası'],
      narrationSegments: [
        { text: 'Kasların hareket oluşturabilmesi için sinir sisteminden komut alması gerekir.' },
        { text: 'Çevreden alınan uyarılar duyu nöronları aracılığıyla sinir sistemine taşınır.' },
        { text: 'Bilginin işlenmesinde ara nöronlar görev alabilir.' },
        { text: 'Ardından motor nöronlar aracılığıyla kaslara uyarı iletilir.' },
        { text: 'Kaslar bu sinirsel komuta yanıt vererek hareketin oluşmasına katkı sağlar.' },
      ],
    }),

    // SAHNE 08
    makeScene({
      id: 'dhs-scene-08-somatik-sinir-sistemi',
      order: 8,
      title: 'İstemli Hareketleri Somatik Sinir Sistemi Yönetir',
      subtitle: 'Konuşma, yazma ve yürüme kontrolü',
      learningObjective: 'Somatik sinir sisteminin görevini açıklamak.',
      curriculumOutcome: 'BİY.11.1.9',
      phase: 'kavram-ogretimi',
      transition: 'slide-left',
      accentColor: '#0284C7',
      visualDescription:
        'Yazı yazan elin ön kol kaslarına odaklanılması ve konuşma, yazma, yürüme istemli hareketlerinin somatik sinir kontrolü altında simüle edilmesi.',
      visualElements: [
        { id: 'voluntary-panel', label: 'İstemli hareket simülasyonu', role: 'hero' },
        { id: 'somatic-link', label: 'Somatik sinir-kas bağlantısı', role: 'diagram' },
      ],
      animations: [
        { id: 'a08-1', target: 'voluntary-panel', type: 'highlight', startRatio: 0, endRatio: 0.3, description: 'Konuşma hareketi vurgulanır.' },
        { id: 'a08-2', target: 'voluntary-panel', type: 'highlight', startRatio: 0.3, endRatio: 0.55, description: 'Yazma hareketi vurgulanır.' },
        { id: 'a08-3', target: 'voluntary-panel', type: 'highlight', startRatio: 0.55, endRatio: 0.78, description: 'Yürüme hareketi vurgulanır.' },
        { id: 'a08-4', target: 'somatic-link', type: 'reveal', startRatio: 0.78, endRatio: 1, description: 'Somatik sinir-kas bağlantısı gösterilir.' },
      ],
      onScreenTexts: ['Somatik sinir sistemi', 'İstemli hareketlerin kontrolü'],
      narrationSegments: [
        { text: 'Konuşmak, yazı yazmak ve yürümek gibi bilinçli hareketlerimiz somatik sinir sistemi tarafından yönetilir.' },
        { text: 'Somatik sinir sistemi, iskelet kaslarımızın istemli hareketlerini kontrol eder.' },
        { text: 'Böylece çevremizle etkileşim kurabilir, istediğimiz hareketleri gerçekleştirebilir ve gerektiğinde çevresel tehditlerden uzaklaşabiliriz.' },
      ],
    }),

    // SAHNE 09
    makeScene({
      id: 'dhs-scene-09-kapi-mekanizmasi',
      order: 9,
      title: 'Kapı Mekanizmasıyla Biyolojik Hareketi Karşılaştır',
      subtitle: 'Menteşe, kapı kanadı ve kuvvet analojisi',
      learningObjective: 'Öğrencinin kaldıraç ve eklem ilişkisini günlük bir örnek üzerinden yorumlamasını sağlamak.',
      curriculumOutcome: 'BİY.11.1.9',
      phase: 'karsilastirma',
      transition: 'slide-left',
      accentColor: '#B45309',
      visualDescription:
        'Gerçek kapı menteşesi ve kapı kanadı görüntüsünden insan kolu anatomisine mekanik benzerlik dönüşümü.',
      visualElements: [
        { id: 'door-hinge', label: 'Kapı menteşesi ve kanadı', role: 'hero' },
        { id: 'arm-analogy', label: 'İnsan kolu anatomisi', role: 'comparison' },
      ],
      animations: [
        { id: 'a09-1', target: 'door-hinge', type: 'camera-zoom', startRatio: 0, endRatio: 0.35, description: 'Menteşe yakınlaşır.' },
        { id: 'a09-2', target: 'door-hinge', type: 'move', startRatio: 0.35, endRatio: 0.65, description: 'Kapı kanadı itilir.' },
        { id: 'a09-3', target: 'arm-analogy', type: 'transform', startRatio: 0.65, endRatio: 1, description: 'Anatomik kol ile eşleştirilir.' },
      ],
      onScreenTexts: ['Menteşe = Eklem', 'Kapı kanadı = Kemik', 'Kuvvet = Kas'],
      narrationSegments: [
        { text: 'Bir kapıyı açtığını düşün.' },
        { text: 'Kapının menteşesi dönme hareketinin gerçekleştiği noktadır.' },
        { text: 'Kapı kanadı hareket eden sert gövdeyi temsil eder.' },
        { text: 'Kapıyı iten elin ise kuvvet uygular.' },
        { text: 'İnsan kolunda da benzer bir mekanik ilişki vardır.' },
        { text: 'Eklem menteşeye, kemik kapı kanadına, kasın oluşturduğu kuvvet ise kapıyı iten güce benzetilebilir.' },
      ],
    }),

    // SAHNE 10
    makeScene({
      id: 'dhs-scene-10-esik-siddeti',
      order: 10,
      title: 'Kas Lifinin Uyarılabilmesi İçin Eşik Şiddeti',
      subtitle: 'Kasılmayı başlatan en düşük uyaran',
      learningObjective: 'Eşik şiddetini açıklamak.',
      curriculumOutcome: 'BİY.11.1.10',
      phase: 'kavram-ogretimi',
      transition: 'slide-left',
      accentColor: '#0284C7',
      visualDescription:
        'Tek bir kas telinin uyaran şiddetine göre tepkisini gösteren canlı grafik; eşik altı bölgede tepki yok, eşik değerinde tam yanıt.',
      visualElements: [
        { id: 'threshold-graph', label: 'Eşik şiddeti grafiği', role: 'visualization' },
      ],
      animations: [
        { id: 'a10-1', target: 'threshold-graph', type: 'draw', startRatio: 0, endRatio: 0.35, description: 'Uyaran göstergesi yükselir.' },
        { id: 'a10-2', target: 'threshold-graph', type: 'reveal', startRatio: 0.35, endRatio: 0.65, description: 'Eşik çizgisi belirir.' },
        { id: 'a10-3', target: 'threshold-graph', type: 'draw', startRatio: 0.65, endRatio: 1, description: 'Yanıt eğrisi çizilir.' },
      ],
      onScreenTexts: ['Eşik şiddeti', 'Kasılmayı başlatan en düşük uyaran'],
      narrationSegments: [
        { text: 'Bir kas telinin kasılabilmesi için belirli bir uyarı şiddetine ulaşılması gerekir.' },
        { text: 'Kasılma tepkisini başlatabilen en düşük uyarı şiddetine eşik şiddeti denir.' },
        { text: 'Eşik değerinin altındaki uyarılar kas telinde kasılma oluşturmaz.' },
        { text: 'Eşik şiddetine ulaşıldığında ise kas teli kasılma tepkisi verir.' },
      ],
    }),

    // SAHNE 11
    makeScene({
      id: 'dhs-scene-11-ya-hep-ya-hic',
      order: 11,
      title: 'Ya Hep Ya Hiç Prensibi',
      subtitle: 'Tek bir kas telinin uyarılara yanıtı',
      learningObjective: 'Tek bir kas telinin eşik ve üzerindeki uyarılara verdiği yanıtı açıklamak.',
      curriculumOutcome: 'BİY.11.1.10',
      phase: 'kavram-ogretimi',
      transition: 'slide-left',
      accentColor: '#7C3AED',
      visualDescription:
        'Eşik altı, eşik ve eşik üstü üç uyaranın aynı grafikte karşılaştırılması ve tek kas telinin aynı büyüklükte tam yanıt vermesi.',
      visualElements: [
        { id: 'all-or-none-chart', label: 'Ya hep ya hiç grafiği', role: 'visualization' },
        { id: 'single-fiber', label: 'Tek kas teli kasılması', role: 'diagram' },
      ],
      animations: [
        { id: 'a11-1', target: 'all-or-none-chart', type: 'draw', startRatio: 0, endRatio: 0.35, description: 'Eşik altı sıfır yanıt gösterilir.' },
        { id: 'a11-2', target: 'all-or-none-chart', type: 'draw', startRatio: 0.35, endRatio: 0.65, description: 'Eşik değerinde tam yanıt oluşur.' },
        { id: 'a11-3', target: 'all-or-none-chart', type: 'compare', startRatio: 0.65, endRatio: 1, description: 'Eşik üstünde aynı yükseklikte yanıt vurgulanır.' },
      ],
      onScreenTexts: ['Ya hep ya hiç', 'Eşik altı: Yanıt yok', 'Eşik ve üzeri: Tam yanıt'],
      narrationSegments: [
        { text: 'Tek bir kas teli, eşik şiddetinin altındaki uyarılara tepki vermez.' },
        { text: 'Eşik değerine ulaşıldığında ise kendi koşullarında tam kasılma yanıtı oluşturur.' },
        { text: 'Uyarı şiddeti eşik değerinin üzerine çıkarıldığında da tek bir kas telinin yanıtı daha fazla büyümez.' },
        { text: 'Bu duruma ya hep ya hiç prensibi denir.' },
      ],
    }),

    // SAHNE 12
    makeScene({
      id: 'dhs-scene-12-noromuskuler-kavsak',
      order: 12,
      title: 'Motor Nöron ile Kas Hücresi Arasındaki Bağlantı',
      subtitle: 'Nöromüsküler kavşak anatomisi',
      learningObjective: 'Sinir-kas kavşağını tanıtmak.',
      curriculumOutcome: 'BİY.11.1.10',
      phase: 'kavram-ogretimi',
      transition: 'zoom-through',
      accentColor: '#0D9488',
      visualDescription:
        'Motor nöronun akson ucuna mikroskobik yakınlaşma; akson ucu, sinaptik aralık ve kas hücresi zarının gerçek Wikimedia görseliyle gösterimi.',
      visualElements: [
        { id: 'nmj-image', label: 'Nöromüsküler kavşak görseli', role: 'hero' },
        { id: 'nmj-labels', label: 'Akson ucu, sinaptik aralık, kas zarı', role: 'annotation' },
      ],
      animations: [
        { id: 'a12-1', target: 'nmj-image', type: 'camera-zoom', startRatio: 0, endRatio: 0.45, description: 'Akson ucuna yaklaşılır.' },
        { id: 'a12-2', target: 'nmj-labels', type: 'reveal', startRatio: 0.45, endRatio: 1, description: 'Kavşak yapıları sırayla vurgulanır.' },
      ],
      onScreenTexts: ['Nöromüsküler kavşak', 'Sinir-kas bağlantısı'],
      narrationSegments: [
        { text: 'İskelet kaslarının kasılabilmesi için motor nöronlardan gelen uyarıların kas hücresine ulaşması gerekir.' },
        { text: 'Motor nöronun akson ucu ile kas hücresi zarı arasında nöromüsküler kavşak adı verilen özel bir bağlantı bulunur.' },
        { text: 'Bu bölgede sinirsel iletişim elektriksel ve kimyasal süreçlerin birlikte çalışmasıyla gerçekleşir.' },
      ],
    }),

    // SAHNE 13
    makeScene({
      id: 'dhs-scene-13-asetilkolin-uyarim',
      order: 13,
      title: 'Asetilkolin ile Kasın Uyarılması',
      subtitle: 'Sinir-kas iletişiminin kimyasal aşaması',
      learningObjective: 'Sinir-kas iletişiminin kimyasal aşamasını açıklamak.',
      curriculumOutcome: 'BİY.11.1.10',
      phase: 'sistem-mantigi',
      transition: 'slide-left',
      accentColor: '#059669',
      visualDescription:
        'Akson ucuna ulaşan sinyal, asetilkolin keseciklerinin zarla birleşmesi, sinaptik aralığa salınım, reseptörlere bağlanma ve kas zarında elektriksel uyarı başlangıcı.',
      visualElements: [
        { id: 'ach-synapse', label: 'Sinaptik iletim animasyonu', role: 'hero' },
      ],
      animations: [
        { id: 'a13-1', target: 'ach-synapse', type: 'travel', startRatio: 0, endRatio: 0.25, description: 'Sinyal akson ucuna ulaşır.' },
        { id: 'a13-2', target: 'ach-synapse', type: 'move', startRatio: 0.25, endRatio: 0.55, description: 'Asetilkolin sinaptik aralığa salınır.' },
        { id: 'a13-3', target: 'ach-synapse', type: 'highlight', startRatio: 0.55, endRatio: 0.8, description: 'Reseptörlere bağlanır.' },
        { id: 'a13-4', target: 'ach-synapse', type: 'pulse', startRatio: 0.8, endRatio: 1, description: 'Kas zarında elektriksel uyarı başlar.' },
      ],
      onScreenTexts: ['Asetilkolin', 'Kimyasal haberci', 'Kas hücresinin uyarılması'],
      narrationSegments: [
        { text: 'Sinirsel uyarı motor nöronun akson ucuna ulaştığında kimyasal iletişim başlar.' },
        { text: 'Akson ucundan asetilkolin adı verilen kimyasal haberci salınır.' },
        { text: 'Asetilkolin sinaptik aralığı geçerek kas hücresinin zarındaki reseptörlere bağlanır.' },
        { text: 'Böylece kas hücresi zarında elektriksel uyarı başlatılır ve kasılma sürecine giden mekanizma harekete geçer.' },
      ],
    }),

    // SAHNE 14
    makeScene({
      id: 'dhs-scene-14-botoks-etkisi',
      order: 14,
      title: 'Botoks Kasılmayı Nasıl Engeller?',
      subtitle: 'Normal iletim ve botoks etkisinin karşılaştırılması',
      learningObjective: 'Botoksun sinir-kas iletişimi üzerindeki etkisini açıklamak.',
      curriculumOutcome: 'BİY.11.1.10',
      phase: 'karsilastirma',
      transition: 'slide-left',
      accentColor: '#E11D48',
      visualDescription:
        'Sol tarafta normal asetilkolin salınımı ve kasılma, sağ tarafta botoks etkisinde asetilkolin salınımının engellenmesi ve kasın gevşek kalması.',
      visualElements: [
        { id: 'normal-nmj', label: 'Normal sinir-kas iletişimi', role: 'comparison' },
        { id: 'botox-nmj', label: 'Botoks etkisinde engelleme', role: 'comparison' },
      ],
      animations: [
        { id: 'a14-1', target: 'normal-nmj', type: 'reveal', startRatio: 0, endRatio: 0.4, description: 'Normal iletişim gösterilir.' },
        { id: 'a14-2', target: 'botox-nmj', type: 'transform', startRatio: 0.4, endRatio: 1, description: 'Botoks etkisinde salınımın engellenmesi gösterilir.' },
      ],
      onScreenTexts: ['Normal: Asetilkolin salınır', 'Botoks: Asetilkolin salınımı engellenir'],
      narrationSegments: [
        { text: 'Botoks uygulamasının temel etkilerinden biri, motor nöronun akson ucundan asetilkolin salınmasını engellemektir.' },
        { text: 'Normal koşullarda asetilkolin kas hücresini uyarır ve kasılma sürecini başlatır.' },
        { text: 'Botoks etkisinde bu kimyasal iletişim engellendiği için kas hücresi yeterince uyarılamaz.' },
        { text: 'Sonuç olarak ilgili kasın kasılma tepkisi azalır veya geçici olarak ortadan kalkar.' },
      ],
    }),

    // SAHNE 15
    makeScene({
      id: 'dhs-scene-15-egzersiz-sonrasi-kaslar',
      order: 15,
      title: 'Yoğun Egzersiz Sonrası Kaslarda Neler Olur?',
      subtitle: 'Kas ağrısının nedeni gerçekten laktat mı?',
      learningObjective: 'Egzersiz sonrası kas ağrısının nedenini sorgulatmak.',
      curriculumOutcome: 'BİY.11.1.10',
      phase: 'merak-uyandirma',
      transition: 'zoom-through',
      accentColor: '#D97706',
      visualDescription:
        'Yoğun antrenman sonrası kas bölgesinden mikroskobik kas lifi dokusuna yakınlaşma ve laktat sorusunun belirmesi.',
      visualElements: [
        { id: 'muscle-zoom', label: 'Kas dokusu mikroskobik yakınlaşma', role: 'hero' },
      ],
      animations: [
        { id: 'a15-1', target: 'muscle-zoom', type: 'camera-zoom', startRatio: 0, endRatio: 0.65, description: 'Kas dokusu mikroskobik düzeye büyütülür.' },
        { id: 'a15-2', target: 'muscle-zoom', type: 'highlight', startRatio: 0.65, endRatio: 1, description: 'Laktat sorusu vurgulanır.' },
      ],
      onScreenTexts: ['Kas ağrısının nedeni laktat mı?'],
      narrationSegments: [
        { text: 'Yoğun bir egzersizden sonra kaslarında ağrı hissettiğini düşün.' },
        { text: 'Özellikle ertesi gün hareket ederken bu ağrı daha belirgin olabilir.' },
        { text: 'Peki bu ağrının nedeni kaslarında biriken laktat mıdır?' },
        { text: 'Yoksa kas dokusunda başka değişiklikler mi gerçekleşir?' },
        { text: 'Bu sorunun yanıtını anlamak için kas liflerinin mikroskobik yapısına bakmamız gerekiyor.' },
      ],
    }),

    // SAHNE 16
    makeScene({
      id: 'dhs-scene-16-kas-mikro-hasari',
      order: 16,
      title: 'Kas Mikro Hasarı ve Ağrı',
      subtitle: 'Mikroskobik yapısal zedelenme ve onarım',
      learningObjective: 'Kas mikro hasarını açıklamak.',
      curriculumOutcome: 'BİY.11.1.10',
      phase: 'kavram-ogretimi',
      transition: 'slide-left',
      accentColor: '#E11D48',
      visualDescription:
        'Sağlıklı kas lifinin mikroskobik görüntüsü ile yoğun egzersiz sonrası sarkomerlerde oluşan mikroskobik yapısal zedelenme ve onarım sürecinin karşılaştırılması.',
      visualElements: [
        { id: 'normal-fiber', label: 'Sağlıklı kas lifi', role: 'hero' },
        { id: 'micro-damage', label: 'Mikro hasar ve onarım', role: 'diagram' },
      ],
      animations: [
        { id: 'a16-1', target: 'normal-fiber', type: 'reveal', startRatio: 0, endRatio: 0.35, description: 'Normal kas lifleri gösterilir.' },
        { id: 'a16-2', target: 'micro-damage', type: 'camera-zoom', startRatio: 0.35, endRatio: 0.65, description: 'Hasarlı bölgeler vurgulanır.' },
        { id: 'a16-3', target: 'micro-damage', type: 'transform', startRatio: 0.65, endRatio: 1, description: 'Onarım ve yenilenme süreci gösterilir.' },
      ],
      onScreenTexts: ['Kas mikro hasarı', 'Mikroskobik yapısal zedelenme'],
      narrationSegments: [
        { text: 'Yoğun kasılmalar sırasında bazı kas liflerinde mikroskobik düzeyde yapısal hasarlar meydana gelebilir.' },
        { text: 'Bu duruma kas mikro hasarı denir.' },
        { text: 'Hasar sonrasında dokuda onarım ve yenilenme süreçleri başlar.' },
        { text: 'Bu süreçte oluşan hassasiyet ve dokudaki değişiklikler, egzersizden sonra hissedilen kas ağrısıyla ilişkilidir.' },
      ],
    }),

    // SAHNE 17
    makeScene({
      id: 'dhs-scene-17-laktat-yanilgisi',
      order: 17,
      title: 'Laktat Birikimi Yanılgısı',
      subtitle: 'Yanılgı ve güncel bilimsel açıklama',
      learningObjective: 'Egzersiz sonrası ağrının laktat birikiminden kaynaklandığı yanılgısını düzeltmek.',
      curriculumOutcome: 'BİY.11.1.10',
      phase: 'yanilgi-giderme',
      transition: 'slide-left',
      accentColor: '#059669',
      visualDescription:
        'Laktatın egzersiz sonrası kısa sürede normale dönmesini ve kas liflerindeki mikro hasar onarımının daha uzun sürmesini gösteren zaman çizelgesi karşılaştırması.',
      visualElements: [
        { id: 'lactate-myth', label: 'Yanılgı: Laktat birikimi', role: 'comparison' },
        { id: 'microdamage-fact', label: 'Bilimsel açıklama: Kas mikro hasarı', role: 'comparison' },
      ],
      animations: [
        { id: 'a17-1', target: 'lactate-myth', type: 'reveal', startRatio: 0, endRatio: 0.35, description: 'Laktat yanılgısı gösterilir ve geri plana alınır.' },
        { id: 'a17-2', target: 'microdamage-fact', type: 'draw', startRatio: 0.35, endRatio: 1, description: 'Laktat düşüşü ve onarım zaman çizelgesi çizilir.' },
      ],
      onScreenTexts: ['Yanılgı: Laktat birikimi', 'Bilimsel açıklama: Kas mikro hasarı'],
      narrationSegments: [
        { text: 'Kas ağrılarının uzun süre laktik asit veya laktat birikiminden kaynaklandığı düşünülmüştür.' },
        { text: 'Ancak bu açıklama doğru değildir.' },
        { text: 'Egzersiz sonrasında laktat düzeyi görece kısa sürede normale döner.' },
        { text: 'Kas liflerinde oluşan mikroskobik yapısal hasarların onarılması ise daha uzun sürebilir.' },
        { text: 'Bu nedenle egzersiz sonrası ağrıyı açıklarken temel olarak kas dokusundaki mikro hasarları dikkate almalıyız.' },
      ],
    }),

    // SAHNE 18
    makeScene({
      id: 'dhs-scene-18-bilgileri-birlestirelim',
      order: 18,
      title: 'Bilgileri Birleştirelim: Hareketten Kas Fizyolojisine',
      subtitle: 'Somatik komuttan mikroskobik kas fizyolojisine sentez',
      learningObjective: 'Konunun ana kavramlarını bir bütün hâlinde sentezlemek.',
      curriculumOutcome: 'BİY.11.1.9',
      phase: 'butuncul-ozet',
      transition: 'slide-left',
      accentColor: '#0D9488',
      visualDescription:
        'Somatik sinir komutu, motor nöron uyarısı, kas kasılması, kaldıraç hareketi, eşik şiddeti grafiği ve mikro hasar aşamalarının sıralı sentez geçişleri.',
      visualElements: [
        { id: 'synthesis-flow', label: 'Bütüncül hareket sentezi', role: 'process' },
      ],
      animations: [
        { id: 'a18-1', target: 'synthesis-flow', type: 'travel', startRatio: 0, endRatio: 0.55, description: 'Sinirsel komut ve kaldıraç mekanizması akar.' },
        { id: 'a18-2', target: 'synthesis-flow', type: 'draw', startRatio: 0.55, endRatio: 0.8, description: 'Eşik şiddeti grafiği görünür.' },
        { id: 'a18-3', target: 'synthesis-flow', type: 'reveal', startRatio: 0.8, endRatio: 1, description: 'Mikro hasar görünür.' },
      ],
      onScreenTexts: [
        'Sinirsel komut',
        'Kasılma',
        'Kaldıraç mekanizması',
        'Eşik şiddeti',
        'Mikro hasar',
      ],
      narrationSegments: [
        { text: 'Şimdi öğrendiklerimizi birleştirelim.' },
        { text: 'İstemli hareketlerde somatik sinir sistemi kaslara komut gönderir.' },
        { text: 'Motor nöronlar bu uyarıları kaslara iletir.' },
        { text: 'Kaslar kuvvet üretir, kemikler kaldıraç kolu gibi hareket eder ve eklemler hareketin yönünü belirler.' },
        { text: 'Kas tellerinin kasılabilmesi için eşik şiddetine ulaşılması gerekir.' },
        { text: 'Tek bir kas teli eşik değerinin altında yanıt vermez, eşik ve üzerindeki uyarılarda tam yanıt oluşturur.' },
        { text: 'Yoğun egzersiz sonrasında ise kas liflerinde mikro hasarlar meydana gelebilir.' },
      ],
    }),

    // SAHNE 19
    makeScene({
      id: 'dhs-scene-19-kontrol-sorusu-1',
      order: 19,
      title: 'Kontrol Sorusu 1: Kapı ve Kol Mekanizması',
      subtitle: 'Kaldıraç eşleştirmesini uygula',
      learningObjective: 'Öğrencinin kaldıraç sistemi bilgisini uygulaması.',
      curriculumOutcome: 'BİY.11.1.9',
      phase: 'degerlendirme',
      transition: 'fade',
      accentColor: '#0284C7',
      visualDescription:
        'Kapı menteşesi, kapı kanadı ve itme kuvveti görseli ile 4 şıklı kontrol sorusu; 4 saniye düşünme süresinin ardından B seçeneğinin çözümlü açıklanması.',
      visualElements: [
        { id: 'door-question', label: 'Kapı mekanizması sorusu', role: 'hero' },
        { id: 'options-list', label: 'Seçenekler A-D', role: 'concept' },
      ],
      animations: [
        { id: 'a19-1', target: 'door-question', type: 'reveal', startRatio: 0, endRatio: 0.45, description: 'Soru ve seçenekler sunulur.' },
        { id: 'a19-2', target: 'options-list', type: 'highlight', startRatio: 0.65, endRatio: 1, description: 'Düşünme süresi sonrası B seçeneği açıklanır.' },
      ],
      onScreenTexts: ['Soru 1', 'Doğru cevap: B'],
      narrationSegments: [
        {
          text: 'Bir kapının menteşesi, kapı kanadı ve kapıyı iten kuvvet düşünüldüğünde bunların insan kolundaki karşılıkları hangisidir?',
        },
        { text: 'A) Kas, Kemik, Eklem.' },
        { text: 'B) Eklem, Kemik, Kas.' },
        { text: 'C) Kemik, Kas, Eklem.' },
        { text: 'D) Eklem, Kas, Kemik.', pauseAfterSec: 4 },
        { text: 'Önce menteşeyi düşünelim.' },
        { text: 'Menteşe kapının dönme noktasını oluşturur.' },
        { text: 'İnsan vücudunda bu görevi eklem üstlenir.' },
        { text: 'Kapı kanadı hareket eden sert yapıdır ve kemiğe benzetilir.' },
        { text: 'Kapıyı iten kuvvet ise kasların uyguladığı kuvvete karşılık gelir.' },
        { text: 'Bu nedenle doğru cevap B seçeneğidir.' },
      ],
    }),

    // SAHNE 20
    makeScene({
      id: 'dhs-scene-20-kontrol-sorusu-2',
      order: 20,
      title: 'Kontrol Sorusu 2: Ya Hep Ya Hiç Prensibi',
      subtitle: 'Eşik şiddeti ve kas teli yanıtı',
      learningObjective: 'Eşik şiddeti ve ya hep ya hiç prensibini değerlendirmek.',
      curriculumOutcome: 'BİY.11.1.10',
      phase: 'degerlendirme',
      transition: 'fade',
      accentColor: '#7C3AED',
      visualDescription:
        'Kas telinin uyarılma grafiği üzerinde eşik altı, eşik ve eşik üstü uyaranların gösterilmesi ve 4 saniye düşünme süresinin ardından B seçeneğinin vurgulanması.',
      visualElements: [
        { id: 'threshold-quiz', label: 'Kas teli uyarılma grafiği', role: 'visualization' },
      ],
      animations: [
        { id: 'a20-1', target: 'threshold-quiz', type: 'draw', startRatio: 0, endRatio: 0.45, description: 'Soru ve grafik adımları gösterilir.' },
        { id: 'a20-2', target: 'threshold-quiz', type: 'highlight', startRatio: 0.65, endRatio: 1, description: 'Doğru cevap B vurgulanır.' },
      ],
      onScreenTexts: ['Soru 2', 'Doğru cevap: B'],
      narrationSegments: [
        {
          text: 'Tek bir kas teline eşik şiddetinin altında ve üzerinde uyaran verildiğinde hangi durum gerçekleşir?',
        },
        { text: 'A) Her uyarıda giderek daha güçlü kasılır.' },
        { text: 'B) Eşik altındaki uyarılarda yanıt vermez, eşik ve üzerinde tam yanıt oluşturur.' },
        { text: 'C) Eşik üzerindeki uyarılarda yanıt vermez.' },
        { text: 'D) Bütün uyarılarda aynı şiddette yanıt verir.', pauseAfterSec: 4 },
        { text: 'Önce eşik altındaki uyarıyı değerlendirelim.' },
        { text: 'Bu durumda kas teli kasılma yanıtı oluşturmaz.' },
        { text: 'Şimdi eşik değerine ulaştığımızı düşünelim.' },
        { text: 'Kas teli tam yanıt verir.' },
        { text: 'Uyaranı daha da artırdığımızda ise tek kas telinin yanıtı daha fazla büyümez.' },
        { text: 'Bu nedenle doğru cevap B seçeneğidir.' },
      ],
    }),

    // SAHNE 21
    makeScene({
      id: 'dhs-scene-21-kapanis-robot-tasarimi',
      order: 21,
      title: 'Kapanış: Bir Robot Tasarlasaydın?',
      subtitle: 'Biyolojiden teknolojiye tasarım düşüncesi',
      learningObjective: 'Öğrencinin öğrendiği biyolojik ve mekanik prensipleri yeni bir probleme aktarması.',
      curriculumOutcome: 'BİY.11.1.9',
      phase: 'kapanis',
      transition: 'crossfade',
      accentColor: '#0D9488',
      visualDescription:
        'İnsan kolunun anatomik yapısından mekanik robot koluna geçiş; bağlantılar, dönme noktaları ve motorların karşılaştırılması ve iki düşünme sorusunun sırayla açılması.',
      visualElements: [
        { id: 'robot-arm', label: 'Robot kolu şeması', role: 'hero' },
        { id: 'human-arm', label: 'İnsan kolu anatomisi', role: 'comparison' },
      ],
      animations: [
        { id: 'a21-1', target: 'human-arm', type: 'reveal', startRatio: 0, endRatio: 0.35, description: 'İnsan kolundaki yapılar vurgulanır.' },
        { id: 'a21-2', target: 'robot-arm', type: 'transform', startRatio: 0.35, endRatio: 0.75, description: 'Robot kolu ve alternatif mekanizma gösterilir.' },
        { id: 'a21-3', target: 'robot-arm', type: 'highlight', startRatio: 0.75, endRatio: 1, description: 'İki tasarım sorusu sırayla açılır.' },
      ],
      onScreenTexts: ['Biyolojiden teknolojiye', 'Sen nasıl bir robot tasarlardın?'],
      narrationSegments: [
        { text: 'Şimdi öğrendiklerini yeni bir tasarım probleminde kullanmanı istiyorum.' },
        { text: 'Bir robot kolu tasarladığını düşün.' },
        { text: 'İnsan kolundaki kemik, eklem ve kas ilişkisini birebir taklit etmek mi daha avantajlı olurdu?' },
        { text: 'Yoksa robotun görevine göre farklı mekanik yapılar kullanmak mı daha doğru olurdu?' },
        { text: 'İnsan vücudunun biyolojik kaldıraç sistemini, kasların kuvvet üretimini ve hareketin sinirsel kontrolünü düşünerek kendi tasarımını değerlendir.' },
      ],
    }),
  ],
};
