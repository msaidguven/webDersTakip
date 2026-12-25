import type { PreviewLessonProject } from '../types';

const V4_BG = 'linear-gradient(135deg, #0F172A 0%, #1E293B 100%)';

export const sunumDosyasiOlusturmaV4Project: PreviewLessonProject = {
  id: 'preview-sunum-dosyasi-olusturma-v4',
  slug: 'sunum-dosyasi-olusturma-v4',
  gradeLabel: '5. Sınıf',
  subjectLabel: 'Bilişim Teknolojileri ve Yazılım',
  unitLabel: 'Dijital Ürün Tasarımı ve Geliştirme',
  topicTitle: 'Sunum Dosyası Oluşturma (v4 Pilot)',
  sourceRoute:
    '/5-sinif/bilisim-teknolojileri-ve-yazilim/dijital-urun-tasarimi-ve-gelistirme/sunum-dosyasi-olusturma',
  outcomes: [
    'BTY.5.2-7.a — Sunum ve sunum dosyası kavramlarını ayırt eder; adım adım nitelikli sunum oluşturur.',
  ],
  scenes: [
    {
      id: 'v4-scene-01-kanca',
      order: 1,
      title: 'Bu Sunumda Neler Yanlış?',
      subtitle: 'Görsel kaos ve ilk merak sorusu',
      learningObjective: 'Karmaşık ve uyumsuz tasarımın izleyiciyi yorduğunu fark etmek.',
      curriculumOutcome: 'BTY.5.2-7.a',
      phase: 'merak-uyandirma',
      durationSec: 17,
      transition: 'fade',
      visualDescription:
        'Gerçek illüstrasyonlu sınıf sahnesi üzerinde akıllı tahtada karmaşık bir slayt; DUR! anında donma ve soru kartı.',
      visualElements: [
        { id: 'classroom-bg', label: 'İllüstrasyonlu sınıf sahnesi', role: 'background' },
        { id: 'chaos-board', label: 'Karmaşık slayt maketi', role: 'hero' },
      ],
      animations: [
        { id: 'v4-a1', target: 'chaos-board', type: 'move', startRatio: 0, endRatio: 0.6, description: 'Karmaşık öğeler titrer.' },
        { id: 'v4-a2', target: 'chaos-board', type: 'reveal', startRatio: 0.6, endRatio: 1, description: 'Görüntü donar ve soru açılır.' },
      ],
      onScreenTexts: ['Bu karışıklığı nasıl düzeltiriz?'],
      narrationScript:
        'Arkadaşının hazırladığı bu sunuma bak. Her renk başka bağırıyor, yazılar birbirine girmiş! Dur! Sence bu karışıklığı nasıl düzeltiriz? Gel, sıfırdan profesyonel bir sunum yapalım.',
      narrationSegments: [
        {
          text: 'Arkadaşının hazırladığı bu sunuma bak. Her renk başka bağırıyor, yazılar birbirine girmiş!',
          pauseAfterSec: 0.4,
        },
        {
          text: 'Dur! Sence bu karışıklığı nasıl düzeltiriz?',
          pauseAfterSec: 1.5,
        },
        {
          text: 'Gel, sıfırdan profesyonel bir sunum yapalım.',
        },
      ],
      accentColor: '#0EA5E9',
      backgroundGradient: V4_BG,
      badgeLabel: 'v4 Pilot • 1 / 3',
    },
    {
      id: 'v4-scene-02-sunum-vs-dosya',
      order: 2,
      title: 'Sunum mu, Sunum Dosyası mı?',
      subtitle: 'Anlatım süreci ile dijital dosya farkı',
      learningObjective: 'Sunum ile sunum dosyası kavramlarını net biçimde ayırt etmek.',
      curriculumOutcome: 'BTY.5.2-7.a',
      phase: 'kavram-ayrimi',
      durationSec: 16,
      transition: 'slide-left',
      visualDescription:
        'İllüstrasyonlu stüdyo arka planında iki şık cam kart: solda canlı anlatım (Sunum), sağda kayıtlı .PPTX dosyası (Sunum Dosyası).',
      visualElements: [
        { id: 'studio-bg', label: 'Stüdyo illüstrasyonu', role: 'background' },
        { id: 'compare-cards', label: 'Sunum vs Sunum Dosyası', role: 'comparison' },
      ],
      animations: [
        { id: 'v4-a3', target: 'compare-cards', type: 'reveal', startRatio: 0.1, endRatio: 0.9, description: 'İki kavram sırayla açılır.' },
      ],
      onScreenTexts: ['Sunum: Canlı anlatım', 'Sunum Dosyası: Kayıtlı .PPTX'],
      narrationScript:
        'Önce iki kavramı ayıralım. Slaytlar ve görsellerle sınıfta yaptığın canlı anlatıma sunum denir. Bilgisayara kaydettiğin dijital hâliyse sunum dosyasıdır. Yani biri anlatım, diğeri kayıtlı dosya.',
      accentColor: '#14B8A6',
      backgroundGradient: V4_BG,
      badgeLabel: 'v4 Pilot • 2 / 3',
    },
    {
      id: 'v4-scene-03-canli-atolye',
      order: 3,
      title: 'Canlı Sunum Atölyesi',
      subtitle: 'Boş ekrandan eksiksiz sunuma adım adım',
      learningObjective: 'Planlama, 5 bölüm, tema, orantılı görsel ve yedeklemeyi bir bütün olarak görmek.',
      curriculumOutcome: 'BTY.5.2-7.a',
      phase: 'butuncul-ozet',
      durationSec: 23,
      transition: 'zoom-through',
      visualDescription:
        'İllüstrasyonlu yaratıcı çalışma alanı üzerinde canlı HTML/CSS sunum uygulaması; gerçek doğa görseli köşe tutamaçlarıyla 1:1 yerleşir ve dosya yedeklenir.',
      visualElements: [
        { id: 'workspace-bg', label: 'Çalışma alanı illüstrasyonu', role: 'background' },
        { id: 'live-app', label: 'Canlı sunum penceresi', role: 'hero' },
      ],
      animations: [
        { id: 'v4-a4', target: 'live-app', type: 'transform', startRatio: 0, endRatio: 0.95, description: 'Slayt adım adım canlı inşa edilir.' },
      ],
      onScreenTexts: ['Planla', '5 Bölüm', 'Tema & Yazı', '1:1 Görsel', 'Kaydet & Yedekle'],
      narrationScript:
        'İşte sihir burada! Önce konu ve hedef kitleyi planlıyoruz. Sonra beş temel bölümü ekliyoruz. Uyumlu bir tema ve okunaklı yazıyla slaytı parlatıyoruz. Görseli köşeden tutarak orantılı yerleştiriyoruz. En sonda kaynakçayı ekleyip dosyamızı güvenle yedekliyoruz!',
      accentColor: '#0284C7',
      backgroundGradient: V4_BG,
      badgeLabel: 'v4 Pilot • 3 / 3',
    },
  ],
};
