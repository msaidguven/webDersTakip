import {
  getNarrativeStyle,
  hasNarrativeStyle,
  listNarrativeStyles,
  NarrativePlan,
  NarrativePlanSceneOutline,
  NarrativeStyleId,
} from '../types/narrativeLibrary';
import { SceneVisualType } from '../types/scenePlan';
import { splitTurkishSentences } from './sceneGenerator';

export interface NarrativeAnalyzeInput {
  grade: number;
  subject: string;
  unit: string;
  topic: string;
  subtopicFocus?: string;
  outcomes: string[];
  sourceText: string;
  preferredPrimaryNarrative?: NarrativeStyleId;
}

function pickVisualTypeForStyle(
  styleId: NarrativeStyleId,
  role: NarrativePlanSceneOutline['role']
): SceneVisualType {
  if (role === 'intro') return 'intro_title';
  if (role === 'summary') return 'summary_recap';
  if (role === 'quiz') return 'quiz_check';
  const style = getNarrativeStyle(styleId);
  return style.preferredVisualTypes[0] || 'concept_card';
}

const SUPPORTED_PLAN_VISUAL_TYPES = new Set<SceneVisualType>([
  'intro_title', 'historical_map', 'historical_scene', 'timeline', 'geography_map',
  'science_experiment', 'science_model', 'math_step', 'turkish_analysis',
  'concept_card', 'comparison', 'summary_recap', 'quiz_check',
]);

const CAMERA_SHOT_PROGRESSION = [
  'Geniş plandan ana nesneye yavaş zoom-in ile odaklan',
  'Yatay pan ile parçalar arasındaki neden-sonuç ilişkisini takip et',
  'Yakın plan (detail zoom) ile kritik değişim anını görünür kıl',
  'Hafif zoom-out ile büyük resmi ve kavramsal bütünü ortaya çıkar',
] as const;

function fallbackVisualDirection(title: string, focus: string, technique: string, shotIndex = 0): string {
  const shot = CAMERA_SHOT_PROGRESSION[shotIndex % CAMERA_SHOT_PROGRESSION.length];
  return `${title}: ${shot}. Kadrajın ana odağında ${focus}; ${technique} hareketiyle kavram fiziksel olarak dönüşür. Ekran yazısını tek kısa vurgu ile sınırla.`.slice(0, 500);
}

function buildSceneSequence(
  input: NarrativeAnalyzeInput,
  primary: NarrativeStyleId,
  supporting: NarrativeStyleId[]
): NarrativePlanSceneOutline[] {
  const focusTopic = input.subtopicFocus?.trim() || input.topic.trim();
  const paragraphs = input.sourceText
    .split(/\r?\n\s*\r?\n+/)
    .map((p) => p.trim())
    .filter((p) => p.length > 20);

  const sentences = splitTurkishSentences(input.sourceText);
  const rawSegments =
    paragraphs.length >= 2 && paragraphs.length <= 8
      ? paragraphs
      : sentences.length >= 4
        ? Array.from({ length: Math.min(6, Math.max(3, Math.ceil(sentences.length / 2.5))) }, (_, i) => {
            const size = Math.ceil(sentences.length / Math.min(6, Math.max(3, Math.ceil(sentences.length / 2.5))));
            return sentences.slice(i * size, (i + 1) * size).join(' ');
          }).filter(Boolean)
        : [input.sourceText];

  const primaryDef = getNarrativeStyle(primary);
  const sequence: NarrativePlanSceneOutline[] = [
    {
      order: 1,
      title: `${focusTopic} — Merak Kancası`,
      role: 'intro',
      narrativeStyle: primary,
      visualType: 'intro_title',
      animationTechnique: primaryDef.animationTechniques[0] || 'Merak uyandıran sahne açılımı (scene-reveal)',
      focus: `${focusTopic} konusunu günlük yaşamdan somut bir problem veya ilginç bir soruyla açma`,
      visualDirection: fallbackVisualDirection(
        `${focusTopic} Açılış`,
        `${focusTopic} ile ilgili merak uyandıran somut olay veya problem anı ("Acaba cevabı ne?" hissi)`,
        primaryDef.animationTechniques[0] || 'sahne açılımı ve odak yaklaşması',
        0
      ),
    },
  ];

  rawSegments.slice(0, 6).forEach((seg, idx) => {
    const useSupporting =
      supporting.length > 0 && (idx % 2 === 1 || idx === rawSegments.length - 1);
    const chosenStyle = useSupporting
      ? supporting[idx % supporting.length]
      : primary;
    const styleDef = getNarrativeStyle(chosenStyle);
    const role: NarrativePlanSceneOutline['role'] = useSupporting
      ? chosenStyle === 'daily-life-scenario' || chosenStyle === 'experiment-demonstration'
        ? 'application'
        : 'supporting'
      : 'core';

    const snippetTitle =
      seg.split(/[,.:;!?]/)[0].trim().slice(0, 44) || `${focusTopic} · Bölüm ${idx + 1}`;

    sequence.push({
      order: sequence.length + 1,
      title: snippetTitle,
      role,
      narrativeStyle: chosenStyle,
      visualType: pickVisualTypeForStyle(chosenStyle, role),
      animationTechnique: styleDef.animationTechniques[idx % styleDef.animationTechniques.length] || styleDef.animationTechniques[0],
      focus: seg.slice(0, 110),
      visualDirection: fallbackVisualDirection(
        snippetTitle,
        seg.slice(0, 100),
        styleDef.animationTechniques[idx % styleDef.animationTechniques.length] || 'kademeli görsel dönüşüm',
        idx + 1
      ),
    });
  });

  sequence.push({
    order: sequence.length + 1,
    title: `${focusTopic} — Çözüm ve Keşif Özeti`,
    role: 'summary',
    narrativeStyle: primary,
    visualType: 'summary_recap',
    animationTechnique: 'Zoom-out ile parçaların bütünde birleşmesi',
    focus: 'Açılış sorusunun cevabını ve anahtar kavramların bağını görsel olarak birleştirme',
    visualDirection: fallbackVisualDirection(
      `${focusTopic} Çözüm Özeti`,
      'öğrenilen kavramlar ve açılış sorusunun net görsel yanıtı',
      'parçaların tek bir görsel modelde birleşmesi',
      3
    ),
  });

  sequence.push({
    order: sequence.length + 1,
    title: `${focusTopic} — Pekiştirme Sorusu`,
    role: 'quiz',
    narrativeStyle: 'interactive-problem-solving',
    visualType: 'quiz_check',
    animationTechnique: 'Etkileşimli soru, düşünme duraklaması ve görsel çözüm',
    focus: 'Öğrenme kazanımını yeni bir örnek veya kısa soruyla pekiştirme',
    visualDirection: fallbackVisualDirection(
      `${focusTopic} Pekiştirme`,
      'tek soru ve gerekli görsel ipucu',
      'seçeneklerin sırayla açılıp düşünme süresi sonrası çözümün görünmesi',
      2
    ),
  });

  return sequence;
}

export function analyzeTopicNarrativeLocally(input: NarrativeAnalyzeInput): NarrativePlan {
  const combined = `${input.subject} ${input.unit} ${input.topic} ${input.subtopicFocus || ''} ${input.sourceText}`.toLowerCase();
  const focusTopic = input.subtopicFocus?.trim() || input.topic.trim();

  let primary: NarrativeStyleId = 'concept-explanation';
  let supporting: NarrativeStyleId[] = ['daily-life-scenario'];
  let rationale = '';
  let pedagogicalApproach = '';

  const hasAny = (words: string[]) =>
    words.some((w) => new RegExp(`(?:^|[^a-zçğıöşü])${w}`, 'i').test(combined));

  if (hasAny(['kurtuluş savaşı', 'milli mücadele', 'cephe', 'sakarya', 'dumlupınar', 'atatürk', 'lozan', 'mudanya', 'kongre'])) {
    primary = 'historical-documentary';
    supporting = ['map-animation', 'timeline-chronology', 'historical-reenactment'];
    rationale =
      'Kurtuluş Savaşı gibi çok cepheli ve kronolojik kırılma noktaları içeren tarih konularında tarihî belgesel ana omurgayı kurar; harita animasyonu cepheleri ve mekânsal ilerleyişi, zaman çizelgesi ise olayların neden-sonuç sırasını görünür kılar.';
    pedagogicalApproach =
      `${input.grade}. sınıf öğrencisinde kronolojik düşünme ve mekânsal algıyı birlikte çalıştıran, belgesel üsluplu ve görsel harita destekli çoklu ortam öğrenimi.`;
  } else if (hasAny(['ilk türk', 'türkistan', 'hun', 'göktürk', 'uygur', 'orhun', 'ötüken', 'medeniyet', 'devlet', 'tarih'])) {
    primary = 'historical-documentary';
    supporting = ['map-animation', 'timeline-chronology'];
    rationale =
      'Tarihî devletler ve medeniyetler yalnızca düz metinle değil, kuruldukları coğrafyayı gösteren harita animasyonu ve devletlerin ardışık sırasını netleştiren zaman çizelgesiyle somutlaşır.';
    pedagogicalApproach =
      `${input.grade}. sınıf düzeyinde tarihî empati, harita okuryazarlığı ve kronolojik sıralama becerilerini eşzamanlı geliştiren belgesel yaklaşım.`;
  } else if (hasAny(['hücre', 'mitoz', 'mayoz', 'bölünme', 'organel', 'çekirdek', 'kromozom', 'dna', 'organ', 'dolaşım', 'solunum'])) {
    primary = '3d-system-animation';
    supporting = ['scientific-animation', 'comparative-explanation'];
    rationale =
      'Mikroskobik veya çok katmanlı biyolojik süreçlerde 3B sistem animasyonu yapısal derinliği, bilimsel animasyon evreler arası hareketi, karşılaştırmalı anlatım ise benzer süreçlerin (ör. mitoz-mayoz) farklarını netleştirir.';
    pedagogicalApproach =
      'Görünmeyen mikro süreçleri katmanlı görsellerle somutlaştıran, aşama aşama bilişsel yükü bölen bilimsel keşif yaklaşımı.';
  } else if (hasAny(['iklim', 'hava olayı', 'hava durumu', 'klimatoloji', 'meteoroloji', 'yağış', 'rüzgar', 'coğrafya', 'yükselti', 'akarsu'])) {
    primary = 'geographical-visualization';
    supporting = ['comparative-explanation', 'scientific-animation'];
    rationale =
      'İklim ve hava olayları atmosfer katmanları, hava akımları ve bölgesel harita görselleştirmeleri gerektirir; karşılaştırmalı anlatım iklim-hava durumu ayrımını, bilimsel animasyon ise basınç ve yağış mekanizmasını açıklar.';
    pedagogicalApproach =
      'Günlük hava gözlemlerinden atmosferik neden-sonuç ilişkilerine ve bölgesel harita analizine uzanan coğrafi sorgulama yaklaşımı.';
  } else if (hasAny(['ışık', 'yansıma', 'kırılma', 'ayna', 'mercek', 'deney', 'elektrik', 'kuvvet', 'enerji', 'ses', 'dalga'])) {
    primary = 'scientific-animation';
    supporting = ['experiment-demonstration', 'comparative-explanation'];
    rationale =
      'Fiziksel yasalar ve optik olaylar (gelme/yansıma açısı, normal çizgisi, düzgün/dağınık yansıma) hareketli ışın ve vektör animasyonlarıyla gösterilmelidir; deney gösterimi gözlemi pekiştirir, karşılaştırma ise yüzey farklarını ortaya koyar.';
    pedagogicalApproach =
      'Gözlem → Hipotez → Hareketli Vektör Simülasyonu → Günlük Hayata Transfer adımlarını izleyen sorgulayıcı fen öğretimi.';
  } else if (hasAny(['kesir', 'pay', 'payda', 'sayı doğrusu', 'denklem', 'oran', 'orantı', 'açı', 'üçgen', 'geometri', 'alan', 'çevre', 'matematik'])) {
    primary = 'mathematical-animation';
    supporting = ['daily-life-scenario', 'interactive-problem-solving'];
    rationale =
      'Matematiksel kavramlar (özellikle kesirler ve işlemler) görsel parça-bütün modelleri ve adım adım açılan sayı doğrusu animasyonlarıyla kavranır; günlük yaşam senaryosu somut bağlam sağlar, etkileşimli problem çözümü uygulamayı pekiştirir.';
    pedagogicalApproach =
      'Somut günlük örnekten görsel modele, görsel modelden sembolik işleme (CPA: Somut-Görsel-Soyut) ilerleyen yapılandırılmış matematik öğretimi.';
  } else if (hasAny(['lisans', 'telif', 'açık kaynak', 'freeware', 'shareware', 'siber', 'bilişim', 'yazılım', 'etik'])) {
    primary = 'concept-explanation';
    supporting = ['daily-life-scenario', 'comparative-explanation'];
    rationale =
      'Lisans türleri ve bilişim etiği gibi soyut/hukuki kavramlar önce net kavram anlatımıyla tanımlanmalı, ardından öğrencinin gerçek cihaz/uygulama deneyimine dayalı günlük yaşam senaryoları ve yan yana karşılaştırma matrisiyle ayırt edilmelidir.';
    pedagogicalApproach =
      `${input.grade}. sınıf dijital vatandaşlık bilincini örnek olaylar ve karşılaştırmalı karar tablolarıyla geliştiren uygulamalı kavram öğretimi.`;
  } else if (hasAny(['türkçe', 'paragraf', 'cümle', 'fiil', 'özne', 'yüklem', 'şiir', 'hikaye', 'öykü', 'masal', 'edebiyat'])) {
    primary = 'storytelling';
    supporting = ['concept-explanation', 'daily-life-scenario'];
    rationale =
      'Dil ve anlatım konularında hikâyeleştirilmiş akış öğrencinin metinle bağ kurmasını sağlar; kavram anlatımı dil bilgisini netleştirir, günlük yaşam senaryosu ise doğru kullanımı pekiştirir.';
    pedagogicalApproach =
      'Metin içi bağlamdan kural çıkarımına ve günlük iletişim örneklerine uzanan etkileşimli dil öğretimi.';
  } else {
    primary = 'concept-explanation';
    supporting = ['storytelling', 'comparative-explanation'];
    rationale =
      `${focusTopic} konusu temel kavramların net tanımlanmasını, hikâyeleştirilmiş örneklerle somutlaştırılmasını ve benzer kavramlarla karşılaştırılmasını gerektirir.`;
    pedagogicalApproach =
      `${input.grade}. sınıf dikkat süresine uygun, adım adım ilerleyen ve çoklu temsil kullanan pedagojik anlatım.`;
  }

  if (input.preferredPrimaryNarrative && hasNarrativeStyle(input.preferredPrimaryNarrative)) {
    primary = input.preferredPrimaryNarrative;
  }

  const primaryDef = getNarrativeStyle(primary);
  const supportingDefs = supporting.map((id) => getNarrativeStyle(id));
  const sceneSequence = buildSceneSequence(input, primary, supporting);

  const combinedTechniques = Array.from(
    new Set([
      ...primaryDef.animationTechniques,
      ...supportingDefs.flatMap((d) => d.animationTechniques.slice(0, 1)),
    ])
  );

  return {
    topicName: focusTopic,
    subject: input.subject,
    grade: input.grade,
    learningOutcome:
      input.outcomes[0] ||
      `${input.grade}. sınıf ${input.subject} dersi kapsamında ${focusTopic} konusunu kavrar ve uygular.`,
    primaryNarrative: primary,
    supportingNarratives: supporting,
    selectionRationale: rationale,
    visualLanguage: `${primaryDef.visualLanguage} Destekleyici katman: ${supportingDefs.map((d) => d.shortLabel).join(' + ')}.`,
    animationTechniques: combinedTechniques,
    pedagogicalApproach,
    estimatedSceneCount: sceneSequence.length,
    sceneSequence,
    generatedBy: 'deterministic-analyzer',
  };
}

export async function analyzeTopicNarrativeWithAI(
  input: NarrativeAnalyzeInput,
  geminiKey?: string
): Promise<NarrativePlan> {
  const localFallback = analyzeTopicNarrativeLocally(input);
  if (!geminiKey) {
    return localFallback;
  }

  const stylesCatalog = listNarrativeStyles()
    .map(
      (s) =>
        `- "${s.id}" (${s.label}): ${s.description} | Kullanım: ${s.whenToUse} | Teknikler: ${s.animationTechniques.join(', ')}`
    )
    .join('\n');

  const prompt = `Sen Ders Takip AI Video Studio'nun kıdemli eğitim bilimleri uzmanı, görsel anlatım yönetmeni ve öğretim tasarımcısısın.

GÖREV:
Aşağıdaki ders konusunu ve kaynak metni pedagojik + görsel açıdan analiz et. Sahne üretimine geçmeden önce konuya EN UYGUN ana anlatım türünü ve onu güçlendirecek destekleyici anlatım türlerini seç; yapılandırılmış bir anlatım planı üret.

KESİN İLKELER (HİKÂYELİ, HAREKETLİ VE SİNEMATİK ANLATIM STANDARDI):
1. Videoyu durağan bir PowerPoint sunumu gibi değil, konunun doğasına uygun küçük bir hikâye, somut problem veya keşif süreci olarak kurgula (Matematik: günlük yaşam problemi ve keşif; Fen: deney/doğa olayı; Sosyal/Tarih: tarihî canlandırma/coğrafi keşif; Türkçe: hikâye/diyalog/metin keşfi; Bilişim: dijital ortam ve veri yolculuğu; İngilizce: günlük yaşam diyaloğu). Zorlama karakter ekleme; hikâye asla MEB kazanımının önüne geçmesin.
2. 5 aşamalı esnek akışı gözet: (A) İlk 10–20 sn merak uyandıran açılış ("Acaba bunun cevabı ne?" hissi; uzun tanım veya "Merhaba arkadaşlar" yok) → (B) Problemi/konuyu görsel keşfetme → (C) Bilginin hareketli nesne/süreç animasyonuyla görselleştirilmesi → (D) Çözüm ve keşif → (E) Kısa soru veya yeni örnekle pekiştirme.
3. Tek anlatım türüne zorlama! Bir konu birden fazla anlatım biçimi gerektirebilir (ör. Kurtuluş Savaşı = Ana: historical-documentary, Destekleyici: map-animation + timeline-chronology; Lisans Türleri = Ana: concept-explanation, Destekleyici: daily-life-scenario + comparative-explanation; Işığın Yansıması = Ana: scientific-animation, Destekleyici: experiment-demonstration).
4. Her sahne için "Bu sahneyi öğrenci sadece dinlemek yerine görerek nasıl daha iyi anlayabilir?" sorusunu yanıtla. visualDirection alanında kadrajı, kamera hareketini (zoom-in, zoom-out, pan, tracking, parallax, scene-reveal), ana nesneyi ve en az iki ardışık fiziksel hareket anını somut biçimde tarif et. "kart göster", "metin belirir" gibi tek başına yeterli olmayan tarifler yazma ve arka arkaya aynı kadrajı/düzeni tekrarlama.
5. Sadece aşağıdaki kütüphane ID'lerini kullan (veya gerekirse açıkça yeni bir kebab-case ID önerebilirsin ama öncelik kütüphanededir):

ANLATIM TÜRLERİ KÜTÜPHANESİ:
${stylesCatalog}

DERS BİLGİLERİ:
- Sınıf: ${input.grade}. Sınıf
- Ders: ${input.subject}
- Ünite: ${input.unit}
- Konu: ${input.topic}${input.subtopicFocus ? `\n- Odak Alt Konu: ${input.subtopicFocus}` : ''}
- Kazanımlar: ${input.outcomes.join(' ; ') || 'Belirtilmedi'}

KAYNAK METİN ÖZETİ:
${input.sourceText.slice(0, 6000)}

SADECE geçerli JSON döndür:
{
  "topicName": "Konu adı",
  "subject": "${input.subject}",
  "grade": ${input.grade},
  "learningOutcome": "Tek net öğretim kazanımı cümlesi",
  "primaryNarrative": "kütüphaneden-ana-anlatim-id",
  "supportingNarratives": ["destekleyici-id-1", "destekleyici-id-2"],
  "selectionRationale": "Neden bu ana ve destekleyici anlatım türlerinin seçildiğinin pedagojik + görsel gerekçesi (2-3 cümle)",
  "visualLanguage": "Bu videoda kullanılacak görsel dil, renk atmosferi ve kompozisyon yaklaşımı",
  "animationTechniques": ["Teknik 1", "Teknik 2", "Teknik 3"],
  "pedagogicalApproach": "Öğrenci yaş düzeyine uygun pedagojik strateji ve seslendirme üslubu",
  "estimatedSceneCount": 7,
  "sceneSequence": [
    {
      "order": 1,
      "title": "Sahne başlığı",
      "role": "intro",
      "narrativeStyle": "kütüphaneden-id",
      "visualType": "intro_title",
      "animationTechnique": "Kullanılacak animasyon tekniği",
      "focus": "Bu sahnede ne anlatılacağı",
      "visualDirection": "Kadraj, ana görsel ve zaman içinde gerçekleşecek en az iki hareket anı"
    }
  ]
}
Not: role değerleri yalnızca "intro" | "core" | "supporting" | "application" | "summary" | "quiz" olabilir.
visualType değerleri yalnızca "intro_title" | "historical_map" | "historical_scene" | "timeline" | "geography_map" | "science_experiment" | "science_model" | "math_step" | "turkish_analysis" | "concept_card" | "comparison" | "summary_recap" | "quiz_check" olabilir.`;

  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(geminiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            temperature: 0.2,
            responseMimeType: 'application/json',
          },
        }),
      }
    );

    if (!res.ok) return localFallback;
    const data = await res.json();
    const rawText: string | undefined = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!rawText) return localFallback;

    const parsed = JSON.parse(rawText) as Partial<NarrativePlan>;
    if (!parsed.primaryNarrative || !parsed.selectionRationale) {
      return localFallback;
    }

    const validPrimary = hasNarrativeStyle(parsed.primaryNarrative)
      ? parsed.primaryNarrative
      : localFallback.primaryNarrative;

    const validSupporting = Array.isArray(parsed.supportingNarratives)
      ? parsed.supportingNarratives.filter((id) => typeof id === 'string' && id.trim().length > 0 && id !== validPrimary)
      : localFallback.supportingNarratives;

    const validSequence: NarrativePlanSceneOutline[] =
      Array.isArray(parsed.sceneSequence) && parsed.sceneSequence.length >= 3
        ? parsed.sceneSequence.map((s, idx) => ({
            order: Number(s.order) || idx + 1,
            title: String(s.title || `Sahne ${idx + 1}`).slice(0, 64),
            role: (['intro', 'core', 'supporting', 'application', 'summary', 'quiz'].includes(String(s.role))
              ? s.role
              : idx === 0
                ? 'intro'
                : 'core') as NarrativePlanSceneOutline['role'],
            narrativeStyle:
              typeof s.narrativeStyle === 'string' && s.narrativeStyle.trim()
                ? s.narrativeStyle
                : validPrimary,
            visualType:
              typeof s.visualType === 'string' && SUPPORTED_PLAN_VISUAL_TYPES.has(s.visualType as SceneVisualType)
                ? s.visualType as SceneVisualType
                : pickVisualTypeForStyle(
                    typeof s.narrativeStyle === 'string' ? s.narrativeStyle : validPrimary,
                    (s.role as NarrativePlanSceneOutline['role']) || 'core'
                  ),
            animationTechnique: String(
              s.animationTechnique || getNarrativeStyle(validPrimary).animationTechniques[0]
            ),
            focus: String(s.focus || s.title || ''),
            visualDirection:
              typeof s.visualDirection === 'string' && s.visualDirection.trim()
                ? s.visualDirection.trim().slice(0, 1200)
                : localFallback.sceneSequence[idx]?.visualDirection || fallbackVisualDirection(
                    String(s.title || `Sahne ${idx + 1}`),
                    String(s.focus || s.title || ''),
                    String(s.animationTechnique || 'kademeli görsel hareket')
                  ),
          }))
        : localFallback.sceneSequence;

    return {
      topicName: parsed.topicName?.trim() || localFallback.topicName,
      subject: parsed.subject?.trim() || input.subject,
      grade: Number(parsed.grade) || input.grade,
      learningOutcome: parsed.learningOutcome?.trim() || localFallback.learningOutcome,
      primaryNarrative: validPrimary,
      supportingNarratives:
        validSupporting.length > 0 ? validSupporting : localFallback.supportingNarratives,
      selectionRationale: parsed.selectionRationale.trim(),
      visualLanguage: parsed.visualLanguage?.trim() || localFallback.visualLanguage,
      animationTechniques:
        Array.isArray(parsed.animationTechniques) && parsed.animationTechniques.length > 0
          ? parsed.animationTechniques.map(String)
          : localFallback.animationTechniques,
      pedagogicalApproach: parsed.pedagogicalApproach?.trim() || localFallback.pedagogicalApproach,
      estimatedSceneCount: Math.max(
        4,
        Math.min(16, Number(parsed.estimatedSceneCount) || validSequence.length)
      ),
      sceneSequence: validSequence,
      generatedBy: 'gemini-2.5-flash',
    };
  } catch (err) {
    console.warn('[narrativeAnalyzer] AI fallback to deterministic analyzer:', err);
    return localFallback;
  }
}
