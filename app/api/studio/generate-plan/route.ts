import { NextRequest, NextResponse } from 'next/server';
import { requireStudioAdmin } from '@/app/studio/auth/studioAdminAuth';
import { analyzeTopicNarrativeWithAI } from '@/app/studio/engine/narrativeAnalyzer';
import { cleanLessonText, cleanNestedLessonText } from '@/app/studio/engine/cleanLessonText';
import { selectSmartScenesForTopic, validateSmartSceneConfig } from '@/app/studio/engine/smartSceneSelector';
import { getSceneRegistryEntry, listAllRegisteredScenes } from '@/app/studio/registry/sceneRegistry';
import {
  buildSyncCuesFromNarration,
  GeneratePlanInput,
  generateScenePlanLocally,
  inferVisualTypeForScene,
  recalculateSceneTimeline,
  SUPPORTED_ANIMATION_TYPES,
  SUPPORTED_VISUAL_TYPES,
} from '@/app/studio/engine/sceneGenerator';
import { validateScenePlan } from '@/app/studio/schema/scenePlanSchema';
import {
  getNarrativeStyle,
  listNarrativeStyles,
  NarrativePlan,
  NarrativeStyleId,
  VisualLayoutArchetype,
} from '@/app/studio/types/narrativeLibrary';
import {
  NarrativeMode,
  SceneDefinition,
  SceneTransitionType,
  SceneVisualPayload,
  SceneVisualType,
  SceneComponentConfig,
} from '@/app/studio/types/scenePlan';

function pickCinematicTransitionPair(
  visualType: SceneVisualType,
  idx: number,
  total: number,
  fallbackIn: SceneTransitionType,
  fallbackOut: SceneTransitionType
): { transitionIn: SceneTransitionType; transitionOut: SceneTransitionType } {
  const isLast = idx === total - 1;
  if (idx === 0 || visualType === 'intro_title') {
    return { transitionIn: 'iris-glow', transitionOut: isLast ? 'dip-to-black' : 'zoom-through' };
  }
  if (visualType === 'quiz_check') {
    return { transitionIn: 'iris-glow', transitionOut: 'dip-to-black' };
  }
  if (visualType === 'summary_recap') {
    return { transitionIn: 'zoom-through', transitionOut: isLast ? 'dip-to-black' : 'crossfade' };
  }
  if (visualType === 'historical_map' || visualType === 'geography_map' || visualType === 'timeline') {
    return { transitionIn: 'cinema-wipe', transitionOut: isLast ? 'dip-to-black' : 'crossfade' };
  }
  const cycle: SceneTransitionType[] = ['zoom-through', 'cinema-wipe', 'crossfade', 'iris-glow'];
  const transitionIn = cycle[idx % cycle.length] || fallbackIn;
  const transitionOut = isLast ? 'dip-to-black' : cycle[(idx + 1) % cycle.length] || fallbackOut;
  return { transitionIn, transitionOut };
}

interface AiRawScene {
  sceneTitle?: string;
  title?: string;
  badgeText?: string;
  learningObjective?: string;
  keyInfo?: string;
  narrationText?: string;
  narration?: string;
  narrativeStyle?: string;
  compositionArchetype?: string;
  visualType?: string;
  visualDirection?: string;
  sceneComponentId?: string | null;
  sceneComponentConfig?: unknown;
  visualPrompt?: string;
  onScreenTexts?: string[];
  highlights?: string[];
  focalPoint?: string;
  animationType?: string;
  previousLink?: string;
  nextLink?: string;
  estimatedDuration?: number;
  sourceVerification?: {
    groundedInSource?: boolean;
    extraExplanation?: string;
    needsVerification?: boolean;
    verificationNote?: string;
  };
  reinforcementQuestion?: {
    question?: string;
    options?: string[];
    correctIndex?: number;
    explanation?: string;
  };
  visualPayload?: SceneVisualPayload;
}

const SCENE_MATCH_STOP_WORDS = new Set([
  've', 'ile', 'için', 'olarak', 'gibi', 'olan', 'daha', 'sonra', 'önce', 'bir',
  'bu', 'şu', 'ise', 'olan', 'olur', 'eder', 'göre', 'kadar', 'arasındaki',
]);

function inferCompositionArchetype(
  visualType: SceneVisualType,
  fallback: VisualLayoutArchetype
): VisualLayoutArchetype {
  switch (visualType) {
    case 'historical_map':
    case 'geography_map':
      return 'animated-map';
    case 'timeline':
      return 'timeline-rail';
    case 'science_experiment':
      return 'experiment-lab';
    case 'science_model':
      return 'science-simulation';
    case 'math_step':
      return 'math-step-board';
    case 'comparison':
      return 'comparison-matrix';
    case 'turkish_analysis':
      return 'concept-infographic';
    case 'historical_scene':
      return 'story-scenario';
    case 'summary_recap':
      return 'concept-infographic';
    case 'quiz_check':
      return 'interactive-quiz';
    case 'concept_card':
      return fallback === 'documentary-archive' ? 'story-scenario' : fallback;
    case 'intro_title':
    default:
      return fallback;
  }
}

function objectiveMatchesScene(objective: string, title: string, narration: string): boolean {
  const tokens = (value: string) =>
    new Set(
      (cleanLessonText(value).toLocaleLowerCase('tr-TR').match(/[\p{L}\p{N}]{4,}/gu) || [])
        .filter((word) => !SCENE_MATCH_STOP_WORDS.has(word))
    );
  const objectiveTerms = tokens(objective);
  const sceneTerms = tokens(`${title} ${narration}`);
  if (objectiveTerms.size === 0 || sceneTerms.size === 0) return false;
  let overlap = 0;
  for (const term of objectiveTerms) if (sceneTerms.has(term)) overlap += 1;
  return overlap >= Math.min(2, Math.max(1, Math.ceil(objectiveTerms.size * 0.18)));
}

function matchSpecializedScene<T extends { sceneType: string; narration: string; visualDescription: string }>(
  text: string,
  candidates: T[],
  excludedSceneTypes: ReadonlySet<string> = new Set()
): T | undefined {
  const tokens = (value: string) =>
    new Set(
      (value.toLocaleLowerCase('tr-TR').match(/[\p{L}\p{N}]{3,}/gu) || [])
        .filter((word) => !SCENE_MATCH_STOP_WORDS.has(word))
    );
  const sourceTerms = tokens(text);
  let best: T | undefined;
  let bestScore = 0;
  for (const candidate of candidates) {
    if (excludedSceneTypes.has(candidate.sceneType)) continue;
    const candidateTerms = tokens(`${candidate.sceneType} ${candidate.narration} ${candidate.visualDescription}`);
    let score = 0;
    for (const term of sourceTerms) if (candidateTerms.has(term)) score += 1;
    if (score > bestScore) {
      best = candidate;
      bestScore = score;
    }
  }
  const minimumOverlap = sourceTerms.size >= 5 ? 2 : 1;
  return bestScore >= minimumOverlap ? best : undefined;
}

export async function POST(request: NextRequest) {
  const auth = await requireStudioAdmin();
  if (!auth.ok) return auth.response;

  try {
    const body = (await request.json()) as Omit<Partial<GeneratePlanInput>, 'mode'> & {
      includeQuiz?: boolean;
      maxScenes?: number;
      sourceUrl?: string;
      mode?: NarrativeMode | 'auto';
      narrativePlan?: NarrativePlan;
    };
    if (!body.topic || !body.sourceText || body.sourceText.trim().length < 20) {
      return NextResponse.json(
        { error: 'Konu adı ve en az 20 karakterlik kaynak ders metni zorunludur.' },
        { status: 400 }
      );
    }

    const geminiKey =
      process.env.GEMINI_API_KEY ||
      process.env.GOOGLE_AI_API_KEY ||
      process.env.GEMINI_API_KEY_1;

    const grade = Number(body.grade) || 6;
    const subject = body.subject?.trim() || 'Sosyal Bilgiler';
    const unit = body.unit?.trim() || 'Genel';
    const topic = body.topic.trim();
    const subtopicFocus = body.subtopicFocus?.trim() || undefined;
    const outcomes = Array.isArray(body.outcomes) ? body.outcomes.filter(Boolean) : [];
    const sourceText = body.sourceText.trim();

    // 1. Önce yapılandırılmış AI Anlatım Planını al (yönetici düzenlediyse onu koru, yoksa otomatik analiz et)
    const narrativePlan: NarrativePlan =
      body.narrativePlan && body.narrativePlan.primaryNarrative
        ? body.narrativePlan
        : await analyzeTopicNarrativeWithAI(
            {
              grade,
              subject,
              unit,
              topic,
              subtopicFocus,
              outcomes,
              sourceText,
            },
            geminiKey
          );

    const primaryStyle = getNarrativeStyle(narrativePlan.primaryNarrative);
    const resolvedMode: NarrativeMode =
      body.mode && body.mode !== 'auto' ? body.mode : primaryStyle.legacyMode;

    const input: GeneratePlanInput = {
      title:
        body.title?.trim() ||
        `${subtopicFocus || topic} — Eğitim Videosu`,
      grade,
      subject,
      unit,
      topic,
      subtopicFocus,
      mode: resolvedMode,
      narrativePlan,
      outcomes,
      sourceText,
      targetDurationSec: Number(body.targetDurationSec) || 260,
    };

    const includeQuiz = body.includeQuiz !== false;
    const maxScenes = Math.min(16, Math.max(5, Number(body.maxScenes) || 12));

    // Deterministic validated baseline (uses narrativePlan)
    const baseProject = generateScenePlanLocally(input);
    if (body.sourceUrl?.trim()) baseProject.project.sourceUrl = body.sourceUrl.trim();
    const smartSelection = selectSmartScenesForTopic({
      grade,
      subject,
      unit,
      topic,
      subtopicFocus,
      outcomes,
      sourceText,
    });

    // Match specialized scene configs to source passages by their actual content.
    const specializedCandidates = smartSelection.scenes.filter(
      (candidate) => candidate.sceneType !== 'dynamic-lesson-scene' && candidate.sceneProps && candidate.validationStatus.valid
    );
    if (smartSelection.overallValid && specializedCandidates.length > 0) {
      const assignedCandidateTypes = new Set<string>();
      baseProject.scenes = baseProject.scenes.map((sc) => {
        if (
          sc.visualType === 'intro_title' ||
          sc.visualType === 'summary_recap' ||
          sc.visualType === 'quiz_check'
        ) {
          return sc;
        }
        const matched = matchSpecializedScene(
          sc.narrationText || sc.keyInfo || sc.title,
          specializedCandidates,
          assignedCandidateTypes
        );
        if (matched?.sceneProps) {
          assignedCandidateTypes.add(matched.sceneType);
          return {
            ...sc,
            componentId: matched.sceneType,
            componentConfig: matched.sceneProps,
            subjectDomain: matched.sourceData.subjectDomain,
            pedagogicalRole: matched.sourceData.pedagogicalRole,
          };
        }
        return sc;
      });
    }

    if (geminiKey) {
      try {
        const availableStyleList = listNarrativeStyles()
          .map((s) => `${s.id} (${s.label}: ${s.narrationTone})`)
          .join('\n- ');

        const sequenceGuide = narrativePlan.sceneSequence
          .map(
            (s) =>
              `  ${s.order}. [${s.role}] "${s.title}" -> anlatım: ${s.narrativeStyle}, görsel: ${s.visualType}, teknik: ${s.animationTechnique} (Odak: ${s.focus}; yönetmenlik: ${s.visualDirection || 'sahneye özel görsel aksiyon tasarla'})`
          )
          .join('\n');

        const readySceneEntries = listAllRegisteredScenes().filter(
          (entry) => entry.implementationStatus === 'ready' && !entry.isGenericFallback &&
            (entry.primaryDomain === smartSelection.domain || entry.allowedDomains.includes(smartSelection.domain))
        );
        const componentGuide = readySceneEntries
          .map((entry) => `- ${entry.id}: ${entry.label}. ${entry.description} Anahtar kavramlar: ${entry.topicKeywords.join(', ')}.`)
          .join('\n');

        const prompt = `Sen Ders Takip AI Video Studio'nun kıdemli eğitim teknolojileri uzmanı, MEB öğretim tasarımcısı ve sahne yönetmenisin.

GÖREV:
Bu URL içeriği için dersin konusuna özel bir video senaryosu ve görsel yönetmenlik planı üret. Her sahneye verilen visualDirection ve visualPayload, render motorundaki sahne bileşenlerini ve animasyonları gerçekten yönlendirecek. Genel tavsiye veya süs amaçlı başlık yazma.

ONAYLANMIŞ ANLATIM PLANI (BUNU KESİNLİKLE UYGULA):
- Ana Anlatım Türü: ${narrativePlan.primaryNarrative} (${primaryStyle.label})
- Destekleyici Anlatım Türleri: ${narrativePlan.supportingNarratives.join(', ') || 'Yok'}
- Seçim Gerekçesi: ${narrativePlan.selectionRationale}
- Görsel Dil: ${narrativePlan.visualLanguage}
- Animasyon Teknikleri: ${narrativePlan.animationTechniques.join(', ')}
- Pedagojik Yaklaşım: ${narrativePlan.pedagogicalApproach}
- Önerilen Sahne Sıralaması:
${sequenceGuide}

DESTEKLENEN ANLATIM TÜRLERİ:
- ${availableStyleList}

DOĞRULANMIŞ SAHNE BİLEŞENLERİ (YALNIZCA SAHNEYE UYGUNSA SEÇ; YOKSA null):
${componentGuide || '- Bu konu için özel bileşen eşleşmedi; sahneye uygun visualPayload oluştur.'}


SAHNE GÖRSEL ÇEŞİTLİLİĞİ VE HİKÂYELİ SİNEMATİK ANLATIM:
- Videoyu durağan bir slayt sunumu gibi değil, konunun doğasına uygun küçük bir hikâye, günlük yaşam problemi veya keşif süreci üzerine kur (Matematik: günlük yaşam problemi/keşif; Fen: deney/doğa olayı; Sosyal/Tarih: tarihî canlandırma/coğrafi keşif; Türkçe: hikâye/diyalog/metin keşfi; Bilişim: dijital ortam ve veri yolculuğu; İngilizce: günlük yaşam diyaloğu). Zorlama karakter ekleme; hikâye MEB kazanımının önüne geçmesin.
- 5 aşamalı esnek akışı izle: (A) İlk sahnede 10–20 sn merak uyandıran açılış (problem, ilginç olay veya merak sorusu — "Acaba bunun cevabı ne?"; "Merhaba arkadaşlar / Bugün ... öğreneceğiz" veya uzun tanım listesi YASAK) → (B) Problemi/konuyu görsel olarak keşfetme → (C) Bilginin hareketli nesne/süreç/harita/veri animasyonuyla görselleştirilmesi → (D) Çözüm ve keşif → (E) Kısa soru veya yeni örnekle pekiştirme.
- Her sahne için "Bu sahneyi öğrenci sadece dinlemek yerine görerek nasıl daha iyi anlayabilir?" sorusunu yanıtla; her sahne için uygun visualType seç. Video boyunca aynı dikdörtgen/kart/formül düzenini tekrarlama; aynı bileşen farklı sahnelerde kullanılacaksa görsel bağlamı ve amacı değişsin.
- Harita/coğrafya için animated-map; tarih sırası için timeline-rail; toplum, yaşam biçimi ve kültür için story-scenario; denklem için math-step-board; fiziksel süreç için science-simulation; karşılaştırma için comparison-matrix kullan.
- documentary-archive yalnızca kaynakta gerçekten anlatılan bir belge, kitabe veya eser sahnesinde kullanılmalı. Her ana sahnede konuya özgü visualPayload oluştur; aynı payload türünü art arda tekrarlama.
- Öğrenme amacı o sahnenin narrationText'i ve başlığıyla anlamsal olarak uyuşmalı. Başka bir alt konunun kazanım cümlesini kopyalama.
- Kaynak metinde Markdown başlık ve kalın yazım işaretleri bulunabilir; bunları başlık/metin içeriğine taşımadan sade Türkçe metin döndür.

KESİN KURALLAR:
1. Konuyu tek tip slayt şablonuna sıkıştırma. Önerilen sahne sırasını ve sahne yönetmenlik yönünü uygula. Aynı kadrajı peş peşe kullanma; sahnenin anlattığı olaya göre yakın plan (zoom-in), geniş plan (zoom-out), yatay/dikey takip (pan/tracking), kesit, harita, zaman çizelgesi, deney düzeneği veya hareketli model seç.
   - Bilimsel animasyon / deney sahnelerinde statik bilgi kartı yerine hareketli süreç, düzenek, ışın/vektör veya model sahnesi kurgula ("science_experiment", "science_model").
   - Tarihî belgesel sahnelerinde harita ("historical_map"), kronoloji ("timeline") ve tarihî mekân/olay ("historical_scene") katmanlarını kullan.
   - Karşılaştırmalı sahnelerde "comparison" ve iki kutuplu kıyaslama maddeleri ("A: ... | B: ...") kullan.
   - Matematik sahnelerinde "math_step" ile adım adım çözüm ve kesir/sayı doğrusu somutlaştırması kurgula.
2. Önerilen sahne sırasındaki her içerik sahnesini üret; sahne sayısı ${maxScenes} üst sınırını aşmasın.${input.subtopicFocus ? ` Yalnızca "${input.subtopicFocus}" alt konusuna derinlemesine odaklan.` : ''}
3. İlk sahne giriş sahnesi ("intro_title"), sondan bir önceki sahne özet ("summary_recap") olsun.${includeQuiz ? ' Son sahnede konuyu pekiştiren 1 kısa çoktan seçmeli soru ("quiz_check" + reinforcementQuestion) ekle.' : ''}
4. Kaynak metinde OLMAYAN tarihî veya bilimsel bilgiyi uydurma. Ek geçiş bilgisi gerekirse "sourceVerification.extraExplanation" ve "needsVerification": true işaretle.
5. "narrationText" seçilen "narrativeStyle" seslendirme üslubuna uygun olsun (belgeselde belgesel anlatıcı dili, deneyde gözlemci keşif dili, günlük yaşamda öğrenciye doğrudan hitap eden senaryo dili; sahne başına 4-6 akıcı Türkçe cümle).
6. "onScreenTexts" (en fazla 3 kısa madde, her biri max 65 karakter) ve "highlights" (en fazla 3 kavram) mutlaka "narrationText" içinde geçen kavramlarla uyumlu olsun.
7. "visualType" değerleri: ${[...SUPPORTED_VISUAL_TYPES].join(', ')}.
8. "visualDirection" her sahnenin kadrajını, ana fiziksel/görsel unsurunu ve ses boyunca gerçekleşecek en az 2 ardışık hareketi tarif etsin. Işık, madde, tarih, matematik veya dil konusu kendi görsel davranışıyla anlatılsın; yalnız yazıların belirmesi animasyon sayılmaz.
9. "sceneComponentId" yalnızca yukarıdaki hazır bileşenlerden biri olsun ve sahnenin içeriğine gerçekten uyuyorsa verilsin. "sceneComponentConfig" alanında o bileşenin geçerli yapılandırmasını üret; kind değeri bileşen ID'siyle aynı olmalı. Kaynağa uygun bileşen yoksa ID ve config için null kullan. Yalnızca benzer anahtar kelimeye dayanarak yanlış bileşen seçme.
10. "visualPrompt" sahneye özel, metinsiz (hiçbir yazı/harf/etiket olmayan), seçilen anlatım türüne uygun görseli tarif etsin.
11. "animationType" için "dynamic-lesson-scene" kullan.
12. SAHNE İÇİ ANİMASYON VERİSİ ("visualPayload"): URL'den statik resim çekilmeyeceği için, her ana sahnede seçilen anlatım türüne uygun, somut ve kaynak metinden türetilmiş yapılandırılmış "visualPayload" nesnesini doldur:
   - Matematik ("mathematical-animation"): "mathVisual": { "formula": "...", "fraction": { "numerator": 3, "denominator": 4, "label": "Kesir Modeli" }, "steps": [{ "expr": "...", "note": "..." }] }
   - Hikâye / Senaryo ("storytelling", "daily-life-scenario"): "storyVisual": { "setting": "...", "dialogue": [{ "speaker": "Anlatıcı", "line": "..." }, { "speaker": "Öğrenci", "line": "..." }], "takeaway": "..." }
   - Harita ("map-animation", "geographical-visualization"): "mapVisual": { "regionTitle": "...", "points": [{ "label": "Ankara", "lon": 32.86, "lat": 39.93, "role": "capital" }] }
   - Kronoloji ("timeline-chronology"): "timelineVisual": { "eraLabel": "...", "events": [{ "date": "1919", "title": "...", "detail": "..." }] }
   - Karşılaştırma ("comparative-explanation"): "comparisonVisual": { "leftTitle": "...", "rightTitle": "...", "rows": [{ "label": "...", "left": "...", "right": "..." }] }
   - Tarihî Belgesel ("historical-documentary"): "archiveVisual": { "documentTitle": "...", "dateBadge": "...", "quote": "...", "facts": [{ "label": "...", "value": "..." }] }
   - Kavram Anlatımı ("concept-explanation"): "infographicVisual": { "centerConcept": "...", "pillars": [{ "title": "...", "detail": "..." }] }

ANIMATION VARIETY RULES:
- Choose a visualType that matches each scene action. The system maps it to the corresponding animated composition; vary maps, timelines, story scenes, comparisons, and recaps according to the source.
- Use animated-map for geography, timeline-rail for chronology, story-scenario for society/culture/everyday life, math-step-board for math, science-simulation for physical processes, and comparison-matrix for comparisons.
- Use documentary-archive only when a real document, inscription, or artifact is the subject. Give every main scene its own source-grounded visualPayload; do not repeat archiveVisual cards in consecutive scenes.
- Keep learningObjective aligned with that scene title and narration. Never copy an objective from a different subtopic.
- Remove Markdown markers from lesson source text. Return clean Turkish text only.
DERS BİLGİLERİ:
- Sınıf: ${input.grade}. Sınıf
- Ders: ${input.subject}
- Ünite: ${input.unit}
- Konu: ${input.topic}${input.subtopicFocus ? `\n- Odak Alt Konu: ${input.subtopicFocus}` : ''}
- Kazanımlar: ${input.outcomes.join(' ; ') || 'Belirtilmedi'}

KAYNAK DERS METNİ:
${input.sourceText.slice(0, 11000)}

SADECE geçerli JSON döndür (markdown kod bloğu olmadan):
{
  "scenes": [
    {
      "sceneTitle": "Kısa sahne başlığı (max 52 karakter)",
      "badgeText": "Bölüm etiketi (max 28 karakter)",
      "learningObjective": "Bu sahnenin tek cümlelik öğretim amacı",
      "keyInfo": "Anlatılacak temel bilginin 1-2 cümlelik özeti",
      "narrationText": "Seçilen anlatım üslubuna uygun akıcı öğretmen seslendirme metni (4-6 Türkçe cümle)",
      "narrativeStyle": "scientific-animation",
      "visualType": "science_model",
      "compositionArchetype": "science-simulation",
      "visualDirection": "Ana ışın soldan kadraja girer; normal yüzey noktasında çizilir; yansıyan ışın eşit açıyla sağa doğru uzar ve kamera çarpma noktasına yaklaşır.",
      "sceneComponentId": "LightReflectionScene",
      "sceneComponentConfig": { "kind": "LightReflectionScene", "stageVariant": "angle-laws", "ambientDarkness": 0.85, "incidenceAngleDeg": 40, "rayCount": 1, "surfaceType": "flat-mirror", "showLightSource": true, "showNormalLine": true, "showAngleArcs": true },
      "visualPrompt": "Görsel anlatım tarifi (metinsiz temiz sahne/harita/şema)",
      "onScreenTexts": ["Kısa ekran maddesi 1", "Kısa ekran maddesi 2"],
      "highlights": ["Anahtar Kavram 1", "Anahtar Kavram 2"],
      "focalPoint": "Kameranın odaklanacağı ana görsel unsur",
      "animationType": "dynamic-lesson-scene",
      "previousLink": "Önceki sahneden geçiş bağlantısı",
      "nextLink": "Sonraki sahneye geçiş bağlantısı",
      "sourceVerification": {
        "groundedInSource": true,
        "extraExplanation": "",
        "needsVerification": false,
        "verificationNote": ""
      },
      "reinforcementQuestion": null,
      "visualPayload": null
    }
  ]
}`;

        const res = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(geminiKey)}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [{ parts: [{ text: prompt }] }],
              generationConfig: {
                temperature: 0.25,
                responseMimeType: 'application/json',
              },
            }),
          }
        );

        if (res.ok) {
          const data = await res.json();
          const rawText: string | undefined = data?.candidates?.[0]?.content?.parts?.[0]?.text;
          if (rawText) {
            const parsed = JSON.parse(rawText) as { scenes?: AiRawScene[] };
            if (Array.isArray(parsed.scenes) && parsed.scenes.length >= 2) {
              const rawScenes = parsed.scenes.slice(0, maxScenes);
              const assignedAiCandidateTypes = new Set<string>();
              const aiScenes: SceneDefinition[] = rawScenes.map((item, idx) => {
                const template = baseProject.scenes[Math.min(idx, baseProject.scenes.length - 1)];
                const rawTitle = cleanLessonText(item.sceneTitle || item.title || template.overlays.titleText);
                const cleanTitle = rawTitle.slice(0, 56);
                const narration = cleanLessonText(item.narrationText || item.narration || template.narrationText || '');
                const words = narration.split(/\s+/).filter(Boolean).length;
                const estDur = Math.max(8, Math.min(75, Number((words / 2.15 + 1.4).toFixed(1))));
                const id = `ai_scene_${idx + 1}`;
                const sceneStyleId: NarrativeStyleId =
                  item.narrativeStyle && item.narrativeStyle.trim()
                    ? item.narrativeStyle.trim()
                    : template.narrativeStyle || narrativePlan.primaryNarrative;
                const styleDef = getNarrativeStyle(sceneStyleId);

                const visualType: SceneVisualType =
                  item.visualType && SUPPORTED_VISUAL_TYPES.has(item.visualType as SceneVisualType)
                    ? (item.visualType as SceneVisualType)
                    : inferVisualTypeForScene(styleDef.legacyMode, input.subject, narration, idx, rawScenes.length);

                const isStructuralScene =
                  visualType === 'intro_title' ||
                  visualType === 'summary_recap' ||
                  visualType === 'quiz_check';
                const explicitCandidate = !isStructuralScene
                  ? specializedCandidates.find(
                      (candidate) =>
                        candidate.sceneType === item.sceneComponentId &&
                        !assignedAiCandidateTypes.has(candidate.sceneType)
                    )
                  : undefined;
                const requestedEntry = item.sceneComponentId
                  ? getSceneRegistryEntry(item.sceneComponentId)
                  : undefined;
                const requestedConfig = item.sceneComponentConfig as SceneComponentConfig | undefined;
                const requestedConfigValidation = requestedEntry && requestedConfig
                  ? validateSmartSceneConfig(requestedEntry.id, requestedConfig)
                  : undefined;
                const aiSelectedComponent = requestedEntry?.implementationStatus === 'ready' &&
                  (requestedEntry.primaryDomain === smartSelection.domain || requestedEntry.allowedDomains.includes(smartSelection.domain)) &&
                  requestedConfigValidation?.valid
                  ? {
                      sceneType: requestedEntry.id,
                      sceneProps: requestedConfig,
                      sourceData: {
                        subjectDomain: requestedEntry.primaryDomain,
                        pedagogicalRole: requestedEntry.pedagogicalRoles[0] || 'core_concept',
                      },
                    }
                  : undefined;
                const selectedComponent =
                  aiSelectedComponent || explicitCandidate ||
                  (!isStructuralScene
                    ? matchSpecializedScene(
                        narration,
                        specializedCandidates,
                        assignedAiCandidateTypes
                      )
                    : undefined);
                if (selectedComponent) assignedAiCandidateTypes.add(selectedComponent.sceneType);

                const compositionArchetype = inferCompositionArchetype(
                  visualType,
                  styleDef.layoutArchetype
                );

                const chosenAnim =
                  item.animationType && SUPPORTED_ANIMATION_TYPES.has(item.animationType as never)
                    ? (item.animationType as SceneDefinition['animationType'])
                    : 'dynamic-lesson-scene';

                const onScreenTexts = Array.isArray(item.onScreenTexts)
                  ? item.onScreenTexts
                      .map((t) => cleanLessonText(String(t || '')))
                      .filter(Boolean)
                      .slice(0, 4)
                  : template.onScreenTexts || [];

                const highlights = Array.isArray(item.highlights)
                  ? item.highlights
                      .map((h) => cleanLessonText(String(h || '')))
                      .filter(Boolean)
                      .slice(0, 4)
                  : template.highlights || [];

                const syncCues = buildSyncCuesFromNarration(narration, onScreenTexts, highlights, estDur);

                const rq = item.reinforcementQuestion;
                const validQuiz =
                  rq &&
                  typeof rq.question === 'string' &&
                  rq.question.trim().length > 5 &&
                  Array.isArray(rq.options) &&
                  rq.options.length >= 2 &&
                  typeof rq.correctIndex === 'number' &&
                  rq.correctIndex >= 0 &&
                  rq.correctIndex < rq.options.length &&
                  typeof rq.explanation === 'string' &&
                  rq.explanation.trim().length > 3
                    ? {
                        question: cleanLessonText(rq.question),
                        options: rq.options.map((o) => cleanLessonText(String(o))).slice(0, 4),
                        correctIndex: rq.correctIndex,
                        explanation: cleanLessonText(rq.explanation),
                      }
                    : undefined;

                const sv = item.sourceVerification;
                const extraExplanation = cleanLessonText(sv?.extraExplanation || '') || undefined;
                const needsVerification = Boolean(sv?.needsVerification || extraExplanation);
                const cam = styleDef.cameraProfile;
                const proposedObjective = cleanLessonText(item.learningObjective || '');
                const objectiveTopic = cleanTitle
                  .replace(/^\d+\.\s*/, '')
                  .replace(/\s*[—–-]\s*(özet|pekiştirme sorusu)$/i, '')
                  .trim();
                const learningObjective = objectiveMatchesScene(proposedObjective, cleanTitle, narration)
                  ? proposedObjective
                  : visualType === 'summary_recap'
                    ? `Bu bölümde ${objectiveTopic} ile ilgili temel kavramları ilişkilendirir.`
                    : `${objectiveTopic} konusunu kaynak metindeki bilgilerle açıklar.`;
                const visualPayload = cleanNestedLessonText(item.visualPayload);

                return {
                  ...structuredClone(template),
                  id,
                  bookmarkId: id,
                  title: `${idx + 1}. ${cleanTitle}`,
                  mode: styleDef.legacyMode,
                  narrativeStyle: sceneStyleId,
                  compositionArchetype,
                  animationType: chosenAnim,
                  startTime: 0,
                  duration: estDur,
                  narrationText: narration,
                  learningObjective,
                  keyInfo: cleanLessonText(item.keyInfo || narration.slice(0, 180)),
                  visualType,
                  visualDirection: cleanLessonText(item.visualDirection || template.visualDirection || '').slice(0, 1200),
                  visualPrompt: [cleanLessonText(item.visualPrompt || template.visualPrompt || ''), cleanLessonText(item.visualDirection || '')]
                    .filter(Boolean)
                    .join(' '),
                  componentId: selectedComponent?.sceneType as SceneDefinition['componentId'] | undefined,
                  componentConfig: selectedComponent?.sceneProps,
                  subjectDomain: selectedComponent?.sourceData.subjectDomain || smartSelection.domain,
                  pedagogicalRole: selectedComponent?.sourceData.pedagogicalRole,
                  onScreenTexts,
                  highlights,
                  syncCues,
                  connection: {
                    previousLink: item.previousLink?.trim() || undefined,
                    nextLink: item.nextLink?.trim() || undefined,
                  },
                  sourceVerification: {
                    groundedInSource: sv?.groundedInSource !== false,
                    extraExplanation,
                    needsVerification,
                    verificationNote:
                      sv?.verificationNote?.trim() ||
                      (extraExplanation
                        ? 'Kaynak metin dışında ek açıklama eklendi; öğretmen doğrulaması önerilir.'
                        : undefined),
                  },
                  reinforcementQuestion: validQuiz,
                  visualPayload: visualPayload || undefined,
                  audioCue:
                    visualType === 'quiz_check' ||
                    onScreenTexts.some((text) =>
                      /\b(doğrulandı|doğrulama başarılı|başarıyla doğrulandı)\b/i.test(text)
                    )
                      ? {
                          sfxPreset: 'chime',
                          sfxUrl: '/studio/audio/sfx/chime.wav',
                          sfxAtSec: Number((estDur * 0.62).toFixed(2)),
                          sfxVolume: 0.32,
                        }
                      : { sfxPreset: 'none' },
                  humanReviewRequired: needsVerification || template.humanReviewRequired,
                  humanReviewNote: needsVerification
                    ? sv?.verificationNote?.trim() || 'Kaynak dışı ek açıklama içeriyor; doğrulama gerekli.'
                    : template.humanReviewNote,
                  params: {
                    ...template.params,
                    primaryColor: styleDef.palette.primary,
                    accentSecondary: styleDef.palette.secondary,
                    incidentColor: styleDef.palette.primary,
                    reflectedColor: styleDef.palette.secondary,
                    showComparison: sceneStyleId === 'comparative-explanation',
                  },
                  overlays: {
                    ...template.overlays,
                    titleText: cleanTitle,
                    badgeText: (item.badgeText || `${styleDef.shortLabel} · Bölüm ${idx + 1}`).slice(0, 32),
                    explanationText: (item.keyInfo || narration).slice(0, 210),
                  },
                  camera: {
                    startX: idx % 2 === 0 ? -cam.panX : cam.panX,
                    startY: cam.panY,
                    startZoom: visualType === 'summary_recap' ? Math.max(1.04, cam.endZoom) : cam.startZoom,
                    endX: idx % 2 === 0 ? cam.panX : -cam.panX,
                    endY: -cam.panY,
                    endZoom: visualType === 'summary_recap' ? 1.0 : cam.endZoom,
                    tiltX: 0.4,
                    tiltY: idx % 2 === 0 ? -0.4 : 0.4,
                    easing: cam.easing,
                    focalPoint: item.focalPoint?.trim() || highlights[0] || cleanTitle,
                  },
                  ...pickCinematicTransitionPair(
                    visualType,
                    idx,
                    rawScenes.length,
                    styleDef.defaultTransitionIn,
                    styleDef.defaultTransitionOut
                  ),
                };
              });

              const linkedScenes = recalculateSceneTimeline(aiScenes);

              const aiProject = {
                ...baseProject,
                project: {
                  ...baseProject.project,
                  narrativeMode: resolvedMode,
                  narrativePlan,
                  status: 'draft' as const,
                },
                scenes: linkedScenes,
                audio: {
                  ...baseProject.audio,
                  timingSource: 'estimated' as const,
                  ssmlText: `<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="tr-TR">\n  <voice name="tr-TR-AhmetNeural">\n${linkedScenes
                    .map((s) => `    <bookmark mark="${s.id}"/> ${s.narrationText || s.overlays.explanationText}`)
                    .join('\n')}\n  </voice>\n</speak>`,
                  bookmarks: linkedScenes.map((s) => ({
                    id: s.id,
                    timeSec: s.startTime,
                    sceneId: s.id,
                    label: s.title,
                  })),
                },
              };

              const validated = validateScenePlan(aiProject);
              if (validated.success) {
                return NextResponse.json({
                  engine: 'gemini-2.5-flash',
                  timingSource: 'estimated',
                  narrativePlan,
                  smartSelection: {
                    domain: smartSelection.domain,
                    extractedConcepts: smartSelection.extractedConcepts,
                    visualNeeds: smartSelection.visualNeeds,
                    diagnostics: smartSelection.diagnostics,
                    overallValid: smartSelection.overallValid,
                  },
                  project: validated.data,
                  message: `Gemini 2.5 Flash ile "${primaryStyle.label}" ana anlatımında ${linkedScenes.length} sahnelik plan üretildi.`,
                });
              }
            }
          }
        }
      } catch (aiErr) {
        console.warn('[generate-plan] Gemini fallback to deterministic engine:', aiErr);
      }
    }

    return NextResponse.json({
      engine: 'deterministic-local',
      timingSource: 'estimated',
      narrativePlan,
      smartSelection: {
        domain: smartSelection.domain,
        extractedConcepts: smartSelection.extractedConcepts,
        visualNeeds: smartSelection.visualNeeds,
        diagnostics: smartSelection.diagnostics,
        overallValid: smartSelection.overallValid,
      },
      project: baseProject,
      message: `Yerel analiz ve planlayıcı ile "${primaryStyle.label}" ana anlatımında ${baseProject.scenes.length} sahnelik plan oluşturuldu.`,
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Sahne planı oluşturulamadı.' },
      { status: 500 }
    );
  }
}
