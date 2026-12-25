import type { PreviewLessonProject } from '../types';

const SHORT_BG_GRADIENT = 'linear-gradient(135deg, #FEF9C3 0%, #FECDD3 100%)';

export const shortSunumDosyasiVeHazirlikAsamalariProject: PreviewLessonProject = {
  id: 'short-sunum-dosyasi-olusturma-sunum-dosyasi-ve-hazirlik-asamalari',
  slug: 'short-sunum-dosyasi-olusturma-sunum-dosyasi-ve-hazirlik-asamalari',
  gradeLabel: '5. Sınıf',
  subjectLabel: 'Bilişim Teknolojileri ve Yazılım',
  unitLabel: 'Dijital Ürün Tasarımı ve Geliştirme',
  topicTitle: 'Short: Sunum Dosyası ve Hazırlık Aşamaları',
  sourceRoute:
    '/5-sinif/bilisim-teknolojileri-ve-yazilim/dijital-urun-tasarimi-ve-gelistirme/sunum-dosyasi-olusturma',
  outcomes: [
    'Sunum ile sunum dosyası arasındaki farkı açıklar.',
    'Sunum hazırlamadan önce konu, amaç ve hedef kitle belirlemenin önemini kavrar.',
    'İçerik taslağını ve nitelikli bir sunumun beş temel bölümünü sıralar.',
  ],
  scenes: [
    {
      id: 'short-scene-01-kanca',
      order: 1,
      title: 'Sunumunu Böyle Hazırlama!',
      subtitle: 'Sunum vs Sunum Dosyası',
      learningObjective: 'Sunum ile sunum dosyası arasındaki farkı ilk 10 saniyede görsel olarak ayırt etmek.',
      curriculumOutcome: 'Sunum ile sunum dosyası kavramlarını açıklar.',
      phase: 'merak-uyandirma',
      durationSec: 11,
      transition: 'fade',
      visualDescription:
        'Kaos içinde uçuşan slaytlar, panikleyen chibi ve dev DUR damgası. Ardından solda projektör/sahne (Sunum), sağda parlayan kayıtlı klasör/USB (Sunum Dosyası).',
      visualElements: [
        { id: 'flying-slides', label: 'Uçuşan slayt kaosu', role: 'warning' },
        { id: 'presenter-stage', label: 'Sunum: Anlatım', role: 'comparison' },
        { id: 'usb-file', label: 'Sunum Dosyası: Kayıtlı Hâli', role: 'comparison' },
      ],
      animations: [
        {
          id: 'reveal-sunum',
          target: 'presenter-stage',
          type: 'highlight',
          startRatio: 0.42,
          endRatio: 0.72,
          description: 'Sunum ifadesinde sahne/projektör vurgulanır.',
        },
        {
          id: 'reveal-dosya',
          target: 'usb-file',
          type: 'highlight',
          startRatio: 0.72,
          endRatio: 0.96,
          description: 'Dosyasıdır ifadesinde kayıtlı USB/klasör vurgulanır.',
        },
      ],
      onScreenTexts: [
        'DUR!',
        'SUNUM: Sahnede anlatım',
        'DOSYA: Kayıtlı slaytlar',
      ],
      narrationScript:
        'Sunumunu böyle hazırlama! Dur! Slaytlar ve görsellerle anlatmana sunum denir. Bilgisayara kaydettiğin hâliyse sunum dosyasıdır!',
      accentColor: '#2563EB',
      backgroundGradient: SHORT_BG_GRADIENT,
      badgeLabel: 'Kanca • 9:16 Short',
    },
    {
      id: 'short-scene-02-hedef-kitle',
      order: 2,
      title: 'Kime Anlatacaksın?',
      subtitle: 'Konu • Amaç • Hedef Kitle',
      learningObjective: 'Çevre bilinci örneği üzerinden hedef kitleye göre içerik ve görsel seçimini karşılaştırmak.',
      curriculumOutcome: 'Konu, amaç ve hedef kitle belirlemenin önemini fark eder.',
      phase: 'uygulamali-karsilastirma',
      durationSec: 11,
      transition: 'slide-left',
      visualDescription:
        'Üstte Konu • Amaç • Hedef Kitle şeridi. Altta split-screen manga paneli: solda 5. sınıf arkadaşlarına eğlenceli çevre slaytı, sağda gözlüklü müdüre sade ve resmî grafik slaytı.',
      visualElements: [
        { id: 'trio-strip', label: 'Konu • Amaç • Hedef Kitle', role: 'process' },
        { id: 'split-kids', label: 'Arkadaşlara Renkli Panel', role: 'example' },
        { id: 'split-principal', label: 'Müdüre Sade Panel', role: 'example' },
      ],
      animations: [
        {
          id: 'stage-audience',
          target: 'split-kids',
          type: 'highlight',
          startRatio: 0.25,
          endRatio: 0.95,
          description: 'Anlatımda adı geçen hedef kitle paneli öne çıkar.',
        },
      ],
      onScreenTexts: [
        'Konu • Amaç • Hedef Kitle',
        'Arkadaşına: Renkli & Eğlenceli',
        'Müdüre: Sade & Net',
      ],
      narrationScript:
        'Hop! Önce üç şeyi sor: Konun ne? Amacın ne? Kime anlatacaksın? Arkadaşına renkli ve eğlenceli, müdüre ise sade ve net anlatırsın!',
      accentColor: '#0D9488',
      backgroundGradient: SHORT_BG_GRADIENT,
      badgeLabel: 'Çekirdek Fikir',
    },
    {
      id: 'short-scene-03-bes-bolum',
      order: 3,
      title: '5 Altın Bölüm',
      subtitle: 'Önce Kâğıtta İçerik Taslağı',
      learningObjective: 'İçerik taslağını ve nitelikli sunumun beş temel bölümünü sırayla tanımak.',
      curriculumOutcome: 'İçerik taslağı ve beş temel sunum bölümünü sıralar.',
      phase: 'kavram-ogretimi',
      durationSec: 11,
      transition: 'slide-left',
      visualDescription:
        '5 basamaklı çapraz oyun merdiveni / yolculuk haritası. Chibi karakter anlatımla senkron olarak her bölümde bir üst basamağa zıplar.',
      visualElements: [
        { id: 'stair-map', label: '5 Basamaklı Yolculuk', role: 'diagram' },
        { id: 'hopping-mascot', label: 'Basamak Zıplayan Karakter', role: 'hero' },
      ],
      animations: [
        {
          id: 'step-sync',
          target: 'hopping-mascot',
          type: 'move',
          startRatio: 0.22,
          endRatio: 0.95,
          description: 'Karakter seslendirmedeki her durakta bir basamak yükselir.',
        },
      ],
      onScreenTexts: [
        '1. Başlık',
        '2. Giriş',
        '3. Gelişme',
        '4. Özet',
        '5. Kaynakça',
      ],
      narrationScript:
        'Şimdi beş altın durak! Önce taslak yap: Başlık, giriş, gelişme, kısa özet ve mutlaka kaynakça!',
      accentColor: '#7C3AED',
      backgroundGradient: SHORT_BG_GRADIENT,
      badgeLabel: 'Pratik Kural',
    },
    {
      id: 'short-scene-04-soru-cta',
      order: 4,
      title: 'Sen Olsan Hangisi?',
      subtitle: 'Senaryo Sorusu',
      learningObjective: 'Hedef kitleye uygun sunum tasarımını gerçek bir senaryoda seçmek.',
      curriculumOutcome: 'Hedef kitleye göre içerik ve görsel seçimini değerlendirir.',
      phase: 'degerlendirme',
      durationSec: 11,
      transition: 'zoom-through',
      visualDescription:
        'İki manga kapısı: A (dans eden emojiler) vs B (sade yazı ve net grafik). Ortada dairesel geri sayım halkası; süre bitince B kapısı parlayıp açılır.',
      visualElements: [
        { id: 'door-a', label: 'A: Dans eden emojiler', role: 'comparison' },
        { id: 'door-b', label: 'B: Sade yazı ve net grafik', role: 'comparison' },
        { id: 'countdown-ring', label: 'Geri sayım halkası', role: 'annotation' },
      ],
      animations: [
        {
          id: 'reveal-answer',
          target: 'door-b',
          type: 'reveal',
          startRatio: 0.62,
          endRatio: 0.78,
          description: 'Bekleme sonrası B kapısı doğru cevap olarak vurgulanır.',
        },
      ],
      onScreenTexts: [
        'Ece müdüre sunum yapacak!',
        'A: Dans eden emojiler',
        'B: Sade yazı ve net grafik',
        'Cevap: B!',
        'Testi Derstakip.net\'te çöz!',
      ],
      narrationScript:
        'Sıra sende! Ece müdüre sunum yapacak. A, dans eden emojiler. B, sade yazı ve net grafik. Parmağınla göster! Cevap B! Konunun tamamını ve testini Derstakip.net\'te çöz!',
      narrationSegments: [
        {
          text: 'Sıra sende! Ece müdüre sunum yapacak. A, dans eden emojiler. B, sade yazı ve net grafik. Parmağınla göster!',
          pauseAfterSec: 2.4,
        },
        {
          text: 'Cevap B! Konunun tamamını ve testini Derstakip.net\'te çöz!',
        },
      ],
      accentColor: '#059669',
      backgroundGradient: SHORT_BG_GRADIENT,
      badgeLabel: 'Soru & Kapanış',
    },
  ],
};
