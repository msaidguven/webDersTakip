import type { NarrativeMode, SceneTransitionType, SceneVisualType } from './scenePlan';

export type KnownNarrativeStyleId =
  | 'scientific-animation'
  | 'historical-documentary'
  | 'historical-reenactment'
  | 'map-animation'
  | 'geographical-visualization'
  | 'mathematical-animation'
  | 'concept-explanation'
  | 'storytelling'
  | 'comparative-explanation'
  | 'experiment-demonstration'
  | '3d-system-animation'
  | 'timeline-chronology'
  | 'daily-life-scenario'
  | 'interactive-problem-solving';

export type NarrativeStyleId = KnownNarrativeStyleId | (string & {});

export type VisualLayoutArchetype =
  | 'science-simulation'
  | 'documentary-archive'
  | 'animated-map'
  | 'climate-geo-layer'
  | 'math-step-board'
  | 'comparison-matrix'
  | 'story-scenario'
  | 'system-3d-flow'
  | 'timeline-rail'
  | 'experiment-lab'
  | 'concept-infographic'
  | 'interactive-quiz';

export interface NarrativeStylePalette {
  primary: string;
  secondary: string;
  surfaceTint: string;
  stageGradient: string;
  badgeText: string;
  darkAtmosphere?: boolean;
}

export interface NarrativeStyleDefinition {
  id: NarrativeStyleId;
  label: string;
  shortLabel: string;
  description: string;
  legacyMode: NarrativeMode;
  layoutArchetype: VisualLayoutArchetype;
  visualLanguage: string;
  palette: NarrativeStylePalette;
  animationTechniques: string[];
  cameraProfile: {
    startZoom: number;
    endZoom: number;
    panX: number;
    panY: number;
    easing: 'ease-in-out' | 'ease-out' | 'cinematic-drift' | 'spring';
  };
  defaultTransitionIn: SceneTransitionType;
  defaultTransitionOut: SceneTransitionType;
  narrationTone: string;
  preferredVisualTypes: SceneVisualType[];
  whenToUse: string;
}

export interface NarrativePlanSceneOutline {
  order: number;
  title: string;
  role: 'intro' | 'core' | 'supporting' | 'application' | 'summary' | 'quiz';
  narrativeStyle: NarrativeStyleId;
  visualType: SceneVisualType;
  animationTechnique: string;
  focus: string;
  /** Sahnenin kadrajını ve anlatım boyunca gerçekleşecek görsel hareketi tarif eder. */
  visualDirection?: string;
}

export interface NarrativePlan {
  topicName: string;
  subject: string;
  grade: number;
  learningOutcome: string;
  primaryNarrative: NarrativeStyleId;
  supportingNarratives: NarrativeStyleId[];
  selectionRationale: string;
  visualLanguage: string;
  animationTechniques: string[];
  pedagogicalApproach: string;
  estimatedSceneCount: number;
  sceneSequence: NarrativePlanSceneOutline[];
  generatedBy?: 'gemini-2.5-flash' | 'deterministic-analyzer' | 'admin-edited';
}

const CORE_NARRATIVE_STYLES: NarrativeStyleDefinition[] = [
  {
    id: 'scientific-animation',
    label: 'Bilimsel Animasyon',
    shortLabel: 'Bilimsel',
    description: 'Fiziksel, kimyasal veya biyolojik süreçleri hareketli vektörler, ışınlar, dalgalar ve dinamik şemalarla gösterir.',
    legacyMode: 'scientific',
    layoutArchetype: 'science-simulation',
    visualLanguage: 'Yüksek kontrastlı bilimsel laboratuvar sahnesi, vektör okları, ışın/parçacık hareketleri ve net etiketli diyagramlar.',
    palette: {
      primary: '#0284C7',
      secondary: '#4F46E5',
      surfaceTint: '#E0F2FE',
      stageGradient: 'linear-gradient(135deg, #DBEAFE 0%, #E0F2FE 48%, #EDE9FE 100%)',
      badgeText: '#075985',
    },
    animationTechniques: ['Vektör ve ışın hareketi', 'Dinamik süreç simülasyonu', 'Bölüm odak zoomu'],
    cameraProfile: { startZoom: 1.0, endZoom: 1.05, panX: 8, panY: -4, easing: 'ease-out' },
    defaultTransitionIn: 'zoom-through',
    defaultTransitionOut: 'crossfade',
    narrationTone: 'Merak uyandıran, neden-sonuç ilişkisi kuran, gözleme dayalı net fen öğretmeni dili.',
    preferredVisualTypes: ['science_model', 'science_experiment', 'comparison'],
    whenToUse: 'Işık, kuvvet, hücre, madde, enerji, atom, elektrik gibi doğa yasaları ve süreçlerde.',
  } as NarrativeStyleDefinition,
  {
    id: 'historical-documentary',
    label: 'Tarihî Belgesel',
    shortLabel: 'Belgesel',
    description: 'Tarihî olayları arşiv atmosferi, dönem haritaları, kronoloji ve medeniyet mirası katmanlarıyla belgesel üslubunda anlatır.',
    legacyMode: 'historical-doc',
    layoutArchetype: 'documentary-archive',
    visualLanguage: 'Sıcak parşömen ve kehribar-arduvaz belgesel paleti, dönem mühürleri, koordinatlı harita ve arşiv çerçeveleri.',
    palette: {
      primary: '#B45309',
      secondary: '#9A3412',
      surfaceTint: '#FEF3C7',
      stageGradient: 'linear-gradient(135deg, #FEF6E4 0%, #F7EDE2 52%, #E8EEF5 100%)',
      badgeText: '#78350F',
    },
    animationTechniques: ['Arşiv Ken Burns kaydırması', 'Dönem mührü açılımı', 'Belgesel alt bant akışı'],
    cameraProfile: { startZoom: 1.0, endZoom: 1.06, panX: -12, panY: 6, easing: 'cinematic-drift' },
    defaultTransitionIn: 'crossfade',
    defaultTransitionOut: 'dip-to-black',
    narrationTone: 'Ağırbaşlı, akıcı, tarihî bağlamı ve neden-sonuç zincirini hissettiren belgesel anlatıcı dili.',
    preferredVisualTypes: ['historical_scene', 'historical_map', 'timeline'],
    whenToUse: 'Devletler, savaşlar, antlaşmalar, medeniyet tarihi ve kültürel miras konularında.',
  },
  {
    id: 'historical-reenactment',
    label: 'Tarihî Canlandırma',
    shortLabel: 'Canlandırma',
    description: 'Tarihî anları, kararları ve dönüm noktalarını sahne sahne dramatik odak ve mekân hissiyle canlandırır.',
    legacyMode: 'historical-doc',
    layoutArchetype: 'documentary-archive',
    visualLanguage: 'Sinematik dönem sahnesi, odak çerçevesi, atmosferik ışık ve tarihî mekân/karakter vurguları.',
    palette: {
      primary: '#C2410C',
      secondary: '#7C2D12',
      surfaceTint: '#FFEDD5',
      stageGradient: 'linear-gradient(135deg, #FFF1E6 0%, #FDE8D7 55%, #EFE6DD 100%)',
      badgeText: '#7C2D12',
    },
    animationTechniques: ['Sinematik sahne yakınlaşması', 'Anlatı odak çerçevesi', 'Atmosferik geçiş'],
    cameraProfile: { startZoom: 1.02, endZoom: 1.08, panX: 14, panY: -6, easing: 'cinematic-drift' },
    defaultTransitionIn: 'cinema-wipe',
    defaultTransitionOut: 'crossfade',
    narrationTone: 'Olay anının heyecanını ve insanî boyutunu yaşatan, canlı ama kaynaklara sadık tarihî anlatım.',
    preferredVisualTypes: ['historical_scene', 'concept_card'],
    whenToUse: 'Cepheler, kurultaylar, göçler, büyük buluşlar veya tarihî şahsiyetlerin karar anlarında.',
  },
  {
    id: 'map-animation',
    label: 'Harita Animasyonu',
    shortLabel: 'Harita',
    description: 'Gerçek coğrafi koordinatlar üzerinde göç yolları, cephe hatları, sınır değişimleri ve şehir pinlerini hareketli çizer.',
    legacyMode: 'historical-doc',
    layoutArchetype: 'animated-map',
    visualLanguage: 'Topografik vektör harita, hareketli kesikli rota çizgileri, nabız atan konum pinleri ve katmanlı sınırlar.',
    palette: {
      primary: '#D97706',
      secondary: '#0284C7',
      surfaceTint: '#FEF3C7',
      stageGradient: 'linear-gradient(135deg, #E2EBF3 0%, #EEF4F8 50%, #FEF6E4 100%)',
      badgeText: '#92400E',
    },
    animationTechniques: ['Hareketli rota çizimi', 'Nabız atan konum pini', 'Bölge odak kamera kaydırması'],
    cameraProfile: { startZoom: 1.0, endZoom: 1.07, panX: 10, panY: -8, easing: 'ease-in-out' },
    defaultTransitionIn: 'cinema-wipe',
    defaultTransitionOut: 'crossfade',
    narrationTone: 'Mekânsal yön, mesafe, stratejik konum ve hareket yönünü net tarif eden anlatım.',
    preferredVisualTypes: ['historical_map', 'geography_map'],
    whenToUse: 'Fetihler, göçler, ticaret yolları, cepheler ve bölgesel yayılımlarda.',
  },
  {
    id: 'geographical-visualization',
    label: 'Coğrafi Görselleştirme',
    shortLabel: 'Coğrafya',
    description: 'İklim, hava olayları, yer şekilleri, basınç ve su döngüsü gibi coğrafi sistemleri katmanlı görsellerle açıklar.',
    legacyMode: 'geography-env',
    layoutArchetype: 'climate-geo-layer',
    visualLanguage: 'Doğa ve atmosfer katmanları, rüzgar/akım çizgileri, sıcaklık-yağış göstergeleri ve yükselti haritaları.',
    palette: {
      primary: '#059669',
      secondary: '#0284C7',
      surfaceTint: '#D1FAE5',
      stageGradient: 'linear-gradient(135deg, #DCFCE7 0%, #E0F2FE 55%, #ECFEFF 100%)',
      badgeText: '#065F46',
    },
    animationTechniques: ['Atmosfer/akım katman animasyonu', 'Bölgesel veri göstergesi', 'Harita katman açılımı'],
    cameraProfile: { startZoom: 1.0, endZoom: 1.04, panX: -8, panY: 4, easing: 'ease-out' },
    defaultTransitionIn: 'crossfade',
    defaultTransitionOut: 'crossfade',
    narrationTone: 'Çevreyle ilişkilendiren, gözlenebilir doğa olaylarından genel coğrafi ilkelere ulaşan üslup.',
    preferredVisualTypes: ['geography_map', 'comparison', 'science_model'],
    whenToUse: 'İklim, hava olayları, bölgeler, yer şekilleri, ekosistem ve doğal afetlerde.',
  },
  {
    id: 'mathematical-animation',
    label: 'Matematiksel Animasyon',
    shortLabel: 'Matematik',
    description: 'Kesir modelleri, sayı doğrusu, geometrik şekiller ve adım adım çözüm basamaklarını çizim animasyonuyla kurar.',
    legacyMode: 'mathematics',
    layoutArchetype: 'math-step-board',
    visualLanguage: 'Temiz kareli/geometrik çalışma tahtası, renk kodlu kesir/şekil modelleri ve sırayla açılan çözüm adımları.',
    palette: {
      primary: '#7C3AED',
      secondary: '#2563EB',
      surfaceTint: '#EDE9FE',
      stageGradient: 'linear-gradient(135deg, #EDE9FE 0%, #E0E7FF 52%, #E0F2FE 100%)',
      badgeText: '#5B21B6',
    },
    animationTechniques: ['Adım adım denklem açılımı', 'Görsel kesir/alan modelleme', 'Sayı doğrusu işaretleme'],
    cameraProfile: { startZoom: 1.0, endZoom: 1.02, panX: 0, panY: 0, easing: 'ease-out' },
    defaultTransitionIn: 'crossfade',
    defaultTransitionOut: 'crossfade',
    narrationTone: 'Sabırlı, adım adım ilerleyen, her işlemin mantığını somutlaştıran rehber öğretmen dili.',
    preferredVisualTypes: ['math_step', 'comparison', 'quiz_check'],
    whenToUse: 'Kesirler, oran-orantı, denklemler, geometri, açılar ve problem çözme konularında.',
  },
  {
    id: 'concept-explanation',
    label: 'Kavram Anlatımı',
    shortLabel: 'Kavram',
    description: 'Soyut veya kuramsal kavramları temiz infografikler, ikonlar, alt başlıklar ve somut örneklerle netleştirir.',
    legacyMode: 'concept-story',
    layoutArchetype: 'concept-infographic',
    visualLanguage: 'Modern editoryal infografik kartlar, ikon rozetleri, anahtar kavram vurgusu ve temiz tipografi.',
    palette: {
      primary: '#2563EB',
      secondary: '#06B6D4',
      surfaceTint: '#DBEAFE',
      stageGradient: 'linear-gradient(135deg, #DBEAFE 0%, #ECFEFF 50%, #EEF2FF 100%)',
      badgeText: '#1E40AF',
    },
    animationTechniques: ['Kavram kartı açılımı', 'Anahtar kelime senkron vurgusu', 'Örnek-tanım eşleşmesi'],
    cameraProfile: { startZoom: 1.0, endZoom: 1.02, panX: 0, panY: 0, easing: 'ease-out' },
    defaultTransitionIn: 'crossfade',
    defaultTransitionOut: 'crossfade',
    narrationTone: 'Açık, düzenli, tanımı önceleyip hemen ardından günlük örneklerle pekiştiren anlatım.',
    preferredVisualTypes: ['concept_card', 'turkish_analysis', 'summary_recap'],
    whenToUse: 'Telif, lisans türleri, vatandaşlık hakları, dil bilgisi kuralları ve temel tanımlarda.',
  },
  {
    id: 'storytelling',
    label: 'Hikâyeleştirilmiş Anlatım',
    shortLabel: 'Hikâye',
    description: 'Konuyu bir olay örgüsü, karakter veya merak uyandıran bir anlatı akışı içine yerleştirerek öğretir.',
    legacyMode: 'concept-story',
    layoutArchetype: 'story-scenario',
    visualLanguage: 'Sıcak illüstrasyon odaklı hikâye sahneleri, sahne bağlantılı anlatı kartları ve duygusal renk geçişleri.',
    palette: {
      primary: '#E11D48',
      secondary: '#9333EA',
      surfaceTint: '#FFE4E6',
      stageGradient: 'linear-gradient(135deg, #FFE4E6 0%, #FEF3C7 48%, #EDE9FE 100%)',
      badgeText: '#9F1239',
    },
    animationTechniques: ['Hikâye akış kartları', 'Ken Burns sahne derinliği', 'Olay örgüsü bağlantısı'],
    cameraProfile: { startZoom: 1.0, endZoom: 1.05, panX: 6, panY: -4, easing: 'cinematic-drift' },
    defaultTransitionIn: 'crossfade',
    defaultTransitionOut: 'crossfade',
    narrationTone: 'Sıcak, samimi, "bir gün..." veya "gelin birlikte izleyelim" duygusuyla bağ kuran hikâyeci dili.',
    preferredVisualTypes: ['concept_card', 'historical_scene', 'turkish_analysis'],
    whenToUse: 'Değerler eğitimi, edebiyat, okuma anlama, sosyal yaşam ve kavramların içselleştirilmesinde.',
  },
  {
    id: 'comparative-explanation',
    label: 'Karşılaştırmalı Anlatım',
    shortLabel: 'Karşılaştırma',
    description: 'İki veya daha fazla kavramı, olayı ya da türü yan yana matris ve fark-benzerlik sütunlarıyla kıyaslar.',
    legacyMode: 'cinematic-documentary',
    layoutArchetype: 'comparison-matrix',
    visualLanguage: 'Çift sütunlu veya matris düzeni, kontrast renk kodlaması (A vs B), onay/uyarı ikonları.',
    palette: {
      primary: '#0D9488',
      secondary: '#2563EB',
      surfaceTint: '#CCFBF1',
      stageGradient: 'linear-gradient(135deg, #CCFBF1 0%, #E0F2FE 50%, #E0E7FF 100%)',
      badgeText: '#115E59',
    },
    animationTechniques: ['Yan yana sütun açılımı', 'Özellik eşleştirme vurgusu', 'Fark/benzerlik darbesi'],
    cameraProfile: { startZoom: 1.0, endZoom: 1.015, panX: 0, panY: 0, easing: 'ease-out' },
    defaultTransitionIn: 'cinema-wipe',
    defaultTransitionOut: 'crossfade',
    narrationTone: 'Analitik, ayırt edici özellikleri netleştiren, "bir yanda... diğer yanda..." yapısını kullanan dil.',
    preferredVisualTypes: ['comparison', 'concept_card'],
    whenToUse: 'Lisans türleri, iklim-hava durumu farkı, mitoz-mayoz farkı, düzgün-dağınık yansıma gibi konularda.',
  },
  {
    id: 'experiment-demonstration',
    label: 'Deney ve Uygulama Gösterimi',
    shortLabel: 'Deney',
    description: 'Hipotez, düzenek, gözlem ve sonuç adımlarını laboratuvar veya sınıf deneyi gibi aşamalı gösterir.',
    legacyMode: 'scientific',
    layoutArchetype: 'experiment-lab',
    visualLanguage: 'Laboratuvar düzenek şeması, aşama göstergesi (Amaç → Düzenek → Gözlem → Sonuç) ve canlı deney animasyonu.',
    palette: {
      primary: '#0369A1',
      secondary: '#0D9488',
      surfaceTint: '#E0F2FE',
      stageGradient: 'linear-gradient(135deg, #E0F2FE 0%, #CCFBF1 52%, #F0FDF4 100%)',
      badgeText: '#0C4A6E',
    },
    animationTechniques: ['Deney düzeneği kurulumu', 'Gözlem ölçüm animasyonu', 'Sonuç çıkarım vurgusu'],
    cameraProfile: { startZoom: 1.0, endZoom: 1.04, panX: 0, panY: -4, easing: 'spring' },
    defaultTransitionIn: 'zoom-through',
    defaultTransitionOut: 'crossfade',
    narrationTone: 'Öğrenciyi gözleme davet eden ("Şimdi dikkatle bakalım, ne değişti?"), keşif odaklı dil.',
    preferredVisualTypes: ['science_experiment', 'science_model'],
    whenToUse: 'Işığın yansıması, elektrik devreleri, hal değişimi, yoğunluk ve uygulamalı fen etkinliklerinde.',
  },
  {
    id: '3d-system-animation',
    label: '3B Modelleme ve Sistem Animasyonu',
    shortLabel: '3B Sistem',
    description: 'Karmaşık yapıları (hücre organelleri, güneş sistemi, yazılım ekosistemi, organ sistemleri) katmanlı sistem düğümleriyle gösterir.',
    legacyMode: 'scientific',
    layoutArchetype: 'system-3d-flow',
    visualLanguage: 'Derinlikli izometrik/katmanlı model sahnesi, parlayan sistem düğümleri ve döngüsel akış bağlantıları.',
    palette: {
      primary: '#4F46E5',
      secondary: '#06B6D4',
      surfaceTint: '#E0E7FF',
      stageGradient: 'linear-gradient(135deg, #E0E7FF 0%, #DBEAFE 48%, #ECFEFF 100%)',
      badgeText: '#3730A3',
    },
    animationTechniques: ['Katmanlı derinlik kaydırması', 'Düğüm-bağlantı akış animasyonu', 'Yapı parçası yakınlaştırma'],
    cameraProfile: { startZoom: 0.98, endZoom: 1.06, panX: 10, panY: 4, easing: 'cinematic-drift' },
    defaultTransitionIn: 'zoom-through',
    defaultTransitionOut: 'crossfade',
    narrationTone: 'Bütünden parçaya inen, her parçanın sistem içindeki görevini açıkça bağlayan teknik ama anlaşılır dil.',
    preferredVisualTypes: ['science_model', 'concept_card'],
    whenToUse: 'Hücre bölünmesi, organ sistemleri, ağ/yazılım mimarisi, dünya katmanları ve makinelerde.',
  },
  {
    id: 'timeline-chronology',
    label: 'Zaman Çizelgesi',
    shortLabel: 'Kronoloji',
    description: 'Tarihî veya aşamalı olayları kronolojik bir zaman rayı üzerinde sırayla ve neden-sonuç bağlarıyla sunar.',
    legacyMode: 'historical-doc',
    layoutArchetype: 'timeline-rail',
    visualLanguage: 'Yatay/dikey zaman rayı, tarih rozetleri, aktif dönem parlaması ve olaylar arası ok bağlantıları.',
    palette: {
      primary: '#D97706',
      secondary: '#B45309',
      surfaceTint: '#FEF3C7',
      stageGradient: 'linear-gradient(135deg, #FEF3C7 0%, #FFFBEB 50%, #F1F5F9 100%)',
      badgeText: '#92400E',
    },
    animationTechniques: ['İlerleyen zaman çizgisi rayı', 'Tarih düğümü patlaması', 'Dönemler arası geçiş'],
    cameraProfile: { startZoom: 1.0, endZoom: 1.03, panX: 12, panY: 0, easing: 'ease-in-out' },
    defaultTransitionIn: 'cinema-wipe',
    defaultTransitionOut: 'crossfade',
    narrationTone: 'Kronolojik sırayı ve "bu gelişmenin ardından..." bağını vurgulayan düzenli anlatım.',
    preferredVisualTypes: ['timeline', 'historical_scene'],
    whenToUse: 'İlk Türk devletleri sırası, Kurtuluş Savaşı kronolojisi, evreler ve tarihsel süreçlerde.',
  },
  {
    id: 'daily-life-scenario',
    label: 'Günlük Yaşam Senaryosu',
    shortLabel: 'Günlük Yaşam',
    description: 'Konuyu öğrencinin kendi hayatında karşılaşabileceği gerçek bir durum veya problem üzerinden somutlaştırır.',
    legacyMode: 'concept-story',
    layoutArchetype: 'story-scenario',
    visualLanguage: 'Günlük ortam kartları, durum/karar baloncukları, "Sen Olsan Ne Yapardın?" senaryo çerçevesi.',
    palette: {
      primary: '#0891B2',
      secondary: '#10B981',
      surfaceTint: '#CFFAFE',
      stageGradient: 'linear-gradient(135deg, #CFFAFE 0%, #ECFDF5 52%, #EFF6FF 100%)',
      badgeText: '#155E75',
    },
    animationTechniques: ['Senaryo durum kartı açılımı', 'Karar-sonuç dallanması', 'Gerçek hayat rozeti'],
    cameraProfile: { startZoom: 1.0, endZoom: 1.03, panX: 4, panY: -2, easing: 'ease-out' },
    defaultTransitionIn: 'crossfade',
    defaultTransitionOut: 'crossfade',
    narrationTone: 'Öğrenciye doğrudan hitap eden ("Düşün ki tabletine yeni bir oyun indiriyorsun..."), yakın ve somut dil.',
    preferredVisualTypes: ['concept_card', 'comparison'],
    whenToUse: 'Lisans türleri, siber güvenlik, tüketici hakları, kesirlerin günlük kullanımı ve hava durumu tahminlerinde.',
  },
  {
    id: 'interactive-problem-solving',
    label: 'Etkileşimli Soru ve Problem Çözümü',
    shortLabel: 'Problem Çözümü',
    description: 'Öğrenciye düşünme süresi tanıyan, ipucu veren ve doğru cevabı açıklamalı biçimde açan aktif pekiştirme sahnesi.',
    legacyMode: 'mathematics',
    layoutArchetype: 'interactive-quiz',
    visualLanguage: 'Odaklanmış soru kartı, düşünme geri sayım çubuğu, seçenek analizi ve yeşil onay açıklaması.',
    palette: {
      primary: '#0D9488',
      secondary: '#059669',
      surfaceTint: '#CCFBF1',
      stageGradient: 'linear-gradient(135deg, #CCFBF1 0%, #E0F2FE 50%, #E0E7FF 100%)',
      badgeText: '#115E59',
    },
    animationTechniques: ['Düşünme süresi ilerleme çubuğu', 'Doğru seçenek vurgusu', 'Çözüm açıklaması açılımı'],
    cameraProfile: { startZoom: 1.0, endZoom: 1.0, panX: 0, panY: 0, easing: 'ease-out' },
    defaultTransitionIn: 'crossfade',
    defaultTransitionOut: 'dip-to-black',
    narrationTone: 'Soru soran, kısa duraklama bırakan ve ardından cevabı mantığıyla açıklayan etkileşimli öğretmen sesi.',
    preferredVisualTypes: ['quiz_check', 'math_step'],
    whenToUse: 'Ders sonu pekiştirme, örnek problem çözümü ve kavram kontrolü sahnelerinde.',
  },
];

// Extensible registry so new narrative styles can be registered dynamically without modifying core types
const NARRATIVE_STYLE_REGISTRY = new Map<string, NarrativeStyleDefinition>(
  CORE_NARRATIVE_STYLES.map((style) => [style.id, style])
);

export function registerNarrativeStyle(def: NarrativeStyleDefinition): void {
  NARRATIVE_STYLE_REGISTRY.set(def.id, def);
}

export function getNarrativeStyle(id?: string): NarrativeStyleDefinition {
  if (id && NARRATIVE_STYLE_REGISTRY.has(id)) {
    return NARRATIVE_STYLE_REGISTRY.get(id)!;
  }
  return NARRATIVE_STYLE_REGISTRY.get('concept-explanation')!;
}

export function listNarrativeStyles(): NarrativeStyleDefinition[] {
  return Array.from(NARRATIVE_STYLE_REGISTRY.values());
}

export function hasNarrativeStyle(id: string): boolean {
  return NARRATIVE_STYLE_REGISTRY.has(id);
}

export function narrativeModeToDefaultStyle(mode: NarrativeMode): NarrativeStyleId {
  switch (mode) {
    case 'scientific':
      return 'scientific-animation';
    case 'historical-doc':
      return 'historical-documentary';
    case 'cinematic-documentary':
      return 'comparative-explanation';
    case 'geography-env':
      return 'geographical-visualization';
    case 'mathematics':
      return 'mathematical-animation';
    case 'concept-story':
    default:
      return 'concept-explanation';
  }
}
