import {
  getSceneRegistryEntry,
  listAllRegisteredScenes,
  resolveSceneFromRegistry,
  SceneRegistryEntry,
} from '../registry/sceneRegistry';
import { DEFAULT_COMPAT_SCENE_PARAMS } from '../schema/projectCompatibility';
import {
  MultiCameraKeyframe,
  PedagogicalStageRole,
  SceneComponentConfig,
  SceneComponentId,
  SubjectDomainId,
} from '../types/sceneLibraryModels';
import {
  SceneDefinition,
  SceneTransitionType,
  SceneVisualType,
  SourceVerification,
} from '../types/scenePlan';
import { splitTurkishSentences } from './sceneGenerator';

export interface SmartSceneSelectionInput {
  grade: number;
  subject: string;
  unit: string;
  topic: string;
  subtopicFocus?: string;
  outcomes: string[];
  sourceText: string;
  includePedagogicalFraming?: boolean;
}

export type SemanticRelationType =
  | 'causal-process'
  | 'structural-analysis'
  | 'spatial-geographic'
  | 'chronological-historical'
  | 'algorithmic-flow'
  | 'mathematical-step'
  | 'conceptual-general';

export interface SmartSceneValidationStatus {
  valid: boolean;
  schemaChecked: boolean;
  scientificConsistencyChecked: boolean;
  errors: string[];
  warnings: string[];
}

export interface SmartSceneDiagnostic {
  code:
    | 'MATCHED_SPECIALIZED_SCENE'
    | 'PLANNED_SCENE_NOT_READY'
    | 'NO_SPECIALIZED_MATCH_USING_GENERAL'
    | 'CONFIG_VALIDATION_FAILED';
  message: string;
  candidateSceneId?: SceneComponentId;
}

export interface SmartSceneSelectionItem {
  sceneType: SceneComponentId;
  sceneId: string;
  duration: number;
  startTime: number;
  educationalObjective: string;
  visualDescription: string;
  sceneProps?: SceneComponentConfig;
  narration: string;
  transition: {
    in: SceneTransitionType;
    out: SceneTransitionType;
  };
  cameraMovement: {
    zoomStart: number;
    zoomEnd: number;
    panX: number;
    panY: number;
    keyframes?: MultiCameraKeyframe[];
  };
  sourceData: SourceVerification & {
    subjectDomain: SubjectDomainId;
    pedagogicalRole: PedagogicalStageRole;
    extractedConcepts: string[];
  };
  validationStatus: SmartSceneValidationStatus;
}

export interface SmartSceneSelectionResult {
  domain: SubjectDomainId;
  grade: number;
  topic: string;
  relationType: SemanticRelationType;
  visualProcess: string;
  extractedConcepts: string[];
  visualNeeds: string[];
  scenes: SmartSceneSelectionItem[];
  diagnostics: SmartSceneDiagnostic[];
  overallValid: boolean;
}

interface TopicMatchRule {
  sceneId: SceneComponentId;
  domain: SubjectDomainId;
  role: PedagogicalStageRole;
  keywords: RegExp[];
  visualNeed: string;
  buildConfig: (input: SmartSceneSelectionInput, segmentText: string) => SceneComponentConfig;
}

export function inferSubjectDomain(subject: string, combinedText: string): SubjectDomainId {
  const s = `${subject} ${combinedText}`.toLowerCase();
  if (/fen|fizik|kimya|biyoloji|ışık|elektrik|hücre|güneş sistemi|tanecik|deney/.test(s)) return 'science';
  if (/matematik|denklem|kesir|geometri|üçgen|grafik|problem|oran|sayı/.test(s)) return 'mathematics';
  if (/tarih|inkılap|osmanlı|selçuklu|göktürk|hun|orta asya|kronoloji|antlaşma|kongre/.test(s)) return 'history';
  if (/coğrafya|iklim|nüfus|harita|yükselti|kıta|konum|deprem|erozyon|doğal afet/.test(s)) return 'geography';
  if (/bilişim|yazılım|algoritma|ağ|internet|siber|donanım|işlemci|programlama/.test(s)) return 'informatics';
  if (/türkçe|edebiyat|cümle|paragraf|sözcük|dil bilgisi|yazım|noktalama|fiilimsi/.test(s)) return 'turkish';
  if (/sosyal bilgiler|vatandaşlık|ekonomi|üretim|tüketim|hak ve sorumluluk/.test(s)) return 'social-studies';
  return 'general-pedagogy';
}

export function inferRelationAndProcess(
  domain: SubjectDomainId,
  combinedText: string
): { relationType: SemanticRelationType; visualProcess: string } {
  const lower = combinedText.toLowerCase();
  if (domain === 'turkish' || /cümle öge|paragraf|sözcük|yazım|noktalama/.test(lower)) {
    return {
      relationType: 'structural-analysis',
      visualProcess: 'Cümle, sözcük veya paragraf katmanlarının yönlendirici sorularla ayrıştırılması',
    };
  }
  if (domain === 'informatics' || /algoritma|ağ|veri paketi|donanım|şifreleme/.test(lower)) {
    return {
      relationType: 'algorithmic-flow',
      visualProcess: 'Düğümler, karar noktaları ve veri akışının adım adım izlenmesi',
    };
  }
  if (domain === 'history' || /kronoloji|yüzyıl|antlaşma|kongre|göç/.test(lower)) {
    return {
      relationType: 'chronological-historical',
      visualProcess: 'Tarihsel olayların zaman çizelgesi ve gerçek mekânsal harita üzerinde konumlandırılması',
    };
  }
  if (domain === 'geography' || /iklim|nüfus|yükselti|deprem|fay hattı|harita/.test(lower)) {
    return {
      relationType: 'spatial-geographic',
      visualProcess: 'Gerçek Natural Earth harita katmanları üzerinde dağılış ve risk analizi',
    };
  }
  if (domain === 'mathematics') {
    return {
      relationType: 'mathematical-step',
      visualProcess: 'Matematiksel bağıntıların adım adım sembolik ve geometrik dönüşümü',
    };
  }
  if (domain === 'science' || domain === 'social-studies') {
    return {
      relationType: 'causal-process',
      visualProcess: 'Neden-sonuç zinciri ve dinamik sistem davranışının görselleştirilmesi',
    };
  }
  return {
    relationType: 'conceptual-general',
    visualProcess: 'Temel kavramların düzenli pedagojik adımlarla sunulması',
  };
}

export function extractCoreConcepts(input: SmartSceneSelectionInput): string[] {
  const text = `${input.topic} ${input.subtopicFocus || ''} ${input.outcomes.join(' ')} ${input.sourceText}`;
  const candidates = [
    'ışığın yansıması',
    'gelme açısı',
    'yansıma açısı',
    'normal doğrusu',
    'ışığın kırılması',
    'kırıcılık indisi',
    'elektrik devresi',
    'seri bağlama',
    'paralel bağlama',
    'hücre',
    'organel',
    'mitokondri',
    'kloroplast',
    'güneş sistemi',
    'gezegen',
    'yörünge',
    'tanecikli yapı',
    'hâl değişimi',
    'deney',
    'hipotez',
    'birinci dereceden denklem',
    'bilinmeyen',
    'kesir',
    'denk kesir',
    'üçgen',
    'alan ve çevre',
    'grafik',
    'veri analizi',
    'iklim',
    'nüfus dağılışı',
    'göç',
  ];
  const lower = text.toLowerCase();
  const found = candidates.filter((c) => lower.includes(c));
  if (found.length > 0) return found.slice(0, 6);
  return [input.subtopicFocus || input.topic];
}

const TOPIC_MATCH_RULES: TopicMatchRule[] = [
  {
    sceneId: 'LightReflectionScene',
    domain: 'science',
    role: 'visual_explanation',
    keywords: [/yansıma|ayna|gelme açısı|yansıma açısı|düzgün yansıma|dağınık yansıma/i],
    visualNeed: 'Optik ışın, normal doğrusu ve açı eşitliği animasyonu',
    buildConfig: (_input, seg) => {
      const lower = seg.toLowerCase();
      const isSplit = /pürüzlü|dağınık|karşılaştır/.test(lower);
      const angleMatch = seg.match(/(\d{1,2})\s*(?:derece|°)/);
      const angle = angleMatch ? Math.min(75, Math.max(10, Number(angleMatch[1]))) : 40;
      return {
        kind: 'LightReflectionScene',
        stageVariant: isSplit ? 'smooth-vs-rough' : 'angle-laws',
        ambientDarkness: 0.85,
        incidenceAngleDeg: angle,
        rayCount: isSplit ? 3 : 1,
        surfaceType: isSplit ? 'split-comparison' : 'flat-mirror',
        showLightSource: true,
        showNormalLine: true,
        showAngleArcs: !isSplit,
      };
    },
  },
  {
    sceneId: 'LightRefractionScene',
    domain: 'science',
    role: 'visual_explanation',
    keywords: [/kırılma|kırıcılık|az yoğun|çok yoğun|snell|ortam değiştir/i],
    visualNeed: 'Ortam sınırında Snell yasası kırılma ve hız değişimi animasyonu',
    buildConfig: (_input, seg) => {
      const lower = seg.toLowerCase();
      const isWaterToAir = /sudan havaya|camdan havaya|çok yoğundan az/.test(lower);
      return {
        kind: 'LightRefractionScene',
        topMedium: isWaterToAir
          ? { name: 'Su (Çok Yoğun)', refractiveIndex: 1.33, tint: '#0C4A6E' }
          : { name: 'Hava (Az Yoğun)', refractiveIndex: 1.0, tint: '#0F172A' },
        bottomMedium: isWaterToAir
          ? { name: 'Hava (Az Yoğun)', refractiveIndex: 1.0, tint: '#0F172A' }
          : { name: 'Su (Çok Yoğun)', refractiveIndex: 1.33, tint: '#0C4A6E' },
        incidenceAngleDeg: 42,
        showNormalLine: true,
        showSpeedChangeParticles: true,
      };
    },
  },
  {
    sceneId: 'ElectricCircuitScene',
    domain: 'science',
    role: 'experiment_or_case',
    keywords: [/elektrik devre|ampul|pil|anahtar|seri bağ|paralel bağ|akım/i],
    visualNeed: 'Devre şeması, elektron akışı ve ampul parlaklığı simülasyonu',
    buildConfig: (_input, seg) => {
      const lower = seg.toLowerCase();
      const topology = /paralel/.test(lower) ? 'parallel' : /seri/.test(lower) ? 'series' : 'simple-loop';
      return {
        kind: 'ElectricCircuitScene',
        topology,
        batteryVolts: 9,
        bulbCount: topology === 'simple-loop' ? 1 : 2,
        switchState: /açık/.test(lower) ? 'open' : 'toggle-on-cue',
        showElectronFlow: true,
        visualStyle: 'dual',
      };
    },
  },
  {
    sceneId: 'CellStructureScene',
    domain: 'science',
    role: 'core_concept',
    keywords: [/hücre|organel|mitokondri|kloroplast|çekirdek|koful|sitoplazma/i],
    visualNeed: 'Katmanlı hücre kesiti ve organel odaklama modeli',
    buildConfig: (_input, seg) => {
      const isAnimal = /hayvan hücresi/.test(seg.toLowerCase()) && !/bitki/.test(seg.toLowerCase());
      return {
        kind: 'CellStructureScene',
        cellType: isAnimal ? 'animal' : 'plant',
        organelles: [
          { id: 'cekirdek', name: 'Çekirdek', functionSummary: 'Hücrenin yönetim ve kalıtım merkezidir.' },
          { id: 'mitokondri', name: 'Mitokondri', functionSummary: 'Hücre için enerji (ATP) üretir.' },
          ...(isAnimal
            ? []
            : [{ id: 'kloroplast', name: 'Kloroplast', functionSummary: 'Işık enerjisiyle fotosentez yapar.' }]),
          { id: 'koful', name: 'Koful', functionSummary: 'Su, besin ve atık maddeleri depolar.' },
        ],
      };
    },
  },
  {
    sceneId: 'SolarSystemScene',
    domain: 'science',
    role: 'visual_explanation',
    keywords: [/güneş sistemi|gezegen|yörünge|merkür|venüs|mars|jüpiter|satürn/i],
    visualNeed: 'Ölçekli gezegen yörüngeleri ve karşılaştırma modeli',
    buildConfig: (_input, seg) => ({
      kind: 'SolarSystemScene',
      scaleMode: /boyut|büyüklük|karşılaştır/.test(seg.toLowerCase())
        ? 'relative-size-comparison'
        : 'educational-readable',
      focusBodies: ['Dünya', 'Mars', 'Jüpiter', 'Satürn'],
      orbitalSpeedMultiplier: 1,
      showOrbits: true,
      showInfoCallouts: true,
    }),
  },
  {
    sceneId: 'ParticleSimulationScene',
    domain: 'science',
    role: 'visual_explanation',
    keywords: [/maddenin hâl|maddenin haller|tanecik|katı|sıvı|gaz|hâl değişim|erime|buharlaşma/i],
    visualNeed: 'Katı-sıvı-gaz tanecik hareketi ve sıcaklık simülasyonu',
    buildConfig: (_input, seg) => ({
      kind: 'ParticleSimulationScene',
      states: ['solid', 'liquid', 'gas'],
      temperatureC: 25,
      animateHeatingOrCooling: /soğut|donma|yoğuşma/.test(seg.toLowerCase()) ? 'cooling' : 'heating',
      particleCount: 36,
    }),
  },
  {
    sceneId: 'ExperimentScene',
    domain: 'science',
    role: 'experiment_or_case',
    keywords: [/deney|hipotez|bağımsız değişken|bağımlı değişken|gözlem|laboratuvar/i],
    visualNeed: 'Aşamalı deney düzeneği, değişkenler ve gözlem akışı',
    buildConfig: (input) => ({
      kind: 'ExperimentScene',
      experimentTitle: input.subtopicFocus || input.topic,
      hypothesis: 'Kontrollü değişkenler sabit tutulduğunda neden-sonuç ilişkisi gözlemlenir.',
      variables: {
        independent: 'Araştırılan değişken',
        dependent: 'Ölçülen sonuç',
        controlled: ['Ortam sıcaklığı', 'Ölçüm süresi'],
      },
      materials: ['Deney düzeneği', 'Ölçüm aracı', 'Gözlem tablosu'],
      safetyNotes: ['Deney sırasında güvenlik kurallarına uyulmalıdır.'],
      stages: [
        { id: 's1', phase: 'setup', label: 'Düzenek Kurulumu', visualNote: 'Malzemeler hazırlanır.' },
        { id: 's2', phase: 'action', label: 'Uygulama', visualNote: 'Değişken kontrollü biçimde uygulanır.' },
        { id: 's3', phase: 'observation', label: 'Gözlem', visualNote: 'Ölçüm verileri kaydedilir.' },
        { id: 's4', phase: 'conclusion', label: 'Sonuç', visualNote: 'Hipotez değerlendirilir.' },
      ],
    }),
  },
  {
    sceneId: 'EquationScene',
    domain: 'mathematics',
    role: 'step_by_step',
    keywords: [/denklem|birinci dereceden|bilinmeyen|eşitlik|x\s*[+-=]/i],
    visualNeed: 'Terim transferi ve adım adım denklem çözümü animasyonu',
    buildConfig: () => ({
      kind: 'EquationScene',
      initialLeft: '3x − 5',
      initialRight: '16',
      steps: [
        {
          id: 'eq1',
          operationLabel: '−5 terimi karşı tarafa +5 olarak geçer',
          leftExpr: '3x',
          rightExpr: '16 + 5',
          movedTerm: { term: '5', fromSide: 'left', toSide: 'right', newSign: '+5' },
        },
        { id: 'eq2', operationLabel: 'Sağ taraf toplanır', leftExpr: '3x', rightExpr: '21' },
        { id: 'eq3', operationLabel: 'Her iki taraf 3 ile bölünür', leftExpr: 'x', rightExpr: '7' },
      ],
    }),
  },
  {
    sceneId: 'FractionScene',
    domain: 'mathematics',
    role: 'core_concept',
    keywords: [/kesir|payda|pay\b|birim kesir|denk kesir|bileşik kesir/i],
    visualNeed: 'Parça-bütün pasta/şerit modeli ve kesir işlemleri animasyonu',
    buildConfig: (_input, seg) => {
      const lower = seg.toLowerCase();
      const model = /sayı doğrusu/.test(lower) ? 'number-line' : /şerit|dikdörtgen/.test(lower) ? 'grid-bar' : 'circle-pie';
      return {
        kind: 'FractionScene',
        visualModel: model,
        fractions: [
          { numerator: 2, denominator: 4, label: '2/4 Kesri', color: '#7C3AED' },
          { numerator: 4, denominator: 8, label: 'Denk Kesir: 4/8', color: '#0EA5E9' },
        ],
        operation: 'equivalent',
        steps: [
          { id: 'f1', caption: 'Bütün 4 eş parçaya bölünür, 2 parçası seçilir.', activeParts: 2, totalParts: 4 },
          { id: 'f2', caption: 'Parçalar 2 katına bölündüğünde 4/8 denk kesri elde edilir.', activeParts: 4, totalParts: 8 },
        ],
      };
    },
  },
  {
    sceneId: 'GeometryScene',
    domain: 'mathematics',
    role: 'visual_explanation',
    keywords: [/üçgen|dörtgen|kare|dikdörtgen|çember|daire|açı|geometri|alan|çevre/i],
    visualNeed: 'Koordinat tabanlı şekil çizimi, kenar-açı ve alan-çevre animasyonu',
    buildConfig: (_input, seg) => {
      const lower = seg.toLowerCase();
      const shapeType = /çember|daire/.test(lower)
        ? 'circle'
        : /dikdörtgen/.test(lower)
          ? 'rectangle'
          : /kare/.test(lower)
            ? 'square'
            : 'triangle';
      return {
        kind: 'GeometryScene',
        shapes: [
          {
            id: 'geo-1',
            shapeType,
            dimensionsLabel:
              shapeType === 'triangle'
                ? 'Taban: 10 cm · Yükseklik: 6 cm · Alan: 30 cm²'
                : 'Kenar ve açı ölçümleri',
            highlightedEdgesOrAngles: shapeType === 'triangle' ? ['60°', '60°', '60°'] : undefined,
          },
        ],
        transformations: [
          { id: 't1', type: 'measure-perimeter', label: 'Kenar ve açı ölçümü' },
          { id: 't2', type: 'fill-area', label: 'İç bölge (Alan) gösterimi' },
        ],
        showCoordinateGrid: true,
      };
    },
  },
  {
    sceneId: 'GraphScene',
    domain: 'mathematics',
    role: 'visual_explanation',
    keywords: [/grafik|veri analizi|sütun grafi|çizgi grafi|daire grafi|koordinat/i],
    visualNeed: 'Veri odaklı eksen çizimi ve aşamalı grafik oluşumu',
    buildConfig: (_input, seg) => {
      const lower = seg.toLowerCase();
      const chartType = /sütun/.test(lower)
        ? 'bar'
        : /daire/.test(lower)
          ? 'pie'
          : /çizgi/.test(lower)
            ? 'line'
            : 'coordinate';
      return {
        kind: 'GraphScene',
        chartType,
        xAxisLabel: 'Günler',
        yAxisLabel: 'Okunan Sayfa',
        xDomain: [0, 5],
        yDomain: [0, 60],
        points: [
          { id: 'p1', x: 1, y: 20, label: 'Pzt' },
          { id: 'p2', x: 2, y: 35, label: 'Sal' },
          { id: 'p3', x: 3, y: 30, label: 'Çar' },
          { id: 'p4', x: 4, y: 50, label: 'Per' },
        ],
        connectAsCurve: chartType === 'bar' || chartType === 'pie' ? 'none' : 'polyline',
      };
    },
  },
  {
    sceneId: 'StepByStepSolutionScene',
    domain: 'mathematics',
    role: 'step_by_step',
    keywords: [/problem çöz|adım adım|verilenler|istenen|hesapla/i],
    visualNeed: 'Verilen-istenen ayrımı ve adım adım çözüm tahtası',
    buildConfig: (input) => ({
      kind: 'StepByStepSolutionScene',
      domain: inferSubjectDomain(input.subject, input.topic) === 'science' ? 'science' : 'mathematics',
      problemStatement: `${input.subtopicFocus || input.topic} örnek problem çözümü`,
      givens: [
        { label: 'Verilen 1', value: 'Başlangıç değeri' },
        { label: 'Verilen 2', value: 'Değişim oranı' },
      ],
      goal: 'Sonucu adım adım bulmak',
      steps: [
        { id: 'st1', stepNumber: 1, expression: 'Verilenleri yaz', explanation: 'Problemdeki sayısal veriler ayrıştırılır.' },
        { id: 'st2', stepNumber: 2, expression: 'İşlemi kur', explanation: 'Uygun matematiksel bağıntı uygulanır.' },
        { id: 'st3', stepNumber: 3, expression: 'Sonucu doğrula', explanation: 'Bulunan değer birimle kontrol edilir.' },
      ],
    }),
  },
  // ─── TÜRKÇE VE EDEBİYAT ─────────────────────────────────────────────────────
  {
    sceneId: 'SentenceAnalysisScene',
    domain: 'turkish',
    role: 'step_by_step',
    keywords: [/cümle öge|cümlenin öge|özne|yüklem|nesne|dolaylı tümleç|zarf tümleci|cümle tür/i],
    visualNeed: 'Yüklem merkezli yönlendirici sorularla renkli cümle ögesi ayrıştırma',
    buildConfig: (_input, seg) => ({
      kind: 'SentenceAnalysisScene',
      fullSentence: 'Öğrenciler sabahleyin kütüphanede yeni kitapları dikkatle inceledi.',
      segments: [
        { id: 'sa-1', text: 'inceledi', grammaticalRole: 'yüklem', guidingQuestion: 'Yargı bildiren çekimli eylem hangisi?', color: '#EF4444' },
        { id: 'sa-2', text: 'Öğrenciler', grammaticalRole: 'özne', guidingQuestion: 'İnceleyen kim?', color: '#3B82F6' },
        { id: 'sa-3', text: 'sabahleyin', grammaticalRole: 'zarf-tümleci', guidingQuestion: 'Ne zaman inceledi?', color: '#F59E0B' },
        { id: 'sa-4', text: 'kütüphanede', grammaticalRole: 'dolaylı-tümleç', guidingQuestion: 'Nerede inceledi?', color: '#10B981' },
        { id: 'sa-5', text: 'yeni kitapları', grammaticalRole: 'belirtili-nesne', guidingQuestion: 'Neyi inceledi?', color: '#A855F7' },
      ],
      ...(seg.length > 0 ? {} : {}),
    }),
  },
  {
    sceneId: 'WordHighlightScene',
    domain: 'turkish',
    role: 'core_concept',
    keywords: [/sözcük.*anlam|kelime.*anlam|mecaz|gerçek anlam|fiilimsi|isim-fiil|sıfat-fiil|zarf-fiil|sözcük tür|kök ve ek/i],
    visualNeed: 'Metin içinde sözcük türü, fiilimsi ve anlam ilişkisi vurgulama',
    buildConfig: (input) => ({
      kind: 'WordHighlightScene',
      sourceText: 'Parlak güneş altında koşan çocuklar neşeli seslerle bahçeyi doldurdu.',
      targets: [
        { id: 'wh-1', surfaceForm: 'Parlak', categoryLabel: 'Niteleme Sıfatı', explanation: 'İsmin özelliğini niteleyerek anlamı somutlaştırır.' },
        { id: 'wh-2', surfaceForm: 'koşan', categoryLabel: 'Sıfat-Fiil (Ortaç)', explanation: 'Fiil köküne -an eki gelerek fiilimsi oluşturur.' },
        { id: 'wh-3', surfaceForm: 'doldurdu', categoryLabel: 'Çekimli Fiil', explanation: `${input.grade}. sınıf düzeyinde temel yargıyı bildiren eylemdir.` },
      ],
    }),
  },
  {
    sceneId: 'ParagraphAnalysisScene',
    domain: 'turkish',
    role: 'visual_explanation',
    keywords: [/paragraf|ana düşünce|yardımcı düşünce|metin tür|giriş.*gelişme.*sonuç|hikaye unsur|anlatım biçim/i],
    visualNeed: 'Giriş-gelişme-sonuç ve ana düşünce katmanlı paragraf çözümlemesi',
    buildConfig: (input) => ({
      kind: 'ParagraphAnalysisScene',
      blocks: [
        { id: 'pa-1', sectionRole: 'giriş', text: `${input.subtopicFocus || input.topic} konusunda temel çerçeve oluşturulur.`, annotation: 'Konunun tanıtıldığı giriş bölümü.' },
        { id: 'pa-2', sectionRole: 'gelişme', text: 'Örnekler, karşılaştırmalar ve açıklamalarla düşünce derinleştirilir.', annotation: 'Yardımcı düşüncelerle desteklenen gelişme bölümü.' },
        { id: 'pa-3', sectionRole: 'ana-düşünce', text: 'Metnin okuyucuya vermek istediği temel mesaj sonuç cümlesinde netleşir.', annotation: 'Paragrafın ana düşüncesi.' },
      ],
    }),
  },
  {
    sceneId: 'GrammarScene',
    domain: 'turkish',
    role: 'reinforcing_example',
    keywords: [/yazım kural|noktalama|büyük harf|de.*da.*yazım|mi.*soru eki|imla/i],
    visualNeed: 'Hatalı yazımları işaretleyip kuralıyla düzelten canlı yazım atölyesi',
    buildConfig: () => ({
      kind: 'GrammarScene',
      sourceText: 'Yarınki toplantıya Ahmetde katılacakmı?',
      targets: [
        { id: 'gr-1', surfaceForm: 'Ahmetde', correctedForm: 'Ahmet de', categoryLabel: 'Bağlaç "de/da"', explanation: 'Bağlaç olan "de" ayrı yazılır.' },
        { id: 'gr-2', surfaceForm: 'katılacakmı?', correctedForm: 'katılacak mı?', categoryLabel: 'Soru Eki "mı/mi"', explanation: 'Soru eki kendisinden önceki sözcükten ayrı yazılır.' },
      ],
    }),
  },
  // ─── BİLİŞİM TEKNOLOJİLERİ ──────────────────────────────────────────────────
  {
    sceneId: 'AlgorithmScene',
    domain: 'informatics',
    role: 'step_by_step',
    keywords: [/algoritma|akış şema|programlama|kod yürüt|döngü|koşul|değişken/i],
    visualNeed: 'Akış şeması karar noktaları ve değişken izleme animasyonu',
    buildConfig: () => ({
      kind: 'AlgorithmScene',
      nodes: [
        { id: 'al-1', label: 'Başla', role: 'Başlangıç' },
        { id: 'al-2', label: 'sayı ← Girdi Al', role: 'Girdi' },
        { id: 'al-3', label: 'sayı % 2 == 0 ?', role: 'Karar' },
        { id: 'al-4', label: 'Sonucu Yazdır', role: 'Çıktı' },
      ],
      codeOrAlgorithmSteps: [
        { id: 'as-1', line: '1. Başla ve kullanıcıdan sayı al', activeVariables: 'sayı = ?' },
        { id: 'as-2', line: '2. sayı ← 14 değerini ata', activeVariables: 'sayı = 14' },
        { id: 'as-3', line: '3. Eğer sayı % 2 == 0 ise (Doğru)', activeVariables: '14 % 2 = 0' },
        { id: 'as-4', line: '4. "Çift Sayı" çıktısını yazdır', activeVariables: 'Çıktı: Çift Sayı' },
      ],
    }),
  },
  {
    sceneId: 'ComputerHardwareScene',
    domain: 'informatics',
    role: 'core_concept',
    keywords: [/donanım|işlemci|cpu|ram|anakart|depolama|ssd|giriş.*çıkış/i],
    visualNeed: '2.5D bilgisayar donanım katmanları ve anakart veri yolu mimarisi',
    buildConfig: () => ({
      kind: 'ComputerHardwareScene',
      nodes: [
        { id: 'cpu', label: 'İşlemci (CPU)', role: 'Aritmetik & Mantık Birimi' },
        { id: 'ram', label: 'Ana Bellek (RAM)', role: 'Geçici Çalışma Belleği' },
        { id: 'ssd', label: 'Depolama (SSD)', role: 'Kalıcı Veri Saklama' },
        { id: 'io', label: 'Giriş / Çıkış', role: 'Klavye, Ekran, Fare' },
      ],
      packetsOrConnections: [
        { id: 'hw-1', fromId: 'io', toId: 'cpu', protocolOrLabel: 'Girdi Sinyali', status: 'normal' },
        { id: 'hw-2', fromId: 'ssd', toId: 'ram', protocolOrLabel: 'Veri Yükleme', status: 'normal' },
        { id: 'hw-3', fromId: 'ram', toId: 'cpu', protocolOrLabel: 'Yüksek Hızlı Veri Yolu', status: 'encrypted' },
      ],
    }),
  },
  {
    sceneId: 'NetworkTopologyScene',
    domain: 'informatics',
    role: 'visual_explanation',
    keywords: [/bilgisayar ağ|ağ topoloji|\blan\b|\bwan\b|modem|yönlendirici|router|sunucu|internet nasıl/i],
    visualNeed: 'İstemci, yönlendirici, bulut ve sunucu arası canlı ağ topolojisi',
    buildConfig: () => ({
      kind: 'NetworkTopologyScene',
      nodes: [
        { id: 'n1', label: 'İstemci Bilgisayar', role: 'İstemci', x: 260, y: 560 },
        { id: 'n2', label: 'Modem / Router', role: 'Yönlendirici', x: 700, y: 560 },
        { id: 'n3', label: 'İnternet Ağı', role: 'Bulut / WAN', x: 1140, y: 420 },
        { id: 'n4', label: 'Hedef Sunucu', role: 'Sunucu', x: 1580, y: 560 },
      ],
      packetsOrConnections: [
        { id: 'nc-1', fromId: 'n1', toId: 'n2', protocolOrLabel: 'LAN İsteği', status: 'normal' },
        { id: 'nc-2', fromId: 'n2', toId: 'n3', protocolOrLabel: 'IP Yönlendirme', status: 'normal' },
        { id: 'nc-3', fromId: 'n3', toId: 'n4', protocolOrLabel: 'HTTPS', status: 'encrypted' },
      ],
    }),
  },
  {
    sceneId: 'DataFlowScene',
    domain: 'informatics',
    role: 'experiment_or_case',
    keywords: [/veri akış|veri paket|siber güvenlik|şifreleme|güvenlik duvar|firewall|protokol|yapay zekâ|yapay zeka/i],
    visualNeed: 'Şifreli ve engellenen veri paketlerinin güvenlik duvarı akışı',
    buildConfig: () => ({
      kind: 'DataFlowScene',
      nodes: [
        { id: 'src', label: 'Kullanıcı Cihazı', role: 'Kaynak' },
        { id: 'fw', label: 'Güvenlik Duvarı', role: 'Filtre & Denetim' },
        { id: 'dst', label: 'Veri Merkezi', role: 'Hedef Sunucu' },
      ],
      packetsOrConnections: [
        { id: 'df-1', fromId: 'src', toId: 'dst', protocolOrLabel: 'Şifreli Veri Paketi (HTTPS)', status: 'encrypted' },
        { id: 'df-2', fromId: 'src', toId: 'fw', protocolOrLabel: 'Yetkisiz Erişim Denemesi', status: 'blocked' },
        { id: 'df-3', fromId: 'src', toId: 'dst', protocolOrLabel: 'Doğrulanmış Yanıt', status: 'normal' },
      ],
    }),
  },
  {
    sceneId: 'InterfaceSimulationScene',
    domain: 'informatics',
    role: 'daily_life_link',
    keywords: [/dijital vatandaş|arayüz|veri tabanı|tablo|kayıt|gizlilik|telif|etik/i],
    visualNeed: 'Uygulama arayüzü, veri tablosu ve dijital vatandaşlık kararı simülasyonu',
    buildConfig: () => ({
      kind: 'InterfaceSimulationScene',
      nodes: [
        { id: 'ui-1', label: 'Gizlilik ve İzin Penceresi', role: 'Erişim Kontrolü' },
        { id: 'ui-2', label: 'Veri Tabanı & Kayıt Tablosu', role: 'Yapısal Veri' },
        { id: 'ui-3', label: 'Güvenli Dijital Ayak İzi', role: 'Dijital Vatandaşlık' },
      ],
      codeOrAlgorithmSteps: [
        { id: 'is-1', line: '1. Uygulama izinleri ve kaynak güvenilirliği kontrol edilir', activeVariables: 'Denetim: Aktif' },
        { id: 'is-2', line: '2. Kişisel veriler korunarak işlem onaylanır', activeVariables: 'Güvenlik: Yüksek' },
      ],
    }),
  },
  // ─── TARİH, COĞRAFYA VE SOSYAL BİLGİLER ─────────────────────────────────────
  {
    sceneId: 'HistoricalTimelineScene',
    domain: 'history',
    role: 'step_by_step',
    keywords: [/kronoloji|zaman çizelge|tarihsel süreç|yüzyıl|dönem sırala/i],
    visualNeed: 'Dönemler arası kronolojik zaman çizelgesi',
    buildConfig: (input) => ({
      kind: 'HistoricalTimelineScene',
      eraTitle: `${input.grade}. Sınıf Tarih Kronolojisi`,
      events: [
        { id: 'ht-1', dateLabel: '1. Dönem', title: 'Başlangıç Süreci', summary: `${input.topic} konusunun tarihsel zemini oluşur.` },
        { id: 'ht-2', dateLabel: '2. Dönem', title: 'Gelişme ve Dönüm Noktası', summary: 'Belirleyici olaylar ve kararlar gerçekleşir.' },
        { id: 'ht-3', dateLabel: '3. Dönem', title: 'Sonuç ve Etki', summary: 'Toplumsal ve siyasal sonuçlar kalıcı hâle gelir.' },
      ],
    }),
  },
  {
    sceneId: 'HistoricalEventScene',
    domain: 'history',
    role: 'visual_explanation',
    keywords: [/antlaşma|kongre|genelge|muharebe|savaş|kurtuluş|devrim|ıslahat|ferman|tarihî olay/i],
    visualNeed: 'Neden-karar-sonuç aşamalı tarihî olay belgesel sahnesi',
    buildConfig: (input) => ({
      kind: 'HistoricalEventScene',
      eventTitle: input.subtopicFocus || input.topic,
      dateLabel: 'Tarihsel Dönüm Noktası',
      locationLabel: 'Anadolu / Tarihsel Mekân',
      stages: [
        { id: 'he-1', heading: 'Tarihsel Bağlam (Neden)', detail: `${input.topic} sürecini hazırlayan temel etkenler ortaya çıkar.` },
        { id: 'he-2', heading: 'Dönüm Noktası', detail: 'Alınan kararlar ve gerçekleşen olaylar sürecin yönünü belirler.' },
        { id: 'he-3', heading: 'Tarihsel Sonuç', detail: 'Olayın ulusal ve uluslararası etkileri kalıcı sonuçlar doğurur.' },
      ],
      primarySourceNote: `Kaynak temelli anlatım (${input.grade}. Sınıf)`,
    }),
  },
  {
    sceneId: 'MigrationRouteScene',
    domain: 'history',
    role: 'visual_explanation',
    keywords: [/göç|orta asya|türkistan|kavimler göçü|göç yol/i],
    visualNeed: 'Natural Earth fiziki Avrasya haritası üzerinde hareketli göç okları',
    buildConfig: () => ({
      kind: 'MigrationRouteScene',
      geoDataset: {
        datasetId: 'natural-earth-50m-eurasia',
        sourceName: 'Natural Earth 1:50m Fiziki Avrasya (Tarihsel)',
        license: 'Public Domain (CC0)',
        boundaryEpoch: 'physical-geography-only',
        projection: 'mercator',
        viewport: { minLon: 26, maxLon: 112, minLat: 28, maxLat: 58 },
      },
      homelandRegion: {
        id: 'hr-otuken',
        label: 'Orta Asya / Ötüken Anayurt',
        fillColor: 'rgba(217, 119, 6, 0.25)',
        strokeColor: '#B45309',
        coordinates: [[84, 43], [104, 43], [104, 51], [84, 51]],
      },
      physicalLandmarks: [
        { id: 'm1', label: 'Ötüken & Altay', lon: 98, lat: 47.5, category: 'capital' },
        { id: 'm2', label: 'Anadolu', lon: 34, lat: 39, category: 'region' },
      ],
      migrationRoutes: [
        {
          id: 'mig-west',
          label: 'Batı Göç Kolu (Hazar Kuzeyi)',
          color: '#DC2626',
          style: 'migration-arrow',
          waypoints: [[88, 47], [65, 46], [48, 45], [32, 46]],
        },
        {
          id: 'mig-anatolia',
          label: 'Anadolu Yönü (Hazar Güneyi)',
          color: '#D97706',
          style: 'migration-arrow',
          waypoints: [[72, 43], [56, 38], [42, 39], [33, 39]],
        },
      ],
      eraTimeline: [
        { id: 'et-1', period: 'MÖ 3. yy', label: 'Orta Asya Göçlerinin Başlaması' },
        { id: 'et-2', period: 'MS 4. yy', label: 'Kavimler Göçü ve Batıya Yayılış' },
      ],
    }),
  },
  {
    sceneId: 'ClimateMapScene',
    domain: 'geography',
    role: 'visual_explanation',
    keywords: [/iklim|bitki örtüsü|yağış|sıcaklık|rüzgar|karadeniz iklim|akdeniz iklim|karasal/i],
    visualNeed: 'Natural Earth 10m Türkiye haritası üzerinde iklim kuşakları ve hava akımları',
    buildConfig: () => ({
      kind: 'ClimateMapScene',
      geoDataset: {
        datasetId: 'turkey-physical-provinces-v1',
        sourceName: 'Natural Earth 10m Türkiye İklim Kuşakları',
        license: 'Public Domain (CC0)',
        boundaryEpoch: 'modern-political',
        projection: 'anatolia-conic',
        viewport: { minLon: 25.4, maxLon: 45.2, minLat: 35.4, maxLat: 42.4 },
      },
      layerType: 'climate-zones',
      pins: [
        { id: 'c1', label: 'Karadeniz İklimi · Her Mevsim Yağışlı', lon: 40.5, lat: 41.0, category: 'region' },
        { id: 'c2', label: 'Akdeniz İklimi · Yazları Sıcak ve Kurak', lon: 30.7, lat: 36.9, category: 'region' },
      ],
      legendItems: [
        { label: 'Karadeniz İklimi', color: '#059669' },
        { label: 'Akdeniz İklimi', color: '#F59E0B' },
        { label: 'Karasal İklim', color: '#D97706' },
      ],
    }),
  },
  {
    sceneId: 'PopulationMapScene',
    domain: 'geography',
    role: 'visual_explanation',
    keywords: [/nüfus dağılışı|nüfus yoğun|kentleşme|göç hareket/i],
    visualNeed: 'Gerçek harita katmanında nüfus yoğunluğu ve dağılış etkenleri',
    buildConfig: () => ({
      kind: 'PopulationMapScene',
      geoDataset: {
        datasetId: 'turkey-physical-provinces-v1',
        sourceName: 'Natural Earth 10m Türkiye Nüfus Dağılışı',
        license: 'Public Domain (CC0)',
        boundaryEpoch: 'modern-political',
        projection: 'anatolia-conic',
        viewport: { minLon: 25.4, maxLon: 45.2, minLat: 35.4, maxLat: 42.4 },
      },
      layerType: 'population-density',
      pins: [
        { id: 'p1', label: 'Marmara · Sanayi ve Ulaşım Odaklı Yoğun Nüfus', lon: 29.0, lat: 41.0, category: 'city' },
        { id: 'p2', label: 'Doğu Anadolu · Yükselti Nedeniyle Seyrek Nüfus', lon: 41.3, lat: 39.9, category: 'region' },
      ],
      legendItems: [
        { label: 'Yoğun Nüfuslu Bölgeler', color: '#DC2626' },
        { label: 'Seyrek Nüfuslu Bölgeler', color: '#64748B' },
      ],
    }),
  },
  {
    sceneId: 'NaturalDisasterScene',
    domain: 'geography',
    role: 'experiment_or_case',
    keywords: [/doğal afet|deprem|fay hattı|erozyon|heyelan|sel|çığ/i],
    visualNeed: 'Natural Earth 10m Türkiye haritası üzerinde fay hatları ve afet risk kuşakları',
    buildConfig: () => ({
      kind: 'NaturalDisasterScene',
      geoDataset: {
        datasetId: 'turkey-physical-provinces-v1',
        sourceName: 'Natural Earth 10m Türkiye Afet ve Fay Hatları',
        license: 'Public Domain (CC0)',
        boundaryEpoch: 'modern-political',
        projection: 'anatolia-conic',
        viewport: { minLon: 25.4, maxLon: 45.2, minLat: 35.4, maxLat: 42.4 },
      },
      layerType: 'natural-hazard',
      animatedFlows: [
        {
          id: 'kaf',
          label: 'Kuzey Anadolu Fay Hattı (KAF)',
          color: '#DC2626',
          style: 'migration-arrow',
          waypoints: [[26.5, 40.4], [30.5, 40.7], [35.2, 40.8], [40.8, 39.6]],
        },
      ],
      pins: [
        { id: 'nd-1', label: 'Deprem Hazırlığı ve Sağlam Yapı', lon: 29.0, lat: 40.95, category: 'milestone' },
        { id: 'nd-2', label: 'Heyelan ve Sel Risk Bölgesi', lon: 40.5, lat: 41.0, category: 'region' },
      ],
      legendItems: [
        { label: '1. Derece Deprem Kuşağı', color: '#DC2626' },
        { label: 'Heyelan ve Sel Riski', color: '#0284C7' },
      ],
    }),
  },
  {
    sceneId: 'CivicScenarioScene',
    domain: 'social-studies',
    role: 'daily_life_link',
    keywords: [/hak ve sorumluluk|vatandaşlık|demokrasi|kültürel etkileşim|toplumsal değişim|katılım|örf|adet/i],
    visualNeed: 'Aktörler ve hak-sorumluluk rozetleriyle toplumsal yaşam örnek olayı',
    buildConfig: (input) => ({
      kind: 'CivicScenarioScene',
      settingTitle: input.subtopicFocus || input.topic,
      actors: [
        { id: 'cs-a1', name: 'Birey / Vatandaş', role: 'Hak ve Sorumluluk Sahibi' },
        { id: 'cs-a2', name: 'Toplum & Kurumlar', role: 'Ortak Yaşam ve Dayanışma' },
      ],
      events: [
        { id: 'cs-e1', title: 'Hakların Farkındalığı', rightOrConceptBadge: 'Temel Hak', detail: 'Her birey eğitim, katılım ve ifade özgürlüğü gibi temel haklara sahiptir.' },
        { id: 'cs-e2', title: 'Toplumsal Sorumluluk', rightOrConceptBadge: 'Sorumluluk', detail: 'Haklarımızı kullanırken ortak kurallara uymak toplumsal düzeni korur.' },
      ],
    }),
  },
  {
    sceneId: 'EconomicActivityScene',
    domain: 'social-studies',
    role: 'visual_explanation',
    keywords: [/ekonomi|üretim.*dağıtım.*tüketim|ekonomik faaliyet|tarım|sanayi|ticaret|turizm|meslek/i],
    visualNeed: 'Üretim-dağıtım-tüketim döngüsü ve ekonomik aktörler sahnesi',
    buildConfig: (input) => ({
      kind: 'EconomicActivityScene',
      settingTitle: input.subtopicFocus || input.topic,
      actors: [
        { id: 'ea-1', name: 'Üretici', role: 'Tarım / Sanayi / Hizmet' },
        { id: 'ea-2', name: 'Dağıtıcı', role: 'Ulaşım ve Ticaret Ağı' },
        { id: 'ea-3', name: 'Tüketici', role: 'Bilinçli Tüketim' },
      ],
      events: [
        { id: 'ea-ev1', title: 'Üretim', rightOrConceptBadge: 'Kaynak & Emek', detail: 'Ham maddeler işlenerek mal veya hizmete dönüştürülür.' },
        { id: 'ea-ev2', title: 'Dağıtım', rightOrConceptBadge: 'Lojistik & Pazar', detail: 'Ürünler ulaşım ağlarıyla tüketicilere ulaştırılır.' },
        { id: 'ea-ev3', title: 'Tüketim', rightOrConceptBadge: 'İhtiyaç & Tasarruf', detail: 'İnsanlar ihtiyaçlarını karşılar ve kaynakları verimli kullanır.' },
      ],
    }),
  },
];

export function validateSmartSceneConfig(
  sceneType: SceneComponentId,
  config?: SceneComponentConfig
): SmartSceneValidationStatus {
  const errors: string[] = [];
  const warnings: string[] = [];

  const reg = resolveSceneFromRegistry({
    sceneId: 'smart-check',
    componentId: sceneType,
    requireReadyImplementation: true,
  });

  if (!reg.ok) {
    errors.push(reg.error.message);
    return {
      valid: false,
      schemaChecked: false,
      scientificConsistencyChecked: false,
      errors,
      warnings,
    };
  }

  const entry: SceneRegistryEntry = reg.entry;
  if (entry.configSchema) {
    if (!config) {
      errors.push(`${sceneType} için componentConfig (sceneProps) zorunludur.`);
    } else {
      const parsed = entry.configSchema.safeParse(config);
      if (!parsed.success) {
        errors.push(
          `${sceneType} şema doğrulama hatası: ${parsed.error.issues
            .slice(0, 2)
            .map((i) => `${i.path.join('.')}: ${i.message}`)
            .join('; ')}`
        );
      }
    }
  }

  // Scientific & mathematical consistency checks
  if (config) {
    if (config.kind === 'LightRefractionScene') {
      if (config.topMedium.refractiveIndex < 1 || config.bottomMedium.refractiveIndex < 1) {
        errors.push('Kırıcılık indisi 1.0 değerinden küçük olamaz.');
      }
    } else if (config.kind === 'GraphScene') {
      if (config.xDomain[0] >= config.xDomain[1] || config.yDomain[0] >= config.yDomain[1]) {
        errors.push('Grafik eksen aralığında (domain) alt sınır üst sınırdan küçük olmalıdır.');
      }
    } else if (config.kind === 'FractionScene') {
      if (config.fractions.some((f) => f.denominator <= 0)) {
        errors.push('Kesir paydası 0 veya negatif olamaz.');
      }
    } else if (config.kind === 'ElectricCircuitScene') {
      if (config.batteryVolts <= 0 || config.bulbCount < 1) {
        errors.push('Elektrik devresinde gerilim ve ampul sayısı pozitif olmalıdır.');
      }
    }
  }

  return {
    valid: errors.length === 0,
    schemaChecked: Boolean(entry.configSchema),
    scientificConsistencyChecked: true,
    errors,
    warnings,
  };
}

const PEDAGOGICAL_ROLE_ORDER: Record<PedagogicalStageRole, number> = {
  hook_intro: 0,
  core_concept: 1,
  visual_explanation: 2,
  step_by_step: 3,
  experiment_or_case: 4,
  reinforcing_example: 5,
  daily_life_link: 6,
  quick_recap: 7,
  learning_check: 8,
};

function buildCinematicMotionForRole(
  role: PedagogicalStageRole,
  idx: number
): {
  transition: { in: SceneTransitionType; out: SceneTransitionType };
  cameraMovement: { zoomStart: number; zoomEnd: number; panX: number; panY: number };
} {
  switch (role) {
    case 'hook_intro':
      return {
        transition: { in: 'iris-glow', out: 'zoom-through' },
        cameraMovement: { zoomStart: 1.0, zoomEnd: 1.06, panX: 0, panY: -6 },
      };
    case 'visual_explanation':
      return {
        transition: { in: idx % 2 === 0 ? 'zoom-through' : 'cinema-wipe', out: 'crossfade' },
        cameraMovement: { zoomStart: 1.0, zoomEnd: 1.05, panX: idx % 2 === 0 ? 12 : -12, panY: -4 },
      };
    case 'experiment_or_case':
    case 'step_by_step':
      return {
        transition: { in: 'cinema-wipe', out: 'zoom-through' },
        cameraMovement: { zoomStart: 1.01, zoomEnd: 1.06, panX: 8, panY: 4 },
      };
    case 'quick_recap':
      return {
        transition: { in: 'zoom-through', out: 'dip-to-black' },
        cameraMovement: { zoomStart: 1.05, zoomEnd: 1.0, panX: 0, panY: 0 },
      };
    case 'learning_check':
      return {
        transition: { in: 'iris-glow', out: 'dip-to-black' },
        cameraMovement: { zoomStart: 1.0, zoomEnd: 1.03, panX: 0, panY: -4 },
      };
    default:
      return {
        transition: { in: idx % 2 === 0 ? 'crossfade' : 'zoom-through', out: 'crossfade' },
        cameraMovement: { zoomStart: 1.0, zoomEnd: 1.04, panX: idx % 2 === 0 ? -10 : 10, panY: 0 },
      };
  }
}

/**
 * Eğitim konusunu, sınıf seviyesini, kazanımları ve kaynak metni birlikte analiz ederek
 * SceneRegistry üzerinden en uygun sahne kombinasyonunu, anlatım sırasını ve tanı raporunu üretir.
 */
export function selectSmartScenesForTopic(
  input: SmartSceneSelectionInput
): SmartSceneSelectionResult {
  const combined = `${input.subject} ${input.unit} ${input.topic} ${input.subtopicFocus || ''} ${input.outcomes.join(' ')} ${input.sourceText}`;
  const domain = inferSubjectDomain(input.subject, combined);
  const extractedConcepts = extractCoreConcepts(input);
  const { relationType, visualProcess } = inferRelationAndProcess(domain, combined);

  const sentences = splitTurkishSentences(input.sourceText);
  const segments =
    sentences.length >= 3
      ? [
          sentences.slice(0, Math.ceil(sentences.length / 2)).join(' '),
          sentences.slice(Math.ceil(sentences.length / 2)).join(' '),
        ]
      : [input.sourceText];

  // Dersin kendi domain'ine ait kuralları önceliklendir
  const prioritizedRules = [...TOPIC_MATCH_RULES].sort((a, b) => {
    const aMatch = a.domain === domain ? 0 : 1;
    const bMatch = b.domain === domain ? 0 : 1;
    return aMatch - bMatch;
  });

  const matchedRules: { rule: TopicMatchRule; segment: string }[] = [];
  const usedIds = new Set<SceneComponentId>();

  for (const seg of segments) {
    for (const rule of prioritizedRules) {
      if (usedIds.has(rule.sceneId)) continue;
      if (rule.keywords.some((rx) => rx.test(seg) || rx.test(input.topic) || rx.test(input.outcomes.join(' ')))) {
        matchedRules.push({ rule, segment: seg });
        usedIds.add(rule.sceneId);
        if (matchedRules.length >= 4) break;
      }
    }
  }

  // Birden fazla sahne seçildiğinde pedagojik anlatım sırasına göre diz
  matchedRules.sort(
    (a, b) => (PEDAGOGICAL_ROLE_ORDER[a.rule.role] ?? 9) - (PEDAGOGICAL_ROLE_ORDER[b.rule.role] ?? 9)
  );

  // Also check planned scenes so we never silently fall back without diagnosis
  const diagnostics: SmartSceneDiagnostic[] = [];
  if (matchedRules.length === 0) {
    // Check if any ready library scene matches by keyword
    const readyLib = listAllRegisteredScenes().filter(
      (entry) =>
        entry.implementationStatus === 'ready' &&
        entry.primaryDomain !== 'general-pedagogy' &&
        !entry.isGenericFallback &&
        (entry.primaryDomain === domain || entry.allowedDomains.includes(domain))
    );
    const keywordMatch = readyLib.find((entry: SceneRegistryEntry) =>
      entry.topicKeywords.some((kw: string) => combined.toLowerCase().includes(kw))
    );

    if (keywordMatch) {
      diagnostics.push({
        code: 'MATCHED_SPECIALIZED_SCENE',
        message: `Konu alanına uygun hazır kütüphane sahnesi eşleşti: ${keywordMatch.id}`,
        candidateSceneId: keywordMatch.id,
      });
    } else {
      diagnostics.push({
        code: 'NO_SPECIALIZED_MATCH_USING_GENERAL',
        message: `"${input.topic}" konusu için özel simülasyon sahnesi gerekmedi; genel pedagojik sahne kullanılıyor.`,
        candidateSceneId: 'dynamic-lesson-scene',
      });
    }
  }

  const scenes: SmartSceneSelectionItem[] = [];
  let cursorTime = 0;

  if (matchedRules.length > 0) {
    matchedRules.forEach(({ rule, segment }, idx) => {
      const entry = getSceneRegistryEntry(rule.sceneId);
      if (!entry || entry.implementationStatus !== 'ready') {
        diagnostics.push({
          code: 'PLANNED_SCENE_NOT_READY',
          message: `${rule.sceneId} henüz 'ready' durumunda olmadığı için seçilemedi.`,
          candidateSceneId: rule.sceneId,
        });
        return;
      }

      const sceneProps = rule.buildConfig(input, segment);
      const validationStatus = validateSmartSceneConfig(rule.sceneId, sceneProps);
      if (!validationStatus.valid) {
        diagnostics.push({
          code: 'CONFIG_VALIDATION_FAILED',
          message: validationStatus.errors.join(' · '),
          candidateSceneId: rule.sceneId,
        });
      } else {
        diagnostics.push({
          code: 'MATCHED_SPECIALIZED_SCENE',
          message: `${rule.sceneId} (${rule.visualNeed}) seçildi ve doğrulandı.`,
          candidateSceneId: rule.sceneId,
        });
      }

      const words = segment.trim().split(/\s+/).filter(Boolean).length;
      const duration = Math.max(8, Math.min(26, Number((words / 2.15 + 3).toFixed(1))));

      const motion = buildCinematicMotionForRole(rule.role, idx);

      scenes.push({
        sceneType: rule.sceneId,
        sceneId: `smart_${idx + 1}_${rule.sceneId.toLowerCase()}`,
        duration,
        startTime: Number(cursorTime.toFixed(2)),
        educationalObjective: input.outcomes[0] || `${input.topic} temel kavramını kavrar.`,
        visualDescription: rule.visualNeed,
        sceneProps,
        narration: segment.slice(0, 420),
        transition: motion.transition,
        cameraMovement: motion.cameraMovement,
        sourceData: {
          groundedInSource: true,
          subjectDomain: domain,
          pedagogicalRole: rule.role,
          extractedConcepts,
        },
        validationStatus,
      });
      cursorTime += duration;
    });
  }

  // General fallback only when diagnosed and no specialized rules matched
  if (scenes.length === 0) {
    const narration = segments[0] || input.sourceText.slice(0, 360);
    const duration = 12;
    const validationStatus = validateSmartSceneConfig('dynamic-lesson-scene');
    scenes.push({
      sceneType: 'dynamic-lesson-scene',
      sceneId: 'smart_1_general',
      duration,
      startTime: 0,
      educationalObjective: input.outcomes[0] || `${input.topic} konusunu özetler.`,
      visualDescription: 'Konu anlatımı ve temel kavram vurgusu',
      narration,
      transition: { in: 'crossfade', out: 'crossfade' },
      cameraMovement: { zoomStart: 1, zoomEnd: 1.03, panX: 0, panY: 0 },
      sourceData: {
        groundedInSource: true,
        subjectDomain: domain,
        pedagogicalRole: 'core_concept',
        extractedConcepts,
      },
      validationStatus,
    });
  }

  if (input.includePedagogicalFraming && scenes.length > 0) {
    const hookMotion = buildCinematicMotionForRole('hook_intro', 0);
    const recapMotion = buildCinematicMotionForRole('quick_recap', scenes.length + 1);
    const hookProps: SceneComponentConfig = {
      kind: 'HookIntroScene',
      curiosityQuestion: `${input.subtopicFocus || input.topic} günlük hayatta nasıl çalışır?`,
      keyTakeaways: extractedConcepts.slice(0, 3).map((c, i) => ({ id: `hk-${i}`, title: c })),
    };
    const hookItem: SmartSceneSelectionItem = {
      sceneType: 'HookIntroScene',
      sceneId: 'smart_0_hookintroscene',
      duration: 7,
      startTime: 0,
      educationalObjective: input.outcomes[0] || `${input.topic} konusuna merak uyandırıcı bir soruyla giriş yapar.`,
      visualDescription: 'Merak uyandıran görsel kanca, problem durumu ve keşif hedefi',
      sceneProps: hookProps,
      narration: `${input.subtopicFocus || input.topic} söz konusu olduğunda aslında perde arkasında ne oluyor? Gelin ${extractedConcepts.slice(0, 2).join(' ve ')} arasındaki bağı birlikte keşfedelim.`,
      transition: hookMotion.transition,
      cameraMovement: hookMotion.cameraMovement,
      sourceData: {
        groundedInSource: true,
        subjectDomain: domain,
        pedagogicalRole: 'hook_intro',
        extractedConcepts,
      },
      validationStatus: validateSmartSceneConfig('HookIntroScene', hookProps),
    };
    const recapProps: SceneComponentConfig = {
      kind: 'SummaryRecapScene',
      curiosityQuestion: input.subtopicFocus || input.topic,
      keyTakeaways: extractedConcepts.slice(0, 3).map((c, i) => ({ id: `rc-${i}`, title: c })),
    };
    const recapItem: SmartSceneSelectionItem = {
      sceneType: 'SummaryRecapScene',
      sceneId: 'smart_end_summaryrecapscene',
      duration: 8,
      startTime: cursorTime + 7,
      educationalObjective: 'Öğrenilen kavramları kavram haritasıyla özetler.',
      visualDescription: 'Büyük resmi birleştiren animasyonlu çözüm ve kavram özeti',
      sceneProps: recapProps,
      narration: `Artık açılıştaki sorunun yanıtı net: ${extractedConcepts.slice(0, 3).join(', ')} bir araya gelerek ${input.topic} konusunun bütününü oluşturuyor.`,
      transition: recapMotion.transition,
      cameraMovement: recapMotion.cameraMovement,
      sourceData: {
        groundedInSource: true,
        subjectDomain: domain,
        pedagogicalRole: 'quick_recap',
        extractedConcepts,
      },
      validationStatus: validateSmartSceneConfig('SummaryRecapScene', recapProps),
    };
    scenes.forEach((s) => {
      s.startTime = Number((s.startTime + 7).toFixed(2));
    });
    scenes.unshift(hookItem);
    scenes.push(recapItem);
  }

  const visualNeeds = matchedRules.map((m) => m.rule.visualNeed);
  const overallValid = scenes.every((s) => s.validationStatus.valid);

  return {
    domain,
    grade: input.grade,
    topic: input.subtopicFocus || input.topic,
    relationType,
    visualProcess,
    extractedConcepts,
    visualNeeds: visualNeeds.length > 0 ? visualNeeds : ['Genel kavramsal anlatım'],
    scenes,
    diagnostics,
    overallValid,
  };
}

/**
 * SmartSceneSelectionResult çıktısını Remotion / StudioProject uyumlu SceneDefinition[] dizisine dönüştürür.
 */
export function convertSmartSelectionToStudioScenes(
  result: SmartSceneSelectionResult,
  topicTitle: string
): SceneDefinition[] {
  return result.scenes.map((item, idx) => {
    const visualType: SceneVisualType =
      result.domain === 'science'
        ? item.sceneType === 'ExperimentScene'
          ? 'science_experiment'
          : 'science_model'
        : result.domain === 'mathematics'
          ? 'math_step'
          : result.domain === 'history'
          ? 'historical_scene'
          : result.domain === 'geography'
            ? 'geography_map'
            : result.domain === 'turkish'
              ? 'turkish_analysis'
              : 'concept_card';

    return {
      id: item.sceneId,
      title: `${topicTitle} · Bölüm ${idx + 1}`,
      section: `${result.grade}. Sınıf · ${item.sourceData.subjectDomain}`,
      animationType: 'dynamic-lesson-scene',
      componentId: item.sceneType,
      subjectDomain: item.sourceData.subjectDomain,
      pedagogicalRole: item.sourceData.pedagogicalRole,
      visualType,
      startTime: item.startTime,
      duration: item.duration,
      bookmarkId: `${item.sceneId}_enter`,
      narrationText: item.narration,
      highlights: item.sourceData.extractedConcepts,
      learningObjective: item.educationalObjective,
      visualPrompt: item.visualDescription,
      componentConfig: item.sceneProps,
      params: {
        ...DEFAULT_COMPAT_SCENE_PARAMS,
        incidenceAngleDeg: 40,
        rayCount: 1,
        surfaceRoughness: 0,
        showNormal: true,
        showAngleLabels: true,
        raySpeed: 1,
        accentColor: result.domain === 'mathematics' ? '#38BDF8' : '#FBBF24',
      },
      overlays: {
        titleText: topicTitle,
        explanationText: item.visualDescription,
        badgeText: `${result.grade}. Sınıf · ${item.sceneType}`,
      },
      elements: [],
      camera: {
        startX: 0,
        startY: 0,
        startZoom: item.cameraMovement.zoomStart,
        endX: item.cameraMovement.panX,
        endY: item.cameraMovement.panY,
        endZoom: item.cameraMovement.zoomEnd,
        easing: 'ease-in-out',
      },
      transitionIn: item.transition.in,
      transitionOut: item.transition.out,
      sourceVerification: {
        groundedInSource: item.sourceData.groundedInSource,
      },
    };
  });
}
