import { z } from 'zod';
import {
  CellStructureSceneConfigSchema,
  ConceptFlowSceneConfigSchema,
  ElectricCircuitSceneConfigSchema,
  EquationSceneConfigSchema,
  ExperimentSceneConfigSchema,
  FractionSceneConfigSchema,
  GeometrySceneConfigSchema,
  GraphSceneConfigSchema,
  HistoricalEventSceneConfigSchema,
  HistoricalMapSceneConfigSchema,
  HistoricalTimelineSceneConfigSchema,
  InformaticsSceneConfigSchema,
  LightReflectionSceneConfigSchema,
  LightRefractionSceneConfigSchema,
  MigrationRouteSceneConfigSchema,
  ParagraphAnalysisSceneConfigSchema,
  ParticleSimulationSceneConfigSchema,
  PedagogicalFrameSceneConfigSchema,
  SentenceAnalysisSceneConfigSchema,
  SocialCivicSceneConfigSchema,
  SolarSystemSceneConfigSchema,
  SolarEclipseSceneConfigSchema,
  SolarEclipseScene3DConfigSchema,
  StepByStepSolutionSceneConfigSchema,
  TerritoryChangeSceneConfigSchema,
  WordHighlightSceneConfigSchema,
  WorldMapSceneConfigSchema,
} from '../schema/sceneLibrarySchema';
import {
  PedagogicalStageRole,
  SceneComponentId,
  SubjectDomainId,
} from '../types/sceneLibraryModels';
import { StudioProject } from '../types/scenePlan';

export type SceneGenerationTier = 'legacy-v1' | 'pro-v1' | 'generic-v1' | 'library-v2';

/**
 * 'ready'   = Gerçek Remotion React bileşeni projede mevcut ve doğrulanmış.
 * 'planned' = Veri modeli ve Zod şeması Aşama 2'de tanımlandı; Remotion bileşeni Aşama 4'te eklenecek.
 *
 * KURAL 4 GEREĞİ: implementationStatus === 'planned' veya kayıt dışı bir sahne seçildiğinde
 * sistem ASLA sessizce basit kart düzenine (DynamicLessonScene) düşmez; açık hata/uyarı üretir.
 */
export type SceneImplementationStatus = 'ready' | 'planned';

export interface SceneRegistryEntry {
  id: SceneComponentId;
  label: string;
  description: string;
  generation: SceneGenerationTier;
  implementationStatus: SceneImplementationStatus;
  primaryDomain: SubjectDomainId;
  allowedDomains: SubjectDomainId[];
  pedagogicalRoles: PedagogicalStageRole[];
  /** Yalnızca genel sahne şablonu için true; AI üreticisi varsayılan olarak bunu seçemez (Kural 2). */
  isGenericFallback: boolean;
  /** Parametrik yeniden kullanılabilir sahne mi, yoksa belirli bir konuya sabitlenmiş eski sahne mi? */
  isTopicReusable: boolean;
  requiresVerifiedGeoData: boolean;
  underlyingEngines: string[];
  topicKeywords: string[];
  configSchema?: z.ZodTypeAny;
}

const REGISTRY_ENTRIES: SceneRegistryEntry[] = [
  // ═══════════════════════════════════════════════════════════════════════════
  // A. MEVCUT ÇALIŞAN 1. & 2. KUŞAK SAHNELER (KURAL 1: Tamamı Korunur & 'ready')
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: 'linear-propagation',
    label: 'Işığın Doğrusal Yayılması ve Görme (v1 Optik)',
    description: 'Işık kaynağından her yöne doğrusal yayılan ışınları, Ay yansımasını ve gözlemci gözünü canlandırır.',
    generation: 'legacy-v1',
    implementationStatus: 'ready',
    primaryDomain: 'science',
    allowedDomains: ['science'],
    pedagogicalRoles: ['core_concept', 'visual_explanation'],
    isGenericFallback: false,
    isTopicReusable: true,
    requiresVerifiedGeoData: false,
    underlyingEngines: ['AnimatedRay', 'SceneChrome'],
    topicKeywords: ['doğrusal yayılma', 'ışık kaynağı', 'görme olayı', 'ışın'],
  },
  {
    id: 'specular-reflection',
    label: 'Düzgün Yansıma — Düzlem Ayna (v1 Optik)',
    description: 'physicsMath ve AnimatedRay kullanarak düzlem aynada paralel gelen ve paralel yansıyan ışınları simüle eder.',
    generation: 'legacy-v1',
    implementationStatus: 'ready',
    primaryDomain: 'science',
    allowedDomains: ['science'],
    pedagogicalRoles: ['visual_explanation', 'experiment_or_case'],
    isGenericFallback: false,
    isTopicReusable: true,
    requiresVerifiedGeoData: false,
    underlyingEngines: ['physicsMath', 'AnimatedRay', 'SceneChrome'],
    topicKeywords: ['düzgün yansıma', 'ayna', 'parlak yüzey', 'net görüntü'],
  },
  {
    id: 'diffuse-reflection',
    label: 'Dağınık Yansıma ve Yüzey Karşılaştırması (v1 Optik)',
    description: 'Pürüzlü yüzeylerde farklı yönlere dağılan yansıyan ışınları ve düzgün/dağınık yüzey farkını gösterir.',
    generation: 'legacy-v1',
    implementationStatus: 'ready',
    primaryDomain: 'science',
    allowedDomains: ['science'],
    pedagogicalRoles: ['visual_explanation', 'reinforcing_example'],
    isGenericFallback: false,
    isTopicReusable: true,
    requiresVerifiedGeoData: false,
    underlyingEngines: ['physicsMath', 'AnimatedRay', 'SceneChrome'],
    topicKeywords: ['dağınık yansıma', 'pürüzlü yüzey', 'bulanık görüntü'],
  },
  {
    id: 'reflection-elements',
    label: 'Yansıma Elemanları ve Kanunları (v1 Optik)',
    description: 'Gelen ışın, yansıyan ışın, yüzey normali, gelme ve yansıma açılarını vektörel olarak çizer.',
    generation: 'legacy-v1',
    implementationStatus: 'ready',
    primaryDomain: 'science',
    allowedDomains: ['science'],
    pedagogicalRoles: ['core_concept', 'step_by_step'],
    isGenericFallback: false,
    isTopicReusable: true,
    requiresVerifiedGeoData: false,
    underlyingEngines: ['physicsMath', 'AnimatedRay', 'SceneChrome'],
    topicKeywords: ['gelme açısı', 'yansıma açısı', 'yüzey normali', 'yansıma kanunları'],
  },
  {
    id: 'perpendicular-ray',
    label: 'Yüzeye Dik Gelen Işın — 0° (v1 Optik)',
    description: 'Aynaya dik (normal üzerinden, 0° gelme açısıyla) gelen ışının kendi üzerinden geri yansımasını gösterir.',
    generation: 'legacy-v1',
    implementationStatus: 'ready',
    primaryDomain: 'science',
    allowedDomains: ['science'],
    pedagogicalRoles: ['reinforcing_example', 'step_by_step'],
    isGenericFallback: false,
    isTopicReusable: true,
    requiresVerifiedGeoData: false,
    underlyingEngines: ['physicsMath', 'AnimatedRay', 'SceneChrome'],
    topicKeywords: ['dik gelen ışın', 'sıfır derece', 'kendi üzerinden'],
  },
  {
    id: 'custom-ray-lab',
    label: 'Parametrik Optik Işın Laboratuvarı (v1 Optik)',
    description: 'Açı, ışın sayısı ve hız parametreleriyle özelleştirilebilen optik yansıma sahnesi.',
    generation: 'legacy-v1',
    implementationStatus: 'ready',
    primaryDomain: 'science',
    allowedDomains: ['science'],
    pedagogicalRoles: ['experiment_or_case', 'visual_explanation'],
    isGenericFallback: false,
    isTopicReusable: true,
    requiresVerifiedGeoData: false,
    underlyingEngines: ['physicsMath', 'AnimatedRay', 'SceneChrome'],
    topicKeywords: ['optik deney', 'ışın laboratuvarı', 'yansıma deneyi'],
  },
  {
    id: 'doc-history-intro',
    label: 'Tarih Belgeseli Sinematik Giriş (Pro v1)',
    description: 'DocumentaryShell ve CinematicCameraRig ile aydınlık editoryal tarih belgeseli açılış sahnesi.',
    generation: 'pro-v1',
    implementationStatus: 'ready',
    primaryDomain: 'history',
    allowedDomains: ['history', 'social-studies'],
    pedagogicalRoles: ['hook_intro'],
    isGenericFallback: false,
    isTopicReusable: false,
    requiresVerifiedGeoData: false,
    underlyingEngines: ['DocumentaryShell', 'CinematicCameraRig'],
    topicKeywords: ['türkistan giriş', 'ortak miras giriş'],
  },
  {
    id: 'doc-history-map',
    label: 'Natural Earth 50m Katmanlı Türkistan Tarih Atlası (Pro v1)',
    description: 'Gerçek Natural Earth 50m kıyı, göl (Hazar, Aral, Baykal), nehir ve dağ (Altay, Tanrı, Kingan) verisiyle dönem haritası.',
    generation: 'pro-v1',
    implementationStatus: 'ready',
    primaryDomain: 'history',
    allowedDomains: ['history', 'social-studies', 'geography'],
    pedagogicalRoles: ['visual_explanation', 'core_concept'],
    isGenericFallback: false,
    isTopicReusable: false,
    requiresVerifiedGeoData: true,
    underlyingEngines: ['eurasiaGeoData', 'DocumentaryShell', 'CinematicCameraRig'],
    topicKeywords: ['türkistan haritası', 'orta asya', 'ötüken', 'hazar', 'altay', 'tanrı dağları'],
  },
  {
    id: 'doc-history-states',
    label: 'İlk Türk Devletleri, Yönetim ve Ordu (Pro v1)',
    description: 'Asya Hun, Göktürk ve Uygur devlet yönetimi, kurultay ve onluk sistem belgesel sahnesi.',
    generation: 'pro-v1',
    implementationStatus: 'ready',
    primaryDomain: 'history',
    allowedDomains: ['history', 'social-studies'],
    pedagogicalRoles: ['core_concept', 'visual_explanation'],
    isGenericFallback: false,
    isTopicReusable: false,
    requiresVerifiedGeoData: false,
    underlyingEngines: ['DocumentaryShell', 'CinematicCameraRig'],
    topicKeywords: ['asya hun', 'göktürk', 'uygur', 'kurultay', 'onluk sistem'],
  },
  {
    id: 'doc-history-artifacts',
    label: 'Tarihî Eserler — Orhun, Balbal ve Bezeklik (Pro v1)',
    description: 'Orhun Kitabeleri, balbal taşları ve Uygur minyatürlerini katmanlı vektörlerle tanıtan belgesel sahnesi.',
    generation: 'pro-v1',
    implementationStatus: 'ready',
    primaryDomain: 'history',
    allowedDomains: ['history', 'social-studies'],
    pedagogicalRoles: ['experiment_or_case', 'visual_explanation'],
    isGenericFallback: false,
    isTopicReusable: false,
    requiresVerifiedGeoData: false,
    underlyingEngines: ['DocumentaryShell', 'CinematicCameraRig'],
    topicKeywords: ['orhun kitabeleri', 'balbal', 'bezeklik'],
  },
  {
    id: 'doc-history-islam',
    label: 'İslam Medeniyetinin Ortak Mirasa Katkıları (Pro v1)',
    description: 'Suffe, Medine Vesikası, Beytülhikme, İbn-i Sina ve mimari eserler belgesel sahnesi.',
    generation: 'pro-v1',
    implementationStatus: 'ready',
    primaryDomain: 'history',
    allowedDomains: ['history', 'social-studies'],
    pedagogicalRoles: ['visual_explanation', 'reinforcing_example'],
    isGenericFallback: false,
    isTopicReusable: false,
    requiresVerifiedGeoData: false,
    underlyingEngines: ['DocumentaryShell', 'CinematicCameraRig'],
    topicKeywords: ['islam medeniyeti', 'beytülhikme', 'medine vesikası'],
  },
  {
    id: 'doc-history-timeline',
    label: 'Tarih Belgeseli Kronolojik Özet Şeridi (Pro v1)',
    description: 'Dönemleri zaman çizelgesi üzerinde özetleyen belgesel kapanış sahnesi.',
    generation: 'pro-v1',
    implementationStatus: 'ready',
    primaryDomain: 'history',
    allowedDomains: ['history', 'social-studies'],
    pedagogicalRoles: ['quick_recap'],
    isGenericFallback: false,
    isTopicReusable: false,
    requiresVerifiedGeoData: false,
    underlyingEngines: ['DocumentaryShell', 'CinematicCameraRig'],
    topicKeywords: ['kronolojik özet', 'tarih özet'],
  },
  {
    id: 'history-map-turkistan',
    label: 'Türkistan Haritası (Klasik v1)',
    description: 'Eski projeler için korunan klasik Türkistan harita sahnesi.',
    generation: 'legacy-v1',
    implementationStatus: 'ready',
    primaryDomain: 'history',
    allowedDomains: ['history', 'social-studies'],
    pedagogicalRoles: ['visual_explanation'],
    isGenericFallback: false,
    isTopicReusable: false,
    requiresVerifiedGeoData: false,
    underlyingEngines: ['SceneChrome'],
    topicKeywords: ['türkistan klasik'],
  },
  {
    id: 'history-state-timeline',
    label: 'İlk Türk Devletleri Zaman Çizelgesi (Klasik v1)',
    description: 'Eski projeler için korunan devlet yönetimi ve zaman çizelgesi sahnesi.',
    generation: 'legacy-v1',
    implementationStatus: 'ready',
    primaryDomain: 'history',
    allowedDomains: ['history', 'social-studies'],
    pedagogicalRoles: ['visual_explanation'],
    isGenericFallback: false,
    isTopicReusable: false,
    requiresVerifiedGeoData: false,
    underlyingEngines: ['SceneChrome'],
    topicKeywords: ['devlet yönetimi klasik'],
  },
  {
    id: 'history-culture-artifacts',
    label: 'Türk Kültür ve Sanat Eserleri (Klasik v1)',
    description: 'Eski projeler için korunan kültür ve eserler sahnesi.',
    generation: 'legacy-v1',
    implementationStatus: 'ready',
    primaryDomain: 'history',
    allowedDomains: ['history', 'social-studies'],
    pedagogicalRoles: ['visual_explanation'],
    isGenericFallback: false,
    isTopicReusable: false,
    requiresVerifiedGeoData: false,
    underlyingEngines: ['SceneChrome'],
    topicKeywords: ['kültür eserler klasik'],
  },
  {
    id: 'history-islam-institutions',
    label: 'İslam Kurumları — Hz. Muhammed ve Dört Halife (Klasik v1)',
    description: 'Eski projeler için korunan İslam kurumları sahnesi.',
    generation: 'legacy-v1',
    implementationStatus: 'ready',
    primaryDomain: 'history',
    allowedDomains: ['history', 'social-studies'],
    pedagogicalRoles: ['visual_explanation'],
    isGenericFallback: false,
    isTopicReusable: false,
    requiresVerifiedGeoData: false,
    underlyingEngines: ['SceneChrome'],
    topicKeywords: ['suffe küttab klasik'],
  },
  {
    id: 'history-emeviler-abbasiler',
    label: 'Emevîler ve Abbâsîler Bilim-Sanat (Klasik v1)',
    description: 'Eski projeler için korunan Emevîler ve Abbâsîler sahnesi.',
    generation: 'legacy-v1',
    implementationStatus: 'ready',
    primaryDomain: 'history',
    allowedDomains: ['history', 'social-studies'],
    pedagogicalRoles: ['visual_explanation'],
    isGenericFallback: false,
    isTopicReusable: false,
    requiresVerifiedGeoData: false,
    underlyingEngines: ['SceneChrome'],
    topicKeywords: ['emeviler abbasiler klasik'],
  },
  {
    id: 'doc-geography-map',
    label: 'Coğrafya Yükselti ve Akım Katmanı (Pro v1)',
    description: 'Yükselti eğrileri ve akım vektörleriyle çalışan mevcut Pro coğrafya sahnesi.',
    generation: 'pro-v1',
    implementationStatus: 'ready',
    primaryDomain: 'geography',
    allowedDomains: ['geography', 'social-studies'],
    pedagogicalRoles: ['visual_explanation'],
    isGenericFallback: false,
    isTopicReusable: true,
    requiresVerifiedGeoData: false,
    underlyingEngines: ['DocumentaryShell', 'CinematicCameraRig'],
    topicKeywords: ['yükselti', 'hava akımı', 'fiziki coğrafya'],
  },
  {
    id: 'doc-math-step',
    label: 'Matematik Sayı Doğrusu ve İşlem Adımı (Pro v1)',
    description: 'Çizilen sayı doğrusu ve sıçrama yayı ile çalışan mevcut Pro matematik sahnesi.',
    generation: 'pro-v1',
    implementationStatus: 'ready',
    primaryDomain: 'mathematics',
    allowedDomains: ['mathematics'],
    pedagogicalRoles: ['step_by_step', 'visual_explanation'],
    isGenericFallback: false,
    isTopicReusable: true,
    requiresVerifiedGeoData: false,
    underlyingEngines: ['DocumentaryShell', 'CinematicCameraRig'],
    topicKeywords: ['sayı doğrusu', 'adım adım matematik'],
  },
  {
    id: 'cinematic-doc-intro',
    label: 'Sinematik Bilişim Belgeseli Giriş (Pro v1)',
    description: 'Bilişim lisans türleri Pro projesi açılış sahnesi.',
    generation: 'pro-v1',
    implementationStatus: 'ready',
    primaryDomain: 'informatics',
    allowedDomains: ['informatics'],
    pedagogicalRoles: ['hook_intro'],
    isGenericFallback: false,
    isTopicReusable: false,
    requiresVerifiedGeoData: false,
    underlyingEngines: ['DocumentaryShell', 'CinematicCameraRig'],
    topicKeywords: ['yazılım lisansları giriş'],
  },
  {
    id: 'cinematic-licensed-software',
    label: 'Lisanslı Yazılım ve Anahtar Aktivasyonu (Pro v1)',
    description: 'Lisanslı yazılımları anlatan Pro bilişim sahnesi.',
    generation: 'pro-v1',
    implementationStatus: 'ready',
    primaryDomain: 'informatics',
    allowedDomains: ['informatics'],
    pedagogicalRoles: ['core_concept'],
    isGenericFallback: false,
    isTopicReusable: false,
    requiresVerifiedGeoData: false,
    underlyingEngines: ['DocumentaryShell', 'CinematicCameraRig'],
    topicKeywords: ['lisanslı yazılım'],
  },
  {
    id: 'cinematic-open-source',
    label: 'Açık Kaynak Kod ve Topluluk (Pro v1)',
    description: 'Açık kaynak kodlu yazılımları anlatan Pro bilişim sahnesi.',
    generation: 'pro-v1',
    implementationStatus: 'ready',
    primaryDomain: 'informatics',
    allowedDomains: ['informatics'],
    pedagogicalRoles: ['core_concept'],
    isGenericFallback: false,
    isTopicReusable: false,
    requiresVerifiedGeoData: false,
    underlyingEngines: ['DocumentaryShell', 'CinematicCameraRig'],
    topicKeywords: ['açık kaynak'],
  },
  {
    id: 'cinematic-freeware-shareware',
    label: 'Freeware ve Shareware Karşılaştırması (Pro v1)',
    description: 'Freeware ve Shareware farkını bölünmüş ekranda anlatan Pro bilişim sahnesi.',
    generation: 'pro-v1',
    implementationStatus: 'ready',
    primaryDomain: 'informatics',
    allowedDomains: ['informatics'],
    pedagogicalRoles: ['visual_explanation'],
    isGenericFallback: false,
    isTopicReusable: false,
    requiresVerifiedGeoData: false,
    underlyingEngines: ['DocumentaryShell', 'CinematicCameraRig'],
    topicKeywords: ['freeware', 'shareware'],
  },
  {
    id: 'cinematic-security-risk',
    label: 'Siber Güvenlik Uyarısı ve Dijital Kalkan (Pro v1)',
    description: 'Korsan yazılım riskleri ve siber güvenliği anlatan Pro bilişim sahnesi.',
    generation: 'pro-v1',
    implementationStatus: 'ready',
    primaryDomain: 'informatics',
    allowedDomains: ['informatics'],
    pedagogicalRoles: ['experiment_or_case'],
    isGenericFallback: false,
    isTopicReusable: true,
    requiresVerifiedGeoData: false,
    underlyingEngines: ['DocumentaryShell', 'CinematicCameraRig'],
    topicKeywords: ['siber güvenlik', 'zararlı yazılım', 'korsan yazılım'],
  },
  {
    id: 'cinematic-finale-summary',
    label: 'Sinematik Özet ve Final Mesajı (Pro v1)',
    description: 'Belgesel sonu özet sahnesi.',
    generation: 'pro-v1',
    implementationStatus: 'ready',
    primaryDomain: 'informatics',
    allowedDomains: ['informatics', 'general-pedagogy'],
    pedagogicalRoles: ['quick_recap'],
    isGenericFallback: false,
    isTopicReusable: true,
    requiresVerifiedGeoData: false,
    underlyingEngines: ['DocumentaryShell', 'CinematicCameraRig'],
    topicKeywords: ['final özet'],
  },
  {
    id: 'concept-copyright',
    label: 'Telif Hakkı ve Lisans Kavramı (Klasik v1)',
    description: 'Eski bilişim projeleri için korunan telif hakkı sahnesi.',
    generation: 'legacy-v1',
    implementationStatus: 'ready',
    primaryDomain: 'informatics',
    allowedDomains: ['informatics'],
    pedagogicalRoles: ['core_concept'],
    isGenericFallback: false,
    isTopicReusable: false,
    requiresVerifiedGeoData: false,
    underlyingEngines: ['SceneChrome'],
    topicKeywords: ['telif hakkı'],
  },
  {
    id: 'concept-license-cards',
    label: 'Lisans Türü Kartları (Klasik v1)',
    description: 'Eski bilişim projeleri için korunan lisans kartları sahnesi.',
    generation: 'legacy-v1',
    implementationStatus: 'ready',
    primaryDomain: 'informatics',
    allowedDomains: ['informatics'],
    pedagogicalRoles: ['core_concept'],
    isGenericFallback: false,
    isTopicReusable: false,
    requiresVerifiedGeoData: false,
    underlyingEngines: ['SceneChrome'],
    topicKeywords: ['lisans türleri klasik'],
  },
  {
    id: 'concept-comparison-matrix',
    label: 'Lisans Karşılaştırma Matrisi (Klasik v1)',
    description: 'Eski bilişim projeleri için korunan karşılaştırma matrisi sahnesi.',
    generation: 'legacy-v1',
    implementationStatus: 'ready',
    primaryDomain: 'informatics',
    allowedDomains: ['informatics'],
    pedagogicalRoles: ['visual_explanation'],
    isGenericFallback: false,
    isTopicReusable: false,
    requiresVerifiedGeoData: false,
    underlyingEngines: ['SceneChrome'],
    topicKeywords: ['karşılaştırma matrisi klasik'],
  },
  {
    id: 'concept-security-alert',
    label: 'Crack ve Güvenlik Riskleri (Klasik v1)',
    description: 'Eski bilişim projeleri için korunan güvenlik uyarısı sahnesi.',
    generation: 'legacy-v1',
    implementationStatus: 'ready',
    primaryDomain: 'informatics',
    allowedDomains: ['informatics'],
    pedagogicalRoles: ['experiment_or_case'],
    isGenericFallback: false,
    isTopicReusable: false,
    requiresVerifiedGeoData: false,
    underlyingEngines: ['SceneChrome'],
    topicKeywords: ['crack riski'],
  },
  {
    id: 'concept-ai-ethics',
    label: 'Güvenilir Platformlar ve YZ Etiği (Klasik v1)',
    description: 'Eski bilişim projeleri için korunan yapay zekâ etiği sahnesi.',
    generation: 'legacy-v1',
    implementationStatus: 'ready',
    primaryDomain: 'informatics',
    allowedDomains: ['informatics'],
    pedagogicalRoles: ['quick_recap'],
    isGenericFallback: false,
    isTopicReusable: false,
    requiresVerifiedGeoData: false,
    underlyingEngines: ['SceneChrome'],
    topicKeywords: ['yapay zeka etiği'],
  },
  {
    id: 'dynamic-lesson-scene',
    label: 'Genel Kavram Sahnesi (Sınırlı Kullanım — Varsayılan Değildir)',
    description:
      'Geriye dönük uyumluluk ve yalnızca genel kavram/soru kartı gerektiğinde kullanılır. Kural 2 gereği derslere özel sahnelerin yerine topluca yönlendirilemez.',
    generation: 'generic-v1',
    implementationStatus: 'ready',
    primaryDomain: 'general-pedagogy',
    allowedDomains: [
      'general-pedagogy',
      'science',
      'history',
      'mathematics',
      'geography',
      'informatics',
      'turkish',
      'social-studies',
    ],
    pedagogicalRoles: ['hook_intro', 'quick_recap', 'learning_check', 'core_concept'],
    isGenericFallback: true,
    isTopicReusable: true,
    requiresVerifiedGeoData: false,
    underlyingEngines: ['DocumentaryShell', 'CinematicCameraRig', 'NarrativeVisualWidgets'],
    topicKeywords: ['genel kavram'],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // B. v2 PARAMETRİK SAHNE KÜTÜPHANESİ (KURAL 3, 4, 5 — Aşama 4'te 'ready' olacak)
  // ═══════════════════════════════════════════════════════════════════════════

  // ─── FEN BİLİMLERİ ──────────────────────────────────────────────────────────
  {
    id: 'LightReflectionScene',
    label: 'Işığın Yansıması Tam Simülasyon Sahnesi (v2 Fen)',
    description:
      'Karanlık ortamda ışık kaynağı, doğrusal yayılma, ayna yüzeyi, gelme/yansıma açıları, düzgün/pürüzlü yüzey karşılaştırması ve günlük ayna örneklerini kelime senkronlu canlandırır.',
    generation: 'library-v2',
    implementationStatus: 'ready',
    primaryDomain: 'science',
    allowedDomains: ['science'],
    pedagogicalRoles: [
      'hook_intro',
      'visual_explanation',
      'experiment_or_case',
      'step_by_step',
      'daily_life_link',
      'quick_recap',
    ],
    isGenericFallback: false,
    isTopicReusable: true,
    requiresVerifiedGeoData: false,
    underlyingEngines: ['physicsMath', 'AnimatedRay', 'CinematicCameraRig', 'DocumentaryShell'],
    topicKeywords: ['ışık', 'yansıma', 'ayna', 'gelme açısı', 'yansıma açısı', 'normal', 'pürüzlü yüzey'],
    configSchema: LightReflectionSceneConfigSchema,
  },
  {
    id: 'LightRefractionScene',
    label: 'Işığın Kırılması ve Ortam Geçişi Sahnesi (v2 Fen)',
    description: 'Farklı kırıcılık indisli ortamlarda (hava, su, cam) ışık ışınının doğrultu ve hız değişimini simüle eder.',
    generation: 'library-v2',
    implementationStatus: 'ready',
    primaryDomain: 'science',
    allowedDomains: ['science'],
    pedagogicalRoles: ['visual_explanation', 'experiment_or_case'],
    isGenericFallback: false,
    isTopicReusable: true,
    requiresVerifiedGeoData: false,
    underlyingEngines: ['physicsMath', 'AnimatedRay', 'CinematicCameraRig'],
    topicKeywords: ['kırılma', 'mercek', 'az yoğun', 'çok yoğun', 'ortam'],
    configSchema: LightRefractionSceneConfigSchema,
  },
  {
    id: 'SolarSystemScene',
    label: 'Güneş Sistemi ve Yörünge Simülasyonu (v2 Fen)',
    description: 'Gezegenlerin yörünge hareketlerini, eksen eğikliğini ve ölçeklendirilmiş karşılaştırmasını gösterir.',
    generation: 'library-v2',
    implementationStatus: 'ready',
    primaryDomain: 'science',
    allowedDomains: ['science'],
    pedagogicalRoles: ['visual_explanation', 'core_concept'],
    isGenericFallback: false,
    isTopicReusable: true,
    requiresVerifiedGeoData: false,
    underlyingEngines: ['CinematicCameraRig', 'DocumentaryShell'],
    topicKeywords: ['güneş sistemi', 'gezegen', 'yörünge', 'uzay'],
    configSchema: SolarSystemSceneConfigSchema,
  },
  {
    id: 'SolarEclipseScene', label: 'Güneş Tutulması 3B Sahnesi',
    description: 'Güneş, Ay ve Dünya hizalanmasını ve Ay gölge konisini gösterir.',
    generation: 'library-v2', implementationStatus: 'ready', primaryDomain: 'science', allowedDomains: ['science'],
    pedagogicalRoles: ['visual_explanation', 'core_concept'], isGenericFallback: false, isTopicReusable: true,
    requiresVerifiedGeoData: false, underlyingEngines: ['Remotion frame animation'],
    topicKeywords: ['güneş tutulması', 'ay gölgesi', 'tutulma'], configSchema: SolarEclipseSceneConfigSchema,
  },
  {
    id: 'SolarEclipseScene3D', label: 'Güneş Tutulması Three.js Sahnesi',
    description: 'Güneş, Ay ve Dünya küreleriyle hesaplanmış umbra konisini üç boyutlu gösterir.',
    generation: 'library-v2', implementationStatus: 'ready', primaryDomain: 'science', allowedDomains: ['science'],
    pedagogicalRoles: ['visual_explanation', 'core_concept'], isGenericFallback: false, isTopicReusable: true,
    requiresVerifiedGeoData: false, underlyingEngines: ['ThreeCanvas', 'Remotion frame animation'],
    topicKeywords: ['güneş tutulması', 'ay gölgesi', 'tutulma'], configSchema: SolarEclipseScene3DConfigSchema,
  },
  {
    id: 'CellStructureScene',
    label: 'Hücre ve Organeller Katmanlı Model Sahnesi (v2 Fen)',
    description: 'Bitki ve hayvan hücresi katmanlarını, organelleri ve görevlerini kamera yakınlaşmasıyla açıklar.',
    generation: 'library-v2',
    implementationStatus: 'ready',
    primaryDomain: 'science',
    allowedDomains: ['science'],
    pedagogicalRoles: ['visual_explanation', 'core_concept'],
    isGenericFallback: false,
    isTopicReusable: true,
    requiresVerifiedGeoData: false,
    underlyingEngines: ['CinematicCameraRig', 'DocumentaryShell'],
    topicKeywords: ['hücre', 'organel', 'mitokondri', 'çekirdek', 'kloroplast', 'mitoz', 'mayoz'],
    configSchema: CellStructureSceneConfigSchema,
  },
  {
    id: 'ElectricCircuitScene',
    label: 'Elektrik Devresi ve Elektron Akışı Sahnesi (v2 Fen)',
    description: 'Üreteç, anahtar, iletken tel, elektron akışı ve ampul parlaklığını seri/paralel devrelerde simüle eder.',
    generation: 'library-v2',
    implementationStatus: 'ready',
    primaryDomain: 'science',
    allowedDomains: ['science'],
    pedagogicalRoles: ['experiment_or_case', 'visual_explanation'],
    isGenericFallback: false,
    isTopicReusable: true,
    requiresVerifiedGeoData: false,
    underlyingEngines: ['CinematicCameraRig', 'DocumentaryShell'],
    topicKeywords: ['elektrik devresi', 'ampul', 'pil', 'anahtar', 'seri bağlama', 'paralel bağlama'],
    configSchema: ElectricCircuitSceneConfigSchema,
  },
  {
    id: 'ParticleSimulationScene',
    label: 'Maddenin Tanecikli Yapısı ve Hâl Değişimi Sahnesi (v2 Fen)',
    description: 'Katı, sıvı ve gaz taneciklerinin sıcaklığa bağlı titreşim, öteleme ve hâl değişimini simüle eder.',
    generation: 'library-v2',
    implementationStatus: 'ready',
    primaryDomain: 'science',
    allowedDomains: ['science'],
    pedagogicalRoles: ['visual_explanation', 'experiment_or_case'],
    isGenericFallback: false,
    isTopicReusable: true,
    requiresVerifiedGeoData: false,
    underlyingEngines: ['CinematicCameraRig', 'DocumentaryShell'],
    topicKeywords: ['maddenin halleri', 'tanecik', 'erime', 'buharlaşma', 'ısı', 'sıcaklık'],
    configSchema: ParticleSimulationSceneConfigSchema,
  },
  {
    id: 'ExperimentScene',
    label: 'Bilimsel Deney ve Gözlem Laboratuvarı (v2 Fen)',
    description: 'Hipotez, bağımsız/bağımlı değişkenler, deney düzeneği, gözlem ve çıkarım adımlarını canlandırır.',
    generation: 'library-v2',
    implementationStatus: 'ready',
    primaryDomain: 'science',
    allowedDomains: ['science'],
    pedagogicalRoles: ['experiment_or_case', 'step_by_step'],
    isGenericFallback: false,
    isTopicReusable: true,
    requiresVerifiedGeoData: false,
    underlyingEngines: ['CinematicCameraRig', 'DocumentaryShell'],
    topicKeywords: ['deney', 'hipotez', 'bağımsız değişken', 'gözlem', 'kuvvet', 'hareket'],
    configSchema: ExperimentSceneConfigSchema,
  },

  // ─── TARİH ──────────────────────────────────────────────────────────────────
  {
    id: 'HistoricalMapScene',
    label: 'Gerçek Coğrafi Veri Tabanlı Tarih Haritası (v2 Tarih)',
    description: 'Natural Earth GeoJSON verisi üzerinde dönem coğrafyası, deniz/göl/dağ katmanları, bölge vurguları ve kamera zoom/pan sunar.',
    generation: 'library-v2',
    implementationStatus: 'ready',
    primaryDomain: 'history',
    allowedDomains: ['history', 'social-studies'],
    pedagogicalRoles: ['visual_explanation', 'core_concept'],
    isGenericFallback: false,
    isTopicReusable: true,
    requiresVerifiedGeoData: true,
    underlyingEngines: ['eurasiaGeoData', 'CinematicCameraRig', 'DocumentaryShell'],
    topicKeywords: ['tarih haritası', 'coğrafya', 'cephe', 'ticaret yolu', 'ipek yolu'],
    configSchema: HistoricalMapSceneConfigSchema,
  },
  {
    id: 'MigrationRouteScene',
    label: 'Tarihî Göç Güzergâhları ve Hareketli Harita Sahnesi (v2 Tarih)',
    description:
      'Orta Asya ana yurdu, Hazar Denizi, Aral Gölü, Tanrı ve Altay Dağları üzerinde hareketli göç okları, topluluk işaretleri ve dönem zaman çizelgesini canlandırır.',
    generation: 'library-v2',
    implementationStatus: 'ready',
    primaryDomain: 'history',
    allowedDomains: ['history', 'social-studies'],
    pedagogicalRoles: ['visual_explanation', 'step_by_step'],
    isGenericFallback: false,
    isTopicReusable: true,
    requiresVerifiedGeoData: true,
    underlyingEngines: ['eurasiaGeoData', 'CinematicCameraRig', 'DocumentaryShell'],
    topicKeywords: ['göç', 'orta asya', 'kavimler göçü', 'güzergah', 'anayurt'],
    configSchema: MigrationRouteSceneConfigSchema,
  },
  {
    id: 'HistoricalTimelineScene',
    label: 'Belgesel Kronoloji ve Dönem Çizelgesi Sahnesi (v2 Tarih)',
    description: 'Tarihsel olayları neden-sonuç okları ve kamera kaydırmasıyla kronolojik zaman rayında anlatır.',
    generation: 'library-v2',
    implementationStatus: 'ready',
    primaryDomain: 'history',
    allowedDomains: ['history', 'social-studies'],
    pedagogicalRoles: ['core_concept', 'step_by_step', 'quick_recap'],
    isGenericFallback: false,
    isTopicReusable: true,
    requiresVerifiedGeoData: false,
    underlyingEngines: ['CinematicCameraRig', 'DocumentaryShell'],
    topicKeywords: ['kronoloji', 'zaman çizelgesi', 'dönem', 'yüzyıl', 'çağ'],
    configSchema: HistoricalTimelineSceneConfigSchema,
  },
  {
    id: 'TerritoryChangeScene',
    label: 'Tarihsel Sınır ve Hâkimiyet Değişimi Sahnesi (v2 Tarih)',
    description: 'Günümüz sınırlarıyla karıştırmadan, döneme ait doğrulanmış hâkimiyet alanlarının zaman içindeki değişimini haritada gösterir.',
    generation: 'library-v2',
    implementationStatus: 'ready',
    primaryDomain: 'history',
    allowedDomains: ['history', 'social-studies'],
    pedagogicalRoles: ['visual_explanation'],
    isGenericFallback: false,
    isTopicReusable: true,
    requiresVerifiedGeoData: true,
    underlyingEngines: ['eurasiaGeoData', 'CinematicCameraRig', 'DocumentaryShell'],
    topicKeywords: ['sınır değişimi', 'fetih', 'antlaşma', 'hakimiyet alanı', 'devlet sınırları'],
    configSchema: TerritoryChangeSceneConfigSchema,
  },
  {
    id: 'HistoricalEventScene',
    label: 'Tarihî Olay ve Belgesel Sahneleme (v2 Tarih)',
    description: 'Bir antlaşma, kongre, muharebe veya dönüm noktasını aşamalı belgesel kompozisyonuyla anlatır.',
    generation: 'library-v2',
    implementationStatus: 'ready',
    primaryDomain: 'history',
    allowedDomains: ['history', 'social-studies'],
    pedagogicalRoles: ['experiment_or_case', 'visual_explanation'],
    isGenericFallback: false,
    isTopicReusable: true,
    requiresVerifiedGeoData: false,
    underlyingEngines: ['CinematicCameraRig', 'DocumentaryShell'],
    topicKeywords: ['muharebe', 'kongre', 'antlaşma', 'ferman', 'inkılap'],
    configSchema: HistoricalEventSceneConfigSchema,
  },

  // ─── MATEMATİK ──────────────────────────────────────────────────────────────
  {
    id: 'EquationScene',
    label: 'Denklem ve Terim Hareketi Sahnesi (v2 Matematik)',
    description: 'Eşitliğin iki tarafında terimlerin hareket ederek işaret değiştirmesini ve adım adım sadeleşmesini canlandırır.',
    generation: 'library-v2',
    implementationStatus: 'ready',
    primaryDomain: 'mathematics',
    allowedDomains: ['mathematics'],
    pedagogicalRoles: ['step_by_step', 'visual_explanation'],
    isGenericFallback: false,
    isTopicReusable: true,
    requiresVerifiedGeoData: false,
    underlyingEngines: ['CinematicCameraRig', 'DocumentaryShell'],
    topicKeywords: ['denklem', 'bilinmeyen', 'cebirsel ifade', 'eşitlik'],
    configSchema: EquationSceneConfigSchema,
  },
  {
    id: 'FractionScene',
    label: 'Kesirler — Parçalanan ve Birleşen Şekiller Sahnesi (v2 Matematik)',
    description: 'Daire, dikdörtgen ve sayı doğrusu üzerinde eş parçalara bölünme, birleşme ve kesir işlemlerini gösterir.',
    generation: 'library-v2',
    implementationStatus: 'ready',
    primaryDomain: 'mathematics',
    allowedDomains: ['mathematics'],
    pedagogicalRoles: ['core_concept', 'visual_explanation', 'step_by_step'],
    isGenericFallback: false,
    isTopicReusable: true,
    requiresVerifiedGeoData: false,
    underlyingEngines: ['CinematicCameraRig', 'DocumentaryShell'],
    topicKeywords: ['kesir', 'pay', 'payda', 'birim kesir', 'denk kesir', 'oran'],
    configSchema: FractionSceneConfigSchema,
  },
  {
    id: 'GeometryScene',
    label: 'Dinamik Geometri — Alan, Çevre ve Dönüşüm Sahnesi (v2 Matematik)',
    description: 'Dönen, büyüyen, parçalanan şekiller, kenar ölçümü, açı vurgusu ve alan/çevre oluşumunu adım adım çizer.',
    generation: 'library-v2',
    implementationStatus: 'ready',
    primaryDomain: 'mathematics',
    allowedDomains: ['mathematics'],
    pedagogicalRoles: ['visual_explanation', 'step_by_step'],
    isGenericFallback: false,
    isTopicReusable: true,
    requiresVerifiedGeoData: false,
    underlyingEngines: ['CinematicCameraRig', 'DocumentaryShell'],
    topicKeywords: ['üçgen', 'dörtgen', 'alan', 'çevre', 'açı', 'çember', 'simetri'],
    configSchema: GeometrySceneConfigSchema,
  },
  {
    id: 'GraphScene',
    label: 'Koordinat Sistemi ve Aşamalı Grafik Çizim Sahnesi (v2 Matematik)',
    description: 'Eksenlerin çizilmesini, noktaların yerleşmesini ve doğru/eğri grafiğinin oluşmasını aşamalı gösterir.',
    generation: 'library-v2',
    implementationStatus: 'ready',
    primaryDomain: 'mathematics',
    allowedDomains: ['mathematics', 'science', 'geography'],
    pedagogicalRoles: ['visual_explanation', 'step_by_step'],
    isGenericFallback: false,
    isTopicReusable: true,
    requiresVerifiedGeoData: false,
    underlyingEngines: ['CinematicCameraRig', 'DocumentaryShell'],
    topicKeywords: ['grafik', 'koordinat', 'doğrusal ilişki', 'veri analizi', 'tablo'],
    configSchema: GraphSceneConfigSchema,
  },
  {
    id: 'StepByStepSolutionScene',
    label: 'Adım Adım Görsel Problem Çözüm Tahtası (v2 Matematik)',
    description: 'Formülleri tek seferde yığmadan; verilenleri ayrıştırıp her işlem adımını sesle senkron sırayla oluşturur.',
    generation: 'library-v2',
    implementationStatus: 'ready',
    primaryDomain: 'mathematics',
    allowedDomains: ['mathematics', 'science'],
    pedagogicalRoles: ['step_by_step', 'reinforcing_example'],
    isGenericFallback: false,
    isTopicReusable: true,
    requiresVerifiedGeoData: false,
    underlyingEngines: ['CinematicCameraRig', 'DocumentaryShell'],
    topicKeywords: ['problem', 'çözüm', 'işlem', 'hesaplama'],
    configSchema: StepByStepSolutionSceneConfigSchema,
  },

  // ─── COĞRAFYA ───────────────────────────────────────────────────────────────
  {
    id: 'WorldMapScene',
    label: 'Gerçek Dünya ve Türkiye Harita Katmanları Sahnesi (v2 Coğrafya)',
    description: 'Fiziki ve siyasi harita katmanları, konum, komşu iller/ülkeler ve yön oklarını gerçek koordinatlarla gösterir.',
    generation: 'library-v2',
    implementationStatus: 'ready',
    primaryDomain: 'geography',
    allowedDomains: ['geography', 'social-studies'],
    pedagogicalRoles: ['core_concept', 'visual_explanation'],
    isGenericFallback: false,
    isTopicReusable: true,
    requiresVerifiedGeoData: true,
    underlyingEngines: ['eurasiaGeoData', 'CinematicCameraRig', 'DocumentaryShell'],
    topicKeywords: ['dünya haritası', 'konum', 'göreceli konum', 'mutlak konum', 'kıta', 'okyanus'],
    configSchema: WorldMapSceneConfigSchema,
  },
  {
    id: 'ClimateMapScene',
    label: 'İklim Bölgeleri, Sıcaklık-Yağış ve Hava Hareketleri Sahnesi (v2 Coğrafya)',
    description: 'İklim kuşaklarını, basınç merkezlerini ve animasyonlu rüzgâr/yağış akımlarını harita üzerinde canlandırır.',
    generation: 'library-v2',
    implementationStatus: 'ready',
    primaryDomain: 'geography',
    allowedDomains: ['geography', 'science', 'social-studies'],
    pedagogicalRoles: ['visual_explanation', 'experiment_or_case'],
    isGenericFallback: false,
    isTopicReusable: true,
    requiresVerifiedGeoData: true,
    underlyingEngines: ['eurasiaGeoData', 'CinematicCameraRig', 'DocumentaryShell'],
    topicKeywords: ['iklim', 'yağış', 'sıcaklık', 'rüzgar', 'muson', 'akdeniz iklimi'],
    configSchema: WorldMapSceneConfigSchema,
  },
  {
    id: 'PopulationMapScene',
    label: 'Nüfus Yoğunluğu ve Yerleşme Dağılışı Haritası (v2 Coğrafya)',
    description: 'Nüfus yoğunluğu, göç ve yerleşme faktörlerini koroplet/yoğunluk katmanlarıyla gösterir.',
    generation: 'library-v2',
    implementationStatus: 'ready',
    primaryDomain: 'geography',
    allowedDomains: ['geography', 'social-studies'],
    pedagogicalRoles: ['visual_explanation'],
    isGenericFallback: false,
    isTopicReusable: true,
    requiresVerifiedGeoData: true,
    underlyingEngines: ['eurasiaGeoData', 'CinematicCameraRig', 'DocumentaryShell'],
    topicKeywords: ['nüfus', 'yerleşme', 'yoğunluk', 'şehirleşme'],
    configSchema: WorldMapSceneConfigSchema,
  },
  {
    id: 'ElevationScene',
    label: 'Yükselti Basamakları ve Yer Şekilleri Oluşumu Sahnesi (v2 Coğrafya)',
    description: 'İzohips/yükselti modelleri, dağ-ova-vadi kesitleri ve yer şekillerinin oluşum sürecini gösterir.',
    generation: 'library-v2',
    implementationStatus: 'ready',
    primaryDomain: 'geography',
    allowedDomains: ['geography', 'social-studies'],
    pedagogicalRoles: ['visual_explanation', 'step_by_step'],
    isGenericFallback: false,
    isTopicReusable: true,
    requiresVerifiedGeoData: true,
    underlyingEngines: ['eurasiaGeoData', 'CinematicCameraRig', 'DocumentaryShell'],
    topicKeywords: ['yükselti', 'izohips', 'yer şekilleri', 'dağ', 'ova', 'akarsu'],
    configSchema: WorldMapSceneConfigSchema,
  },
  {
    id: 'NaturalDisasterScene',
    label: 'Doğal Afet Oluşum ve Korunma Simülasyonu (v2 Coğrafya)',
    description: 'Deprem fay hatları, erozyon, heyelan ve sel süreçlerini katmanlı simülasyonla açıklar.',
    generation: 'library-v2',
    implementationStatus: 'ready',
    primaryDomain: 'geography',
    allowedDomains: ['geography', 'social-studies', 'science'],
    pedagogicalRoles: ['experiment_or_case', 'visual_explanation'],
    isGenericFallback: false,
    isTopicReusable: true,
    requiresVerifiedGeoData: true,
    underlyingEngines: ['CinematicCameraRig', 'DocumentaryShell'],
    topicKeywords: ['deprem', 'doğal afet', 'erozyon', 'heyelan', 'fay hattı'],
    configSchema: WorldMapSceneConfigSchema,
  },

  // ─── BİLİŞİM TEKNOLOJİLERİ ──────────────────────────────────────────────────
  {
    id: 'NetworkTopologyScene',
    label: 'Ağ Topolojileri ve İnternet Çalışma Mantığı Sahnesi (v2 Bilişim)',
    description: 'İstemci, yönlendirici, sunucu, bulut ve ağ topolojilerini canlı bağlantılarla görselleştirir.',
    generation: 'library-v2',
    implementationStatus: 'ready',
    primaryDomain: 'informatics',
    allowedDomains: ['informatics'],
    pedagogicalRoles: ['core_concept', 'visual_explanation'],
    isGenericFallback: false,
    isTopicReusable: true,
    requiresVerifiedGeoData: false,
    underlyingEngines: ['CinematicCameraRig', 'DocumentaryShell'],
    topicKeywords: ['bilgisayar ağı', 'internet', 'lan', 'wan', 'modem', 'sunucu'],
    configSchema: InformaticsSceneConfigSchema,
  },
  {
    id: 'DataFlowScene',
    label: 'Veri Paketleri ve Siber Güvenlik Akış Sahnesi (v2 Bilişim)',
    description: 'Veri paketlerinin hareketini, şifrelemeyi ve güvenlik duvarı senaryolarını canlandırır.',
    generation: 'library-v2',
    implementationStatus: 'ready',
    primaryDomain: 'informatics',
    allowedDomains: ['informatics'],
    pedagogicalRoles: ['visual_explanation', 'experiment_or_case'],
    isGenericFallback: false,
    isTopicReusable: true,
    requiresVerifiedGeoData: false,
    underlyingEngines: ['CinematicCameraRig', 'DocumentaryShell'],
    topicKeywords: ['veri paketi', 'şifreleme', 'siber güvenlik', 'protokol', 'ip'],
    configSchema: InformaticsSceneConfigSchema,
  },
  {
    id: 'ComputerHardwareScene',
    label: '2.5D Bilgisayar Donanımı ve Sistem Mimarisi Sahnesi (v2 Bilişim)',
    description: 'İşlemci, RAM, depolama ve giriş/çıkış birimlerini derinlikli katmanlarla açıklar.',
    generation: 'library-v2',
    implementationStatus: 'ready',
    primaryDomain: 'informatics',
    allowedDomains: ['informatics'],
    pedagogicalRoles: ['core_concept', 'visual_explanation'],
    isGenericFallback: false,
    isTopicReusable: true,
    requiresVerifiedGeoData: false,
    underlyingEngines: ['CinematicCameraRig', 'DocumentaryShell'],
    topicKeywords: ['donanım', 'işlemci', 'cpu', 'ram', 'anakart', 'bellek'],
    configSchema: InformaticsSceneConfigSchema,
  },
  {
    id: 'AlgorithmScene',
    label: 'Adım Adım Algoritma ve Hareketli Kod Blokları Sahnesi (v2 Bilişim)',
    description: 'Akış şemalarını, döngü/koşul bloklarını ve değişken değerlerinin adım adım değişimini izletir.',
    generation: 'library-v2',
    implementationStatus: 'ready',
    primaryDomain: 'informatics',
    allowedDomains: ['informatics', 'mathematics'],
    pedagogicalRoles: ['step_by_step', 'visual_explanation'],
    isGenericFallback: false,
    isTopicReusable: true,
    requiresVerifiedGeoData: false,
    underlyingEngines: ['CinematicCameraRig', 'DocumentaryShell'],
    topicKeywords: ['algoritma', 'akış şeması', 'kodlama', 'döngü', 'değişken', 'koşul'],
    configSchema: InformaticsSceneConfigSchema,
  },
  {
    id: 'InterfaceSimulationScene',
    label: 'Yazılım Arayüzü ve Dijital Vatandaşlık Simülasyonu (v2 Bilişim)',
    description: 'Uygulama penceresi, izin/lisans diyaloğu ve dijital etkileşim senaryolarını simüle eder.',
    generation: 'library-v2',
    implementationStatus: 'ready',
    primaryDomain: 'informatics',
    allowedDomains: ['informatics'],
    pedagogicalRoles: ['daily_life_link', 'experiment_or_case'],
    isGenericFallback: false,
    isTopicReusable: true,
    requiresVerifiedGeoData: false,
    underlyingEngines: ['CinematicCameraRig', 'DocumentaryShell'],
    topicKeywords: ['arayüz', 'işletim sistemi', 'dosya yönetimi', 'uygulama'],
    configSchema: InformaticsSceneConfigSchema,
  },

  // ─── TÜRKÇE VE EDEBİYAT ─────────────────────────────────────────────────────
  {
    id: 'SentenceAnalysisScene',
    label: 'Cümle Ögeleri Renkli Katman Ayrıştırma Sahnesi (v2 Türkçe)',
    description: 'Cümleyi yüklem, özne, nesne ve tümleç katmanlarına yönlendirici sorularla ("Kim?", "Neyi?") renkli olarak ayırır.',
    generation: 'library-v2',
    implementationStatus: 'ready',
    primaryDomain: 'turkish',
    allowedDomains: ['turkish'],
    pedagogicalRoles: ['step_by_step', 'visual_explanation'],
    isGenericFallback: false,
    isTopicReusable: true,
    requiresVerifiedGeoData: false,
    underlyingEngines: ['CinematicCameraRig', 'DocumentaryShell'],
    topicKeywords: ['cümle ögeleri', 'özne', 'yüklem', 'nesne', 'dolaylı tümleç', 'zarf tümleci'],
    configSchema: SentenceAnalysisSceneConfigSchema,
  },
  {
    id: 'WordHighlightScene',
    label: 'Sözcük Türleri ve Cümle İçi Kelime Vurgulama Sahnesi (v2 Türkçe)',
    description: 'Sözcük türlerini, kök-ek yapısını ve anlam ilişkilerini metin içinde canlı animasyonlarla vurgular.',
    generation: 'library-v2',
    implementationStatus: 'ready',
    primaryDomain: 'turkish',
    allowedDomains: ['turkish'],
    pedagogicalRoles: ['core_concept', 'visual_explanation'],
    isGenericFallback: false,
    isTopicReusable: true,
    requiresVerifiedGeoData: false,
    underlyingEngines: ['CinematicCameraRig', 'DocumentaryShell'],
    topicKeywords: ['sözcük türleri', 'isim', 'fiil', 'sıfat', 'zamir', 'zarf', 'fiilimsi', 'sözcükte anlam'],
    configSchema: WordHighlightSceneConfigSchema,
  },
  {
    id: 'ParagraphAnalysisScene',
    label: 'Paragraf Çözümleme ve Metin Yapısı Sahnesi (v2 Türkçe)',
    description: 'Giriş-gelişme-sonuç bölümlerini, ana düşünceyi, yardımcı düşünceleri ve edebî/şiir yapısını görselleştirir.',
    generation: 'library-v2',
    implementationStatus: 'ready',
    primaryDomain: 'turkish',
    allowedDomains: ['turkish'],
    pedagogicalRoles: ['step_by_step', 'visual_explanation'],
    isGenericFallback: false,
    isTopicReusable: true,
    requiresVerifiedGeoData: false,
    underlyingEngines: ['CinematicCameraRig', 'DocumentaryShell'],
    topicKeywords: ['paragraf', 'ana düşünce', 'metin yapısı', 'şiir', 'hikaye unsurları'],
    configSchema: ParagraphAnalysisSceneConfigSchema,
  },
  {
    id: 'GrammarScene',
    label: 'Yazım ve Noktalama Canlı Düzeltme Sahnesi (v2 Türkçe)',
    description: 'Yazım ve noktalama hatalarını öğretmen kalemi animasyonuyla düzelterek kuralı somutlaştırır.',
    generation: 'library-v2',
    implementationStatus: 'ready',
    primaryDomain: 'turkish',
    allowedDomains: ['turkish'],
    pedagogicalRoles: ['reinforcing_example', 'step_by_step'],
    isGenericFallback: false,
    isTopicReusable: true,
    requiresVerifiedGeoData: false,
    underlyingEngines: ['CinematicCameraRig', 'DocumentaryShell'],
    topicKeywords: ['yazım kuralları', 'noktalama işaretleri', 'büyük harf', 'de da yazımı'],
    configSchema: WordHighlightSceneConfigSchema,
  },

  // ─── SOSYAL BİLGİLER ────────────────────────────────────────────────────────
  {
    id: 'CivicScenarioScene',
    label: 'Toplumsal Yaşam, Hak ve Sorumluluk Örnek Olay Sahnesi (v2 Sosyal)',
    description: 'Vatandaşlık, hak, sorumluluk ve kültürel unsurları karakterli örnek olay akışıyla canlandırır.',
    generation: 'library-v2',
    implementationStatus: 'ready',
    primaryDomain: 'social-studies',
    allowedDomains: ['social-studies'],
    pedagogicalRoles: ['daily_life_link', 'experiment_or_case'],
    isGenericFallback: false,
    isTopicReusable: true,
    requiresVerifiedGeoData: false,
    underlyingEngines: ['CinematicCameraRig', 'DocumentaryShell'],
    topicKeywords: ['hak', 'sorumluluk', 'vatandaşlık', 'demokrasi', 'kültür'],
    configSchema: SocialCivicSceneConfigSchema,
  },
  {
    id: 'EconomicActivityScene',
    label: 'Üretim, Dağıtım, Tüketim ve Ekonomik Faaliyetler Sahnesi (v2 Sosyal)',
    description: 'Kaynaklardan üretime, dağıtımdan tüketime ekonomik döngüyü hareketli aşamalarla gösterir.',
    generation: 'library-v2',
    implementationStatus: 'ready',
    primaryDomain: 'social-studies',
    allowedDomains: ['social-studies', 'geography'],
    pedagogicalRoles: ['visual_explanation', 'daily_life_link'],
    isGenericFallback: false,
    isTopicReusable: true,
    requiresVerifiedGeoData: false,
    underlyingEngines: ['CinematicCameraRig', 'DocumentaryShell'],
    topicKeywords: ['ekonomi', 'üretim', 'tüketim', 'tarım', 'sanayi', 'ticaret'],
    configSchema: SocialCivicSceneConfigSchema,
  },

  // ─── ORTAK PEDAGOJİK ÇERÇEVE SAHNELERİ ──────────────────────────────────────
  {
    id: 'ConceptFlowScene',
    label: 'Kavram Akış Diyagramı (v2 Ortak)',
    description: 'Koyu belgesel temada soldan sağa 2-4 kutu, oklu bağlantı ve inline SVG ikonlarla kavram akışını gösterir.',
    generation: 'library-v2',
    implementationStatus: 'ready',
    primaryDomain: 'general-pedagogy',
    allowedDomains: [
      'general-pedagogy',
      'history',
      'social-studies',
      'science',
      'mathematics',
      'geography',
      'informatics',
      'turkish',
    ],
    pedagogicalRoles: ['core_concept', 'visual_explanation'],
    isGenericFallback: false,
    isTopicReusable: true,
    requiresVerifiedGeoData: false,
    underlyingEngines: ['DocumentaryShell', 'syncTimelineEngine'],
    topicKeywords: ['akış', 'süreç', 'neden-sonuç', 'aşama', 'kavram akışı'],
    configSchema: ConceptFlowSceneConfigSchema,
  },
  {
    id: 'HookIntroScene',
    label: 'Merak Uyandıran Pedagojik Ders Girişi (v2 Ortak)',
    description: 'Dersin görsel diline uyum sağlayan merak sorusu ve öğrenme hedefi açılış sahnesi.',
    generation: 'library-v2',
    implementationStatus: 'ready',
    primaryDomain: 'general-pedagogy',
    allowedDomains: [
      'general-pedagogy',
      'science',
      'history',
      'mathematics',
      'geography',
      'informatics',
      'turkish',
      'social-studies',
    ],
    pedagogicalRoles: ['hook_intro'],
    isGenericFallback: false,
    isTopicReusable: true,
    requiresVerifiedGeoData: false,
    underlyingEngines: ['CinematicCameraRig', 'DocumentaryShell'],
    topicKeywords: ['giriş', 'merak sorusu'],
    configSchema: PedagogicalFrameSceneConfigSchema,
  },
  {
    id: 'SummaryRecapScene',
    label: 'Animasyonlu Kavram Haritası Özeti (v2 Ortak)',
    description: 'Ders boyunca öğrenilen kavramları görsel bağlantılarıyla birleştiren animasyonlu tekrar sahnesi.',
    generation: 'library-v2',
    implementationStatus: 'ready',
    primaryDomain: 'general-pedagogy',
    allowedDomains: [
      'general-pedagogy',
      'science',
      'history',
      'mathematics',
      'geography',
      'informatics',
      'turkish',
      'social-studies',
    ],
    pedagogicalRoles: ['quick_recap'],
    isGenericFallback: false,
    isTopicReusable: true,
    requiresVerifiedGeoData: false,
    underlyingEngines: ['CinematicCameraRig', 'DocumentaryShell'],
    topicKeywords: ['özet', 'tekrar'],
    configSchema: PedagogicalFrameSceneConfigSchema,
  },
  {
    id: 'LearningCheckScene',
    label: 'Öğrenme Kontrolü ve Açıklamalı Pekiştirme Sahnesi (v2 Ortak)',
    description: 'Öğrenciye düşünme süresi tanıyan ve doğru cevabı görsel kanıtıyla açıklayan değerlendirme sahnesi.',
    generation: 'library-v2',
    implementationStatus: 'ready',
    primaryDomain: 'general-pedagogy',
    allowedDomains: [
      'general-pedagogy',
      'science',
      'history',
      'mathematics',
      'geography',
      'informatics',
      'turkish',
      'social-studies',
    ],
    pedagogicalRoles: ['learning_check'],
    isGenericFallback: false,
    isTopicReusable: true,
    requiresVerifiedGeoData: false,
    underlyingEngines: ['CinematicCameraRig', 'DocumentaryShell'],
    topicKeywords: ['pekiştirme sorusu', 'öğrenme kontrolü'],
    configSchema: PedagogicalFrameSceneConfigSchema,
  },
];

const SCENE_REGISTRY_MAP = new Map<string, SceneRegistryEntry>(
  REGISTRY_ENTRIES.map((entry) => [entry.id, entry])
);

// ─── Ders Adından Konu Alanını (SubjectDomainId) Çıkarma ────────────────────────────────────

export function inferSubjectDomain(subjectName: string): SubjectDomainId {
  const s = (subjectName || '').toLowerCase().trim();
  if (/(fen|fizik|kimya|biyoloji)/.test(s)) return 'science';
  if (/(tarih|inkılap|inkilap)/.test(s)) return 'history';
  if (/(matematik|geometri)/.test(s)) return 'mathematics';
  if (/(coğrafya|cografya)/.test(s)) return 'geography';
  if (/(bilişim|bilisim|yazılım|bilgisayar)/.test(s)) return 'informatics';
  if (/(türkçe|turkce|edebiyat|dil ve anlatım)/.test(s)) return 'turkish';
  if (/(sosyal bilgiler|sosyal)/.test(s)) return 'social-studies';
  return 'general-pedagogy';
}

// ─── SceneRegistry Sorgulama ve Seçim API'si ────────────────────────────────────────────────

export function getSceneRegistryEntry(id: string): SceneRegistryEntry | undefined {
  return SCENE_REGISTRY_MAP.get(id);
}

export function listAllRegisteredScenes(): SceneRegistryEntry[] {
  return Array.from(SCENE_REGISTRY_MAP.values());
}

export function listScenesForSubject(
  domain: SubjectDomainId,
  options?: {
    readyOnly?: boolean;
    includeGenericFallback?: boolean;
    reusableOnly?: boolean;
  }
): SceneRegistryEntry[] {
  const readyOnly = options?.readyOnly ?? false;
  const includeGeneric = options?.includeGenericFallback ?? false;
  const reusableOnly = options?.reusableOnly ?? false;

  return REGISTRY_ENTRIES.filter((entry) => {
    if (!includeGeneric && entry.isGenericFallback) return false;
    if (readyOnly && entry.implementationStatus !== 'ready') return false;
    if (reusableOnly && !entry.isTopicReusable) return false;
    return entry.allowedDomains.includes(domain);
  }).sort((a, b) => {
    // Önce dersin ana (primaryDomain) bileşenleri, sonra v2 parametrik kütüphane
    const aPrimary = a.primaryDomain === domain ? 0 : 1;
    const bPrimary = b.primaryDomain === domain ? 0 : 1;
    if (aPrimary !== bPrimary) return aPrimary - bPrimary;
    const aLib = a.generation === 'library-v2' ? 0 : 1;
    const bLib = b.generation === 'library-v2' ? 0 : 1;
    return aLib - bLib;
  });
}

// ─── KURAL 4: Sessiz Kart Düşüşünü (Silent Fallback) Engelleyen Kesin Çözümleyici ───────────

export type SceneResolutionIssueCode =
  | 'UNKNOWN_SCENE_COMPONENT'
  | 'UNIMPLEMENTED_SCENE_COMPONENT'
  | 'INVALID_COMPONENT_CONFIG'
  | 'SUBJECT_DOMAIN_MISMATCH'
  | 'GENERIC_SCENE_OVERUSE';

export interface SceneResolutionDiagnostic {
  sceneId: string;
  requestedComponentId: string;
  code: SceneResolutionIssueCode;
  severity: 'error' | 'warn';
  message: string;
}

export type SceneResolutionResult =
  | {
      ok: true;
      entry: SceneRegistryEntry;
      warnings: SceneResolutionDiagnostic[];
    }
  | {
      ok: false;
      entry?: SceneRegistryEntry;
      error: SceneResolutionDiagnostic;
    };

export function resolveSceneFromRegistry(params: {
  sceneId: string;
  componentId: string;
  lessonSubjectDomain?: SubjectDomainId;
  componentConfig?: unknown;
  requireReadyImplementation?: boolean;
}): SceneResolutionResult {
  const {
    sceneId,
    componentId,
    lessonSubjectDomain,
    componentConfig,
    requireReadyImplementation = true,
  } = params;

  const entry = SCENE_REGISTRY_MAP.get(componentId);

  // 1. Kayıt dışı bileşen: ASLA sessizce DynamicLessonScene'e düşmez!
  if (!entry) {
    return {
      ok: false,
      error: {
        sceneId,
        requestedComponentId: componentId,
        code: 'UNKNOWN_SCENE_COMPONENT',
        severity: 'error',
        message: `Sahne "${sceneId}" için seçilen "${componentId}" bileşeni SceneRegistry içinde kayıtlı değil. Basit kart düzenine sessizce düşülmesi engellendi.`,
      },
    };
  }

  // 2. Henüz Remotion bileşeni tamamlanmamış ('planned') sahne: ASLA sessizce kart düzenine düşmez!
  if (requireReadyImplementation && entry.implementationStatus !== 'ready') {
    return {
      ok: false,
      entry,
      error: {
        sceneId,
        requestedComponentId: componentId,
        code: 'UNIMPLEMENTED_SCENE_COMPONENT',
        severity: 'error',
        message: `Sahne "${sceneId}" için seçilen "${entry.id}" (${entry.label}) bileşeni henüz uygulama aşamasında ('planned'). Eksik sahne bileşeni açıkça raporlandı; basit kart düzenine sessizce düşülmedi.`,
      },
    };
  }

  // 3. Parametrik konfigürasyon doğrulaması
  if (entry.configSchema && componentConfig !== undefined) {
    const parsed = entry.configSchema.safeParse(componentConfig);
    if (!parsed.success) {
      const detail = parsed.error.issues
        .slice(0, 3)
        .map((i) => `${i.path.join('.') || 'config'}: ${i.message}`)
        .join('; ');
      return {
        ok: false,
        entry,
        error: {
          sceneId,
          requestedComponentId: componentId,
          code: 'INVALID_COMPONENT_CONFIG',
          severity: 'error',
          message: `Sahne "${sceneId}" (${entry.id}) parametrik veri şemasından geçemedi: ${detail}`,
        },
      };
    }
  }

  const warnings: SceneResolutionDiagnostic[] = [];

  // 4. Ders türü uyumsuzluğu kontrolü (ör. matematik dersinde tarih haritası kullanılması)
  if (
    lessonSubjectDomain &&
    lessonSubjectDomain !== 'general-pedagogy' &&
    !entry.isGenericFallback &&
    !entry.allowedDomains.includes(lessonSubjectDomain)
  ) {
    warnings.push({
      sceneId,
      requestedComponentId: componentId,
      code: 'SUBJECT_DOMAIN_MISMATCH',
      severity: 'warn',
      message: `Sahne "${sceneId}" içinde seçilen "${entry.id}" (${entry.primaryDomain}) bileşeni, dersin alanı (${lessonSubjectDomain}) ile uyumlu değil.`,
    });
  }

  return {
    ok: true,
    entry,
    warnings,
  };
}

export interface ProjectRegistryAuditReport {
  ok: boolean;
  schemaVersion: 1 | 2;
  subjectDomain: SubjectDomainId;
  totalScenes: number;
  genericFallbackSceneCount: number;
  specializedSceneCount: number;
  errors: SceneResolutionDiagnostic[];
  warnings: SceneResolutionDiagnostic[];
}

/**
 * Bir StudioProject içindeki tüm sahneleri SceneRegistry kurallarına göre denetler.
 * - Eski (schemaVersion === 1) projeler geriye dönük uyumlulukla çalışmaya devam eder.
 * - Yeni (schemaVersion === 2) projelerde eksik/kayıtsız sahneler ve bütün konunun
 *   DynamicLessonScene içine yıkılması (Kural 2 & Kural 4) kesin olarak yakalanır.
 */
export function auditProjectWithSceneRegistry(
  project: StudioProject,
  options?: { requireReadyImplementation?: boolean }
): ProjectRegistryAuditReport {
  const schemaVersion: 1 | 2 = project.project.schemaVersion === 2 ? 2 : 1;
  const subjectDomain =
    project.project.subjectDomain || inferSubjectDomain(project.project.subject);
  const requireReady = options?.requireReadyImplementation ?? true;

  const errors: SceneResolutionDiagnostic[] = [];
  const warnings: SceneResolutionDiagnostic[] = [];
  let genericCount = 0;
  let specializedCount = 0;

  for (const scene of project.scenes) {
    const requestedId = scene.componentId || scene.animationType;
    const res = resolveSceneFromRegistry({
      sceneId: scene.id,
      componentId: requestedId,
      lessonSubjectDomain: scene.subjectDomain || subjectDomain,
      componentConfig: scene.componentConfig,
      requireReadyImplementation: requireReady,
    });

    if (!res.ok) {
      errors.push(res.error);
      continue;
    }

    warnings.push(...res.warnings);
    if (res.entry.isGenericFallback) {
      genericCount++;
    } else {
      specializedCount++;
    }
  }

  // KURAL 2: Yeni v2 projelerde tüm ana sahnelerin DynamicLessonScene'e yönlendirilmesini engelle!
  if (schemaVersion === 2 && project.scenes.length >= 3) {
    const genericRatio = genericCount / project.scenes.length;
    if (specializedCount === 0 || genericRatio > 0.4) {
      errors.push({
        sceneId: 'project',
        requestedComponentId: 'dynamic-lesson-scene',
        code: 'GENERIC_SCENE_OVERUSE',
        severity: 'error',
        message: `v2 ders projesinde sahnelerin %${Math.round(genericRatio * 100)} kadarı genel kart sahnesine (dynamic-lesson-scene) yönlendirilmiş (${genericCount}/${project.scenes.length}). Kural 2 gereği ders türüne (${subjectDomain}) özel SceneRegistry bileşenleri seçilmelidir.`,
      });
    }
  }

  return {
    ok: errors.length === 0,
    schemaVersion,
    subjectDomain,
    totalScenes: project.scenes.length,
    genericFallbackSceneCount: genericCount,
    specializedSceneCount: specializedCount,
    errors,
    warnings,
  };
}
