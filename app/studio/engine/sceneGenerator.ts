import {
  getNarrativeStyle,
  NarrativePlan,
  NarrativeStyleId,
} from '../types/narrativeLibrary';
import { analyzeTopicNarrativeLocally } from './narrativeAnalyzer';
import {
  AnimationType,
  NarrativeMode,
  SceneDefinition,
  SceneLayer,
  SceneSyncCue,
  SceneVisualType,
  SentenceTiming,
  SfxPresetType,
  StudioProject,
} from '../types/scenePlan';

export const SUPPORTED_ANIMATION_TYPES = new Set<AnimationType>([
  'linear-propagation',
  'specular-reflection',
  'diffuse-reflection',
  'reflection-elements',
  'perpendicular-ray',
  'custom-ray-lab',
  'concept-copyright',
  'concept-license-cards',
  'concept-comparison-matrix',
  'concept-security-alert',
  'concept-ai-ethics',
  'history-map-turkistan',
  'history-state-timeline',
  'history-culture-artifacts',
  'history-islam-institutions',
  'history-emeviler-abbasiler',
  'cinematic-doc-intro',
  'cinematic-licensed-software',
  'cinematic-open-source',
  'cinematic-freeware-shareware',
  'cinematic-security-risk',
  'cinematic-finale-summary',
  'doc-history-intro',
  'doc-history-map',
  'doc-history-states',
  'doc-history-artifacts',
  'doc-history-islam',
  'doc-history-timeline',
  'doc-geography-map',
  'doc-math-step',
  'dynamic-lesson-scene',
]);

export const SUPPORTED_VISUAL_TYPES = new Set<SceneVisualType>([
  'intro_title',
  'historical_map',
  'historical_scene',
  'timeline',
  'geography_map',
  'science_experiment',
  'science_model',
  'math_step',
  'turkish_analysis',
  'concept_card',
  'comparison',
  'summary_recap',
  'quiz_check',
]);

export const SUPPORTED_EFFECTS = new Set<string>([
  'region_glow',
  'soft_particles',
  'vignette',
  'border_draw',
  'camera_drift',
  'glass_shimmer',
  'scan_beam',
  'alert_pulse',
  'shield_glow',
  'timeline_progress',
]);

export interface GeneratePlanInput {
  title: string;
  grade: number;
  subject: string;
  unit: string;
  topic: string;
  subtopicFocus?: string;
  mode?: NarrativeMode;
  narrativePlan?: NarrativePlan;
  outcomes: string[];
  sourceText: string;
  targetDurationSec?: number;
}

const MODE_SCENE_TEMPLATES: Record<NarrativeMode, AnimationType[]> = {
  'historical-doc': [
    'doc-history-intro',
    'doc-history-map',
    'doc-history-states',
    'doc-history-artifacts',
    'doc-history-timeline',
  ],
  scientific: [
    'linear-propagation',
    'reflection-elements',
    'specular-reflection',
    'diffuse-reflection',
    'perpendicular-ray',
  ],
  'cinematic-documentary': [
    'cinematic-doc-intro',
    'cinematic-licensed-software',
    'cinematic-open-source',
    'cinematic-freeware-shareware',
    'cinematic-security-risk',
    'cinematic-finale-summary',
  ],
  'geography-env': [
    'doc-geography-map',
    'doc-geography-map',
    'doc-geography-map',
    'cinematic-finale-summary',
  ],
  mathematics: [
    'doc-math-step',
    'doc-math-step',
    'doc-math-step',
    'cinematic-finale-summary',
  ],
  'concept-story': [
    'cinematic-doc-intro',
    'concept-copyright',
    'concept-license-cards',
    'concept-comparison-matrix',
    'cinematic-finale-summary',
  ],
};

function defaultLayersForType(type: AnimationType): SceneLayer[] {
  if (type === 'doc-history-map' || type === 'doc-geography-map') {
    return [
      { id: 'layer-bg', kind: 'background', label: 'Atmosferik Arka Plan', visible: true, opacity: 1, x: 0, y: 0, scale: 1, zIndex: 1, enterAnim: 'fade' },
      { id: 'layer-terrain', kind: 'terrain', label: 'Arazi & Yükselti Katmanı', visible: true, opacity: 1, x: 0, y: 0, scale: 1, zIndex: 2, enterAnim: 'fade' },
      { id: 'layer-mountains', kind: 'mountains', label: 'Dağ Sıradağları', visible: true, opacity: 0.95, x: 0, y: 0, scale: 1, zIndex: 3, enterAnim: 'draw' },
      { id: 'layer-rivers', kind: 'rivers', label: 'Nehirler ve Su Yolları', visible: true, opacity: 0.95, x: 0, y: 0, scale: 1, zIndex: 4, enterAnim: 'draw' },
      { id: 'layer-borders', kind: 'borders', label: 'Animasyonlu Sınır Çizgileri', visible: true, opacity: 1, x: 0, y: 0, scale: 1, zIndex: 5, enterAnim: 'draw' },
      { id: 'layer-cities', kind: 'cities', label: 'Tarihî Merkezler ve Şehirler', visible: true, opacity: 1, x: 0, y: 0, scale: 1, zIndex: 6, enterAnim: 'zoom' },
      { id: 'layer-typography', kind: 'typography', label: 'Belgesel Tipografi', visible: true, opacity: 1, x: 0, y: 0, scale: 1, zIndex: 8, enterAnim: 'slide-up' },
    ];
  }
  return [
    { id: 'layer-bg', kind: 'background', label: 'Arka Plan', visible: true, opacity: 1, x: 0, y: 0, scale: 1, zIndex: 1, enterAnim: 'fade' },
    { id: 'layer-main', kind: 'diagram', label: 'Ana Görsel / Model', visible: true, opacity: 1, x: 0, y: 0, scale: 1, zIndex: 3, enterAnim: 'zoom' },
    { id: 'layer-highlight', kind: 'highlight', label: 'Vurgu Katmanı', visible: true, opacity: 1, x: 0, y: 0, scale: 1, zIndex: 5, enterAnim: 'fade' },
    { id: 'layer-typography', kind: 'typography', label: 'Başlık ve Tipografi', visible: true, opacity: 1, x: 0, y: 0, scale: 1, zIndex: 8, enterAnim: 'slide-up' },
  ];
}

function estimateSpeechDurationSec(text: string): number {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  // Average Turkish educational voiceover: ~2.15 words/sec + 1.4s breathing room
  return Math.max(8, Math.min(75, Number((words / 2.15 + 1.4).toFixed(1))));
}

export function splitTurkishSentences(text: string): string[] {
  return text
    .replace(/\r?\n+/g, ' ')
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 2);
}

export function inferVisualTypeForScene(
  mode: NarrativeMode,
  subject: string,
  text: string,
  idx: number,
  total: number
): SceneVisualType {
  if (idx === 0) return 'intro_title';
  if (idx === total - 1 && total >= 3) return 'summary_recap';

  const lower = `${subject} ${text}`.toLowerCase();
  if (/harita|coğrafya|bölge|dağ|nehir|deniz|iklim|medine|mekke|türkistan|kurtuba|bağdat|samarra/.test(lower)) {
    return mode === 'geography-env' ? 'geography_map' : 'historical_map';
  }
  if (/tarih|yüzyıl|kronoloji|dönem|halife|devlet|yılında|mö |ms |hicri/.test(lower)) {
    return idx % 2 === 0 ? 'timeline' : 'historical_scene';
  }
  if (/deney|ışık|yansıma|hücre|organ|molekül|kuvvet|enerji|fen/.test(lower)) {
    return /deney|gözlem|test/.test(lower) ? 'science_experiment' : 'science_model';
  }
  if (/matematik|formül|denklem|kesir|açı|üçgen|grafik|çözüm|işlem/.test(lower)) {
    return 'math_step';
  }
  if (/türkçe|cümle|özne|yüklem|paragraf|dil bilgisi|sözcük|fiil/.test(lower)) {
    return 'turkish_analysis';
  }
  if (/karşılaştır|fark|benzerlik|avantaj|dezavantaj/.test(lower)) {
    return 'comparison';
  }

  switch (mode) {
    case 'historical-doc':
      return idx % 2 === 1 ? 'historical_map' : 'historical_scene';
    case 'geography-env':
      return 'geography_map';
    case 'scientific':
      return 'science_model';
    case 'mathematics':
      return 'math_step';
    default:
      return 'concept_card';
  }
}

export function extractKeyPhrases(text: string, maxCount = 4): string[] {
  const words = text
    .replace(/[^\p{L}\p{N}\s'-]/gu, ' ')
    .split(/\s+/)
    .filter((w) => w.length >= 4);

  const properCandidates: string[] = [];
  const matches = text.match(/[A-ZÇĞİÖŞÜ][a-zçğıöşü'-]+(?:\s+[A-ZÇĞİÖŞÜ][a-zçğıöşü'-]+)*/g) || [];
  for (const m of matches) {
    const clean = m.trim();
    if (clean.length >= 4 && !properCandidates.includes(clean)) {
      properCandidates.push(clean);
    }
  }

  if (properCandidates.length >= 2) {
    return properCandidates.slice(0, maxCount);
  }

  const unique = Array.from(new Set(words)).slice(0, maxCount);
  return unique.length > 0 ? unique : ['Temel Kavram'];
}

export function buildSyncCuesFromNarration(
  narration: string,
  onScreenTexts: string[],
  highlights: string[],
  durationSec: number,
  sentenceTimings?: SentenceTiming[]
): SceneSyncCue[] {
  const cues: SceneSyncCue[] = [];
  const items: { text: string; action: SceneSyncCue['action'] }[] = [
    ...highlights.map((h) => ({ text: h, action: 'highlight' as const })),
    ...onScreenTexts
      .filter((t) => !highlights.includes(t))
      .map((t) => ({ text: t, action: 'reveal' as const })),
  ].slice(0, 6);

  if (items.length === 0) return cues;

  const hasMeasuredSentences = Array.isArray(sentenceTimings) && sentenceTimings.length > 0;
  const totalDur = Math.max(2, durationSec);

  items.forEach((item, idx) => {
    const needle = item.text.toLowerCase().trim();
    if (hasMeasuredSentences) {
      const matchedSentence = sentenceTimings.find((st) =>
        st.text.toLowerCase().includes(needle.slice(0, Math.min(needle.length, 16)))
      );
      if (matchedSentence) {
        cues.push({
          id: `cue_${idx + 1}`,
          text: item.text,
          triggerPhrase: item.text,
          startSec: Number(matchedSentence.startSec.toFixed(2)),
          endSec: Number(matchedSentence.endSec.toFixed(2)),
          action: item.action,
          timingMode: matchedSentence.timingMode,
        });
        return;
      }
    }

    // Fallback: locate approximate character position inside narration
    const lowerNarration = narration.toLowerCase();
    const pos = lowerNarration.indexOf(needle.slice(0, Math.min(needle.length, 16)));
    let startRatio: number;
    if (pos >= 0 && lowerNarration.length > 0) {
      startRatio = Math.min(0.85, pos / lowerNarration.length);
    } else {
      startRatio = (idx / items.length) * 0.78 + 0.06;
    }
    const startSec = Number((startRatio * totalDur).toFixed(2));
    const span = Math.max(2.2, Math.min(6, totalDur / Math.max(2, items.length)));
    const endSec = Number(Math.min(totalDur, startSec + span).toFixed(2));

    cues.push({
      id: `cue_${idx + 1}`,
      text: item.text,
      triggerPhrase: item.text,
      startSec,
      endSec,
      action: item.action,
      timingMode: 'estimated',
    });
  });

  return cues.sort((a, b) => a.startSec - b.startSec);
}

export function recalculateSceneTimeline(scenes: SceneDefinition[]): SceneDefinition[] {
  let cursor = 0;
  return scenes.map((scene, idx) => {
    const dur = Math.max(2, Number((scene.sceneAudio?.durationSec || scene.duration || 8).toFixed(2)));
    const updated: SceneDefinition = {
      ...scene,
      startTime: Number(cursor.toFixed(2)),
      duration: dur,
      connection: {
        previousLink: idx > 0 ? scenes[idx - 1].overlays.titleText : undefined,
        nextLink: idx < scenes.length - 1 ? scenes[idx + 1].overlays.titleText : undefined,
      },
    };
    cursor += dur;
    return updated;
  });
}

export function generateScenePlanLocally(input: GeneratePlanInput): StudioProject {
  const narrativePlan: NarrativePlan =
    input.narrativePlan ||
    analyzeTopicNarrativeLocally({
      grade: input.grade,
      subject: input.subject,
      unit: input.unit,
      topic: input.topic,
      subtopicFocus: input.subtopicFocus,
      outcomes: input.outcomes,
      sourceText: input.sourceText,
    });

  const primaryStyleDef = getNarrativeStyle(narrativePlan.primaryNarrative);
  const effectiveMode: NarrativeMode = input.mode || primaryStyleDef.legacyMode;

  // Detect explicit sub-sections (paragraphs or numbered lines) first for natural segmentation
  const rawBlocks = input.sourceText
    .split(/\r?\n\s*\r?\n+/)
    .map((b) => b.trim())
    .filter((b) => b.length > 15);

  const sentences = splitTurkishSentences(input.sourceText);

  let chunks: string[] = [];
  if (rawBlocks.length >= 2 && rawBlocks.length <= 14) {
    chunks = rawBlocks;
  } else {
    // Dynamic scene count based on content depth (4 to 12 scenes without skipping details)
    const desiredCount = Math.min(12, Math.max(4, Math.ceil(sentences.length / 3.2)));
    const chunkSize = Math.max(1, Math.ceil(sentences.length / desiredCount));
    for (let i = 0; i < desiredCount; i++) {
      const slice = sentences.slice(i * chunkSize, (i + 1) * chunkSize).join(' ').trim();
      if (slice) chunks.push(slice);
    }
  }

  if (chunks.length === 0) {
    chunks.push(`${input.topic} konusunun temel kavramlarını ve kazanımlarını inceliyoruz.`);
  }

  // Append a concise summary recap scene if there are at least 2 content chunks
  if (chunks.length >= 2 && chunks.length < 13) {
    chunks.push(
      `${input.subtopicFocus || input.topic} konusunda öğrendiğimiz temel kavramları ve bağlantıları kısaca özetleyelim.`
    );
  }

  const templates = MODE_SCENE_TEMPLATES[effectiveMode] || MODE_SCENE_TEMPLATES['concept-story'];

  let cursor = 0;
  const scenes: SceneDefinition[] = chunks.map((narration, idx) => {
    const outline = narrativePlan.sceneSequence[idx];
    const sceneNarrativeStyle: NarrativeStyleId =
      outline?.narrativeStyle ||
      (idx === 0 || idx === chunks.length - 1
        ? narrativePlan.primaryNarrative
        : narrativePlan.supportingNarratives[idx % Math.max(1, narrativePlan.supportingNarratives.length)] ||
          narrativePlan.primaryNarrative);
    const styleDef = getNarrativeStyle(sceneNarrativeStyle);

    const visualType: SceneVisualType =
      idx === 0
        ? 'intro_title'
        : outline?.visualType
          ? outline.visualType
          : idx === chunks.length - 1 && chunks.length >= 3
            ? 'summary_recap'
            : inferVisualTypeForScene(effectiveMode, input.subject, narration, idx, chunks.length);

    const animType: AnimationType =
      idx < templates.length ? templates[idx] : 'dynamic-lesson-scene';
    const dur = estimateSpeechDurationSec(narration);
    const id = `gen_scene_${idx + 1}`;
    const isLastSummary = visualType === 'summary_recap';
    const focusLabel = input.subtopicFocus || input.topic;
    const shortTitle =
      idx === 0
        ? focusLabel.slice(0, 56)
        : isLastSummary
          ? `${focusLabel.slice(0, 36)} — Özet`
          : outline?.title?.slice(0, 52) ||
            narration.split(/[,.:;]/)[0].slice(0, 52) ||
            `${focusLabel} · Bölüm ${idx + 1}`;

    const highlights = extractKeyPhrases(narration, 3);
    const onScreenTexts = splitTurkishSentences(narration)
      .slice(0, 3)
      .map((s) => (s.length > 68 ? `${s.slice(0, 65)}...` : s));
    const syncCues = buildSyncCuesFromNarration(narration, onScreenTexts, highlights, dur);

    // Pedagojik ses kuralı: amaçsız geçiş/efekt sesleri yok; yalnızca pekiştirme sorusunda hafif onay tınısı
    const audioCue =
      visualType === 'quiz_check'
        ? {
            sfxPreset: 'chime' as SfxPresetType,
            sfxUrl: '/studio/audio/sfx/chime.wav',
            sfxAtSec: Number((dur * 0.62).toFixed(2)),
            sfxVolume: 0.32,
          }
        : {
            sfxPreset: 'none' as SfxPresetType,
          };

    const cam = styleDef.cameraProfile;
    const scene: SceneDefinition = {
      id,
      title: `${idx + 1}. ${shortTitle}`,
      section: input.unit || input.topic,
      mode: styleDef.legacyMode,
      narrativeStyle: sceneNarrativeStyle,
      compositionArchetype: styleDef.layoutArchetype,
      animationType: 'dynamic-lesson-scene',
      startTime: Number(cursor.toFixed(2)),
      duration: dur,
      bookmarkId: id,
      narrationText: narration,
      learningObjective:
        input.outcomes[Math.min(idx, Math.max(0, input.outcomes.length - 1))] ||
        outline?.focus ||
        `${shortTitle} kavramını ve temel özelliklerini açıklamak.`,
      keyInfo: narration.slice(0, 180),
      visualType,
      visualDirection: outline?.visualDirection,
      visualPrompt: `${input.grade}. sınıf ${input.subject} dersi için "${shortTitle}" sahnesi (${styleDef.label} / ${visualType}). ${styleDef.visualLanguage} ${outline?.visualDirection || ''} Türkçe metinler HTML/SVG katmanında gösterilir.`,
      onScreenTexts,
      highlights,
      syncCues,
      sourceVerification: {
        groundedInSource: true,
        needsVerification: effectiveMode === 'historical-doc' || effectiveMode === 'scientific',
        verificationNote:
          effectiveMode === 'historical-doc'
            ? 'Tarihî isim, kronoloji ve coğrafi konumların MEB kaynak metniyle birebir uyumu kontrol edilmelidir.'
            : undefined,
      },
      params: {
        incidenceAngleDeg: 35,
        rayCount: 3,
        raySpeed: 1,
        surfaceType: 'mirror',
        showNormal: false,
        showAngles: false,
        showLabels: true,
        showComparison: sceneNarrativeStyle === 'comparative-explanation',
        showMoonExample: false,
        incidentColor: styleDef.palette.primary,
        reflectedColor: styleDef.palette.secondary,
        primaryColor: styleDef.palette.primary,
        accentSecondary: styleDef.palette.secondary,
        fontSize: 26,
        objectScale: 1,
        offsetX: 0,
        offsetY: 0,
        direction: 'down-right',
      },
      overlays: {
        titleText: shortTitle,
        explanationText: narration.slice(0, 200),
        badgeText: `${styleDef.shortLabel} · Bölüm ${idx + 1}`,
      },
      camera: {
        startX: idx % 2 === 0 ? -cam.panX : cam.panX,
        startY: cam.panY,
        startZoom: cam.startZoom,
        endX: idx % 2 === 0 ? cam.panX : -cam.panX,
        endY: -cam.panY,
        endZoom: cam.endZoom,
        tiltX: 0.4,
        tiltY: idx % 2 === 0 ? -0.4 : 0.4,
        easing: cam.easing,
        focalPoint: highlights[0] || shortTitle,
      },
      transitionIn: styleDef.defaultTransitionIn,
      transitionOut: idx === chunks.length - 1 ? 'dip-to-black' : styleDef.defaultTransitionOut,
      layers: defaultLayersForType(animType),
      effects: ['camera_drift'],
      audioCue,
      humanReviewRequired: effectiveMode === 'historical-doc' || effectiveMode === 'scientific',
      humanReviewNote:
        effectiveMode === 'historical-doc'
          ? 'Tarihî isim, tarih ve harita konumlarının kaynak metinle birebir uyumu insan onayı gerektirir.'
          : effectiveMode === 'scientific'
            ? 'Bilimsel kavram ve yön/ölçüm doğruluğu öğretmen kontrolü gerektirir.'
            : undefined,
      elements: [],
    };
    cursor += dur;
    return scene;
  });

  const linkedScenes = recalculateSceneTimeline(scenes);

  const ssmlSegments = linkedScenes
    .map((s) => `    <bookmark mark="${s.id}"/> ${s.narrationText || s.overlays.explanationText}`)
    .join('\n');

  return {
    project: {
      id: `auto-${input.topic.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 32)}-${Date.now().toString().slice(-4)}`,
      title: input.title || `${input.topic} — AI Video Prodüksiyonu`,
      grade: input.grade,
      subject: input.subject,
      unit: input.unit,
      topic: input.topic,
      narrativeMode: effectiveMode,
      narrativePlan,
      status: 'draft',
      aspectRatio: '16:9',
      fps: 30,
      width: 1920,
      height: 1080,
      renderQuality: 'hd-1080p',
      outcomes: input.outcomes.length ? input.outcomes : [`${input.grade}. Sınıf ${input.subject} · ${input.topic}`],
    },
    audio: {
      mode: 'none',
      volume: 0.96,
      sfxMasterVolume: 0.32,
      timingSource: 'estimated',
      musicTrack: {
        enabled: false,
        label: 'Arka Plan Müziği Kapalı (Temiz Öğretmen Anlatımı)',
        volume: 0.08,
      },
      ssmlText: `<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="tr-TR">\n  <voice name="tr-TR-AhmetNeural">\n${ssmlSegments}\n  </voice>\n</speak>`,
      bookmarks: linkedScenes.map((s) => ({
        id: s.id,
        timeSec: s.startTime,
        sceneId: s.id,
        label: s.title,
      })),
    },
    scenes: linkedScenes,
  };
}
