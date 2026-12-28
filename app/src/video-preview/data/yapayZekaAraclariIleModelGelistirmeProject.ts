import type { PreviewLessonProject } from '../types';

export const yapayZekaAraclariIleModelGelistirmeProject: PreviewLessonProject = {
  id: 'preview-yapay-zeka-araclari-ile-model-gelistirme',
  slug: 'yapay-zeka-araclari-ile-model-gelistirme',
  gradeLabel: '6. Sınıf',
  subjectLabel: 'Bilişim Teknolojileri ve Yazılım',
  unitLabel: 'Yapay Zekâ',
  topicTitle: 'Yapay Zekâ Araçları ile Model Geliştirme',
  sourceRoute:
    'https://www.derstakip.net/6-sinif/bilisim-teknolojileri-ve-yazilim/yapay-zeka/yapay-zeka-araclari-ile-model-gelistirme',
  outcomes: [
    'BTY.6.5.3 — Yapay zekâ araç ve teknolojileri ile model geliştirebilme.',
  ],
  chapters: [
    {
      id: 'bolum-1-problem-ve-model',
      title: '1. Problem ve Yapay Zekâ Modeli',
      subtitle: 'Gerçek hayat problemi, model tanımı ve girdi-işlem-çıktı',
      sceneIds: [
        'problem-opening',
        'video-title',
        'ai-model-definition',
        'model-specific-purpose',
        'input-process-output',
        'problem-definition',
        'problem-examples',
        'school-thinking',
      ],
    },
    {
      id: 'bolum-2-model-egitimi',
      title: '2. Model Oluşturma ve Eğitim',
      subtitle: 'Veri toplama, çeşitlilik, denge, etiketleme, eğitim, test ve iyileştirme',
      sceneIds: [
        'development-overview',
        'data-collection',
        'data-diversity',
        'balanced-dataset',
        'data-labeling',
        'incorrect-label',
        'model-training',
        'model-testing',
        'training-test-comparison',
        'data-noise',
        'accuracy-calculation',
        'model-improvement',
      ],
    },
    {
      id: 'bolum-3-uygulama-ve-robotik',
      title: '3. Uygulama ve Robotik Entegrasyon',
      subtitle: 'Çevrim içi araçlar, kart simülasyonu, servo motor ve akıllı çöp kutusu',
      sceneIds: [
        'online-model-platform',
        'camera-model-test',
        'unplugged-simulation',
        'unplugged-noise-effect',
        'robotic-integration',
        'servo-motor',
        'smart-bin-system',
        'hardware-limitations',
      ],
    },
    {
      id: 'bolum-4-degerlendirme-ve-etik',
      title: '4. Değerlendirme ve Etik',
      subtitle: 'Toplumsal fayda, verimlilik, doğruluk, kişisel veri ve telif hakları',
      sceneIds: [
        'model-evaluation',
        'social-benefit',
        'efficiency-usability',
        'accuracy-sustainability',
        'personal-data-ethics',
        'copyright-ethics',
        'model-imperfection',
        'ethics-question',
      ],
    },
    {
      id: 'bolum-5-ozet-ve-sorular',
      title: '5. Özet ve Kontrol Soruları',
      subtitle: 'Bütüncül özet, 3 kontrol sorusu ve kapanış değerlendirmesi',
      sceneIds: [
        'lesson-summary',
        'quiz-question-1',
        'quiz-question-2',
        'quiz-question-3',
        'closing-reflection',
      ],
    },
  ],
  scenes: [
    // =========================================================================
    // BÖLÜM 1 – PROBLEM VE YAPAY ZEKÂ MODELİ
    // =========================================================================
    {
      id: 'problem-opening',
      order: 1,
      title: 'Bir çöp kutusu düşünebilir mi?',
      subtitle: 'Gerçek hayat problemini fark etmek',
      learningObjective: 'Gerçek hayat problemini fark etmek.',
      curriculumOutcome: 'BTY.6.5.3-a',
      phase: 'merak-uyandirma',
      durationSec: 13,
      transition: 'crossfade',
      badgeLabel: '01 • Problemle Başlangıç',
      accentColor: '#0284C7',
      backgroundGradient: 'linear-gradient(135deg, #F4F6FA 0%, #EDF1F7 60%, #E5ECF6 100%)',
      visualDescription:
        'Gerçekçi geri dönüşüm kutuları ve plastik şişe görünür; kamera şişeye yaklaşır ve dijital tarama çerçevesi açılır.',
      visualElements: [
        { id: 'recycling-bins', label: 'Geri dönüşüm kutuları', role: 'hero' },
        { id: 'pet-bottle', label: 'Plastik PET şişe', role: 'hero' },
        { id: 'scan-frame', label: 'Dijital analiz çerçevesi', role: 'overlay' },
      ],
      animations: [
        { id: 'a1', target: 'pet-bottle', type: 'camera-zoom', startRatio: 0.15, endRatio: 0.65, description: 'Kamera plastik şişeye yaklaşır.' },
        { id: 'a2', target: 'scan-frame', type: 'scan', startRatio: 0.45, endRatio: 0.95, description: 'Dijital tarama çerçevesi açılır.' },
      ],
      onScreenTexts: ['Bir problemimiz var!', 'Atığı doğru tanıyabilir miyiz?'],
      narrationScript:
        'Bir çöp kutusu, önüne gelen atığın plastik mi, cam mı, yoksa kâğıt mı olduğunu kendi kendine anlayabilir mi? Şimdi böyle bir sistemin nasıl geliştirilebileceğini keşfedelim.',
      narrationSegments: [
        {
          text: 'Bir çöp kutusu, önüne gelen atığın plastik mi, cam mı, yoksa kâğıt mı olduğunu kendi kendine anlayabilir mi?',
        },
        {
          text: 'Şimdi böyle bir sistemin nasıl geliştirilebileceğini keşfedelim.',
        },
      ],
    },
    {
      id: 'video-title',
      order: 2,
      title: 'Yapay Zekâ Araçları ile Model Geliştirme',
      subtitle: 'Konunun ana fikrini tanıtmak',
      learningObjective: 'Konunun ana fikrini tanıtmak.',
      curriculumOutcome: 'BTY.6.5.3',
      phase: 'giris',
      durationSec: 12,
      transition: 'zoom-through',
      badgeLabel: '02 • Konu Başlığı',
      accentColor: '#0284C7',
      backgroundGradient: 'linear-gradient(135deg, #F4F6FA 0%, #EDF1F7 60%, #E5ECF6 100%)',
      visualDescription:
        'Şişenin dijital tarama görüntüsü merkeze yerleşir; çevresinde veri, eğitim, uygulama ve değerlendirme işaretleri sırayla oluşur.',
      visualElements: [
        { id: 'center-scan', label: 'Merkez tarama görüntüsü', role: 'hero' },
        { id: 'stage-nodes', label: '4 süreç işareti', role: 'diagram' },
      ],
      animations: [
        { id: 'a1', target: 'stage-nodes', type: 'reveal', startRatio: 0.1, endRatio: 0.85, description: '4 süreç adımı sırayla belirir.' },
      ],
      onScreenTexts: ['Yapay Zekâ Araçları ile Model Geliştirme'],
      narrationScript:
        'Bu derste bir yapay zekâ modelinin nasıl geliştirildiğini, eğitildiğini, uygulandığını ve değerlendirildiğini adım adım inceleyeceğiz.',
      narrationSegments: [
        {
          text: 'Bu derste bir yapay zekâ modelinin nasıl geliştirildiğini, eğitildiğini, uygulandığını ve değerlendirildiğini adım adım inceleyeceğiz.',
        },
      ],
    },
    {
      id: 'ai-model-definition',
      order: 3,
      title: 'Yapay Zekâ Modeli',
      subtitle: 'Yapay zekâ modelinin tanımını öğrenmek',
      learningObjective: 'Yapay zekâ modelinin tanımını öğrenmek.',
      curriculumOutcome: 'BTY.6.5.3',
      phase: 'kavram-ogretimi',
      durationSec: 18,
      transition: 'crossfade',
      badgeLabel: '03 • Temel Kavram',
      accentColor: '#0284C7',
      backgroundGradient: 'linear-gradient(135deg, #F4F6FA 0%, #EDF1F7 60%, #E5ECF6 100%)',
      visualDescription:
        'Farklı nesnelerin gerçek fotoğrafları analiz alanına doğru hareket eder ve sınıflandırılmış sonuçlar çıkar.',
      visualElements: [
        { id: 'object-photos', label: 'Nesne fotoğrafları', role: 'input' },
        { id: 'model-core', label: 'Yapay Zekâ Modeli', role: 'hero' },
        { id: 'classified-output', label: 'Sınıflandırılmış sonuçlar', role: 'output' },
      ],
      animations: [
        { id: 'a1', target: 'object-photos', type: 'travel', startRatio: 0.25, endRatio: 0.7, description: 'Nesne fotoğrafları analiz alanına akar.' },
      ],
      onScreenTexts: ['Verilerle öğrenen mantıksal yapı'],
      narrationScript:
        'Bilgisayarlar insan gibi kendiliğinden düşünemez. Ancak çok sayıda örneği inceleyerek nesneleri ayırt etmeyi öğrenebilir. Nesneleri tanımasını, verileri sınıflandırmasını ve karar üretmesini sağlayan eğitilmiş mantıksal yapıya yapay zekâ modeli denir.',
      narrationSegments: [
        { text: 'Bilgisayarlar insan gibi kendiliğinden düşünemez.' },
        { text: 'Ancak çok sayıda örneği inceleyerek nesneleri ayırt etmeyi öğrenebilir.' },
        {
          text: 'Nesneleri tanımasını, verileri sınıflandırmasını ve karar üretmesini sağlayan eğitilmiş mantıksal yapıya yapay zekâ modeli denir.',
        },
      ],
    },
    {
      id: 'model-specific-purpose',
      order: 4,
      title: 'Modelin Sınırları',
      subtitle: 'Modellerin belirli bir probleme yönelik geliştirildiğini anlamak',
      learningObjective: 'Modellerin belirli bir probleme yönelik geliştirildiğini anlamak.',
      curriculumOutcome: 'BTY.6.5.3-a',
      phase: 'kavram-ayrimi',
      durationSec: 17,
      transition: 'slide-left',
      badgeLabel: '04 • Önemli Ayrıntı',
      accentColor: '#0284C7',
      backgroundGradient: 'linear-gradient(135deg, #F4F6FA 0%, #EDF1F7 60%, #E5ECF6 100%)',
      visualDescription:
        'Plastik, cam ve kâğıt fotoğrafları analiz alanına girer; müzik notası ise modelin görev alanı dışında kalır.',
      visualElements: [
        { id: 'waste-photos', label: 'Atık fotoğrafları', role: 'input' },
        { id: 'music-note', label: 'Görev dışı örnek', role: 'warning' },
      ],
      animations: [
        { id: 'a1', target: 'music-note', type: 'compare', startRatio: 0.55, endRatio: 0.95, description: 'Müzik notası görev dışı işaretlenir.' },
      ],
      onScreenTexts: ['Her modelin belirli bir amacı vardır.'],
      narrationScript:
        'Önemli bir ayrıntı var. Yapay zekâ modeli her şeyi bilen genel bir zekâ değildir. Yalnızca geliştirilirken hedeflenen probleme yönelik öğrenir. Atıkları tanımak için eğitilen bir modelin müzik bestelemesini bekleyemeyiz.',
      narrationSegments: [
        { text: 'Önemli bir ayrıntı var. Yapay zekâ modeli her şeyi bilen genel bir zekâ değildir.' },
        { text: 'Yalnızca geliştirilirken hedeflenen probleme yönelik öğrenir.' },
        { text: 'Atıkları tanımak için eğitilen bir modelin müzik bestelemesini bekleyemeyiz.' },
      ],
    },
    {
      id: 'input-process-output',
      order: 5,
      title: 'Model Nasıl Çalışır?',
      subtitle: 'Modelin çalışma mantığını öğrenmek',
      learningObjective: 'Modelin çalışma mantığını öğrenmek.',
      curriculumOutcome: 'BTY.6.5.3-b',
      phase: 'sistem-mantigi',
      durationSec: 21,
      transition: 'crossfade',
      badgeLabel: '05 • Çalışma Mantığı',
      accentColor: '#0284C7',
      backgroundGradient: 'linear-gradient(135deg, #F4F6FA 0%, #EDF1F7 60%, #E5ECF6 100%)',
      visualDescription:
        'Tek bir yatay akış: Girdi (plastik şişe fotoğrafı) → İşlem (yapay zekâ analiz alanı) → Çıktı (Plastik atık sınıflandırması).',
      visualElements: [
        { id: 'input-node', label: 'Girdi', role: 'input' },
        { id: 'process-node', label: 'İşlem', role: 'process' },
        { id: 'output-node', label: 'Çıktı', role: 'output' },
      ],
      animations: [
        { id: 'a1', target: 'input-node', type: 'travel', startRatio: 0.1, endRatio: 0.9, description: 'Veri akışı soldan sağa ilerler.' },
      ],
      onScreenTexts: ['Girdi → İşlem → Çıktı'],
      narrationScript:
        'Bir yapay zekâ modeli üç temel basamakla çalışır. İlk olarak girdi alınır. Bu bir fotoğraf, ses, metin veya sensör bilgisi olabilir. Ardından model, gelen bilgiyi daha önce öğrendiği örüntülerle karşılaştırır. Buna işlem aşaması denir. Son olarak bir karar, tahmin veya fiziksel tepki üretir. Bu da çıktıdır.',
      narrationSegments: [
        { text: 'Bir yapay zekâ modeli üç temel basamakla çalışır.' },
        { text: 'İlk olarak girdi alınır. Bu bir fotoğraf, ses, metin veya sensör bilgisi olabilir.' },
        { text: 'Ardından model, gelen bilgiyi daha önce öğrendiği örüntülerle karşılaştırır. Buna işlem aşaması denir.' },
        { text: 'Son olarak bir karar, tahmin veya fiziksel tepki üretir. Bu da çıktıdır.' },
      ],
    },
    {
      id: 'problem-definition',
      order: 6,
      title: 'Önce Problemi Belirle',
      subtitle: 'Model geliştirmede problem belirlemenin önemini kavramak',
      learningObjective: 'Model geliştirmede problem belirlemenin önemini kavramak.',
      curriculumOutcome: 'BTY.6.5.3-a',
      phase: 'konu-anlatimi',
      durationSec: 17,
      transition: 'slide-left',
      badgeLabel: '06 • Problem Belirleme',
      accentColor: '#0284C7',
      backgroundGradient: 'linear-gradient(135deg, #F4F6FA 0%, #EDF1F7 60%, #E5ECF6 100%)',
      visualDescription:
        'Okul koridorundaki geri dönüşüm kutularında yanlış bırakılan atıklar belirginleşir ve doğru ayrıştırma hedefi ortaya çıkar.',
      visualElements: [
        { id: 'school-bins', label: 'Okul geri dönüşüm kutuları', role: 'hero' },
        { id: 'problem-highlight', label: 'Yanlış ayrıştırma vurgusu', role: 'warning' },
      ],
      animations: [
        { id: 'a1', target: 'problem-highlight', type: 'highlight', startRatio: 0.4, endRatio: 0.9, description: 'Yanlış kutuya atılan atık vurgulanır.' },
      ],
      onScreenTexts: ['Problem: Atıkların yanlış ayrıştırılması'],
      narrationScript:
        'Model geliştirmeye başlamadan önce hangi problemi çözmek istediğimizi belirlemeliyiz. Problem açık, anlaşılır ve tek bir hedefe yönelik olmalıdır. Örneğin okulda çöplerin yanlış kutulara atılması, yapay zekâ ile çözülebilecek bir problemdir.',
      narrationSegments: [
        { text: 'Model geliştirmeye başlamadan önce hangi problemi çözmek istediğimizi belirlemeliyiz.' },
        { text: 'Problem açık, anlaşılır ve tek bir hedefe yönelik olmalıdır.' },
        { text: 'Örneğin okulda çöplerin yanlış kutulara atılması, yapay zekâ ile çözülebilecek bir problemdir.' },
      ],
    },
    {
      id: 'problem-examples',
      order: 7,
      title: 'Yapay Zekâ Hangi Problemleri Çözebilir?',
      subtitle: 'Gerçek hayat problem örneklerini tanımak',
      learningObjective: 'Gerçek hayat problem örneklerini tanımak.',
      curriculumOutcome: 'BTY.6.5.3-a',
      phase: 'konu-anlatimi',
      durationSec: 19,
      transition: 'crossfade',
      badgeLabel: '07 • Gerçek Hayat Örnekleri',
      accentColor: '#0284C7',
      backgroundGradient: 'linear-gradient(135deg, #F4F6FA 0%, #EDF1F7 60%, #E5ECF6 100%)',
      visualDescription:
        'Beş gerçek hayat problemi sırayla odak olarak açılır: atık ayrıştırma, yüz ifadesinden duygu tahmini, sesli komut, trafik ve ilaç hatırlatma.',
      visualElements: [
        { id: 'example-focus', label: 'Sıralı problem odağı', role: 'hero' },
      ],
      animations: [
        { id: 'a1', target: 'example-focus', type: 'reveal', startRatio: 0.15, endRatio: 0.95, description: 'Her örnek kendi cümlesinde açılır.' },
      ],
      onScreenTexts: ['Bir model, belirli bir probleme çözüm üretir.'],
      narrationScript:
        'Yapay zekâ farklı problemler için geliştirilebilir. Örneğin plastik, cam ve kâğıt atıkları ayırabilir. Yüz ifadelerinden duygu tahmini yapabilir. Sesli komutları algılayarak bir cihazı çalıştırabilir. Trafik yoğunluğunu tahmin edebilir veya ilaç saatlerini hatırlatabilir.',
      narrationSegments: [
        { text: 'Yapay zekâ farklı problemler için geliştirilebilir.' },
        { text: 'Örneğin plastik, cam ve kâğıt atıkları ayırabilir.' },
        { text: 'Yüz ifadelerinden duygu tahmini yapabilir.' },
        { text: 'Sesli komutları algılayarak bir cihazı çalıştırabilir.' },
        { text: 'Trafik yoğunluğunu tahmin edebilir veya ilaç saatlerini hatırlatabilir.' },
      ],
    },
    {
      id: 'school-thinking',
      order: 8,
      title: 'Sen Olsan Ne Yapardın?',
      subtitle: 'Girdi ve çıktı kavramlarını günlük yaşamla ilişkilendirmek',
      learningObjective: 'Girdi ve çıktı kavramlarını günlük yaşamla ilişkilendirmek.',
      curriculumOutcome: 'BTY.6.5.3-a',
      phase: 'dusunme-ve-degerlendirme',
      durationSec: 23,
      transition: 'crossfade',
      badgeLabel: '08 • Düşünme Etkinliği',
      accentColor: '#D97706',
      backgroundGradient: 'linear-gradient(135deg, #F4F6FA 0%, #EDF1F7 60%, #E5ECF6 100%)',
      visualDescription:
        'Okul kantininde atık ayrıştırma sorusu ve 5 saniye düşünme süresi; ardından kamera girdisi ve plastik uyarısı çıktısı açılır.',
      visualElements: [
        { id: 'question-panel', label: 'Kantin problemi', role: 'hero' },
        { id: 'answer-io', label: 'Girdi ve çıktı örneği', role: 'output' },
      ],
      animations: [
        { id: 'a1', target: 'answer-io', type: 'reveal', startRatio: 0.62, endRatio: 0.92, description: 'Düşünme süresi sonrası örnek cevap açılır.' },
      ],
      onScreenTexts: ['Girdi ne olurdu?', 'Çıktı ne olurdu?'],
      narrationScript:
        'Şimdi sıra sende. Okul kantininde çöplerin yanlış kutulara atıldığını düşün. Bu sorunu çözmek için bir yapay zekâ modeli geliştirseydin, modelin girdisi ve çıktısı ne olurdu? Biraz düşün. Örneğin kameraya gösterilen atık fotoğrafı girdidir. Modelin fotoğrafı inceleyip ekranda plastik atık kutusuna atılması gerektiğini göstermesi ise çıktıdır.',
      narrationSegments: [
        {
          text: 'Şimdi sıra sende. Okul kantininde çöplerin yanlış kutulara atıldığını düşün. Bu sorunu çözmek için bir yapay zekâ modeli geliştirseydin, modelin girdisi ve çıktısı ne olurdu? Biraz düşün.',
          pauseAfterSec: 5,
        },
        {
          text: 'Örneğin kameraya gösterilen atık fotoğrafı girdidir. Modelin fotoğrafı inceleyip ekranda plastik atık kutusuna atılması gerektiğini göstermesi ise çıktıdır.',
        },
      ],
    },

    // =========================================================================
    // BÖLÜM 2 – MODEL OLUŞTURMA VE EĞİTİM
    // =========================================================================
    {
      id: 'development-overview',
      order: 9,
      title: 'Model Geliştirme Süreci',
      subtitle: 'Beş temel geliştirme aşamasını öğrenmek',
      learningObjective: 'Beş temel geliştirme aşamasını öğrenmek.',
      curriculumOutcome: 'BTY.6.5.3-b',
      phase: 'sistem-mantigi',
      durationSec: 18,
      transition: 'slide-left',
      badgeLabel: '09 • Geliştirme Döngüsü',
      accentColor: '#0284C7',
      backgroundGradient: 'linear-gradient(135deg, #F4F6FA 0%, #EDF1F7 60%, #E5ECF6 100%)',
      visualDescription:
        '5 aşamalı model geliştirme döngüsü ve son aşamadan ilk aşamaya dönen döngü oku.',
      visualElements: [
        { id: 'cycle-diagram', label: '5 aşamalı döngü', role: 'diagram' },
      ],
      animations: [
        { id: 'a1', target: 'cycle-diagram', type: 'draw', startRatio: 0.1, endRatio: 0.95, description: 'Aşamalar ve dönüş oku sırayla çizilir.' },
      ],
      onScreenTexts: ['Topla → Etiketle → Eğit → Test Et → İyileştir'],
      narrationScript:
        'Bir yapay zekâ modeli tek adımda oluşturulmaz. Beş temel aşamadan geçer. Önce veri toplanır. Sonra bu veriler etiketlenir. Ardından model eğitilir. Eğitimden sonra yeni verilerle test yapılır. Son olarak sonuçlar değerlendirilir ve gerekirse model iyileştirilir.',
      narrationSegments: [
        { text: 'Bir yapay zekâ modeli tek adımda oluşturulmaz. Beş temel aşamadan geçer.' },
        { text: 'Önce veri toplanır. Sonra bu veriler etiketlenir. Ardından model eğitilir.' },
        { text: 'Eğitimden sonra yeni verilerle test yapılır. Son olarak sonuçlar değerlendirilir ve gerekirse model iyileştirilir.' },
      ],
    },
    {
      id: 'data-collection',
      order: 10,
      title: 'İlk Adım: Veri Toplama',
      subtitle: 'Eğitim verisinin ne olduğunu anlamak',
      learningObjective: 'Eğitim verisinin ne olduğunu anlamak.',
      curriculumOutcome: 'BTY.6.5.3-b',
      phase: 'veri-duzenleme',
      durationSec: 17,
      transition: 'crossfade',
      badgeLabel: '10 • Veri Toplama',
      accentColor: '#0284C7',
      backgroundGradient: 'linear-gradient(135deg, #F4F6FA 0%, #EDF1F7 60%, #E5ECF6 100%)',
      visualDescription:
        'Plastik şişe, cam şişe, kâğıt ve organik atık fotoğrafları tek tek veri havuzunda toplanır.',
      visualElements: [
        { id: 'waste-pool', label: 'Veri havuzu', role: 'hero' },
      ],
      animations: [
        { id: 'a1', target: 'waste-pool', type: 'travel', startRatio: 0.15, endRatio: 0.9, description: 'Atık fotoğrafları veri havuzuna toplanır.' },
      ],
      onScreenTexts: ['Veri toplama = Örnekleri bir araya getirme'],
      narrationScript:
        'İlk aşamada modelin öğrenebilmesi için örnekler toplarız. Atıkları tanıyacak bir model için plastik şişe, cam şişe, kâğıt ve organik atık fotoğrafları kullanabiliriz. Bu örneklerin bir araya gelmesiyle veri seti oluşur.',
      narrationSegments: [
        { text: 'İlk aşamada modelin öğrenebilmesi için örnekler toplarız.' },
        { text: 'Atıkları tanıyacak bir model için plastik şişe, cam şişe, kâğıt ve organik atık fotoğrafları kullanabiliriz.' },
        { text: 'Bu örneklerin bir araya gelmesiyle veri seti oluşur.' },
      ],
    },
    {
      id: 'data-diversity',
      order: 11,
      title: 'Çeşitli Veriler Neden Önemlidir?',
      subtitle: 'Veri çeşitliliğini kavramak',
      learningObjective: 'Veri çeşitliliğini kavramak.',
      curriculumOutcome: 'BTY.6.5.3-b',
      phase: 'konu-anlatimi',
      durationSec: 17,
      transition: 'crossfade',
      badgeLabel: '11 • Veri Çeşitliliği',
      accentColor: '#0284C7',
      backgroundGradient: 'linear-gradient(135deg, #F4F6FA 0%, #EDF1F7 60%, #E5ECF6 100%)',
      visualDescription:
        'Plastik şişenin önden, yandan, farklı ışık ve farklı uzaklıktan görünümleri sırayla belirir.',
      visualElements: [
        { id: 'bottle-angles', label: 'Farklı açı ve ışık görünümleri', role: 'hero' },
      ],
      animations: [
        { id: 'a1', target: 'bottle-angles', type: 'transform', startRatio: 0.2, endRatio: 0.9, description: 'Aynı şişe farklı açı, ışık ve ölçekle gösterilir.' },
      ],
      onScreenTexts: ['Farklı açı + Işık + Boyut'],
      narrationScript:
        'İyi bir veri setinde aynı nesnenin farklı örnekleri bulunmalıdır. Örneğin plastik şişeyi yalnızca tek açıdan çekmek yeterli olmayabilir. Şişeyi farklı açılardan, farklı ışıklarda ve farklı boyutlarda göstermek modelin daha iyi öğrenmesine yardımcı olur.',
      narrationSegments: [
        { text: 'İyi bir veri setinde aynı nesnenin farklı örnekleri bulunmalıdır.' },
        { text: 'Örneğin plastik şişeyi yalnızca tek açıdan çekmek yeterli olmayabilir.' },
        { text: 'Şişeyi farklı açılardan, farklı ışıklarda ve farklı boyutlarda göstermek modelin daha iyi öğrenmesine yardımcı olur.' },
      ],
    },
    {
      id: 'balanced-dataset',
      order: 12,
      title: 'Veriler Dengeli Olmalı',
      subtitle: 'Veri dengesini anlamak',
      learningObjective: 'Veri dengesini anlamak.',
      curriculumOutcome: 'BTY.6.5.3-b',
      phase: 'karsilastirma',
      durationSec: 18,
      transition: 'slide-left',
      badgeLabel: '12 • Veri Dengesi',
      accentColor: '#0284C7',
      backgroundGradient: 'linear-gradient(135deg, #F4F6FA 0%, #EDF1F7 60%, #E5ECF6 100%)',
      visualDescription:
        'Önce dengesiz plastik ve cam dağılımı gösterilir, ardından yeni cam örnekleriyle sınıflar dengelenir.',
      visualElements: [
        { id: 'balance-chart', label: 'Veri dağılım grafiği', role: 'visualization' },
      ],
      animations: [
        { id: 'a1', target: 'balance-chart', type: 'transform', startRatio: 0.2, endRatio: 0.9, description: 'Cam sınıfı örnekleri artarak dengeye ulaşır.' },
      ],
      onScreenTexts: ['Çeşitlilik kadar denge de önemlidir.'],
      narrationScript:
        'Bir veri setinde sınıfların dengeli olması da önemlidir. Örneğin yüz plastik şişe fotoğrafı ve yalnızca iki cam şişe fotoğrafı toplarsak model plastik sınıfını çok daha fazla görmüş olur. Bu dengesizlik, az örneği bulunan sınıfın doğru tanınmasını zorlaştırabilir.',
      narrationSegments: [
        { text: 'Bir veri setinde sınıfların dengeli olması da önemlidir.' },
        { text: 'Örneğin yüz plastik şişe fotoğrafı ve yalnızca iki cam şişe fotoğrafı toplarsak model plastik sınıfını çok daha fazla görmüş olur.' },
        { text: 'Bu dengesizlik, az örneği bulunan sınıfın doğru tanınmasını zorlaştırabilir.' },
      ],
    },
    {
      id: 'data-labeling',
      order: 13,
      title: 'Verilere Doğru İsimleri Ver',
      subtitle: 'Etiketleme işlemini öğrenmek',
      learningObjective: 'Etiketleme işlemini öğrenmek.',
      curriculumOutcome: 'BTY.6.5.3-b',
      phase: 'veri-duzenleme',
      durationSec: 17,
      transition: 'crossfade',
      badgeLabel: '13 • Veri Etiketleme',
      accentColor: '#0284C7',
      backgroundGradient: 'linear-gradient(135deg, #F4F6FA 0%, #EDF1F7 60%, #E5ECF6 100%)',
      visualDescription:
        'Kedi fotoğrafına KEDİ etiketi, köpek fotoğrafına KÖPEK etiketi yerleşir ve iki sınıf ayrılır.',
      visualElements: [
        { id: 'cat-label', label: 'Kedi ve KEDİ etiketi', role: 'hero' },
        { id: 'dog-label', label: 'Köpek ve KÖPEK etiketi', role: 'hero' },
      ],
      animations: [
        { id: 'a1', target: 'cat-label', type: 'move', startRatio: 0.2, endRatio: 0.85, description: 'Etiketler fotoğrafların üzerine yerleşir.' },
      ],
      onScreenTexts: ['Her veri doğru sınıfa atanmalı.'],
      narrationScript:
        'Topladığımız fotoğraflara hangi nesneyi gösterdiğini anlatan etiketler vermeliyiz. Örneğin kedi fotoğrafını kedi, köpek fotoğrafını köpek olarak işaretleriz. Bu işleme veri etiketleme denir. Model, hangi örneğin hangi sınıfa ait olduğunu bu etiketler sayesinde öğrenir.',
      narrationSegments: [
        { text: 'Topladığımız fotoğraflara hangi nesneyi gösterdiğini anlatan etiketler vermeliyiz.' },
        { text: 'Örneğin kedi fotoğrafını kedi, köpek fotoğrafını köpek olarak işaretleriz. Bu işleme veri etiketleme denir.' },
        { text: 'Model, hangi örneğin hangi sınıfa ait olduğunu bu etiketler sayesinde öğrenir.' },
      ],
    },
    {
      id: 'incorrect-label',
      order: 14,
      title: 'Yanlış Etiket, Yanlış Öğrenme',
      subtitle: 'Hatalı etiketlerin model başarısını nasıl etkilediğini anlamak',
      learningObjective: 'Hatalı etiketlerin model başarısını nasıl etkilediğini anlamak.',
      curriculumOutcome: 'BTY.6.5.3-b',
      phase: 'yanilgi-giderme',
      durationSec: 16,
      transition: 'slide-left',
      badgeLabel: '14 • Etiket Hatası',
      accentColor: '#E11D48',
      backgroundGradient: 'linear-gradient(135deg, #F4F6FA 0%, #EDF1F7 60%, #E5ECF6 100%)',
      visualDescription:
        'Köpek fotoğrafına yanlışlıkla KEDİ etiketi verilir; model yeni köpeği kedi sanır ve hata vurgulanıp düzeltilir.',
      visualElements: [
        { id: 'wrong-label-flow', label: 'Yanlış etiket akışı', role: 'warning' },
      ],
      animations: [
        { id: 'a1', target: 'wrong-label-flow', type: 'compare', startRatio: 0.2, endRatio: 0.95, description: 'Yanlış etiket hataya yol açar ve düzeltilir.' },
      ],
      onScreenTexts: ['Yanlış etiket = Yanlış öğrenme'],
      narrationScript:
        'Şimdi önemli bir hata düşünelim. Bir köpek fotoğrafına yanlışlıkla kedi etiketi verilirse ne olur? Model bu örneği yanlış öğrenebilir. Daha sonra gerçek bir köpek gördüğünde onu kedi olarak sınıflandırabilir.',
      narrationSegments: [
        { text: 'Şimdi önemli bir hata düşünelim. Bir köpek fotoğrafına yanlışlıkla kedi etiketi verilirse ne olur?' },
        { text: 'Model bu örneği yanlış öğrenebilir. Daha sonra gerçek bir köpek gördüğünde onu kedi olarak sınıflandırabilir.' },
      ],
    },
    {
      id: 'model-training',
      order: 15,
      title: 'Model Nasıl Eğitilir?',
      subtitle: 'Model eğitiminin mantığını öğrenmek',
      learningObjective: 'Model eğitiminin mantığını öğrenmek.',
      curriculumOutcome: 'BTY.6.5.3-b',
      phase: 'sistem-mantigi',
      durationSec: 16,
      transition: 'crossfade',
      badgeLabel: '15 • Model Eğitimi',
      accentColor: '#0284C7',
      backgroundGradient: 'linear-gradient(135deg, #F4F6FA 0%, #EDF1F7 60%, #E5ECF6 100%)',
      visualDescription:
        'Etiketlenmiş fotoğraflar eğitim alanına akar, görsel bağlantılar kurulur ve kedi-köpek sınıfları ayrılır.',
      visualElements: [
        { id: 'training-stream', label: 'Eğitim veri akışı', role: 'process' },
      ],
      animations: [
        { id: 'a1', target: 'training-stream', type: 'travel', startRatio: 0.15, endRatio: 0.9, description: 'Etiketli veriler eğitim alanından geçer.' },
      ],
      onScreenTexts: ['Etiketli verilerle öğrenme'],
      narrationScript:
        'Etiketlediğimiz veriler artık eğitime hazırdır. Yapay zekâ algoritması bu örnekleri inceler ve nesnelerin hangi özelliklere sahip olduğunu keşfetmeye çalışır. Çok sayıda doğru ve çeşitli örnek gördükçe sınıfları birbirinden ayırmayı öğrenir.',
      narrationSegments: [
        { text: 'Etiketlediğimiz veriler artık eğitime hazırdır.' },
        { text: 'Yapay zekâ algoritması bu örnekleri inceler ve nesnelerin hangi özelliklere sahip olduğunu keşfetmeye çalışır.' },
        { text: 'Çok sayıda doğru ve çeşitli örnek gördükçe sınıfları birbirinden ayırmayı öğrenir.' },
      ],
    },
    {
      id: 'model-testing',
      order: 16,
      title: 'Öğrendiğini Test Et',
      subtitle: 'Test verisinin görevini anlamak',
      learningObjective: 'Test verisinin görevini anlamak.',
      curriculumOutcome: 'BTY.6.5.3-ç',
      phase: 'degerlendirme',
      durationSec: 16,
      transition: 'slide-left',
      badgeLabel: '16 • Model Testi',
      accentColor: '#059669',
      backgroundGradient: 'linear-gradient(135deg, #F4F6FA 0%, #EDF1F7 60%, #E5ECF6 100%)',
      visualDescription:
        'Eğitim alanı kapanır, ayrı test alanı açılır; yeni kedi fotoğrafı incelenir ve KEDİ tahmini üretilir.',
      visualElements: [
        { id: 'test-panel', label: 'Test arayüzü', role: 'hero' },
      ],
      animations: [
        { id: 'a1', target: 'test-panel', type: 'scan', startRatio: 0.25, endRatio: 0.9, description: 'Yeni test görüntüsü taranır ve tahmin üretilir.' },
      ],
      onScreenTexts: ['Test = Daha önce görülmemiş veri'],
      narrationScript:
        'Model eğitildikten sonra gerçekten öğrenip öğrenmediğini kontrol etmeliyiz. Bunun için eğitim sırasında hiç göstermediğimiz yeni fotoğrafları kullanırız. Model yeni fotoğrafı doğru sınıflandırabiliyorsa daha önce görmediği örneklerde de başarılı olabildiğini görürüz.',
      narrationSegments: [
        { text: 'Model eğitildikten sonra gerçekten öğrenip öğrenmediğini kontrol etmeliyiz.' },
        { text: 'Bunun için eğitim sırasında hiç göstermediğimiz yeni fotoğrafları kullanırız.' },
        { text: 'Model yeni fotoğrafı doğru sınıflandırabiliyorsa daha önce görmediği örneklerde de başarılı olabildiğini görürüz.' },
      ],
    },
    {
      id: 'training-test-comparison',
      order: 17,
      title: 'Eğitim Verisi ve Test Verisi',
      subtitle: 'İki veri türünün farkını öğrenmek',
      learningObjective: 'İki veri türünün farkını öğrenmek.',
      curriculumOutcome: 'BTY.6.5.3-ç',
      phase: 'karsilastirma',
      durationSec: 19,
      transition: 'crossfade',
      badgeLabel: '17 • Veri Ayrımı',
      accentColor: '#0284C7',
      backgroundGradient: 'linear-gradient(135deg, #F4F6FA 0%, #EDF1F7 60%, #E5ECF6 100%)',
      visualDescription:
        'Ekran ikiye ayrılır; solda eğitim verileri öğrenme alanına, sağda görülmemiş test verileri değerlendirme alanına akar, ortada fiziksel ayırıcı bulunur.',
      visualElements: [
        { id: 'split-barrier', label: 'Fiziksel ayırıcı', role: 'comparison' },
      ],
      animations: [
        { id: 'a1', target: 'split-barrier', type: 'compare', startRatio: 0.15, endRatio: 0.9, description: 'İki veri grubu ayrı hatlardan akar.' },
      ],
      onScreenTexts: ['Eğitim = Öğrenme', 'Test = Ölçme'],
      narrationScript:
        'Eğitim verisi, modelin öğrenmesi için başlangıçta gösterilen örneklerdir. Test verisi ise eğitim tamamlandıktan sonra modelin başarısını ölçmek için kullanılan yeni örneklerdir. Aynı fotoğrafları hem eğitim hem test için kullanmak doğru değildir. Çünkü modelin gerçekten öğrenip öğrenmediğini anlayamayız.',
      narrationSegments: [
        { text: 'Eğitim verisi, modelin öğrenmesi için başlangıçta gösterilen örneklerdir.' },
        { text: 'Test verisi ise eğitim tamamlandıktan sonra modelin başarısını ölçmek için kullanılan yeni örneklerdir.' },
        { text: 'Aynı fotoğrafları hem eğitim hem test için kullanmak doğru değildir. Çünkü modelin gerçekten öğrenip öğrenmediğini anlayamayız.' },
      ],
    },
    {
      id: 'data-noise',
      order: 18,
      title: 'Hatalı Verilerin Etkisi',
      subtitle: 'Gürültü kavramını öğrenmek',
      learningObjective: 'Gürültü kavramını öğrenmek.',
      curriculumOutcome: 'BTY.6.5.3-b',
      phase: 'kavram-ogretimi',
      durationSec: 17,
      transition: 'crossfade',
      badgeLabel: '18 • Gürültü Kavramı',
      accentColor: '#E11D48',
      backgroundGradient: 'linear-gradient(135deg, #F4F6FA 0%, #EDF1F7 60%, #E5ECF6 100%)',
      visualDescription:
        'Doğru etiketlenmiş fotoğrafların arasına yanlış etiketli köpek fotoğrafı karışır; yakın plan ve gürültü vurgusu yapılır.',
      visualElements: [
        { id: 'noise-zoom', label: 'Gürültülü veri yakın planı', role: 'warning' },
      ],
      animations: [
        { id: 'a1', target: 'noise-zoom', type: 'camera-zoom', startRatio: 0.35, endRatio: 0.9, description: 'Hatalı veri yakın plana alınır.' },
      ],
      onScreenTexts: ['Gürültü = Hatalı veya bozuk veri'],
      narrationScript:
        'Modelin başarısı kullanılan verilerin kalitesine bağlıdır. Eksik, bozuk veya yanlış etiketlenmiş veriler modele yanlış bilgiler öğretebilir. Modelin kararlarını olumsuz etkileyen bu hatalı veri bütününe gürültü denir.',
      narrationSegments: [
        { text: 'Modelin başarısı kullanılan verilerin kalitesine bağlıdır.' },
        { text: 'Eksik, bozuk veya yanlış etiketlenmiş veriler modele yanlış bilgiler öğretebilir.' },
        { text: 'Modelin kararlarını olumsuz etkileyen bu hatalı veri bütününe gürültü denir.' },
      ],
    },
    {
      id: 'accuracy-calculation',
      order: 19,
      title: 'Modelin Başarısını Hesapla',
      subtitle: 'Doğruluk oranını hesaplamak',
      learningObjective: 'Doğruluk oranını hesaplamak.',
      curriculumOutcome: 'BTY.6.5.3-ç',
      phase: 'degerlendirme',
      durationSec: 17,
      transition: 'slide-left',
      badgeLabel: '19 • Doğruluk Oranı',
      accentColor: '#059669',
      backgroundGradient: 'linear-gradient(135deg, #F4F6FA 0%, #EDF1F7 60%, #E5ECF6 100%)',
      visualDescription:
        '20 tahminden 16 doğru ve 4 yanlış ayrılır; 16 ÷ 20 × 100 = %80 hesaplaması adım adım çizilir.',
      visualElements: [
        { id: 'accuracy-grid', label: '20 tahmin kutusu', role: 'visualization' },
      ],
      animations: [
        { id: 'a1', target: 'accuracy-grid', type: 'draw', startRatio: 0.15, endRatio: 0.9, description: 'Tahminler sayılır ve yüzde hesaplanır.' },
      ],
      onScreenTexts: ['Doğru tahmin / Toplam tahmin × 100'],
      narrationScript:
        'Modelin başarısını sayısal olarak da ölçebiliriz. Doğruluk oranı, doğru tahmin sayısının toplam tahmin sayısına bölünüp yüz ile çarpılmasıyla hesaplanır. Örneğin yirmi tahminden on altısı doğruysa doğruluk oranı yüzde seksendir.',
      narrationSegments: [
        { text: 'Modelin başarısını sayısal olarak da ölçebiliriz.' },
        { text: 'Doğruluk oranı, doğru tahmin sayısının toplam tahmin sayısına bölünüp yüz ile çarpılmasıyla hesaplanır.' },
        { text: 'Örneğin yirmi tahminden on altısı doğruysa doğruluk oranı yüzde seksendir.' },
      ],
    },
    {
      id: 'model-improvement',
      order: 20,
      title: 'Hataları Bul ve İyileştir',
      subtitle: 'Test sonuçlarının iyileştirmede kullanılmasını kavramak',
      learningObjective: 'Test sonuçlarının iyileştirmede kullanılmasını kavramak.',
      curriculumOutcome: 'BTY.6.5.3-ç',
      phase: 'sistem-mantigi',
      durationSec: 17,
      transition: 'crossfade',
      badgeLabel: '20 • İyileştirme Döngüsü',
      accentColor: '#0284C7',
      backgroundGradient: 'linear-gradient(135deg, #F4F6FA 0%, #EDF1F7 60%, #E5ECF6 100%)',
      visualDescription:
        'Yanlış tahmin kırmızı vurguyla belirir; veri düzeltilip yeniden eğitime gider ve yeni testte doğru tahmin oluşur.',
      visualElements: [
        { id: 'improvement-loop', label: 'İyileştirme döngüsü', role: 'process' },
      ],
      animations: [
        { id: 'a1', target: 'improvement-loop', type: 'travel', startRatio: 0.15, endRatio: 0.92, description: 'Düzeltilen veri eğitim döngüsünden geçer.' },
      ],
      onScreenTexts: ['Test et → Hataları düzelt → Yeniden eğit'],
      narrationScript:
        'Test sırasında hatalar bulursak çalışmamız bitmiş sayılmaz. Önce hatanın nedenini araştırırız. Eksik örnekleri ekler, yanlış etiketleri düzeltir ve modeli yeniden eğitiriz. Sonra tekrar test yaparız. Böylece model zamanla geliştirilebilir.',
      narrationSegments: [
        { text: 'Test sırasında hatalar bulursak çalışmamız bitmiş sayılmaz. Önce hatanın nedenini araştırırız.' },
        { text: 'Eksik örnekleri ekler, yanlış etiketleri düzeltir ve modeli yeniden eğitiriz.' },
        { text: 'Sonra tekrar test yaparız. Böylece model zamanla geliştirilebilir.' },
      ],
    },

    // =========================================================================
    // BÖLÜM 3 – MODELİ UYGULAMA VE ROBOTİK ENTEGRASYON
    // =========================================================================
    {
      id: 'online-model-platform',
      order: 21,
      title: 'Çevrim İçi Model Uygulamaları',
      subtitle: 'Çevrim içi araçlarla model geliştirmenin mantığını anlamak',
      learningObjective: 'Çevrim içi araçlarla model geliştirmenin mantığını anlamak.',
      curriculumOutcome: 'BTY.6.5.3-c',
      phase: 'uygulama',
      durationSec: 17,
      transition: 'slide-left',
      badgeLabel: '21 • Çevrim İçi Araç',
      accentColor: '#0284C7',
      backgroundGradient: 'linear-gradient(135deg, #F4F6FA 0%, #EDF1F7 60%, #E5ECF6 100%)',
      visualDescription:
        'Özgün çevrim içi model geliştirme arayüzünde Mutlu Yüz ve Üzgün Yüz sınıfları oluşturulur, fotoğraflar eklenir ve eğitim çalıştırılır.',
      visualElements: [
        { id: 'platform-ui', label: 'Model geliştirme arayüzü', role: 'hero' },
      ],
      animations: [
        { id: 'a1', target: 'platform-ui', type: 'move', startRatio: 0.15, endRatio: 0.9, description: 'İşaretçi sınıfları oluşturur ve eğitimi başlatır.' },
      ],
      onScreenTexts: ['Sınıfları oluştur, verileri yükle, eğit.'],
      narrationScript:
        'Yapay zekâ modellerini çevrim içi platformlarda da geliştirebiliriz. Önce tanımak istediğimiz sınıfları belirleriz. Örneğin mutlu ve üzgün yüz ifadeleri için iki ayrı sınıf oluşturabiliriz. Ardından her sınıfa uygun fotoğraflar ekleyerek modeli eğitiriz.',
      narrationSegments: [
        { text: 'Yapay zekâ modellerini çevrim içi platformlarda da geliştirebiliriz.' },
        { text: 'Önce tanımak istediğimiz sınıfları belirleriz. Örneğin mutlu ve üzgün yüz ifadeleri için iki ayrı sınıf oluşturabiliriz.' },
        { text: 'Ardından her sınıfa uygun fotoğraflar ekleyerek modeli eğitiriz.' },
      ],
    },
    {
      id: 'camera-model-test',
      order: 22,
      title: 'Kamerayla Yeni Veri Dene',
      subtitle: 'Eğitilen modelin yeni girdilerle uygulanmasını anlamak',
      learningObjective: 'Eğitilen modelin yeni girdilerle uygulanmasını anlamak.',
      curriculumOutcome: 'BTY.6.5.3-c',
      phase: 'uygulama',
      durationSec: 16,
      transition: 'crossfade',
      badgeLabel: '22 • Anlık Tahmin',
      accentColor: '#0284C7',
      backgroundGradient: 'linear-gradient(135deg, #F4F6FA 0%, #EDF1F7 60%, #E5ECF6 100%)',
      visualDescription:
        'Kameradan gelen yeni yüz görüntüsü analiz alanına girer ve modelin tahmini olasılık çubuğu olarak görünür.',
      visualElements: [
        { id: 'camera-prediction', label: 'Kamera tahmin ekranı', role: 'hero' },
      ],
      animations: [
        { id: 'a1', target: 'camera-prediction', type: 'scan', startRatio: 0.15, endRatio: 0.9, description: 'Kamera görüntüsü analiz edilir ve tahmin oranı dolar.' },
      ],
      onScreenTexts: ['Yeni görüntü → Model tahmini'],
      narrationScript:
        'Eğitim tamamlandığında modele kameradan yeni bir yüz gösterebiliriz. Model bu görüntüyü inceler ve öğrendiği sınıflardan hangisine daha çok benzediğini tahmin eder. Böylece modelin çalışmasını anlık olarak gözlemleyebiliriz.',
      narrationSegments: [
        { text: 'Eğitim tamamlandığında modele kameradan yeni bir yüz gösterebiliriz.' },
        { text: 'Model bu görüntüyü inceler ve öğrendiği sınıflardan hangisine daha çok benzediğini tahmin eder.' },
        { text: 'Böylece modelin çalışmasını anlık olarak gözlemleyebiliriz.' },
      ],
    },
    {
      id: 'unplugged-simulation',
      order: 23,
      title: 'Bilgisayar Olmadan Model Öğrenmek',
      subtitle: 'Kart simülasyonuyla veri kalitesinin etkisini kavramak',
      learningObjective: 'Kart simülasyonuyla veri kalitesinin etkisini kavramak.',
      curriculumOutcome: 'BTY.6.5.3-b',
      phase: 'konu-anlatimi',
      durationSec: 16,
      transition: 'crossfade',
      badgeLabel: '23 • Kart Simülasyonu',
      accentColor: '#0D9488',
      backgroundGradient: 'linear-gradient(135deg, #F4F6FA 0%, #EDF1F7 60%, #E5ECF6 100%)',
      visualDescription:
        'Yeşil (doğru veri), kırmızı (hatalı veri) ve mavi (model çıktısı) fiziksel kartlar masaya sırayla yerleşir.',
      visualElements: [
        { id: 'unplugged-cards', label: 'Üç renkli kart seti', role: 'hero' },
      ],
      animations: [
        { id: 'a1', target: 'unplugged-cards', type: 'move', startRatio: 0.25, endRatio: 0.9, description: 'Kartlar masaya sırayla yerleşir.' },
      ],
      onScreenTexts: ['Yeşil: Doğru', 'Kırmızı: Hatalı', 'Mavi: Çıktı'],
      narrationScript:
        'Model geliştirme mantığını bilgisayar olmadan da öğrenebiliriz. Bunun için üç farklı kart kullanabiliriz. Yeşil kartlar doğru verileri, kırmızı kartlar hatalı verileri, mavi kartlar ise modelin ürettiği kararları temsil eder.',
      narrationSegments: [
        { text: 'Model geliştirme mantığını bilgisayar olmadan da öğrenebiliriz. Bunun için üç farklı kart kullanabiliriz.' },
        { text: 'Yeşil kartlar doğru verileri, kırmızı kartlar hatalı verileri, mavi kartlar ise modelin ürettiği kararları temsil eder.' },
      ],
    },
    {
      id: 'unplugged-noise-effect',
      order: 24,
      title: 'Hatalı Kartlar Yanlış Öğretir',
      subtitle: 'Hatalı verilerin model kararlarını nasıl etkilediğini görmek',
      learningObjective: 'Hatalı verilerin model kararlarını nasıl etkilediğini görmek.',
      curriculumOutcome: 'BTY.6.5.3-b',
      phase: 'karsilastirma',
      durationSec: 17,
      transition: 'slide-left',
      badgeLabel: '24 • Kartlarda Gürültü',
      accentColor: '#E11D48',
      backgroundGradient: 'linear-gradient(135deg, #F4F6FA 0%, #EDF1F7 60%, #E5ECF6 100%)',
      visualDescription:
        'Yeşil kartların arasına kırmızı kart girer ve öğrencinin kararını temsil eden mavi kart yanlış sınıflandırmaya döner.',
      visualElements: [
        { id: 'card-noise-flow', label: 'Kart karar akışı', role: 'comparison' },
      ],
      animations: [
        { id: 'a1', target: 'card-noise-flow', type: 'transform', startRatio: 0.25, endRatio: 0.9, description: 'Kırmızı kart mavi çıktı kartını hataya çevirir.' },
      ],
      onScreenTexts: ['Hatalı veri → Hatalı karar'],
      narrationScript:
        'Bir öğrenci model rolünü üstlenir ve önce doğru örnekleri inceler. Ancak doğru kartların arasına hatalı kartlar karışırsa öğrenci yanlış bir kural öğrenebilir. Sonunda verdiği karar da yanlış olabilir. Bu etkinlik, hatalı verilerin model üzerindeki etkisini somutlaştırır.',
      narrationSegments: [
        { text: 'Bir öğrenci model rolünü üstlenir ve önce doğru örnekleri inceler.' },
        { text: 'Ancak doğru kartların arasına hatalı kartlar karışırsa öğrenci yanlış bir kural öğrenebilir. Sonunda verdiği karar da yanlış olabilir.' },
        { text: 'Bu etkinlik, hatalı verilerin model üzerindeki etkisini somutlaştırır.' },
      ],
    },
    {
      id: 'robotic-integration',
      order: 25,
      title: 'Yapay Zekâ Robotları Nasıl Kontrol Eder?',
      subtitle: 'Yapay zekâ modeli ve donanım ilişkisini anlamak',
      learningObjective: 'Yapay zekâ modeli ve donanım ilişkisini anlamak.',
      curriculumOutcome: 'BTY.6.5.3-c',
      phase: 'sistem-mantigi',
      durationSec: 17,
      transition: 'crossfade',
      badgeLabel: '25 • Robotik Entegrasyon',
      accentColor: '#0284C7',
      backgroundGradient: 'linear-gradient(135deg, #F4F6FA 0%, #EDF1F7 60%, #E5ECF6 100%)',
      visualDescription:
        'Gerçek kamera modülü, mikrodenetleyici (Arduino Uno) ve servo motor fotoğrafları veri ve kontrol akışıyla bağlanır.',
      visualElements: [
        { id: 'robotic-chain', label: 'Donanım zinciri', role: 'process' },
      ],
      animations: [
        { id: 'a1', target: 'robotic-chain', type: 'travel', startRatio: 0.25, endRatio: 0.92, description: 'Sinyal kameradan modele, oradan motora ilerler.' },
      ],
      onScreenTexts: ['Görüntü → Karar → Fiziksel tepki'],
      narrationScript:
        'Eğitilen yapay zekâ modelleri yalnızca ekranda sonuç üretmek zorunda değildir. Robotik donanımlarla birleştirildiğinde fiziksel hareketler de gerçekleştirebilir. Örneğin bir kamera nesneyi tanır, model karar verir ve bağlı donanım bu karara göre hareket eder.',
      narrationSegments: [
        { text: 'Eğitilen yapay zekâ modelleri yalnızca ekranda sonuç üretmek zorunda değildir.' },
        { text: 'Robotik donanımlarla birleştirildiğinde fiziksel hareketler de gerçekleştirebilir.' },
        { text: 'Örneğin bir kamera nesneyi tanır, model karar verir ve bağlı donanım bu karara göre hareket eder.' },
      ],
    },
    {
      id: 'servo-motor',
      order: 26,
      title: 'Servo Motor Nedir?',
      subtitle: 'Servo motorun işlevini öğrenmek',
      learningObjective: 'Servo motorun işlevini öğrenmek.',
      curriculumOutcome: 'BTY.6.5.3-c',
      phase: 'arac-turleri',
      durationSec: 15,
      transition: 'crossfade',
      badgeLabel: '26 • Servo Motor',
      accentColor: '#0284C7',
      backgroundGradient: 'linear-gradient(135deg, #F4F6FA 0%, #EDF1F7 60%, #E5ECF6 100%)',
      visualDescription:
        'Gerçek servo motor fotoğrafı yanında açı kadranı ve kontrollü şekilde 0 dereceden 90 dereceye dönen mekanik kol.',
      visualElements: [
        { id: 'servo-arm', label: 'Servo motor ve açı kolu', role: 'hero' },
      ],
      animations: [
        { id: 'a1', target: 'servo-arm', type: 'transform', startRatio: 0.25, endRatio: 0.9, description: 'Servo kolu kontrollü açıyla döner.' },
      ],
      onScreenTexts: ['Servo motor = Kontrollü açısal hareket'],
      narrationScript:
        'Servo motor, kendisine gönderilen kontrol sinyaline göre belirli bir konuma veya açıya dönebilen bir motor türüdür. Yapay zekâ modelinden gelen komutla bir kapağı açabilir veya belirli bir mekanizmayı hareket ettirebilir.',
      narrationSegments: [
        { text: 'Servo motor, kendisine gönderilen kontrol sinyaline göre belirli bir konuma veya açıya dönebilen bir motor türüdür.' },
        { text: 'Yapay zekâ modelinden gelen komutla bir kapağı açabilir veya belirli bir mekanizmayı hareket ettirebilir.' },
      ],
    },
    {
      id: 'smart-bin-system',
      order: 27,
      title: 'Akıllı Çöp Kutusu Nasıl Çalışır?',
      subtitle: 'Modelin fiziksel çıktıya dönüşmesini kavramak',
      learningObjective: 'Modelin fiziksel çıktıya dönüşmesini kavramak.',
      curriculumOutcome: 'BTY.6.5.3-c',
      phase: 'uygulama',
      durationSec: 20,
      transition: 'zoom-through',
      badgeLabel: '27 • Ana Uygulama',
      accentColor: '#059669',
      backgroundGradient: 'linear-gradient(135deg, #F4F6FA 0%, #EDF1F7 60%, #E5ECF6 100%)',
      visualDescription:
        'Kamera pet şişeyi algılar → model PLASTİK tahmini üretir → Arduino sinyal gönderir → servo motor döner → plastik bölme kapağı açılır ve LED yanar.',
      visualElements: [
        { id: 'smart-bin-pipeline', label: 'Akıllı çöp kutusu sistemi', role: 'hero' },
      ],
      animations: [
        { id: 'a1', target: 'smart-bin-pipeline', type: 'transform', startRatio: 0.1, endRatio: 0.95, description: 'Algılama, karar, servo dönüşü ve kapak açılması sırayla gerçekleşir.' },
      ],
      onScreenTexts: ['Tanı → Karar ver → Kapağı aç'],
      narrationScript:
        'Şimdi açılışta karşılaştığımız probleme geri dönelim. Kamera kutunun önündeki pet şişeyi algılar. Yapay zekâ modeli görüntüyü inceler ve plastik sınıfını tahmin eder. Bu karar elektronik sisteme iletilir. Servo motor çalışır ve plastik atık bölümünün kapağı açılır.',
      narrationSegments: [
        { text: 'Şimdi açılışta karşılaştığımız probleme geri dönelim. Kamera kutunun önündeki pet şişeyi algılar.' },
        { text: 'Yapay zekâ modeli görüntüyü inceler ve plastik sınıfını tahmin eder.' },
        { text: 'Bu karar elektronik sisteme iletilir.' },
        { text: 'Servo motor çalışır ve plastik atık bölümünün kapağı açılır.' },
      ],
    },
    {
      id: 'hardware-limitations',
      order: 28,
      title: 'Kararı Kim Veriyor?',
      subtitle: 'Donanım ve yapay zekâ modelinin görevlerini ayırt etmek',
      learningObjective: 'Donanım ve yapay zekâ modelinin görevlerini ayırt etmek.',
      curriculumOutcome: 'BTY.6.5.3-c',
      phase: 'kavram-ayrimi',
      durationSec: 18,
      transition: 'slide-left',
      badgeLabel: '28 • Görev Ayrımı',
      accentColor: '#0284C7',
      backgroundGradient: 'linear-gradient(135deg, #F4F6FA 0%, #EDF1F7 60%, #E5ECF6 100%)',
      visualDescription:
        'Kamera, yapay zekâ modeli ve servo motor ayrı ayrı vurgulanır; karar ve uygulama rolleri ayrıştırılır.',
      visualElements: [
        { id: 'role-cards', label: 'Görev ayrımı panelleri', role: 'comparison' },
      ],
      animations: [
        { id: 'a1', target: 'role-cards', type: 'highlight', startRatio: 0.15, endRatio: 0.9, description: 'Kamera, model ve motor sırayla vurgulanır.' },
      ],
      onScreenTexts: ['Model karar verir.', 'Donanım uygular.'],
      narrationScript:
        'Burada önemli bir ayrıntı var. Kamera görüntüyü alır, yapay zekâ modeli nesneyi sınıflandırır, servo motor ise kendisine gönderilen komutu uygular. Yani servo motor kendi başına plastik şişeyi tanımaz veya karar vermez. Yalnızca verilen fiziksel hareket komutunu gerçekleştirir.',
      narrationSegments: [
        { text: 'Burada önemli bir ayrıntı var. Kamera görüntüyü alır, yapay zekâ modeli nesneyi sınıflandırır, servo motor ise kendisine gönderilen komutu uygular.' },
        { text: 'Yani servo motor kendi başına plastik şişeyi tanımaz veya karar vermez. Yalnızca verilen fiziksel hareket komutunu gerçekleştirir.' },
      ],
    },

    // =========================================================================
    // BÖLÜM 4 – DEĞERLENDİRME VE ETİK
    // =========================================================================
    {
      id: 'model-evaluation',
      order: 29,
      title: 'Bir Modeli Nasıl Değerlendiririz?',
      subtitle: 'Model değerlendirme kriterlerini tanımak',
      learningObjective: 'Model değerlendirme kriterlerini tanımak.',
      curriculumOutcome: 'BTY.6.5.3-ç',
      phase: 'degerlendirme',
      durationSec: 16,
      transition: 'crossfade',
      badgeLabel: '29 • Değerlendirme Ölçütleri',
      accentColor: '#0284C7',
      backgroundGradient: 'linear-gradient(135deg, #F4F6FA 0%, #EDF1F7 60%, #E5ECF6 100%)',
      visualDescription:
        'Beş değerlendirme ölçütü (toplumsal fayda, verimlilik, kullanılabilirlik, doğruluk, sürdürülebilirlik) seslendirme sırasıyla açılır.',
      visualElements: [
        { id: 'criteria-meter', label: '5 değerlendirme ölçütü', role: 'visualization' },
      ],
      animations: [
        { id: 'a1', target: 'criteria-meter', type: 'reveal', startRatio: 0.25, endRatio: 0.92, description: 'Beş ölçüt sırayla görünür.' },
      ],
      onScreenTexts: ['Fayda • Verimlilik • Kullanılabilirlik • Doğruluk • Sürdürülebilirlik'],
      narrationScript:
        'Bir yapay zekâ modelini değerlendirirken yalnızca doğru tahmin yapıp yapmadığına bakmayız. Toplumsal fayda, verimlilik, kullanılabilirlik, doğruluk ve sürdürülebilirlik gibi ölçütleri de inceleriz.',
      narrationSegments: [
        { text: 'Bir yapay zekâ modelini değerlendirirken yalnızca doğru tahmin yapıp yapmadığına bakmayız.' },
        { text: 'Toplumsal fayda, verimlilik, kullanılabilirlik, doğruluk ve sürdürülebilirlik gibi ölçütleri de inceleriz.' },
      ],
    },
    {
      id: 'social-benefit',
      order: 30,
      title: 'Topluma Ne Fayda Sağlıyor?',
      subtitle: 'Toplumsal faydayı anlamak',
      learningObjective: 'Toplumsal faydayı anlamak.',
      curriculumOutcome: 'BTY.6.5.3-ç',
      phase: 'degerlendirme',
      durationSec: 14,
      transition: 'crossfade',
      badgeLabel: '30 • Toplumsal Fayda',
      accentColor: '#059669',
      backgroundGradient: 'linear-gradient(135deg, #F4F6FA 0%, #EDF1F7 60%, #E5ECF6 100%)',
      visualDescription:
        'Yanlış ayrıştırılan atık karmaşası akıllı ayrıştırma sistemine ve temiz geri dönüşüme dönüşür.',
      visualElements: [
        { id: 'social-impact', label: 'Toplumsal fayda dönüşümü', role: 'hero' },
      ],
      animations: [
        { id: 'a1', target: 'social-impact', type: 'transform', startRatio: 0.35, endRatio: 0.9, description: 'Karmaşadan düzenli geri dönüşüme geçiş.' },
      ],
      onScreenTexts: ['Toplumsal fayda = İnsanlara ve çevreye katkı'],
      narrationScript:
        'Toplumsal fayda, modelin insanların yaşamını kolaylaştırması ve gerçek ihtiyaçlara çözüm sunmasıdır. Örneğin akıllı çöp kutusu, atıkların doğru ayrıştırılmasına yardımcı olabilir.',
      narrationSegments: [
        { text: 'Toplumsal fayda, modelin insanların yaşamını kolaylaştırması ve gerçek ihtiyaçlara çözüm sunmasıdır.' },
        { text: 'Örneğin akıllı çöp kutusu, atıkların doğru ayrıştırılmasına yardımcı olabilir.' },
      ],
    },
    {
      id: 'efficiency-usability',
      order: 31,
      title: 'Hızlı ve Kolay Kullanım',
      subtitle: 'Verimlilik ve kullanılabilirlik kavramlarını anlamak',
      learningObjective: 'Verimlilik ve kullanılabilirlik kavramlarını anlamak.',
      curriculumOutcome: 'BTY.6.5.3-ç',
      phase: 'karsilastirma',
      durationSec: 18,
      transition: 'slide-left',
      badgeLabel: '31 • Verimlilik ve Kullanım',
      accentColor: '#0284C7',
      backgroundGradient: 'linear-gradient(135deg, #F4F6FA 0%, #EDF1F7 60%, #E5ECF6 100%)',
      visualDescription:
        'Karmaşık ve yavaş bir arayüz, sade ve hızlı çalışan anlaşılır bir arayüze dönüşür.',
      visualElements: [
        { id: 'ui-simplify', label: 'Arayüz dönüşümü', role: 'comparison' },
      ],
      animations: [
        { id: 'a1', target: 'ui-simplify', type: 'compare', startRatio: 0.25, endRatio: 0.9, description: 'Karmaşık arayüz sadeleşir ve hız göstergesi artar.' },
      ],
      onScreenTexts: ['Verimlilik: Kaynakları iyi kullanmak', 'Kullanılabilirlik: Kolay kullanmak'],
      narrationScript:
        'Verimlilik, sistemin işleri hızlı yaparken kaynaklarını da dengeli kullanabilmesidir. Kullanılabilirlik ise insanların sistemi kolayca anlayıp yönetebilmesidir. Çok karmaşık ve kullanması zor bir sistem, teknik olarak başarılı olsa bile kullanıcıları zorlayabilir.',
      narrationSegments: [
        { text: 'Verimlilik, sistemin işleri hızlı yaparken kaynaklarını da dengeli kullanabilmesidir.' },
        { text: 'Kullanılabilirlik ise insanların sistemi kolayca anlayıp yönetebilmesidir.' },
        { text: 'Çok karmaşık ve kullanması zor bir sistem, teknik olarak başarılı olsa bile kullanıcıları zorlayabilir.' },
      ],
    },
    {
      id: 'accuracy-sustainability',
      order: 32,
      title: 'Doğru ve Sürdürülebilir Sistem',
      subtitle: 'Doğruluk ve sürdürülebilirliği anlamak',
      learningObjective: 'Doğruluk ve sürdürülebilirliği anlamak.',
      curriculumOutcome: 'BTY.6.5.3-ç',
      phase: 'degerlendirme',
      durationSec: 17,
      transition: 'crossfade',
      badgeLabel: '32 • Doğruluk ve Sürdürülebilirlik',
      accentColor: '#059669',
      backgroundGradient: 'linear-gradient(135deg, #F4F6FA 0%, #EDF1F7 60%, #E5ECF6 100%)',
      visualDescription:
        'Doğru ve yanlış tahmin göstergesinin ardından uzun ömürlü kaynak koruma göstergesi açılır.',
      visualElements: [
        { id: 'acc-sust-chart', label: 'Doğruluk ve enerji dengesi', role: 'visualization' },
      ],
      animations: [
        { id: 'a1', target: 'acc-sust-chart', type: 'draw', startRatio: 0.2, endRatio: 0.9, description: 'Doğruluk ve sürdürülebilirlik grafiği çizilir.' },
      ],
      onScreenTexts: ['Doğruluk + Sürdürülebilirlik'],
      narrationScript:
        'Doğruluk, modelin daha önce görmediği test verilerinde ne kadar doğru tahmin yaptığını gösterir. Sürdürülebilirlik ise sistemin doğal kaynakları koruyarak uzun süre fayda sağlamasıdır. Yalnızca hızlı çalışan ama yanlış kararlar veren bir model başarılı sayılamaz.',
      narrationSegments: [
        { text: 'Doğruluk, modelin daha önce görmediği test verilerinde ne kadar doğru tahmin yaptığını gösterir.' },
        { text: 'Sürdürülebilirlik ise sistemin doğal kaynakları koruyarak uzun süre fayda sağlamasıdır.' },
        { text: 'Yalnızca hızlı çalışan ama yanlış kararlar veren bir model başarılı sayılamaz.' },
      ],
    },
    {
      id: 'personal-data-ethics',
      order: 33,
      title: 'Kişisel Verileri Koru',
      subtitle: 'Kişisel veri güvenliğini öğrenmek',
      learningObjective: 'Kişisel veri güvenliğini öğrenmek.',
      curriculumOutcome: 'BTY.6.5.3-ç',
      phase: 'etik-guvenlik',
      durationSec: 19,
      transition: 'crossfade',
      badgeLabel: '33 • Kişisel Veriler',
      accentColor: '#0284C7',
      backgroundGradient: 'linear-gradient(135deg, #F4F6FA 0%, #EDF1F7 60%, #E5ECF6 100%)',
      visualDescription:
        'Yüz fotoğrafı, ses dalgası ve adres bilgisi güvenlik kilidi ve izin kalkanıyla korunur.',
      visualElements: [
        { id: 'privacy-shield', label: 'Kişisel veri koruma kalkanı', role: 'hero' },
      ],
      animations: [
        { id: 'a1', target: 'privacy-shield', type: 'transform', startRatio: 0.2, endRatio: 0.9, description: 'Veri türleri güvenlik kalkanı altına alınır.' },
      ],
      onScreenTexts: ['Kişisel veri izinsiz kullanılmaz.'],
      narrationScript:
        'Yapay zekâ geliştirirken kişisel verilerin korunması çok önemlidir. İnsanların yüz fotoğrafları, ses kayıtları ve adresleri onları tanımaya yardımcı olabilir. Bu nedenle kişisel veriler gerekli hukuki şartlar ve izinler olmadan toplanmamalı veya kullanılmamalıdır. Özellikle öğrencilerin fotoğraflarını kullanırken çok dikkatli olmalıyız.',
      narrationSegments: [
        { text: 'Yapay zekâ geliştirirken kişisel verilerin korunması çok önemlidir.' },
        { text: 'İnsanların yüz fotoğrafları, ses kayıtları ve adresleri onları tanımaya yardımcı olabilir.' },
        { text: 'Bu nedenle kişisel veriler gerekli hukuki şartlar ve izinler olmadan toplanmamalı veya kullanılmamalıdır.' },
        { text: 'Özellikle öğrencilerin fotoğraflarını kullanırken çok dikkatli olmalıyız.' },
      ],
    },
    {
      id: 'copyright-ethics',
      order: 34,
      title: 'Her İnternet Görseli Serbest Değildir',
      subtitle: 'Telif hakkı kurallarını kavramak',
      learningObjective: 'Telif hakkı kurallarını kavramak.',
      curriculumOutcome: 'BTY.6.5.3-ç',
      phase: 'etik-guvenlik',
      durationSec: 16,
      transition: 'slide-left',
      badgeLabel: '34 • Telif Hakkı',
      accentColor: '#D97706',
      backgroundGradient: 'linear-gradient(135deg, #F4F6FA 0%, #EDF1F7 60%, #E5ECF6 100%)',
      visualDescription:
        'İnternet görselindeki telif uyarısı ile kendi çektiğimiz/açık lisanslı görsel yan yana karşılaştırılır.',
      visualElements: [
        { id: 'copyright-compare', label: 'Telif ve açık lisans karşılaştırması', role: 'comparison' },
      ],
      animations: [
        { id: 'a1', target: 'copyright-compare', type: 'compare', startRatio: 0.2, endRatio: 0.9, description: 'İzinsiz görsel yerine açık lisanslı görsel seçilir.' },
      ],
      onScreenTexts: ['İzinli görsel kullan.'],
      narrationScript:
        'İnternette gördüğümüz her fotoğrafı istediğimiz gibi kullanamayız. Görsellerin eser sahiplerine ait telif hakları olabilir. Model geliştirirken kendi çektiğimiz fotoğrafları veya kullanım izni bulunan açık veri kaynaklarını tercih etmeliyiz.',
      narrationSegments: [
        { text: 'İnternette gördüğümüz her fotoğrafı istediğimiz gibi kullanamayız. Görsellerin eser sahiplerine ait telif hakları olabilir.' },
        { text: 'Model geliştirirken kendi çektiğimiz fotoğrafları veya kullanım izni bulunan açık veri kaynaklarını tercih etmeliyiz.' },
      ],
    },
    {
      id: 'model-imperfection',
      order: 35,
      title: 'Yapay Zekâ Her Zaman Doğru mu?',
      subtitle: 'Modelin hata yapabileceğini anlamak',
      learningObjective: 'Modelin hata yapabileceğini anlamak.',
      curriculumOutcome: 'BTY.6.5.3-ç',
      phase: 'yanilgi-giderme',
      durationSec: 18,
      transition: 'crossfade',
      badgeLabel: '35 • Kritik Uyarı',
      accentColor: '#D97706',
      backgroundGradient: 'linear-gradient(135deg, #F4F6FA 0%, #EDF1F7 60%, #E5ECF6 100%)',
      visualDescription:
        'Önce başarılı tahmin görünür, ardından farklı bir nesnede hata oluşur ve test-iyileştirme döngüsüne dönülür.',
      visualElements: [
        { id: 'imperfection-flow', label: 'Hata ve sürekli iyileştirme', role: 'warning' },
      ],
      animations: [
        { id: 'a1', target: 'imperfection-flow', type: 'transform', startRatio: 0.25, endRatio: 0.9, description: 'Başarılı tahminden hata durumuna ve iyileştirmeye geçilir.' },
      ],
      onScreenTexts: ['Hiçbir model kusursuz değildir.'],
      narrationScript:
        'Bir modelin eğitilmiş olması her zaman doğru karar vereceği anlamına gelmez. Çok az veriyle eğitilen modeller yetersiz kalabilir. Ayrıca hiçbir modelin yüzde yüz hatasız çalıştığını düşünmemeliyiz. Bu yüzden modelleri yeni verilerle test etmeli ve sürekli iyileştirmeliyiz.',
      narrationSegments: [
        { text: 'Bir modelin eğitilmiş olması her zaman doğru karar vereceği anlamına gelmez. Çok az veriyle eğitilen modeller yetersiz kalabilir.' },
        { text: 'Ayrıca hiçbir modelin yüzde yüz hatasız çalıştığını düşünmemeliyiz.' },
        { text: 'Bu yüzden modelleri yeni verilerle test etmeli ve sürekli iyileştirmeliyiz.' },
      ],
    },
    {
      id: 'ethics-question',
      order: 36,
      title: 'Sen Olsan Ne Yapardın?',
      subtitle: 'Kişisel veri ve izin konusunu değerlendirmek',
      learningObjective: 'Kişisel veri ve izin konusunu değerlendirmek.',
      curriculumOutcome: 'BTY.6.5.3-ç',
      phase: 'dusunme-ve-degerlendirme',
      durationSec: 23,
      transition: 'crossfade',
      badgeLabel: '36 • Etik Sorusu',
      accentColor: '#D97706',
      backgroundGradient: 'linear-gradient(135deg, #F4F6FA 0%, #EDF1F7 60%, #E5ECF6 100%)',
      visualDescription:
        'Kütüphane giriş kamerası senaryosu, 5 saniye düşünme süresi ve ardından izin + güvenli saklama ilkeleri açılır.',
      visualElements: [
        { id: 'library-ethics', label: 'Kütüphane giriş senaryosu', role: 'hero' },
      ],
      animations: [
        { id: 'a1', target: 'library-ethics', type: 'reveal', startRatio: 0.62, endRatio: 0.92, description: 'Düşünme süresi sonrası etik ilkeler açılır.' },
      ],
      onScreenTexts: ['Kişisel verileri nasıl korursun?'],
      narrationScript:
        'Okuldaki öğrencilerin yüzlerini tanıyarak kütüphaneye girişlerini kaydeden bir yapay zekâ sistemi geliştirdiğini düşün. Bu sistemi oluştururken hangi kurala dikkat etmelisin? Öğrencilerin yüz fotoğrafları kişisel veridir. Gerekli izinler ve hukuki şartlar sağlanmadan bu fotoğraflar toplanmamalıdır. Ayrıca veriler güvenli saklanmalı ve amacı dışında kullanılmamalıdır.',
      narrationSegments: [
        {
          text: 'Okuldaki öğrencilerin yüzlerini tanıyarak kütüphaneye girişlerini kaydeden bir yapay zekâ sistemi geliştirdiğini düşün. Bu sistemi oluştururken hangi kurala dikkat etmelisin?',
          pauseAfterSec: 5,
        },
        {
          text: 'Öğrencilerin yüz fotoğrafları kişisel veridir. Gerekli izinler ve hukuki şartlar sağlanmadan bu fotoğraflar toplanmamalıdır. Ayrıca veriler güvenli saklanmalı ve amacı dışında kullanılmamalıdır.',
        },
      ],
    },

    // =========================================================================
    // BÖLÜM 5 – SON ÖZET VE KONTROL SORULARI
    // =========================================================================
    {
      id: 'lesson-summary',
      order: 37,
      title: 'Neler Öğrendik?',
      subtitle: 'Konunun temel kavramlarını sentezlemek',
      learningObjective: 'Konunun temel kavramlarını sentezlemek.',
      curriculumOutcome: 'BTY.6.5.3',
      phase: 'butuncul-ozet',
      durationSec: 22,
      transition: 'crossfade',
      badgeLabel: '37 • Konu Özeti',
      accentColor: '#0284C7',
      backgroundGradient: 'linear-gradient(135deg, #F4F6FA 0%, #EDF1F7 60%, #E5ECF6 100%)',
      visualDescription:
        '5 aşamalı geliştirme döngüsü, robotik uygulama ve etik kontrol görselleri seslendirme sırasıyla bağlanır.',
      visualElements: [
        { id: 'summary-map', label: 'Bütüncül süreç özeti', role: 'diagram' },
      ],
      animations: [
        { id: 'a1', target: 'summary-map', type: 'draw', startRatio: 0.1, endRatio: 0.92, description: 'Tüm aşamalar sırayla bağlanır.' },
      ],
      onScreenTexts: ['Problem → Veri → Eğitim → Test → Uygulama → Değerlendirme'],
      narrationScript:
        'Şimdi öğrendiklerimizi hatırlayalım. Yapay zekâ modeli, belirli bir problemi çözmek için verilerle eğitilir. Model geliştirme süreci veri toplama ile başlar, etiketleme ve eğitimle devam eder. Ardından yeni verilerle test yapılır ve hatalar düzeltilerek model iyileştirilir. Model çevrim içi araçlarda veya robotik sistemlerde uygulanabilir. Son olarak doğruluk, toplumsal fayda, gizlilik ve telif hakları gibi ölçütlerle değerlendirilir.',
      narrationSegments: [
        { text: 'Şimdi öğrendiklerimizi hatırlayalım. Yapay zekâ modeli, belirli bir problemi çözmek için verilerle eğitilir.' },
        { text: 'Model geliştirme süreci veri toplama ile başlar, etiketleme ve eğitimle devam eder.' },
        { text: 'Ardından yeni verilerle test yapılır ve hatalar düzeltilerek model iyileştirilir.' },
        { text: 'Model çevrim içi araçlarda veya robotik sistemlerde uygulanabilir.' },
        { text: 'Son olarak doğruluk, toplumsal fayda, gizlilik ve telif hakları gibi ölçütlerle değerlendirilir.' },
      ],
    },
    {
      id: 'quiz-question-1',
      order: 38,
      title: 'Veri Etiketleme',
      subtitle: 'Kontrol Sorusu 1',
      learningObjective: 'Veri etiketlemeyi ölçmek.',
      curriculumOutcome: 'BTY.6.5.3-b',
      phase: 'pekiştirme',
      durationSec: 17,
      transition: 'slide-left',
      badgeLabel: '38 • Kontrol Sorusu 1',
      accentColor: '#0284C7',
      backgroundGradient: 'linear-gradient(135deg, #F4F6FA 0%, #EDF1F7 60%, #E5ECF6 100%)',
      visualDescription:
        'Kedi ve köpek fotoğraflarıyla 1. kontrol sorusu; 4 saniye düşünme süresi sonrası B seçeneği vurgulanır.',
      visualElements: [
        { id: 'quiz-1', label: 'Soru 1 paneli', role: 'hero' },
      ],
      animations: [
        { id: 'a1', target: 'quiz-1', type: 'highlight', startRatio: 0.65, endRatio: 0.95, description: 'B seçeneği vurgulanır.' },
      ],
      onScreenTexts: ['Doğru cevap: B'],
      narrationScript:
        'Birinci soruya bakalım. Fotoğrafların hangi sınıfa ait olduğunu belirten isimler ekliyoruz. Bu hangi işlemdir? Biraz düşün. Doğru cevap B seçeneği, veri etiketlemedir. Çünkü fotoğrafları uygun kategorilere ayırıp isimlendirdik.',
      narrationSegments: [
        {
          text: 'Birinci soruya bakalım. Fotoğrafların hangi sınıfa ait olduğunu belirten isimler ekliyoruz. Bu hangi işlemdir? Biraz düşün.',
          pauseAfterSec: 4,
        },
        {
          text: 'Doğru cevap B seçeneği, veri etiketlemedir. Çünkü fotoğrafları uygun kategorilere ayırıp isimlendirdik.',
        },
      ],
    },
    {
      id: 'quiz-question-2',
      order: 39,
      title: 'Eğitim ve Test Verisi',
      subtitle: 'Kontrol Sorusu 2',
      learningObjective: 'Eğitim ve test verisi arasındaki farkı ölçmek.',
      curriculumOutcome: 'BTY.6.5.3-ç',
      phase: 'pekiştirme',
      durationSec: 16,
      transition: 'slide-left',
      badgeLabel: '39 • Kontrol Sorusu 2',
      accentColor: '#0284C7',
      backgroundGradient: 'linear-gradient(135deg, #F4F6FA 0%, #EDF1F7 60%, #E5ECF6 100%)',
      visualDescription:
        'Yeni fotoğrafın test alanına girişi ve 2. kontrol sorusu; 4 saniye düşünme süresi sonrası C seçeneği vurgulanır.',
      visualElements: [
        { id: 'quiz-2', label: 'Soru 2 paneli', role: 'hero' },
      ],
      animations: [
        { id: 'a1', target: 'quiz-2', type: 'highlight', startRatio: 0.65, endRatio: 0.95, description: 'C seçeneği vurgulanır.' },
      ],
      onScreenTexts: ['Doğru cevap: C'],
      narrationScript:
        'İkinci soru. Modelin eğitim sırasında hiç görmediği fotoğraflarla denenmesi bize neyi gösterir? Düşün. Doğru cevap C seçeneğidir. Çünkü yeni fotoğraflar modelin ezberlemek yerine gerçekten öğrenip öğrenmediğini ölçmemizi sağlar.',
      narrationSegments: [
        {
          text: 'İkinci soru. Modelin eğitim sırasında hiç görmediği fotoğraflarla denenmesi bize neyi gösterir? Düşün.',
          pauseAfterSec: 4,
        },
        {
          text: 'Doğru cevap C seçeneğidir. Çünkü yeni fotoğraflar modelin ezberlemek yerine gerçekten öğrenip öğrenmediğini ölçmemizi sağlar.',
        },
      ],
    },
    {
      id: 'quiz-question-3',
      order: 40,
      title: 'Robotik Sistemler',
      subtitle: 'Kontrol Sorusu 3',
      learningObjective: 'Yapay zekâ modeli ile donanım görevlerini ayırt etmek.',
      curriculumOutcome: 'BTY.6.5.3-c',
      phase: 'pekiştirme',
      durationSec: 16,
      transition: 'slide-left',
      badgeLabel: '40 • Kontrol Sorusu 3',
      accentColor: '#0284C7',
      backgroundGradient: 'linear-gradient(135deg, #F4F6FA 0%, #EDF1F7 60%, #E5ECF6 100%)',
      visualDescription:
        'Akıllı çöp kutusu pet şişe taraması ve 3. kontrol sorusu; 4 saniye düşünme süresi sonrası C seçeneği ve model-motor ayrımı vurgulanır.',
      visualElements: [
        { id: 'quiz-3', label: 'Soru 3 paneli', role: 'hero' },
      ],
      animations: [
        { id: 'a1', target: 'quiz-3', type: 'highlight', startRatio: 0.65, endRatio: 0.95, description: 'C seçeneği vurgulanır.' },
      ],
      onScreenTexts: ['Doğru cevap: C'],
      narrationScript:
        'Son sorumuz. Pet şişenin plastik olduğunu belirleyen bileşen hangisidir? Düşün. Doğru cevap C seçeneği, yapay zekâ modelidir. Servo motor ise modelin verdiği komutla kapağı hareket ettirir.',
      narrationSegments: [
        {
          text: 'Son sorumuz. Pet şişenin plastik olduğunu belirleyen bileşen hangisidir? Düşün.',
          pauseAfterSec: 4,
        },
        {
          text: 'Doğru cevap C seçeneği, yapay zekâ modelidir. Servo motor ise modelin verdiği komutla kapağı hareket ettirir.',
        },
      ],
    },
    {
      id: 'closing-reflection',
      order: 41,
      title: 'Bir Modeli Başarılı Yapan Nedir?',
      subtitle: 'Teknik başarı ve toplumsal faydayı birlikte değerlendirmek',
      learningObjective: 'Teknik başarı ve toplumsal faydayı birlikte değerlendirmek.',
      curriculumOutcome: 'BTY.6.5.3-ç',
      phase: 'kapanis',
      durationSec: 20,
      transition: 'fade',
      badgeLabel: '41 • Kapanış',
      accentColor: '#059669',
      backgroundGradient: 'linear-gradient(135deg, #F4F6FA 0%, #EDF1F7 60%, #E5ECF6 100%)',
      visualDescription:
        'Hızlı çalışma ve toplumsal fayda kavramları dengeye gelir; yapay zekâ modelinden akıllı çöp kutusuna uzanan bütünleşik sistem kapanışı.',
      visualElements: [
        { id: 'closing-balance', label: 'Denge ve bütünleşik sistem', role: 'hero' },
      ],
      animations: [
        { id: 'a1', target: 'closing-balance', type: 'transform', startRatio: 0.2, endRatio: 0.92, description: 'İki kavram dengelenir ve bütünleşik sistem görünür.' },
      ],
      onScreenTexts: ['İyi model = Doğru + Güvenilir + Faydalı'],
      narrationScript:
        'Son olarak sana bir soru bırakalım. Sence bir yapay zekâ modelinin başarısını ölçerken hızlı karar vermesi mi, yoksa topluma sağladığı fayda mı daha öncelikli olmalıdır? Unutma, iyi bir model yalnızca hızlı çalışan değil, doğru, güvenilir ve insanların yaşamına fayda sağlayan modeldir.',
      narrationSegments: [
        {
          text: 'Son olarak sana bir soru bırakalım. Sence bir yapay zekâ modelinin başarısını ölçerken hızlı karar vermesi mi, yoksa topluma sağladığı fayda mı daha öncelikli olmalıdır?',
          pauseAfterSec: 5,
        },
        {
          text: 'Unutma, iyi bir model yalnızca hızlı çalışan değil, doğru, güvenilir ve insanların yaşamına fayda sağlayan modeldir.',
        },
      ],
    },
  ],
};
