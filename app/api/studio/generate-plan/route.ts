import { NextRequest, NextResponse } from 'next/server';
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
import { SceneDefinition, SceneVisualType } from '@/app/studio/types/scenePlan';

interface AiRawScene {
  sceneTitle?: string;
  title?: string;
  badgeText?: string;
  learningObjective?: string;
  keyInfo?: string;
  narrationText?: string;
  narration?: string;
  visualType?: string;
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
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as Partial<GeneratePlanInput> & {
      includeQuiz?: boolean;
      maxScenes?: number;
    };
    if (!body.topic || !body.sourceText || body.sourceText.trim().length < 20) {
      return NextResponse.json(
        { error: 'Konu adı ve en az 20 karakterlik kaynak ders metni zorunludur.' },
        { status: 400 }
      );
    }

    const input: GeneratePlanInput = {
      title:
        body.title?.trim() ||
        `${body.subtopicFocus?.trim() || body.topic.trim()} — Eğitim Videosu`,
      grade: Number(body.grade) || 6,
      subject: body.subject?.trim() || 'Sosyal Bilgiler',
      unit: body.unit?.trim() || 'Genel',
      topic: body.topic.trim(),
      subtopicFocus: body.subtopicFocus?.trim() || undefined,
      mode: body.mode || 'historical-doc',
      outcomes: Array.isArray(body.outcomes) ? body.outcomes.filter(Boolean) : [],
      sourceText: body.sourceText.trim(),
      targetDurationSec: Number(body.targetDurationSec) || 260,
    };

    const includeQuiz = body.includeQuiz !== false;
    const maxScenes = Math.min(16, Math.max(5, Number(body.maxScenes) || 12));

    // Deterministic validated baseline (also serves as safe fallback)
    const baseProject = generateScenePlanLocally(input);

    const geminiKey =
      process.env.GEMINI_API_KEY ||
      process.env.GOOGLE_AI_API_KEY ||
      process.env.GEMINI_API_KEY_1;

    if (geminiKey) {
      try {
        const prompt = `Sen Ders Takip AI Video Studio'nun kıdemli eğitim teknolojileri uzmanı, MEB öğretim tasarımcısı ve sahne yönetmenisin.

GÖREV:
Aşağıdaki kaynak ders metnini analiz et ve MEB / Türkiye Yüzyılı Maarif Modeli'ne %100 uygun, anlamlı anlatım sahnelerine bölünmüş bir video ders planı üret.

KESİN KURALLAR:
1. Sabit sahne sayısı kullanma ve ÖNEMLİ DETAYLARI ATLAMA. İçeriğin alt konularına ve öğretim ihtiyacına göre en az 5, en fazla ${maxScenes} sahne üret (hedef toplam ders süresi 3.5 – 6 dakika).${input.subtopicFocus ? ` Yalnızca "${input.subtopicFocus}" alt konusuna derinlemesine odaklan.` : ''} Her sahne tek ve net bir öğretim amacına hizmet etsin.
2. İlk sahne konuya uygun giriş sahnesi ("intro_title"), sondan bir önceki sahne öğrenilenlerin özeti ("summary_recap") olsun.${includeQuiz ? ' Son sahnede konuyu pekiştiren 1 kısa çoktan seçmeli soru ("quiz_check" + reinforcementQuestion) ekle.' : ''}
3. Kaynak metinde OLMAYAN tarihî veya bilimsel bilgiyi gerçekmiş gibi uydurma. Eğer pedagojik geçiş veya açıklama için kaynak dışı ek bilgi gerekiyorsa bunu mutlaka "sourceVerification.extraExplanation" alanına yaz ve "needsVerification": true işaretle.
4. "narrationText" yüzeysel 1-2 cümlelik özet veya ders kitabının mekanik okunması OLMASIN; ${input.grade}. sınıf öğrencisine sınıfta ders anlatan sıcak, akıcı, somut örnekler veren bir öğretmen diliyle (sahne başına 4-6 net Türkçe cümle) yazılsın. Formül/semboller doğal Türkçe ile açıklansın.
5. "onScreenTexts" (en fazla 3 kısa madde, her biri max 65 karakter) ve "highlights" (en fazla 3 kavram) mutlaka "narrationText" içinde geçen kavramlarla uyumlu olsun ki seslendirme ile ekranda senkron vurgulanabilsin.
6. "visualType" dersin ve bilginin niteliğine göre seçilsin: ${[...SUPPORTED_VISUAL_TYPES].join(', ')}. Tarihî haritalarda gerçek coğrafi konumlar kullanılsın.
7. "visualPrompt" sahneye özel, metinsiz (içinde hiçbir yazı/harf/etiket olmayan), yüksek kaliteli pedagojik illüstrasyon veya sahne görselini İngilizce+Türkçe net biçimde tarif etsin; Türkçe metinler HTML/SVG katmanıyla gösterilecektir.
8. "animationType" olarak yeni dinamik sahne sistemi için "dynamic-lesson-scene" seç.

DERS BİLGİLERİ:
- Sınıf: ${input.grade}. Sınıf
- Ders: ${input.subject}
- Ünite: ${input.unit}
- Konu: ${input.topic}${input.subtopicFocus ? `\n- Odak Alt Konu: ${input.subtopicFocus}` : ''}
- Anlatım Modu: ${input.mode}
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
      "narrationText": "Doğal öğretmen seslendirme metni (2-4 akıcı Türkçe cümle)",
      "visualType": "historical_map",
      "visualPrompt": "Görsel anlatım tarifi (metinsiz temiz sahne/harita/şema)",
      "onScreenTexts": ["Kısa ekran maddesi 1", "Kısa ekran maddesi 2"],
      "highlights": ["Anahtar Kavram 1", "Anahtar Kavram 2"],
      "focalPoint": "Kameranın odaklanacağı ana görsel unsur",
      "animationType": "dynamic-lesson-scene",
      "previousLink": "Önceki sahneden geçiş bağlantısı (ilk sahnede boş olabilir)",
      "nextLink": "Sonraki sahneye geçiş bağlantısı (son sahnede boş olabilir)",
      "sourceVerification": {
        "groundedInSource": true,
        "extraExplanation": "",
        "needsVerification": false,
        "verificationNote": ""
      },
      "reinforcementQuestion": {
        "question": "Sadece quiz_check sahnesinde doldur, diğer sahnelerde null bırak",
        "options": ["A seçeneği", "B seçeneği", "C seçeneği", "D seçeneği"],
        "correctIndex": 0,
        "explanation": "Doğru cevabın kısa öğretici açıklaması"
      }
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
              const aiScenes: SceneDefinition[] = rawScenes.map((item, idx) => {
                const template = baseProject.scenes[Math.min(idx, baseProject.scenes.length - 1)];
                const rawTitle = (item.sceneTitle || item.title || template.overlays.titleText).trim();
                const cleanTitle = rawTitle.slice(0, 56);
                const narration = (item.narrationText || item.narration || template.narrationText || '').trim();
                const words = narration.split(/\s+/).filter(Boolean).length;
                const estDur = Math.max(8, Math.min(75, Number((words / 2.15 + 1.4).toFixed(1))));
                const id = `ai_scene_${idx + 1}`;

                const visualType: SceneVisualType =
                  item.visualType && SUPPORTED_VISUAL_TYPES.has(item.visualType as SceneVisualType)
                    ? (item.visualType as SceneVisualType)
                    : inferVisualTypeForScene(input.mode, input.subject, narration, idx, rawScenes.length);

                const chosenAnim =
                  item.animationType && SUPPORTED_ANIMATION_TYPES.has(item.animationType as never)
                    ? (item.animationType as SceneDefinition['animationType'])
                    : 'dynamic-lesson-scene';

                const onScreenTexts = Array.isArray(item.onScreenTexts)
                  ? item.onScreenTexts
                      .map((t) => String(t || '').trim())
                      .filter(Boolean)
                      .slice(0, 4)
                  : template.onScreenTexts || [];

                const highlights = Array.isArray(item.highlights)
                  ? item.highlights
                      .map((h) => String(h || '').trim())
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
                        question: rq.question.trim(),
                        options: rq.options.map((o) => String(o).trim()).slice(0, 4),
                        correctIndex: rq.correctIndex,
                        explanation: rq.explanation.trim(),
                      }
                    : undefined;

                const sv = item.sourceVerification;
                const extraExplanation = sv?.extraExplanation?.trim() || undefined;
                const needsVerification = Boolean(sv?.needsVerification || extraExplanation);

                return {
                  ...structuredClone(template),
                  id,
                  bookmarkId: id,
                  title: `${idx + 1}. ${cleanTitle}`,
                  animationType: chosenAnim,
                  startTime: 0,
                  duration: estDur,
                  narrationText: narration,
                  learningObjective:
                    item.learningObjective?.trim() ||
                    template.learningObjective ||
                    `${cleanTitle} konusunu kavramak.`,
                  keyInfo: item.keyInfo?.trim() || narration.slice(0, 180),
                  visualType,
                  visualPrompt: item.visualPrompt?.trim() || template.visualPrompt,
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
                  audioCue:
                    visualType === 'quiz_check'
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
                  overlays: {
                    ...template.overlays,
                    titleText: cleanTitle,
                    badgeText: (item.badgeText || `${input.grade}. Sınıf · Bölüm ${idx + 1}`).slice(0, 32),
                    explanationText: (item.keyInfo || narration).slice(0, 210),
                  },
                  camera: {
                    ...(template.camera || {
                      startX: 0,
                      startY: 0,
                      startZoom: 1,
                      endX: 0,
                      endY: 0,
                      endZoom: 1.06,
                      easing: 'cinematic-drift' as const,
                    }),
                    focalPoint: item.focalPoint?.trim() || highlights[0] || cleanTitle,
                  },
                };
              });

              const linkedScenes = recalculateSceneTimeline(aiScenes);

              const aiProject = {
                ...baseProject,
                project: {
                  ...baseProject.project,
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
                  project: validated.data,
                  message: `Gemini 2.5 Flash ile ${linkedScenes.length} sahnelik MEB uyumlu plan üretildi. Kesin senkron için sahne seslendirmelerini oluşturun.`,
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
      project: baseProject,
      message: `Yerel sahne planlayıcı ile ${baseProject.scenes.length} sahnelik plan oluşturuldu. Kesin zamanlama için sahne bazlı TTS çalıştırın.`,
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Sahne planı oluşturulamadı.' },
      { status: 500 }
    );
  }
}
