import type { PreviewLessonProject } from '../types';

const STAGE_BG = 'linear-gradient(135deg, #F4F6FA 0%, #EDF1F7 60%, #E5ECF6 100%)';
const BADGE_LABEL = '6. Sınıf • Bilişim Teknolojileri ve Yazılım • 14. Hafta';
const OUTCOME = 'BTY.6.4.4 — Kullanım haklarına göre lisans türlerini karşılaştırabilme';

export const lisansTurleriProject: PreviewLessonProject = {
  id: 'preview-lisans-turleri',
  slug: 'lisans-turleri',
  gradeLabel: '6. Sınıf',
  subjectLabel: 'Bilişim Teknolojileri ve Yazılım',
  unitLabel: 'Bilişim Etiği ve Siber Güvenlik',
  topicTitle: 'Lisans Türleri',
  sourceRoute:
    '/6-sinif/bilisim-teknolojileri-ve-yazilim/bilisim-etigi-ve-siber-guvenlik/lisans-turleri',
  outcomes: [OUTCOME],
  chapters: [
    {
      id: 'ch-1-lisans-ve-telif',
      title: '1. Lisans ve Telif Hakkı Temelleri',
      subtitle: 'Yazılım lisansı kavramı ve telif ilişkisi',
      sceneIds: ['license-hook', 'license-definition', 'copyright-license'],
    },
    {
      id: 'ch-2-lisans-turleri',
      title: '2. Yazılım Lisans Türleri',
      subtitle: 'Lisanslı, açık kaynak, freeware, shareware ve uygulama içi satın alma',
      sceneIds: [
        'proprietary-software',
        'open-source',
        'freeware',
        'shareware',
        'in-app-purchase',
        'license-comparison',
        'license-similarities',
      ],
    },
    {
      id: 'ch-3-guvenlik-ve-etik',
      title: '3. Güvenlik, Güvenilir İndirme ve Yapay Zekâ Etiği',
      subtitle: 'Crack riskleri, resmî mağazalar ve yapay zekâ sorumluluğu',
      sceneIds: [
        'crack-definition',
        'software-security-risks',
        'trusted-download-platforms',
        'download-verification',
        'ai-ethics',
      ],
    },
    {
      id: 'ch-4-dusunme-ve-ozet',
      title: '4. Düşünme Etkinlikleri ve Özet',
      subtitle: 'Günlük hayat örnekleri, karşılaştırma ve kapanış',
      sceneIds: [
        'reflection-license',
        'reflection-freeware-open-source',
        'reflection-daily-examples',
        'reflection-crack',
        'reflection-download-check',
        'license-summary',
        'final-reflection',
      ],
    },
  ],
  scenes: [
    // SAHNE 01
    {
      id: 'license-hook',
      order: 0,
      title: 'Ücretsiz İndirme, Sınırsız Hak mı?',
      subtitle: 'LİSANS TÜRLERİ',
      learningObjective:
        'Ücretsiz indirmenin sınırsız kullanım hakkı anlamına gelmediğini fark ettirmek.',
      curriculumOutcome: OUTCOME,
      phase: 'merak-uyandirma',
      durationSec: 22,
      transition: 'zoom-through',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Bilgisayar ekranında ücretsiz bir uygulama indirme arayüzü görünür; kullanıcı kaynak kodunu açmaya çalıştığında erişim engeli belirir ve lisans sözleşmesi öne çıkar.',
      visualElements: [
        { id: 'download-ui', label: 'Uygulama indirme ekranı', role: 'input' },
        { id: 'code-lock', label: 'Kapalı kaynak kodu penceresi', role: 'warning' },
        { id: 'license-doc', label: 'Lisans belgesi', role: 'output' },
      ],
      animations: [
        {
          id: 'a1',
          target: 'download-ui',
          type: 'reveal',
          startRatio: 0,
          endRatio: 0.25,
          description: 'Uygulama indirme işlemi başlar.',
        },
        {
          id: 'a2',
          target: 'code-lock',
          type: 'transform',
          startRatio: 0.25,
          endRatio: 0.72,
          description: 'Kaynak kodu penceresi açılmaya çalışır ve erişim kapalı kalır.',
        },
        {
          id: 'a3',
          target: 'license-doc',
          type: 'highlight',
          startRatio: 0.72,
          endRatio: 1,
          description: 'Lisans belgesi ve konu başlığı belirir.',
        },
      ],
      onScreenTexts: ['Ücretsiz indirmek', 'Sınırsız hak mı?', 'LİSANS TÜRLERİ'],
      narrationScript:
        'Bir uygulamayı ücretsiz indirdiğini düşün. Şimdi bu uygulamanın içindeki kodları değiştirmek istediğini hayal et. Peki, uygulamayı ücretsiz indirmiş olman sana bu hakkı verir mi? İşte bu sorunun cevabı yazılım lisanslarında saklı.',
      narrationSegments: [
        { text: 'Bir uygulamayı ücretsiz indirdiğini düşün.' },
        { text: 'Şimdi bu uygulamanın içindeki kodları değiştirmek istediğini hayal et.' },
        {
          text: 'Peki, uygulamayı ücretsiz indirmiş olman sana bu hakkı verir mi?',
          pauseAfterSec: 2.5,
        },
        { text: 'İşte bu sorunun cevabı yazılım lisanslarında saklı.' },
      ],
    },

    // SAHNE 02
    {
      id: 'license-definition',
      order: 1,
      title: 'Yazılım Lisansı',
      subtitle: 'Kullanım hakları ve yasal sözleşme',
      learningObjective:
        'Lisans sözleşmesinin kullanım haklarını ve sınırlarını belirlediğini öğretmek.',
      curriculumOutcome: OUTCOME,
      phase: 'kavram-ogretimi',
      durationSec: 22,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Yazılım kurulum arayüzü ve kullanım koşulları üzerinde imleç ilerler; kullanım, kopyalama ve değiştirme satırları aydınlanarak kabul düğmesi etkinleşir.',
      visualElements: [
        { id: 'installer-ui', label: 'Kurulum ekranı', role: 'hero' },
        { id: 'license-clauses', label: 'Sözleşme maddeleri', role: 'detail' },
        { id: 'accept-btn', label: 'Kabul düğmesi', role: 'output' },
      ],
      animations: [
        {
          id: 'a1',
          target: 'installer-ui',
          type: 'reveal',
          startRatio: 0,
          endRatio: 0.3,
          description: 'Sınırsız erişim simgesi devre dışı kalır.',
        },
        {
          id: 'a2',
          target: 'license-clauses',
          type: 'camera-zoom',
          startRatio: 0.3,
          endRatio: 0.72,
          description: 'Lisans başlığı ve sözleşme maddeleri yakınlaşır.',
        },
        {
          id: 'a3',
          target: 'accept-btn',
          type: 'highlight',
          startRatio: 0.72,
          endRatio: 1,
          description: 'İmleç kabul düğmesine tıklar.',
        },
      ],
      onScreenTexts: ['YAZILIM LİSANSI', 'Kullanım hakları', 'Yasal sözleşme'],
      narrationScript:
        'Bir yazılımı bilgisayarımıza veya telefonumuza yüklediğimizde onu sınırsız kullanma hakkı kazanmayız. Lisans, yazılımın hangi şartlarla kullanılabileceğini belirleyen yasal sözleşmedir. Kurulum sırasında karşımıza çıkan kullanım koşullarını kabul ettiğimizde bu sözleşmeyi de kabul etmiş oluruz.',
      narrationSegments: [
        {
          text: 'Bir yazılımı bilgisayarımıza veya telefonumuza yüklediğimizde onu sınırsız kullanma hakkı kazanmayız.',
        },
        {
          text: 'Lisans, yazılımın hangi şartlarla kullanılabileceğini belirleyen yasal sözleşmedir.',
        },
        {
          text: 'Kurulum sırasında karşımıza çıkan kullanım koşullarını kabul ettiğimizde bu sözleşmeyi de kabul etmiş oluruz.',
        },
      ],
    },

    // SAHNE 03
    {
      id: 'copyright-license',
      order: 2,
      title: 'Emeğin Korunması',
      subtitle: 'Telif hakkı ve lisans ilişkisi',
      learningObjective:
        'Telif hakkı ile lisansın birbirini tamamlayan iki kavram olduğunu öğretmek.',
      curriculumOutcome: OUTCOME,
      phase: 'kavram-ogretimi',
      durationSec: 19,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Bilgisayar başında çalışan programcı fotoğrafından yazılım ürünü ve telif belgesi oluşur; kopyalama, dağıtma ve değiştirme hakları ile kullanıcıya giden lisans bağlantısı kurulur.',
      visualElements: [
        { id: 'programmer-photo', label: 'Programcı fotoğrafı', role: 'source' },
        { id: 'copyright-badge', label: 'Telif hakkı belgesi', role: 'concept' },
        { id: 'license-flow', label: 'Lisans kullanım koşulları', role: 'output' },
      ],
      animations: [
        {
          id: 'a1',
          target: 'programmer-photo',
          type: 'reveal',
          startRatio: 0,
          endRatio: 0.28,
          description: 'Programcı fotoğrafı ve yazılım ürünü görünür.',
        },
        {
          id: 'a2',
          target: 'copyright-badge',
          type: 'travel',
          startRatio: 0.28,
          endRatio: 0.68,
          description: 'Telif belgesi ve üç temel hak açılır.',
        },
        {
          id: 'a3',
          target: 'license-flow',
          type: 'slide-in',
          startRatio: 0.68,
          endRatio: 1,
          description: 'Lisans belgesi kullanıcı tarafına hareket eder.',
        },
      ],
      onScreenTexts: [
        'TELİF HAKKI',
        'Eser sahibinin hakları',
        'LİSANS',
        'Kullanım koşulları',
      ],
      narrationScript:
        'Bir yazılımın arkasında onu geliştirmek için emek veren programcılar vardır. Telif hakkı, bu kişilerin eserlerini korur. Eser sahibinin kopyalama, dağıtma ve değiştirme gibi hakları bulunur. Lisans ise kullanıcıların bu haklardan hangi şartlarla yararlanabileceğini açıklar.',
      narrationSegments: [
        { text: 'Bir yazılımın arkasında onu geliştirmek için emek veren programcılar vardır.' },
        { text: 'Telif hakkı, bu kişilerin eserlerini korur.' },
        { text: 'Eser sahibinin kopyalama, dağıtma ve değiştirme gibi hakları bulunur.' },
        {
          text: 'Lisans ise kullanıcıların bu haklardan hangi şartlarla yararlanabileceğini açıklar.',
        },
      ],
    },

    // SAHNE 04
    {
      id: 'proprietary-software',
      order: 3,
      title: 'Lisanslı Yazılım',
      subtitle: 'Ücretli kullanım ve kapalı kaynak kodu',
      learningObjective:
        'Özel mülk yazılımın kullanım hakkı, ücret ve kaynak kodu özelliklerini öğretmek.',
      curriculumOutcome: OUTCOME,
      phase: 'kavram-ogretimi',
      durationSec: 24,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Resmî yazılım satın alma ekranında ödeme yapıldığında lisans anahtarı ve kullanım izni verilir, ancak kaynak kodu penceresi kilitli kalır.',
      visualElements: [
        { id: 'store-checkout', label: 'Satın alma ekranı', role: 'input' },
        { id: 'license-key', label: 'Lisans anahtarı', role: 'output' },
        { id: 'closed-source', label: 'Kapalı kaynak kodu', role: 'warning' },
      ],
      animations: [
        {
          id: 'a1',
          target: 'store-checkout',
          type: 'reveal',
          startRatio: 0,
          endRatio: 0.3,
          description: 'Satın alma işlemi ve sahiplik ayrımı görünür.',
        },
        {
          id: 'a2',
          target: 'license-key',
          type: 'transform',
          startRatio: 0.3,
          endRatio: 0.65,
          description: 'Lisans anahtarı belirir ve yazılım açılır.',
        },
        {
          id: 'a3',
          target: 'closed-source',
          type: 'highlight',
          startRatio: 0.65,
          endRatio: 1,
          description: 'Kaynak kodu penceresi kapalı kalır.',
        },
      ],
      onScreenTexts: [
        'LİSANSLI YAZILIM',
        'Genellikle ücretli',
        'Kaynak kodu kapalı',
        'Kullanım izni',
      ],
      narrationScript:
        'Lisanslı yazılımlar genellikle ücret karşılığında edinilir. Ancak ödeme yaptığımızda yazılımın sahibi olmayız; yalnızca belirlenen koşullarla kullanma hakkı kazanırız. Bu yazılımlarda kaynak kodları genellikle gizlidir. Kullanıcılar kodları izinsiz değiştiremez, kopyalayamaz veya başkalarına dağıtamaz.',
      narrationSegments: [
        { text: 'Lisanslı yazılımlar genellikle ücret karşılığında edinilir.' },
        {
          text: 'Ancak ödeme yaptığımızda yazılımın sahibi olmayız; yalnızca belirlenen koşullarla kullanma hakkı kazanırız.',
        },
        { text: 'Bu yazılımlarda kaynak kodları genellikle gizlidir.' },
        {
          text: 'Kullanıcılar kodları izinsiz değiştiremez, kopyalayamaz veya başkalarına dağıtamaz.',
        },
      ],
    },

    // SAHNE 05
    {
      id: 'open-source',
      order: 4,
      title: 'Açık Kaynak Kod',
      subtitle: 'İncelenebilir, değiştirilebilir ve paylaşılabilir',
      learningObjective:
        'Açık kaynak yazılımın görüntülenme, değiştirilme ve dağıtılma özelliklerini öğretmek.',
      curriculumOutcome: OUTCOME,
      phase: 'kavram-ogretimi',
      durationSec: 25,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#059669',
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Gerçek Linux masaüstü görüntüsü ile gerçek kaynak kodu editörü yan yana açılır; bir kod satırı güncellenir ve yeni sürüm paylaşılır.',
      visualElements: [
        { id: 'linux-screen', label: 'Linux masaüstü görüntüsü', role: 'hero' },
        { id: 'code-editor', label: 'Kaynak kodu editörü', role: 'process' },
        { id: 'new-release', label: 'Güncellenen sürüm', role: 'output' },
      ],
      animations: [
        {
          id: 'a1',
          target: 'linux-screen',
          type: 'reveal',
          startRatio: 0,
          endRatio: 0.25,
          description: 'Gerçek Linux masaüstü ve kod penceresi açılır.',
        },
        {
          id: 'a2',
          target: 'code-editor',
          type: 'transform',
          startRatio: 0.25,
          endRatio: 0.68,
          description: 'Kod satırı değişir ve paylaşım alanına aktarılır.',
        },
        {
          id: 'a3',
          target: 'new-release',
          type: 'highlight',
          startRatio: 0.68,
          endRatio: 1,
          description: 'Yeni sürüm görünür.',
        },
      ],
      onScreenTexts: [
        'AÇIK KAYNAK',
        'Kodlar görüntülenebilir',
        'Değiştirilebilir',
        'Paylaşılabilir',
        'Linux',
      ],
      narrationScript:
        'Bazı yazılımlarda kaynak kodları gizlenmez. Açık kaynak kodlu yazılımlarda herkes kodları inceleyebilir. Lisans koşullarına uyarak kodları değiştirebilir ve yazılımı başkalarıyla paylaşabilir. Linux, açık kaynak kodlu yazılımlara bir örnektir. Böylece farklı geliştiriciler yazılımın gelişmesine katkı sağlayabilir.',
      narrationSegments: [
        { text: 'Bazı yazılımlarda kaynak kodları gizlenmez.' },
        { text: 'Açık kaynak kodlu yazılımlarda herkes kodları inceleyebilir.' },
        {
          text: 'Lisans koşullarına uyarak kodları değiştirebilir ve yazılımı başkalarıyla paylaşabilir.',
        },
        { text: 'Linux, açık kaynak kodlu yazılımlara bir örnektir.' },
        { text: 'Böylece farklı geliştiriciler yazılımın gelişmesine katkı sağlayabilir.' },
      ],
    },

    // SAHNE 06
    {
      id: 'freeware',
      order: 5,
      title: 'Freeware',
      subtitle: 'Ücretsiz kullanım, kapalı kaynak kodu',
      learningObjective:
        'Freeware yazılımların ücretsiz kullanıldığını ancak kaynak kodlarının genellikle kapalı olduğunu öğretmek.',
      curriculumOutcome: OUTCOME,
      phase: 'kavram-ayrimi',
      durationSec: 18,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Sol tarafta ücretsiz kullanım ekranı tam net görünürken sağ tarafta kaynak koduna erişim denemesi kapalı kalır.',
      visualElements: [
        { id: 'free-usage', label: 'Ücretsiz kullanım', role: 'hero' },
        { id: 'locked-code', label: 'Kapalı kod erişimi', role: 'comparison' },
      ],
      animations: [
        {
          id: 'a1',
          target: 'free-usage',
          type: 'reveal',
          startRatio: 0,
          endRatio: 0.45,
          description: 'Ücretsiz kullanım ve sıfır ücret alanı etkinleşir.',
        },
        {
          id: 'a2',
          target: 'locked-code',
          type: 'compare',
          startRatio: 0.45,
          endRatio: 1,
          description: 'Kod erişim denemesi başarısız olur ve düzenleme devre dışı kalır.',
        },
      ],
      onScreenTexts: ['FREEWARE', 'Ücretsiz kullanım', 'Kaynak kodu kapalı'],
      narrationScript:
        'Freeware, kullanıcıların herhangi bir ücret ödemeden kullanabildiği yazılımdır. Bu yazılımlar ücretsiz sunulur ancak kaynak kodları genellikle kapalıdır. Yani programı ücretsiz kullanabilirsin fakat kodlarını inceleyemez veya istediğin gibi değiştiremezsin.',
      narrationSegments: [
        {
          text: 'Freeware, kullanıcıların herhangi bir ücret ödemeden kullanabildiği yazılımdır.',
        },
        {
          text: 'Bu yazılımlar ücretsiz sunulur ancak kaynak kodları genellikle kapalıdır.',
        },
        {
          text: 'Yani programı ücretsiz kullanabilirsin fakat kodlarını inceleyemez veya istediğin gibi değiştiremezsin.',
        },
      ],
    },

    // SAHNE 07
    {
      id: 'shareware',
      order: 6,
      title: 'Shareware',
      subtitle: 'Süre veya özellik sınırlı deneme sürümü',
      learningObjective:
        'Shareware yazılımların zaman veya özellik bakımından sınırlandırılmış deneme sürümü olduğunu öğretmek.',
      curriculumOutcome: OUTCOME,
      phase: 'kavram-ogretimi',
      durationSec: 23,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#D97706',
      backgroundGradient: STAGE_BG,
      visualDescription:
        '15 günlük deneme süresi zaman çizelgesi ilerler; gün sayacı sıfıra ulaştığında ücretli lisans satın alma ekranı ve sınırlı özellikler görünür.',
      visualElements: [
        { id: 'trial-timeline', label: '15 günlük zaman çizelgesi', role: 'hero' },
        { id: 'license-prompt', label: 'Lisans satın alma ekranı', role: 'output' },
        { id: 'feature-limits', label: 'Özellik sınırları', role: 'detail' },
      ],
      animations: [
        {
          id: 'a1',
          target: 'trial-timeline',
          type: 'travel',
          startRatio: 0,
          endRatio: 0.45,
          description: '15 günlük sayaç geriye doğru ilerler.',
        },
        {
          id: 'a2',
          target: 'license-prompt',
          type: 'reveal',
          startRatio: 0.45,
          endRatio: 0.75,
          description: 'Süre dolduğunda lisans satın alma ekranı açılır.',
        },
        {
          id: 'a3',
          target: 'feature-limits',
          type: 'highlight',
          startRatio: 0.75,
          endRatio: 1,
          description: 'Ücretsiz ve kilitli özellikler görünür.',
        },
      ],
      onScreenTexts: ['SHAREWARE', 'Deneme sürümü', '15 gün', 'Süre veya özellik sınırı'],
      narrationScript:
        'Shareware, bir yazılımın belirli bir süre veya sınırlı özelliklerle ücretsiz denenebilmesidir. Örneğin bir programı on beş gün boyunca kullanabilirsin. Deneme süresi dolduğunda kullanmaya devam etmek için ücretli lisans alman gerekir. Bazı programlarda ise yalnızca belirli özellikler ücretsiz sunulur.',
      narrationSegments: [
        {
          text: 'Shareware, bir yazılımın belirli bir süre veya sınırlı özelliklerle ücretsiz denenebilmesidir.',
        },
        { text: 'Örneğin bir programı on beş gün boyunca kullanabilirsin.' },
        {
          text: 'Deneme süresi dolduğunda kullanmaya devam etmek için ücretli lisans alman gerekir.',
        },
        { text: 'Bazı programlarda ise yalnızca belirli özellikler ücretsiz sunulur.' },
      ],
    },

    // SAHNE 08
    {
      id: 'in-app-purchase',
      order: 7,
      title: 'Uygulama İçi Satın Alma',
      subtitle: 'Ücretsiz indirme, ücretli ek içerikler',
      learningObjective:
        'Ücretsiz indirilen uygulamalarda ek özelliklerin ücretli olabileceğini açıklamak.',
      curriculumOutcome: OUTCOME,
      phase: 'kavram-ogretimi',
      durationSec: 23,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Özgün oyun arayüzünde ilk seviye ücretsiz açılır; yeni seviye ve özel nesneler için uygulama içi satın alma penceresi belirir.',
      visualElements: [
        { id: 'game-ui', label: 'Oyun arayüzü', role: 'hero' },
        { id: 'locked-levels', label: 'Kilitli seviyeler', role: 'detail' },
        { id: 'iap-modal', label: 'Satın alma penceresi', role: 'output' },
      ],
      animations: [
        {
          id: 'a1',
          target: 'game-ui',
          type: 'reveal',
          startRatio: 0,
          endRatio: 0.4,
          description: 'Oyun indirilir ve ilk seviye açılır.',
        },
        {
          id: 'a2',
          target: 'locked-levels',
          type: 'transform',
          startRatio: 0.4,
          endRatio: 0.72,
          description: 'Kilitli seviyeler ve ek nesneler belirir.',
        },
        {
          id: 'a3',
          target: 'iap-modal',
          type: 'highlight',
          startRatio: 0.72,
          endRatio: 1,
          description: 'Uygulama içi satın alma penceresi açılır.',
        },
      ],
      onScreenTexts: [
        'UYGULAMA İÇİ SATIN ALMA',
        'Ücretsiz indirme',
        'Ücretli ek özellikler',
      ],
      narrationScript:
        'Bazı oyunları ve uygulamaları ücretsiz indirebiliriz. Ancak bu, içindeki bütün özelliklerin de ücretsiz olduğu anlamına gelmez. Örneğin bir oyunda ilk seviyeler ücretsiz olabilir. Yeni seviyeleri veya özel nesneleri açmak için uygulama içinden ödeme yapmak gerekebilir. Buna uygulama içi satın alma denir.',
      narrationSegments: [
        { text: 'Bazı oyunları ve uygulamaları ücretsiz indirebiliriz.' },
        { text: 'Ancak bu, içindeki bütün özelliklerin de ücretsiz olduğu anlamına gelmez.' },
        { text: 'Örneğin bir oyunda ilk seviyeler ücretsiz olabilir.' },
        {
          text: 'Yeni seviyeleri veya özel nesneleri açmak için uygulama içinden ödeme yapmak gerekebilir.',
        },
        { text: 'Buna uygulama içi satın alma denir.' },
      ],
    },

    // SAHNE 09
    {
      id: 'license-comparison',
      order: 8,
      title: 'Lisans Türleri Arasındaki Farklar',
      subtitle: 'Ücret, kaynak kodu ve süre karşılaştırması',
      learningObjective:
        'Lisans türlerini ücret, kaynak kodu ve kullanım süresi bakımından karşılaştırmak.',
      curriculumOutcome: OUTCOME,
      phase: 'uygulamali-karsilastirma',
      durationSec: 28,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Lisanslı, açık kaynak, freeware ve shareware türleri ücret, kaynak kodu erişimi ve süre ölçütlerine göre sırayla karşılaştırma tablosuna eklenir.',
      visualElements: [
        { id: 'row-proprietary', label: 'Lisanslı satırı', role: 'comparison' },
        { id: 'row-open-source', label: 'Açık kaynak satırı', role: 'comparison' },
        { id: 'row-freeware', label: 'Freeware satırı', role: 'comparison' },
        { id: 'row-shareware', label: 'Shareware satırı', role: 'comparison' },
      ],
      animations: [
        {
          id: 'a1',
          target: 'row-proprietary',
          type: 'reveal',
          startRatio: 0,
          endRatio: 0.25,
          description: 'Lisanslı yazılım satırı görünür.',
        },
        {
          id: 'a2',
          target: 'row-open-source',
          type: 'slide-in',
          startRatio: 0.25,
          endRatio: 0.5,
          description: 'Açık kaynak satırı açılır.',
        },
        {
          id: 'a3',
          target: 'row-freeware',
          type: 'slide-in',
          startRatio: 0.5,
          endRatio: 0.72,
          description: 'Freeware satırı açılır.',
        },
        {
          id: 'a4',
          target: 'row-shareware',
          type: 'highlight',
          startRatio: 0.72,
          endRatio: 1,
          description: 'Shareware açılır ve Freeware-Açık Kaynak farkı vurgulanır.',
        },
      ],
      onScreenTexts: [
        'LİSANSLI',
        'AÇIK KAYNAK',
        'FREEWARE',
        'SHAREWARE',
        'Ücret',
        'Kod erişimi',
        'Kullanım süresi',
      ],
      narrationScript:
        'Şimdi lisans türlerini birlikte karşılaştıralım. Lisanslı yazılımlar genellikle ücretlidir ve kaynak kodları kapalıdır. Açık kaynak yazılımlarda kodlar görüntülenebilir ve değiştirilebilir. Freeware ücretsiz kullanılır ancak kodları genellikle kapalıdır. Shareware ise süre veya özellik bakımından sınırlıdır. Gördüğün gibi ücretsiz olmak, açık kaynak olmakla aynı şey değildir.',
      narrationSegments: [
        { text: 'Şimdi lisans türlerini birlikte karşılaştıralım.' },
        { text: 'Lisanslı yazılımlar genellikle ücretlidir ve kaynak kodları kapalıdır.' },
        { text: 'Açık kaynak yazılımlarda kodlar görüntülenebilir ve değiştirilebilir.' },
        { text: 'Freeware ücretsiz kullanılır ancak kodları genellikle kapalıdır.' },
        { text: 'Shareware ise süre veya özellik bakımından sınırlıdır.' },
        { text: 'Gördüğün gibi ücretsiz olmak, açık kaynak olmakla aynı şey değildir.' },
      ],
    },

    // SAHNE 10
    {
      id: 'license-similarities',
      order: 9,
      title: 'Ortak Özellikler',
      subtitle: 'Her lisans türü kurallara dayanır',
      learningObjective:
        'Farklı lisans türlerinin ortak olarak yasal koşullara ve telif haklarına dayandığını öğretmek.',
      curriculumOutcome: OUTCOME,
      phase: 'kavram-ogretimi',
      durationSec: 21,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#059669',
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Dört farklı lisans türünden çıkan bağlantı çizgileri merkezdeki ortak lisans sözleşmesi ve telif hakkı belgesinde birleşir.',
      visualElements: [
        { id: 'four-types', label: 'Dört lisans türü', role: 'input' },
        { id: 'flow-lines', label: 'Birleşen akış çizgileri', role: 'process' },
        { id: 'common-rules', label: 'Ortak kullanım koşulları', role: 'output' },
      ],
      animations: [
        {
          id: 'a1',
          target: 'four-types',
          type: 'reveal',
          startRatio: 0,
          endRatio: 0.35,
          description: 'Dört lisans türü bir arada görünür.',
        },
        {
          id: 'a2',
          target: 'flow-lines',
          type: 'draw',
          startRatio: 0.35,
          endRatio: 0.72,
          description: 'Bağlantılar ortak sözleşme ve telif belgesine bağlanır.',
        },
        {
          id: 'a3',
          target: 'common-rules',
          type: 'highlight',
          startRatio: 0.72,
          endRatio: 1,
          description: 'Ücretsiz yazılımın da kurallı olduğu vurgulanır.',
        },
      ],
      onScreenTexts: [
        'ORTAK ÖZELLİKLER',
        'Kullanım koşulları',
        'Telif hakkı',
        'Ücretsiz = Kuralsız değil',
      ],
      narrationScript:
        'Farklı lisans türlerinin ortak yönleri de vardır. Hepsi belirli kullanım koşullarına dayanır. Kullanıcılar bu koşullara uymalı ve yazılımı geliştiren kişilerin telif haklarına saygı göstermelidir. Unutma, ücretsiz sunulan bir yazılım da kuralsız değildir.',
      narrationSegments: [
        { text: 'Farklı lisans türlerinin ortak yönleri de vardır.' },
        { text: 'Hepsi belirli kullanım koşullarına dayanır.' },
        {
          text: 'Kullanıcılar bu koşullara uymalı ve yazılımı geliştiren kişilerin telif haklarına saygı göstermelidir.',
        },
        { text: 'Unutma, ücretsiz sunulan bir yazılım da kuralsız değildir.' },
      ],
    },

    // SAHNE 11
    {
      id: 'crack-definition',
      order: 10,
      title: 'Crack İşlemi',
      subtitle: 'Lisans korumasına izinsiz müdahale',
      learningObjective:
        'Crack işleminin lisans korumasını yasa dışı yollarla kaldırmak olduğunu öğretmek.',
      curriculumOutcome: OUTCOME,
      phase: 'etik-guvenlik',
      durationSec: 21,
      transition: 'zoom-through',
      badgeLabel: BADGE_LABEL,
      accentColor: '#E11D48',
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Yazılımın lisans doğrulama ekranındaki kilit simgesine yakınlaşılır; yasa dışı müdahale ile kilit bozulur ve güvenilmeyen yazılım uyarısı görünür.',
      visualElements: [
        { id: 'license-shield', label: 'Lisans koruma kilidi', role: 'hero' },
        { id: 'tamper-alert', label: 'Müdahale uyarısı', role: 'warning' },
        { id: 'freeware-distinction', label: 'Yasal değil vurgusu', role: 'annotation' },
      ],
      animations: [
        {
          id: 'a1',
          target: 'license-shield',
          type: 'camera-zoom',
          startRatio: 0,
          endRatio: 0.4,
          description: 'Lisans koruması kilidi yakınlaşır.',
        },
        {
          id: 'a2',
          target: 'tamper-alert',
          type: 'transform',
          startRatio: 0.4,
          endRatio: 0.75,
          description: 'Kilit simgesi bozulur ve uyarı görünür.',
        },
        {
          id: 'a3',
          target: 'freeware-distinction',
          type: 'highlight',
          startRatio: 0.75,
          endRatio: 1,
          description: 'Freeware ile crack ayrımı belirginleşir.',
        },
      ],
      onScreenTexts: [
        'CRACK',
        'Lisans korumasına müdahale',
        'Yasal ücretsiz yazılım değildir',
      ],
      narrationScript:
        'Şimdi önemli bir kavrama bakalım: Crack. Crack, bir yazılımın lisans korumasının yasal olmayan yollarla değiştirilmesi veya kaldırılması işlemidir. Böylece ücretli bir program izinsiz kullanılabilir hâle getirilmeye çalışılır. Ancak bu işlem yasal bir ücretsiz kullanım yöntemi değildir.',
      narrationSegments: [
        { text: 'Şimdi önemli bir kavrama bakalım: Crack.' },
        {
          text: 'Crack, bir yazılımın lisans korumasının yasal olmayan yollarla değiştirilmesi veya kaldırılması işlemidir.',
        },
        { text: 'Böylece ücretli bir program izinsiz kullanılabilir hâle getirilmeye çalışılır.' },
        { text: 'Ancak bu işlem yasal bir ücretsiz kullanım yöntemi değildir.' },
      ],
    },

    // SAHNE 12
    {
      id: 'software-security-risks',
      order: 11,
      title: 'Güvenlik Riskleri',
      subtitle: 'Zararlı kod, veri kaybı ve yasal sonuçlar',
      learningObjective:
        'Lisanssız yazılımların zararlı yazılım, veri kaybı ve yasal risklerini kavratmak.',
      curriculumOutcome: OUTCOME,
      phase: 'etik-guvenlik',
      durationSec: 24,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#E11D48',
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Kırılmış dosya çalıştırıldığında zararlı kod uyarısı çıkar; şifre, dosya ve sistem simgeleri risk durumuna geçerken yasal ve etik uyarılar görünür.',
      visualElements: [
        { id: 'cracked-file', label: 'Kırılmış dosya', role: 'input' },
        { id: 'risk-icons', label: 'Şifre, dosya ve sistem riskleri', role: 'warning' },
        { id: 'legal-notice', label: 'Yasal ve etik uyarı', role: 'comparison' },
      ],
      animations: [
        {
          id: 'a1',
          target: 'cracked-file',
          type: 'reveal',
          startRatio: 0,
          endRatio: 0.3,
          description: 'Ücretsiz ve korsan ayrımı ile zararlı kod uyarısı görünür.',
        },
        {
          id: 'a2',
          target: 'risk-icons',
          type: 'transform',
          startRatio: 0.3,
          endRatio: 0.76,
          description: 'Şifre, dosya ve sistem simgeleri sırayla risk durumuna geçer.',
        },
        {
          id: 'a3',
          target: 'legal-notice',
          type: 'highlight',
          startRatio: 0.76,
          endRatio: 1,
          description: 'Yasal ve etik sorunlar vurgulanır.',
        },
      ],
      onScreenTexts: [
        'GÜVENLİK RİSKİ',
        'Şifre kaybı',
        'Dosya kaybı',
        'Sistem zararı',
        'Yasal ve etik risk',
      ],
      narrationScript:
        'Kırılmış yazılımlar yalnızca ücretsiz programlar değildir. Bu yazılımlara zararlı kodlar gizlenmiş olabilir. Böyle bir program cihaza bulaştığında şifrelerin çalınmasına, dosyaların bozulmasına veya bilgisayarın çalışamaz hâle gelmesine neden olabilir. Ayrıca lisanssız yazılım kullanmak yasal ve etik sorunlar da oluşturur.',
      narrationSegments: [
        { text: 'Kırılmış yazılımlar yalnızca ücretsiz programlar değildir.' },
        { text: 'Bu yazılımlara zararlı kodlar gizlenmiş olabilir.' },
        {
          text: 'Böyle bir program cihaza bulaştığında şifrelerin çalınmasına, dosyaların bozulmasına veya bilgisayarın çalışamaz hâle gelmesine neden olabilir.',
        },
        { text: 'Ayrıca lisanssız yazılım kullanmak yasal ve etik sorunlar da oluşturur.' },
      ],
    },

    // SAHNE 13
    {
      id: 'trusted-download-platforms',
      order: 12,
      title: 'Güvenilir İndirme',
      subtitle: 'Resmî uygulama mağazalarını tercih etmek',
      learningObjective:
        'Resmî uygulama mağazalarının tercih edilmesini öğretmek.',
      curriculumOutcome: OUTCOME,
      phase: 'etik-guvenlik',
      durationSec: 22,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#059669',
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Google Play Store, Apple App Store ve Microsoft Store resmî simgeleriyle güvenlik kontrolü gösterilir; bilinmeyen indirme sitesi uyarıyla ayrılır.',
      visualElements: [
        { id: 'official-stores', label: 'Resmî uygulama mağazaları', role: 'hero' },
        { id: 'security-scan', label: 'Güvenlik kontrolü', role: 'process' },
        { id: 'unknown-site', label: 'Bilinmeyen site uyarısı', role: 'warning' },
      ],
      animations: [
        {
          id: 'a1',
          target: 'official-stores',
          type: 'reveal',
          startRatio: 0,
          endRatio: 0.45,
          description: 'Üç resmî mağaza sırayla belirir.',
        },
        {
          id: 'a2',
          target: 'security-scan',
          type: 'scan',
          startRatio: 0.45,
          endRatio: 0.72,
          description: 'Güvenlik kontrolü animasyonu çalışır.',
        },
        {
          id: 'a3',
          target: 'unknown-site',
          type: 'compare',
          startRatio: 0.72,
          endRatio: 1,
          description: 'Bilinmeyen indirme kaynağı uyarıyla ayrılır.',
        },
      ],
      onScreenTexts: [
        'GÜVENİLİR KAYNAKLAR',
        'Google Play Store',
        'App Store',
        'Microsoft Store',
        'Bilinmeyen kaynaklardan kaçın',
      ],
      narrationScript:
        'Bir yazılım indirirken nereden indirdiğimize dikkat etmeliyiz. Google Play Store, App Store ve Microsoft Store gibi resmî platformlar tercih edilmelidir. Bu mağazalar uygulamaları güvenlik kontrollerinden geçirerek kullanıcılarla buluşturur. Bilinmeyen internet sitelerinden dosya indirmek ise tehlikeli olabilir.',
      narrationSegments: [
        { text: 'Bir yazılım indirirken nereden indirdiğimize dikkat etmeliyiz.' },
        {
          text: 'Google Play Store, App Store ve Microsoft Store gibi resmî platformlar tercih edilmelidir.',
        },
        {
          text: 'Bu mağazalar uygulamaları güvenlik kontrollerinden geçirerek kullanıcılarla buluşturur.',
        },
        { text: 'Bilinmeyen internet sitelerinden dosya indirmek ise tehlikeli olabilir.' },
      ],
    },

    // SAHNE 14
    {
      id: 'download-verification',
      order: 13,
      title: 'İndirmeden Önce Kontrol',
      subtitle: 'Lisans, yayıncı ve izinleri incelemek',
      learningObjective:
        'Lisans bilgisi, yayıncı ve izinlerin incelenmesini öğretmek.',
      curriculumOutcome: OUTCOME,
      phase: 'dogrulama',
      durationSec: 23,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Resmî mağaza uygulama sayfasında imleç sırayla lisans/ücret bilgisi, yayıncı bilgisi ve istenen izinler alanlarını kontrol eder.',
      visualElements: [
        { id: 'store-page', label: 'Uygulama mağazası sayfası', role: 'hero' },
        { id: 'check-steps', label: 'Üç kontrol adımı', role: 'process' },
        { id: 'safe-install', label: 'Bilinçli indirme onayı', role: 'output' },
      ],
      animations: [
        {
          id: 'a1',
          target: 'store-page',
          type: 'reveal',
          startRatio: 0,
          endRatio: 0.35,
          description: 'Lisans ve ücret bilgisi kontrol edilir.',
        },
        {
          id: 'a2',
          target: 'check-steps',
          type: 'travel',
          startRatio: 0.35,
          endRatio: 0.78,
          description: 'Yayıncı bilgisi ve uygulama izinleri sırayla incelenir.',
        },
        {
          id: 'a3',
          target: 'safe-install',
          type: 'highlight',
          startRatio: 0.78,
          endRatio: 1,
          description: 'Üç kontrol tamamlanarak güvenli seçim onaylanır.',
        },
      ],
      onScreenTexts: [
        'İNDİRMEDEN ÖNCE',
        'Lisans ve ücret',
        'Yayıncı bilgisi',
        'Uygulama izinleri',
      ],
      narrationScript:
        'Bir uygulamayı indirmeden önce birkaç noktayı kontrol etmeliyiz. Önce uygulamanın lisans ve ücret bilgilerine bakmalıyız. Sonra uygulamayı yayınlayan kişinin veya kurumun kim olduğunu incelemeliyiz. Son olarak uygulamanın istediği izinleri kontrol etmeliyiz. Böylece daha bilinçli ve güvenli bir seçim yapabiliriz.',
      narrationSegments: [
        { text: 'Bir uygulamayı indirmeden önce birkaç noktayı kontrol etmeliyiz.' },
        { text: 'Önce uygulamanın lisans ve ücret bilgilerine bakmalıyız.' },
        { text: 'Sonra uygulamayı yayınlayan kişinin veya kurumun kim olduğunu incelemeliyiz.' },
        { text: 'Son olarak uygulamanın istediği izinleri kontrol etmeliyiz.' },
        { text: 'Böylece daha bilinçli ve güvenli bir seçim yapabiliriz.' },
      ],
    },

    // SAHNE 15
    {
      id: 'ai-ethics',
      order: 14,
      title: 'Yapay Zekâ ve Etik',
      subtitle: 'Adalet, doğruluk, telif ve sorumluluk',
      learningObjective:
        'Yapay zekâ kullanımında adalet, doğruluk, telif ve sorumluluk kavramlarını öğretmek.',
      curriculumOutcome: OUTCOME,
      phase: 'etik-guvenlik',
      durationSec: 27,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Gerçek sunucu donanımı ve yapay zekâ arayüzü üzerinde üretilen yanıt güvenilir kaynaklarla karşılaştırılır; adalet, doğruluk, telif ve sorumluluk ilkeleri belirir.',
      visualElements: [
        { id: 'ai-hardware', label: 'Sunucu donanımı ve AI arayüzü', role: 'source' },
        { id: 'fact-check', label: 'Kaynak doğrulama', role: 'process' },
        { id: 'ethics-pillars', label: 'Dört etik ilke', role: 'output' },
      ],
      animations: [
        {
          id: 'a1',
          target: 'ai-hardware',
          type: 'reveal',
          startRatio: 0,
          endRatio: 0.3,
          description: 'Yapay zekâ arayüzü ve doğrulama uyarısı görünür.',
        },
        {
          id: 'a2',
          target: 'fact-check',
          type: 'compare',
          startRatio: 0.3,
          endRatio: 0.72,
          description: 'Güvenilir kaynaklar ve telif kuralları açılır.',
        },
        {
          id: 'a3',
          target: 'ethics-pillars',
          type: 'highlight',
          startRatio: 0.72,
          endRatio: 1,
          description: 'Adalet, doğruluk, telif ve sorumluluk sırayla belirir.',
        },
      ],
      onScreenTexts: ['YAPAY ZEKÂ ETİĞİ', 'Adalet', 'Doğruluk', 'Telif', 'Sorumluluk'],
      narrationScript:
        'Yapay zekâ araçları da insanlar tarafından geliştirilen yazılımlardır. Bu araçlar her zaman doğru sonuç vermeyebilir. Bu nedenle yapay zekânın ürettiği bilgileri farklı ve güvenilir kaynaklardan kontrol etmeliyiz. Ayrıca oluşturulan içerikleri kullanırken telif ve lisans kurallarına dikkat etmeliyiz. Yapay zekâ etiği; adalet, doğruluk, telif ve sorumluluk gibi konuları kapsar.',
      narrationSegments: [
        { text: 'Yapay zekâ araçları da insanlar tarafından geliştirilen yazılımlardır.' },
        { text: 'Bu araçlar her zaman doğru sonuç vermeyebilir.' },
        {
          text: 'Bu nedenle yapay zekânın ürettiği bilgileri farklı ve güvenilir kaynaklardan kontrol etmeliyiz.',
        },
        { text: 'Ayrıca oluşturulan içerikleri kullanırken telif ve lisans kurallarına dikkat etmeliyiz.' },
        {
          text: 'Yapay zekâ etiği; adalet, doğruluk, telif ve sorumluluk gibi konuları kapsar.',
        },
      ],
    },

    // SAHNE 16
    {
      id: 'reflection-license',
      order: 15,
      title: 'Sözleşmeyi Okumadan Kabul Etmek',
      subtitle: 'Düşünme etkinliği • Lisans sözleşmesi',
      learningObjective:
        'Lisans sözleşmesini okumadan kabul etmenin risklerini değerlendirmek.',
      curriculumOutcome: OUTCOME,
      phase: 'dusunme-ve-degerlendirme',
      durationSec: 28,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#D97706',
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Kurulum ekranındaki uzun sözleşmede imleç okumadan kabul düğmesine yönelir; düşünme süresi sonrası telif ihlali ve veri koşulları riski açılır.',
      visualElements: [
        { id: 'long-agreement', label: 'Uzun lisans sözleşmesi', role: 'hero' },
        { id: 'think-question', label: 'Düşünme sorusu', role: 'concept' },
        { id: 'two-risks', label: 'Telif ve veri riskleri', role: 'output' },
      ],
      animations: [
        {
          id: 'a1',
          target: 'long-agreement',
          type: 'reveal',
          startRatio: 0,
          endRatio: 0.35,
          description: 'Sözleşme açılır ve imleç kabul düğmesine gider.',
        },
        {
          id: 'a2',
          target: 'think-question',
          type: 'highlight',
          startRatio: 0.35,
          endRatio: 0.6,
          description: 'Düşünme sorusu ve 3 saniyelik sayaç çalışır.',
        },
        {
          id: 'a3',
          target: 'two-risks',
          type: 'slide-in',
          startRatio: 0.6,
          endRatio: 1,
          description: 'Telif hakkı ihlali ve kişisel veri riski açılır.',
        },
      ],
      onScreenTexts: ['DÜŞÜN', 'Okumadan kabul etmek?', 'Telif ihlali', 'Veri koşulları'],
      narrationScript:
        'Bir yazılım yüklediğini düşün. Karşına uzun bir lisans sözleşmesi çıktı ve sen okumadan kabul ettin. Peki, bu davranış hangi sorunlara yol açabilir? Biraz düşün. Kullanıcı, izin verilmeyen kullanım sınırlarını bilmediği için telif hakkı ihlali yapabilir. Ayrıca kişisel verilerin nasıl işlendiğini fark etmeden onaylamış olabilir.',
      narrationSegments: [
        { text: 'Bir yazılım yüklediğini düşün.' },
        { text: 'Karşına uzun bir lisans sözleşmesi çıktı ve sen okumadan kabul ettin.' },
        { text: 'Peki, bu davranış hangi sorunlara yol açabilir?', pauseAfterSec: 3 },
        {
          text: 'Kullanıcı, izin verilmeyen kullanım sınırlarını bilmediği için telif hakkı ihlali yapabilir. Ayrıca kişisel verilerin nasıl işlendiğini fark etmeden onaylamış olabilir.',
        },
      ],
    },

    // SAHNE 17
    {
      id: 'reflection-freeware-open-source',
      order: 16,
      title: 'Ücretsiz Olmak Açık Kaynak Olmak mı?',
      subtitle: 'Karşılaştır • Freeware ve Açık Kaynak',
      learningObjective:
        'Freeware ile açık kaynak yazılımın kaynak kodu bakımından farkını açıklamak.',
      curriculumOutcome: OUTCOME,
      phase: 'karsilastirma',
      durationSec: 31,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: STAGE_BG,
      visualDescription:
        'İki ücretsiz program yan yana görünür; birinin kaynak kodu kapalı diğerininki açıkken düşünme süresi sonrası freeware ve açık kaynak etiketleri açılır.',
      visualElements: [
        { id: 'program-a', label: 'Program 1 (Kod kapalı)', role: 'comparison' },
        { id: 'program-b', label: 'Program 2 (Kod açık)', role: 'comparison' },
      ],
      animations: [
        {
          id: 'a1',
          target: 'program-a',
          type: 'reveal',
          startRatio: 0,
          endRatio: 0.4,
          description: 'İki ücretsiz program ve kod erişim durumları görünür.',
        },
        {
          id: 'a2',
          target: 'program-b',
          type: 'transform',
          startRatio: 0.4,
          endRatio: 1,
          description: 'Düşünme süresi sonrası Freeware ve Açık Kaynak etiketleri ile kod düzenlemesi açılır.',
        },
      ],
      onScreenTexts: [
        'İKİSİ DE ÜCRETSİZ',
        'FREEWARE',
        'Kod kapalı',
        'AÇIK KAYNAK',
        'Kod açık',
      ],
      narrationScript:
        'İki program düşün. İkisi de ücretsiz. Ancak birincisinin kaynak kodları kapalı, ikincisinin kaynak kodları açık. Sence bu iki program arasındaki temel fark nedir? Düşün. Birinci program freeware olabilir. Ücretsizdir ama kodları genellikle kapalıdır. İkinci program ise açık kaynak kodludur. Kodları incelenebilir ve lisans koşullarına uygun olarak değiştirilebilir.',
      narrationSegments: [
        { text: 'İki program düşün. İkisi de ücretsiz.' },
        { text: 'Ancak birincisinin kaynak kodları kapalı, ikincisinin kaynak kodları açık.' },
        { text: 'Sence bu iki program arasındaki temel fark nedir? Düşün.', pauseAfterSec: 3 },
        { text: 'Birinci program freeware olabilir.' },
        { text: 'Ücretsizdir ama kodları genellikle kapalıdır.' },
        { text: 'İkinci program ise açık kaynak kodludur.' },
        { text: 'Kodları incelenebilir ve lisans koşullarına uygun olarak değiştirilebilir.' },
      ],
    },

    // SAHNE 18
    {
      id: 'reflection-daily-examples',
      order: 17,
      title: 'Günlük Hayattan Bul',
      subtitle: 'Düşün • Freeware ve Shareware örnekleri',
      learningObjective:
        'Freeware ve shareware modellerini günlük kullanım örnekleriyle ilişkilendirmek.',
      curriculumOutcome: OUTCOME,
      phase: 'dusunme-ve-degerlendirme',
      durationSec: 30,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Ücretsiz ve süresiz medya oynatıcı ile ilk bölümü ücretsiz sonraki bölümleri kilitli oyun yan yana gösterilir; düşünme süresi sonrası doğru modeller açılır.',
      visualElements: [
        { id: 'media-player', label: 'Medya oynatıcı arayüzü', role: 'example' },
        { id: 'game-levels', label: 'Kilitli oyun seviyeleri', role: 'example' },
      ],
      animations: [
        {
          id: 'a1',
          target: 'media-player',
          type: 'reveal',
          startRatio: 0,
          endRatio: 0.35,
          description: 'Medya oynatıcı arayüzü görünür.',
        },
        {
          id: 'a2',
          target: 'game-levels',
          type: 'transform',
          startRatio: 0.35,
          endRatio: 1,
          description: 'Oyun seviyeleri açılır; düşünme süresi sonrası Freeware ve Shareware etiketleri belirir.',
        },
      ],
      onScreenTexts: ['GÜNLÜK HAYATTAN', 'Medya oynatıcı', 'FREEWARE', 'Oyun', 'SHAREWARE'],
      narrationScript:
        'Şimdi günlük hayattan iki örnek düşünelim. Bir medya oynatıcıyı hiçbir ücret ödemeden ve süre sınırı olmadan kullanabiliyorsun. Başka bir oyunda ise ilk bölümler ücretsiz, sonraki bölümler ücretli. Sence bu örnekler hangi kullanım modellerini gösteriyor? Düşün. Medya oynatıcı freeware modeline, sınırlı bölümleri ücretsiz sunulan oyun ise shareware modeline örnektir.',
      narrationSegments: [
        { text: 'Şimdi günlük hayattan iki örnek düşünelim.' },
        {
          text: 'Bir medya oynatıcıyı hiçbir ücret ödemeden ve süre sınırı olmadan kullanabiliyorsun.',
        },
        { text: 'Başka bir oyunda ise ilk bölümler ücretsiz, sonraki bölümler ücretli.' },
        {
          text: 'Sence bu örnekler hangi kullanım modellerini gösteriyor? Düşün.',
          pauseAfterSec: 3,
        },
        {
          text: 'Medya oynatıcı freeware modeline, sınırlı bölümleri ücretsiz sunulan oyun ise shareware modeline örnektir.',
        },
      ],
    },

    // SAHNE 19
    {
      id: 'reflection-crack',
      order: 18,
      title: "Crack'li Yazılımı İndirir miydin?",
      subtitle: 'Sen olsan ne yapardın?',
      learningObjective:
        "Crack'li yazılımlardan uzak durulması gerektiğini kavratmak.",
      curriculumOutcome: OUTCOME,
      phase: 'dusunme-ve-degerlendirme',
      durationSec: 30,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#E11D48',
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Ücretli bir oyunun güvenilir olmayan kırılmış indirme sayfası açılır; düşünme süresi sonrası indirme iptal edilip yasal deneme sürümü ve ücretsiz alternatifler seçilir.',
      visualElements: [
        { id: 'unsafe-page', label: 'Güvenilir olmayan sayfa', role: 'warning' },
        { id: 'safe-alternative', label: 'Yasal alternatifler', role: 'output' },
      ],
      animations: [
        {
          id: 'a1',
          target: 'unsafe-page',
          type: 'reveal',
          startRatio: 0,
          endRatio: 0.4,
          description: "Crack'li oyun sayfası ve soru görünür.",
        },
        {
          id: 'a2',
          target: 'safe-alternative',
          type: 'transform',
          startRatio: 0.4,
          endRatio: 1,
          description: 'Düşünme süresi sonrası indirme kapatılır ve resmî alternatifler açılır.',
        },
      ],
      onScreenTexts: [
        'SEN OLSAN?',
        'İndirir miydin?',
        'GÜVENLİ ALTERNATİF',
        'Yasal deneme sürümü',
      ],
      narrationScript:
        'İnternette ücretli bir oyunun kırılmış sürümünü gördün. Üstelik ücretsiz olduğunu söylüyor. Sence bu dosyayı indirmen doğru olur mu? Biraz düşün. Hayır, indirmemelisin. Çünkü bu dosyalar zararlı yazılım içerebilir ve yasal sorunlara yol açabilir. Bunun yerine oyunun yasal deneme sürümünü veya güvenilir ücretsiz alternatiflerini tercih etmelisin.',
      narrationSegments: [
        { text: 'İnternette ücretli bir oyunun kırılmış sürümünü gördün.' },
        { text: 'Üstelik ücretsiz olduğunu söylüyor.' },
        { text: 'Sence bu dosyayı indirmen doğru olur mu? Biraz düşün.', pauseAfterSec: 3 },
        { text: 'Hayır, indirmemelisin.' },
        { text: 'Çünkü bu dosyalar zararlı yazılım içerebilir ve yasal sorunlara yol açabilir.' },
        {
          text: 'Bunun yerine oyunun yasal deneme sürümünü veya güvenilir ücretsiz alternatiflerini tercih etmelisin.',
        },
      ],
    },

    // SAHNE 20
    {
      id: 'reflection-download-check',
      order: 19,
      title: 'Bir Uygulamayı İndirmeden Önce',
      subtitle: 'Düşün • Mağaza bilgi kontrolü',
      learningObjective:
        'Uygulama mağazasında lisans, yayıncı ve izin bilgilerini kontrol etmeyi pekiştirmek.',
      curriculumOutcome: OUTCOME,
      phase: 'pekiştirme',
      durationSec: 27,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Telefon uygulama mağazası sayfasında düşünme süresi sonrası lisans/ücret, yayıncı ve izin alanları sırayla odaklanır.',
      visualElements: [
        { id: 'mobile-store', label: 'Mobil mağaza sayfası', role: 'hero' },
        { id: 'check-areas', label: 'Kontrol alanları', role: 'detail' },
      ],
      animations: [
        {
          id: 'a1',
          target: 'mobile-store',
          type: 'reveal',
          startRatio: 0,
          endRatio: 0.42,
          description: 'Uygulama sayfası ve kontrol sorusu açılır.',
        },
        {
          id: 'a2',
          target: 'check-areas',
          type: 'highlight',
          startRatio: 0.42,
          endRatio: 1,
          description: 'Lisans, yayıncı ve izinler sırayla vurgulanır.',
        },
      ],
      onScreenTexts: ['İNDİRMEDEN ÖNCE', 'Lisans', 'Yayıncı', 'İzinler'],
      narrationScript:
        'Bir uygulamayı telefonuna indirmek istiyorsun. Uygulamanın güvenli olup olmadığını anlamak için önce hangi bilgilere bakmalısın? Düşün. Önce uygulamanın ücretsiz mi, ücretli mi veya deneme sürümü mü olduğunu kontrol etmelisin. Sonra yayıncı bilgisine ve uygulamanın istediği izinlere bakmalısın.',
      narrationSegments: [
        { text: 'Bir uygulamayı telefonuna indirmek istiyorsun.' },
        {
          text: 'Uygulamanın güvenli olup olmadığını anlamak için önce hangi bilgilere bakmalısın? Düşün.',
          pauseAfterSec: 3,
        },
        {
          text: 'Önce uygulamanın ücretsiz mi, ücretli mi veya deneme sürümü mü olduğunu kontrol etmelisin.',
        },
        { text: 'Sonra yayıncı bilgisine ve uygulamanın istediği izinlere bakmalısın.' },
      ],
    },

    // SAHNE 21
    {
      id: 'license-summary',
      order: 20,
      title: 'Lisans Türleri Özeti',
      subtitle: 'Öğrendiklerimizi hatırlayalım',
      learningObjective:
        'Öğrenilen lisans kavramlarını kısa bir sentezle pekiştirmek.',
      curriculumOutcome: OUTCOME,
      phase: 'konu-ozeti',
      durationSec: 43,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Merkezdeki lisans belgesinin etrafında dokuz temel kavram seslendirmede anıldıkça sırayla öne çıkıp yerini alır.',
      visualElements: [
        { id: 'summary-hub', label: 'Merkez lisans belgesi', role: 'hero' },
        { id: 'summary-nodes', label: 'Özet kavram düğümleri', role: 'concept' },
      ],
      animations: [
        {
          id: 'a1',
          target: 'summary-hub',
          type: 'reveal',
          startRatio: 0,
          endRatio: 0.15,
          description: 'Merkez lisans belgesi açılır.',
        },
        {
          id: 'a2',
          target: 'summary-nodes',
          type: 'highlight',
          startRatio: 0.15,
          endRatio: 1,
          description: 'Her kavram seslendirildikçe sırayla öne çıkar.',
        },
      ],
      onScreenTexts: [
        'LİSANS TÜRLERİ',
        'Telif hakkı',
        'Lisanslı',
        'Açık kaynak',
        'Freeware',
        'Shareware',
        'Uygulama içi satın alma',
        'Crack',
        'Güvenli indirme',
        'Yapay zekâ etiği',
      ],
      narrationScript:
        "Şimdi öğrendiklerimizi kısaca hatırlayalım. Lisans, yazılımın kullanım haklarını belirler. Telif hakkı, yazılımcının emeğini korur. Lisanslı yazılımlar genellikle ücretlidir ve kodları kapalıdır. Açık kaynak yazılımlarda kodlar incelenebilir ve değiştirilebilir. Freeware ücretsiz kullanılır. Shareware ise süre veya özellik sınırı içerir. Uygulama içi satın almada ek özellikler ücretlidir. Crack'li yazılımlar yasal değildir ve güvenlik riski taşır. Yazılımları güvenilir platformlardan indirmeli, yapay zekâ çıktılarının doğruluğunu kontrol etmeliyiz.",
      narrationSegments: [
        { text: 'Şimdi öğrendiklerimizi kısaca hatırlayalım. Lisans, yazılımın kullanım haklarını belirler.' },
        { text: 'Telif hakkı, yazılımcının emeğini korur.' },
        { text: 'Lisanslı yazılımlar genellikle ücretlidir ve kodları kapalıdır.' },
        { text: 'Açık kaynak yazılımlarda kodlar incelenebilir ve değiştirilebilir.' },
        { text: 'Freeware ücretsiz kullanılır.' },
        { text: 'Shareware ise süre veya özellik sınırı içerir.' },
        { text: 'Uygulama içi satın almada ek özellikler ücretlidir.' },
        { text: "Crack'li yazılımlar yasal değildir ve güvenlik riski taşır." },
        {
          text: 'Yazılımları güvenilir platformlardan indirmeli, yapay zekâ çıktılarının doğruluğunu kontrol etmeliyiz.',
        },
      ],
    },

    // SAHNE 22
    {
      id: 'final-reflection',
      order: 21,
      title: 'Teknoloji Dünyasına Hangisi Daha Faydalı?',
      subtitle: 'Düşün ve yorumla',
      learningObjective:
        'Açık kaynak ve ücretli yazılım modellerini gerekçeleriyle değerlendirmek.',
      curriculumOutcome: OUTCOME,
      phase: 'kapanis',
      durationSec: 39,
      transition: 'fade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#059669',
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Sol tarafta gerçek Linux masaüstü ve açık kod katkısı, sağ tarafta ücretli yazılım geliştirme modeli dengeli biçimde konumlanır; sonunda yasal ve etik kullanım vurgusu birleşir.',
      visualElements: [
        { id: 'open-model', label: 'Açık kaynak modeli', role: 'comparison' },
        { id: 'paid-model', label: 'Ücretli yazılım modeli', role: 'comparison' },
        { id: 'ethical-bridge', label: 'Yasal ve etik köprü', role: 'output' },
      ],
      animations: [
        {
          id: 'a1',
          target: 'open-model',
          type: 'reveal',
          startRatio: 0,
          endRatio: 0.45,
          description: 'Açık kaynak ve ücretli modeller ile soru açılır.',
        },
        {
          id: 'a2',
          target: 'ethical-bridge',
          type: 'highlight',
          startRatio: 0.45,
          endRatio: 1,
          description: 'İki modelin katkıları ve yasal-etik kullanım köprüsü kurulur.',
        },
      ],
      onScreenTexts: [
        'DÜŞÜN VE YORUMLA',
        'Açık kaynak mı?',
        'Ücretli yazılım mı?',
        'Yasal ve etik kullanım',
      ],
      narrationScript:
        'Son bir soru: Sence bir yazılımın açık kaynak kodlu ve ücretsiz sunulması mı, yoksa lisanslı ve ücretli olarak geliştirilmesi mi teknoloji dünyasına daha faydalıdır? Açık kaynak yazılımlar farklı geliştiricilerin katkı sağlamasına imkân verir. Ücretli yazılımlar ise geliştiricilerin çalışmalarını sürdürmesine destek olabilir. Önemli olan, yazılımların yasal ve etik kurallara uygun geliştirilmesi ve kullanılmasıdır. Şimdi sen de kendi düşünceni örneklerle açıklamayı dene.',
      narrationSegments: [
        { text: 'Son bir soru:' },
        {
          text: 'Sence bir yazılımın açık kaynak kodlu ve ücretsiz sunulması mı, yoksa lisanslı ve ücretli olarak geliştirilmesi mi teknoloji dünyasına daha faydalıdır?',
          pauseAfterSec: 4,
        },
        {
          text: 'Açık kaynak yazılımlar farklı geliştiricilerin katkı sağlamasına imkân verir.',
        },
        {
          text: 'Ücretli yazılımlar ise geliştiricilerin çalışmalarını sürdürmesine destek olabilir.',
        },
        {
          text: 'Önemli olan, yazılımların yasal ve etik kurallara uygun geliştirilmesi ve kullanılmasıdır.',
        },
        { text: 'Şimdi sen de kendi düşünceni örneklerle açıklamayı dene.' },
      ],
    },
  ],
};
