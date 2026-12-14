import { StudioProject } from '../types/scenePlan';

const baseParams = {
  incidenceAngleDeg: 35,
  rayCount: 3,
  raySpeed: 1,
  surfaceType: 'mirror' as const,
  showNormal: false,
  showAngles: false,
  showLabels: true,
  showComparison: false,
  showMoonExample: false,
  incidentColor: '#FEF08A',
  reflectedColor: '#22D3EE',
  primaryColor: '#A78BFA',
  fontSize: 26,
  objectScale: 1,
  offsetX: 0,
  offsetY: 0,
  direction: 'down-right' as const,
};

export const PROJECT_A_LISANS_TURLERI: StudioProject = {
  project: {
    id: 'bilisim-lisans-turleri',
    title: 'Lisans Türleri — Kavram ve Hikâye Anlatımı',
    grade: 6,
    subject: 'Bilişim Teknolojileri ve Yazılım',
    unit: 'Bilişim Etiği ve Siber Güvenlik',
    topic: 'Lisans Türleri',
    narrativeMode: 'concept-story',
    aspectRatio: '16:9',
    fps: 30,
    width: 1920,
    height: 1080,
    outcomes: [
      'BTY.6.4.4: Kullanım haklarına göre lisans türlerini karşılaştırabilme.',
    ],
    sourceUrl: 'https://www.derstakip.net/6-sinif/bilisim-teknolojileri-ve-yazilim/bilisim-etigi-ve-siber-guvenlik/lisans-turleri',
  },
  audio: {
    mode: 'none',
    volume: 0.9,
    ssmlText: `<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="tr-TR">
  <voice name="tr-TR-AhmetNeural">
    <bookmark mark="scene_a1"/> Yazılımların kullanım hakları ve sınırları lisans adı verilen yasal sözleşmelerle belirlenir. Programcının emeği ise telif hakkı ile korunur.
    <bookmark mark="scene_a2"/> Lisanslı yazılımlar genellikle ücretle edinilir ve kaynak kodları gizlidir. Ödeme yaptığımızda yazılımın sahibi değil, sadece kullanma hakkını kazanırız.
    <bookmark mark="scene_a3"/> Açık kaynak kodlu yazılımlarda ise kodlar herkes tarafından görüntülenebilir, değiştirilebilir ve ücretsiz dağıtılabilir. Linux bunun en bilinen örneğidir.
    <bookmark mark="scene_a4"/> Freeware yazılımlar kodları kapalı olsa da tamamen ücretsizdir. Shareware ise belirli bir deneme süresinden sonra ücretli lisans gerektirir.
    <bookmark mark="scene_a5"/> Uygulama içi satın alma modelinde uygulama ücretsiz indirilir; ancak ek seviyeler veya özel özellikler ücret ödenerek açılır.
    <bookmark mark="scene_a6"/> Tüm lisans türleri yasal sözleşme ve telif haklarına dayanır; ancak ücret, kaynak kodu erişimi ve kullanım süresi bakımından birbirinden ayrılır.
    <bookmark mark="scene_a7"/> Kırılmış yani crack'li yazılımlar ücretsiz yasal yazılımlar değildir. Zararlı yazılım bulaşma, veri kaybı ve ciddi yasal riskler taşır.
    <bookmark mark="scene_a8"/> Yazılımları yalnızca resmî mağazalardan indirmeli, yapay zekâ çıktılarını ise mutlaka birden fazla güvenilir kaynakla doğrulamalıyız.
  </voice>
</speak>`,
    bookmarks: [
      { id: 'scene_a1', timeSec: 0, sceneId: 'scene_a1', label: 'Lisans ve Telif Hakkı' },
      { id: 'scene_a2', timeSec: 6, sceneId: 'scene_a2', label: 'Lisanslı Yazılımlar' },
      { id: 'scene_a3', timeSec: 12, sceneId: 'scene_a3', label: 'Açık Kaynak Kodlu' },
      { id: 'scene_a4', timeSec: 18, sceneId: 'scene_a4', label: 'Freeware ve Shareware' },
      { id: 'scene_a5', timeSec: 25, sceneId: 'scene_a5', label: 'Uygulama İçi Satın Alma' },
      { id: 'scene_a6', timeSec: 31, sceneId: 'scene_a6', label: 'Karşılaştırma Matrisi' },
      { id: 'scene_a7', timeSec: 38, sceneId: 'scene_a7', label: 'Crack ve Güvenlik Riskleri' },
      { id: 'scene_a8', timeSec: 44, sceneId: 'scene_a8', label: 'Güvenilir Platformlar & YZ Etiği' },
    ],
  },
  scenes: [
    {
      id: 'scene_a1',
      title: '1. Yazılım Lisansı ve Telif Hakkı',
      section: 'Yazılım Lisansı ve Telif Hakkı',
      mode: 'concept-story',
      animationType: 'concept-copyright',
      startTime: 0,
      duration: 6,
      bookmarkId: 'scene_a1',
      params: { ...baseParams },
      overlays: {
        titleText: 'Yazılım Lisansı ve Telif Hakkı',
        explanationText:
          'Lisans, yazılımların kullanım haklarını ve sınırlarını belirleyen yasal sözleşmedir. Telif hakkı ise eser sahibine kopyalama, dağıtma ve değiştirme haklarını verir.',
        badgeText: 'Bölüm 1 · BTY.6.4.4',
        highlightFormula: 'Geliştirici Emeği → Telif Hakkı → Lisans Sözleşmesi',
      },
      elements: [],
    },
    {
      id: 'scene_a2',
      title: '2. Lisanslı Yazılımlar',
      section: 'Kullanım Haklarına Göre Lisans Türleri',
      mode: 'concept-story',
      animationType: 'concept-license-cards',
      startTime: 6,
      duration: 6,
      bookmarkId: 'scene_a2',
      params: { ...baseParams, conceptVariant: 'licensed' },
      overlays: {
        titleText: 'Lisanslı (Özel Mülk) Yazılımlar',
        explanationText:
          'Kullanım hakkı ücretle alınan, kaynak kodu gizli özel mülk yazılımlardır. Kullanıcı ödeme yaptığında yazılımın sahibi olmaz, yalnızca kullanma hakkı kazanır.',
        badgeText: 'Bölüm 2 · Özel Mülk',
        highlightFormula: 'Ücretli + Kapalı Kaynak + İzinsiz Kopyalanamaz',
      },
      elements: [],
    },
    {
      id: 'scene_a3',
      title: '3. Açık Kaynak Kodlu Yazılımlar',
      section: 'Kullanım Haklarına Göre Lisans Türleri',
      mode: 'concept-story',
      animationType: 'concept-license-cards',
      startTime: 12,
      duration: 6,
      bookmarkId: 'scene_a3',
      params: { ...baseParams, conceptVariant: 'opensource' },
      overlays: {
        titleText: 'Açık Kaynak Kodlu Yazılımlar',
        explanationText:
          'Kodları herkesçe görüntülenebilen, değiştirilebilen ve ücretsiz dağıtılabilen yazılımlardır. Geliştiriciler hataları düzeltebilir; Linux bu türe örnektir.',
        badgeText: 'Bölüm 2 · Açık Kaynak',
        highlightFormula: 'Kod Açık + Değiştirilebilir + Örnek: Linux',
      },
      elements: [],
    },
    {
      id: 'scene_a4',
      title: '4. Freeware ve Shareware',
      section: 'Kullanım Haklarına Göre Lisans Türleri',
      mode: 'concept-story',
      animationType: 'concept-license-cards',
      startTime: 18,
      duration: 7,
      bookmarkId: 'scene_a4',
      params: { ...baseParams, conceptVariant: 'freeware-shareware' },
      overlays: {
        titleText: 'Freeware ve Shareware Yazılımlar',
        explanationText:
          'Freeware kodları kapalı olsa da tamamen ücretsizdir. Shareware ise belirli süre (ör. 15 gün) veya kısıtlı özellik sunan deneme sürümüdür.',
        badgeText: 'Bölüm 2 · Ücretsiz & Deneme',
        highlightFormula: 'Freeware = Tamamen Ücretsiz | Shareware = Deneme Süreli',
      },
      elements: [],
    },
    {
      id: 'scene_a5',
      title: '5. Uygulama İçi Satın Alma',
      section: 'Kullanım Haklarına Göre Lisans Türleri',
      mode: 'concept-story',
      animationType: 'concept-license-cards',
      startTime: 25,
      duration: 6,
      bookmarkId: 'scene_a5',
      params: { ...baseParams, conceptVariant: 'in-app' },
      overlays: {
        titleText: 'Uygulama İçi Satın Alma',
        explanationText:
          'Ücretsiz indirilen uygulama veya oyunlarda ek seviyeler, araçlar ve özel özelliklerin ücret ödenerek açılması modelidir.',
        badgeText: 'Bölüm 2 · Ek Özellikler',
        highlightFormula: 'İndirme Ücretsiz → Ek Özellikler Ücretli',
      },
      elements: [],
    },
    {
      id: 'scene_a6',
      title: '6. Lisans Türlerinin Karşılaştırılması',
      section: 'Lisans Türlerinin Benzerlikleri ve Farklılıkları',
      mode: 'concept-story',
      animationType: 'concept-comparison-matrix',
      startTime: 31,
      duration: 7,
      bookmarkId: 'scene_a6',
      params: { ...baseParams, showComparison: true },
      overlays: {
        titleText: 'Lisans Türlerinin Karşılaştırılması',
        explanationText:
          'Tüm lisans türleri yasal sözleşme ve telif haklarına dayanır; ancak ücret, kaynak kodu erişimi ve kullanım süresi ölçütlerine göre ayrılırlar.',
        badgeText: 'Bölüm 3 · Karşılaştırma',
        highlightFormula: 'Ücret · Kaynak Kodu · Kullanım Süresi',
      },
      elements: [],
    },
    {
      id: 'scene_a7',
      title: '7. Crack ve Güvenlik Riskleri',
      section: 'Lisanssız ve Kırılmış (Crack\'li) Yazılımlar',
      mode: 'concept-story',
      animationType: 'concept-security-alert',
      startTime: 38,
      duration: 6,
      bookmarkId: 'scene_a7',
      params: { ...baseParams },
      overlays: {
        titleText: "Crack ve Güvenlik Riskleri",
        explanationText:
          "Crack, lisans korumasının yasa dışı kaldırılmasıdır. Kırılmış yazılımlar freeware değildir; zararlı yazılım bulaşma, veri kaybı ve yasal risk taşır.",
        badgeText: 'Bölüm 4 · Siber Risk',
        highlightFormula: "Crack'li Yazılım ≠ Freeware (Yasal & Güvenlik Riski)",
      },
      elements: [],
    },
    {
      id: 'scene_a8',
      title: '8. Güvenilir Platformlar ve YZ Etiği',
      section: 'Güvenilir Yazılım Platformları ve Yapay Zekâ Etiği',
      mode: 'concept-story',
      animationType: 'concept-ai-ethics',
      startTime: 44,
      duration: 6,
      bookmarkId: 'scene_a8',
      params: { ...baseParams },
      overlays: {
        titleText: 'Güvenilir Platformlar ve Yapay Zekâ Etiği',
        explanationText:
          'Yazılımlar resmî mağazalardan indirilmelidir. Yapay zekâ etiği adalet, doğruluk ve telif şartlarını kapsar; yapay zekâ çıktıları birden fazla güvenilir kaynakla teyit edilmelidir.',
        badgeText: 'Bölüm 5 · Dijital Etik',
        highlightFormula: 'Resmî Mağaza + Çoklu Kaynak Doğrulama',
      },
      elements: [],
    },
  ],
};
