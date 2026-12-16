import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { createClient } from '@supabase/supabase-js';
import { mp3DurationSeconds } from '../app/src/lib/narration/mp3';
import { toSpeech } from '../app/src/lib/narration/speech';
import { recalculateSceneTimeline, splitTurkishSentences } from '../app/studio/engine/sceneGenerator';
import { validateScenePlan } from '../app/studio/schema/scenePlanSchema';
import {
  SceneDefinition,
  SceneSyncCue,
  SentenceTiming,
  StudioProject,
} from '../app/studio/types/scenePlan';

function loadEnvLocal() {
  const envPath = path.resolve(process.cwd(), '.env.local');
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eqIdx = trimmed.indexOf('=');
    if (eqIdx <= 0) continue;
    const key = trimmed.slice(0, eqIdx).trim();
    let val = trimmed.slice(eqIdx + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    if (!process.env[key]) process.env[key] = val;
  }
}

loadEnvLocal();

const PROJECT_ID = 'sosyal-5-yasadigi-ilin-goreceli-konumu';
const OUTPUT_FORMAT = 'audio-24khz-48kbitrate-mono-mp3';
const VOICE = 'tr-TR-AhmetNeural';
const AUDIO_PROJECT_DIR = path.resolve(process.cwd(), 'public', 'studio', 'audio', 'projects', PROJECT_ID);

const escapeXml = (s: string) =>
  s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

async function synthesizeAzureSentence(
  text: string,
  leadMs: number,
  tailMs: number,
  key: string,
  region: string
): Promise<Uint8Array> {
  const speechText = toSpeech(text);
  const ssml = `<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xmlns:mstts="https://www.w3.org/2001/mstts" xml:lang="tr-TR">
  <voice name="${VOICE}">
    <mstts:silence type="Leading-exact" value="${leadMs}ms"/>
    <mstts:silence type="Tailing-exact" value="${tailMs}ms"/>
    <prosody rate="+2%" pitch="-1%">${escapeXml(speechText)}</prosody>
  </voice>
</speak>`;

  const res = await fetch(`https://${region}.tts.speech.microsoft.com/cognitiveservices/v1`, {
    method: 'POST',
    headers: {
      'Ocp-Apim-Subscription-Key': key,
      'Content-Type': 'application/ssml+xml',
      'X-Microsoft-OutputFormat': OUTPUT_FORMAT,
      'User-Agent': 'derstakip-ai-studio-pro',
    },
    body: ssml,
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Azure TTS ${res.status}: ${errText.slice(0, 220)}`);
  }

  return new Uint8Array(await res.arrayBuffer());
}

const DEFAULT_PARAMS = {
  incidenceAngleDeg: 40,
  rayCount: 3,
  raySpeed: 1,
  surfaceType: 'both' as const,
  showNormal: false,
  showAngles: false,
  showLabels: true,
  showComparison: false,
  showMoonExample: false,
  incidentColor: '#059669',
  reflectedColor: '#0284C7',
  primaryColor: '#0F766E',
  fontSize: 22,
  objectScale: 1,
  offsetX: 0,
  offsetY: 0,
  direction: 'down-right' as const,
};

const SCENES: SceneDefinition[] = [
  {
    id: 'scene-1-intro',
    title: 'Yaşadığı İlin Göreceli Konumu',
    section: 'Giriş ve Merak',
    mode: 'geography-env',
    animationType: 'dynamic-lesson-scene',
    startTime: 0,
    duration: 24,
    narrativeStyle: 'storytelling',
    compositionArchetype: 'concept-infographic',
    visualType: 'intro_title',
    learningObjective: 'Bir yerin diğer yerlere göre durumunu ifade eden göreceli konum kavramını tanır.',
    keyInfo: 'Göreceli konum; yönler, mesafeler ve çevredeki belirgin özelliklerle tarif edilir.',
    narrationText:
      'Merhaba genç coğrafyacılar! Bir arkadaşınıza evinizi ya da şehrinizi tarif ederken ilk olarak neler söylersiniz? Genellikle çevredeki parkları, bilinen binaları, komşu şehirleri veya dağları kullanırız. İşte bir yerin diğer yerlere göre durumuna göreceli konum denir. Bu derste göreceli konumun nasıl belirlendiğini ve Türkiye illerinin özelliklerini keşfedeceğiz.',
    onScreenTexts: [
      'Bir yerin diğer yerlere göre durumu: göreceli konum',
      'Adres tarifinde yönler, mesafeler ve bilinen yapılar',
      'İllerin doğal ve beşerî özelliklerini keşfetme',
    ],
    highlights: ['göreceli konum', 'yönler', 'mesafeler'],
    visualPayload: {
      infographicVisual: {
        centerConcept: 'Yaşadığı İlin Göreceli Konumu',
        pillars: [
          { title: 'Temel Kavram', detail: 'Bir yerin diğer yerlere göre durumu' },
          { title: 'Yön ve Mesafe', detail: 'Ana ve ara yönler ile uzaklık bilgisi' },
          { title: 'İl Özellikleri', detail: 'Komşu iller, dağlar, denizler ve sınırlar' },
        ],
      },
    },
    params: DEFAULT_PARAMS,
    overlays: {
      titleText: 'Yaşadığı İlin Göreceli Konumu',
      explanationText: '5. Sınıf Sosyal Bilgiler · Evimiz Dünya',
      badgeText: '5. SINIF · SOSYAL BİLGİLER',
      subtitleText: 'Konum, Yönler ve Haritalar',
    },
    elements: [],
    transitionIn: 'crossfade',
    transitionOut: 'crossfade',
    audioCue: { sfxPreset: 'none' },
    sourceVerification: { groundedInSource: true },
  },
  {
    id: 'scene-2-yonler',
    title: 'Göreceli Konum ve Yönler',
    section: 'Alt Konu 1',
    mode: 'geography-env',
    animationType: 'dynamic-lesson-scene',
    startTime: 24,
    duration: 28,
    narrativeStyle: 'concept-visualization',
    compositionArchetype: 'concept-infographic',
    visualType: 'concept_card',
    learningObjective: 'Göreceli konum tarifinde ana ve ara yönlerin ile yön okunun işlevini açıklar.',
    keyInfo: 'Ana yönler (Kuzey, Güney, Doğu, Batı) ve ara yönler konumu tam açıklamayı sağlar.',
    narrationText:
      'Günlük yaşamda adres tarif edilirken yönler, mesafeler ve çevredeki bilinen yapılar kullanılır. Örneğin valilik binasının karşısı veya millet parkının yanı söylenerek bulunulan yer tarif edilir. Göreceli konum belirlenirken ana yönler olan kuzey, güney, doğu ve batı kullanılır. Bunların yanında kuzeydoğu, kuzeybatı, güneydoğu ve güneybatıdan oluşan ara yönler de konumu tam açıklamayı sağlar. Haritalardaki yön oku sayesinde bir yapının diğerine göre hangi doğrultuda kaldığı belirlenir.',
    onScreenTexts: [
      'Valilik binasının karşısı veya millet parkının yanı',
      'Ana yönler: kuzey, güney, doğu ve batı',
      'Ara yönler: kuzeydoğu, kuzeybatı, güneydoğu, güneybatı',
    ],
    highlights: ['ana yönler', 'ara yönler', 'yön oku'],
    visualPayload: {
      infographicVisual: {
        centerConcept: 'Göreceli Konumda Yönlerden Yararlanma',
        pillars: [
          { title: 'Bilinen Yapılar', detail: 'Valilik binası, park ve okul gibi referanslar' },
          { title: 'Ana Yönler', detail: 'Kuzey, güney, doğu ve batı' },
          { title: 'Ara Yönler ve Yön Oku', detail: 'Kuzeydoğu, kuzeybatı, güneydoğu, güneybatı' },
        ],
      },
    },
    params: DEFAULT_PARAMS,
    overlays: {
      titleText: 'Göreceli Konum Kavramı ve Yönler',
      explanationText: 'Ana yönler, ara yönler ve haritadaki yön oku',
      badgeText: 'KAVRAM & YÖNLER',
    },
    elements: [],
    transitionIn: 'crossfade',
    transitionOut: 'crossfade',
    audioCue: { sfxPreset: 'none' },
    sourceVerification: { groundedInSource: true },
  },
  {
    id: 'scene-3-degisebilirlik',
    title: 'Göreceli Konum Zamanla Değişir mi?',
    section: 'Alt Konu 1',
    mode: 'geography-env',
    animationType: 'dynamic-lesson-scene',
    startTime: 52,
    duration: 26,
    narrativeStyle: 'daily-life-scenario',
    compositionArchetype: 'story-scenario',
    visualType: 'concept_card',
    learningObjective: 'Göreceli konumun algıya, zamana ve çevredeki değişimlere göre farklılık gösterebileceğini kavrar.',
    keyInfo: 'Yeni binalar, değişen yollar ve karayollarındaki mesafe tabelaları göreceli konumu yansıtır.',
    narrationText:
      'Peki göreceli konum tarifleri her zaman aynı mı kalır? Göreceli konum, algı ve kişisel deneyimlere dayandığı için kişiden kişiye farklılık gösterebilir. Çevrede yeni binaların yapılması veya yolların değişmesiyle bu konum tarifleri zaman içinde değişir. Örneğin geçen yıl boş bir arsanın yanından tarif ettiğimiz okul, bugün yeni bir kütüphanenin karşısı olarak anlatılabilir. Karayollarındaki mesafe tabelaları da gidilmek istenen şehre olan göreceli mesafeyi bildirir.',
    onScreenTexts: [
      'Algı ve deneyimlere göre kişiden kişiye farklılık',
      'Yeni binalar ve yollarla konum tarifleri değişir',
      'Mesafe tabelaları şehre göreceli mesafeyi bildirir',
    ],
    highlights: ['kişisel deneyimlere', 'zaman içinde değişir', 'mesafe tabelaları'],
    visualPayload: {
      storyVisual: {
        setting: 'Okul Yolu ve Karayolu Tabelaları',
        characters: [
          { name: 'Zeynep', role: 'Öğrenci' },
          { name: 'Öğretmen', role: 'Rehber' },
        ],
        dialogue: [
          { speaker: 'Zeynep', line: 'Eskiden okulumuzu boş arsanın yanı diye tarif ederdik, şimdi kütüphane açıldı!' },
          { speaker: 'Öğretmen', line: 'Yeni binalar ve yollar değiştikçe göreceli konum tarifleri de zamanla yenilenir.' },
          { speaker: 'Zeynep', line: 'Yoldaki şehir mesafe tabelaları da göreceli uzaklığı gösterir değil mi?' },
        ],
        takeaway: 'Göreceli konum algıya ve çevre değişimlerine göre zamanla değişebilir.',
      },
    },
    params: DEFAULT_PARAMS,
    overlays: {
      titleText: 'Değişebilirlik Özelliği',
      explanationText: 'Algı, yeni yapılar ve karayolu mesafe tabelaları',
      badgeText: 'GÜNLÜK YAŞAM',
    },
    elements: [],
    transitionIn: 'crossfade',
    transitionOut: 'crossfade',
    audioCue: { sfxPreset: 'none' },
    sourceVerification: { groundedInSource: true },
  },
  {
    id: 'scene-4-mersin-sivas-ordu',
    title: 'İllerin Coğrafi ve Ekonomik Özellikleri',
    section: 'Alt Konu 2',
    mode: 'geography-env',
    animationType: 'dynamic-lesson-scene',
    startTime: 78,
    duration: 34,
    narrativeStyle: 'geographical-exploration',
    compositionArchetype: 'animated-map',
    visualType: 'geography_map',
    learningObjective: 'Mersin, Sivas ve Ordu örnekleri üzerinden illerin göreceli konum unsurlarını analiz eder.',
    keyInfo: 'Komşu iller, yeryüzü şekilleri, su kaynakları, geçitler ve yaylalar ilin göreceli konumunu oluşturur.',
    narrationText:
      'Bir ilin komşu illere, yeryüzü şekillerine, su kaynaklarına, tarihî mekânlarına ve doğal güzelliklerine bağlı özellikleri o ilin göreceli konumunu oluşturur. Şehirlerin bu özellikleri Türkiye fiziki haritası üzerinden incelenebilir. Örneğin Mersin, Adana ilinin batısında yer alan, Sertavul Geçidi ile İç Anadolu bölgesine bağlanan önemli bir liman ve sera kentidir. Sivas, sekiz komşusu bulunan, iki bin metreden yüksek dağlara, Divriği Ulu Camii ve tarihî kongre binasına sahip geniş bir ildir. Ordu ise Canik ve Giresun Dağları ile çevrili olup Çambaşı Yaylası ve Vona Koyu doğal limanına sahiptir.',
    onScreenTexts: [
      'Mersin: Sertavul Geçidi, liman ve sera kenti',
      'Sivas: Sekiz komşu, yüksek dağlar, Divriği Ulu Camii',
      'Ordu: Canik Dağları, Çambaşı Yaylası, Vona Koyu',
    ],
    highlights: ['Türkiye fiziki haritası', 'Mersin', 'Sivas'],
    visualPayload: {
      mapVisual: {
        regionTitle: 'Türkiye Fiziki Haritası · Mersin, Sivas, Ordu',
        eraLabel: 'Yeryüzü Şekilleri & Geçitler',
        points: [
          { label: 'Mersin', lon: 34.64, lat: 36.81, role: 'origin' },
          { label: 'Sivas', lon: 37.01, lat: 39.75, role: 'milestone' },
          { label: 'Ordu', lon: 37.88, lat: 40.98, role: 'capital' },
        ],
        routeLabel: 'Akdeniz → İç Anadolu → Karadeniz',
      },
    },
    params: DEFAULT_PARAMS,
    overlays: {
      titleText: 'Coğrafi ve Ekonomik Nitelikler',
      explanationText: 'Mersin, Sivas ve Ordu illerinin göreceli konum özellikleri',
      badgeText: 'HARİTA KEŞFİ',
    },
    elements: [],
    transitionIn: 'crossfade',
    transitionOut: 'crossfade',
    audioCue: { sfxPreset: 'none' },
    sourceVerification: { groundedInSource: true },
  },
  {
    id: 'scene-5-agri-edirne-nevsehir',
    title: 'Sınırlar ve Tarihî Miras: Ağrı, Edirne, Nevşehir',
    section: 'Alt Konu 2',
    mode: 'geography-env',
    animationType: 'dynamic-lesson-scene',
    startTime: 112,
    duration: 32,
    narrativeStyle: 'geographical-exploration',
    compositionArchetype: 'animated-map',
    visualType: 'geography_map',
    learningObjective: 'Sınır kapıları, ulaşım bağlantıları ve kültürel mirasın ilin göreceli konumuna katkısını açıklar.',
    keyInfo: 'Ağrı, Edirne ve Nevşehir uluslararası sınırları ve doğal-tarihî varlıklarıyla öne çıkar.',
    narrationText:
      'İllerin uluslararası bağlantıları ve kültürel mirasları da göreceli konumlarını zenginleştirir. Doğu Anadolu bölgesindeki Ağrı, adını dağından alan, Murat Nehrinin geçtiği ve Gürbulak Sınır Kapısına sahip bir ildir. Batıdaki Edirne ise Avrupa kıtasına kara ve demir yolu bağlantısı sağlayan beş sınır kapısına ve komşu ülke sınırlarına sahiptir. İç Anadolu bölgesindeki Nevşehir ise peribacaları, Göreme Millî Parkı, yer altı şehirleri ve tarihî kiliseleriyle göreceli konum tariflerinde tanıtılır.',
    onScreenTexts: [
      'Ağrı: Ağrı Dağı, Murat Nehri, Gürbulak Sınır Kapısı',
      'Edirne: Avrupa bağlantısı ve beş sınır kapısı',
      'Nevşehir: Peribacaları, Göreme ve yer altı şehirleri',
    ],
    highlights: ['Gürbulak Sınır Kapısı', 'beş sınır kapısı', 'Göreme Millî Parkı'],
    visualPayload: {
      mapVisual: {
        regionTitle: 'Sınırlar ve Tarihî Miras · Edirne, Nevşehir, Ağrı',
        eraLabel: 'Batıdan Doğuya Türkiye',
        points: [
          { label: 'Edirne', lon: 26.56, lat: 41.68, role: 'origin' },
          { label: 'Nevşehir', lon: 34.71, lat: 38.62, role: 'milestone' },
          { label: 'Ağrı', lon: 43.05, lat: 39.72, role: 'capital' },
        ],
        routeLabel: 'Avrupa Sınırı · Kapadokya · Doğu Sınırı',
      },
    },
    params: DEFAULT_PARAMS,
    overlays: {
      titleText: 'Sınırlar ve Tarihî Varlıklar',
      explanationText: 'Ağrı, Edirne ve Nevşehir örnekleri',
      badgeText: 'SINIRLAR & MİRAS',
    },
    elements: [],
    transitionIn: 'crossfade',
    transitionOut: 'crossfade',
    audioCue: { sfxPreset: 'none' },
    sourceVerification: { groundedInSource: true },
  },
  {
    id: 'scene-6-kars-haritalar',
    title: 'Haritalarla Görselleştirme: Kars Örneği',
    section: 'Alt Konu 3',
    mode: 'geography-env',
    animationType: 'dynamic-lesson-scene',
    startTime: 144,
    duration: 30,
    narrativeStyle: 'geographical-exploration',
    compositionArchetype: 'animated-map',
    visualType: 'geography_map',
    learningObjective: 'Mülkî idare il haritası ile fiziki haritayı Kars örneği üzerinden okuyabilir.',
    keyInfo: 'Mülkî idare haritası komşu illeri ve sınırları; fiziki harita dağ, plato ve nehirleri gösterir.',
    narrationText:
      'İllerin sınırları ve komşuları mülkî idare il haritası ile belirlenir. Örneğin Kars ilinin kuzeyinde Ardahan, batısında Erzurum, güneyinde Ağrı ve doğusunda Ermenistan sınırı yer alır. Kars ilinin fiziki haritasında ise Aras ve Kura nehirleri ile Allahuekber Dağları ve Erzurum-Kars Platosu gösterilir. Böylece hem idari komşuları hem de doğal yeryüzü şekillerini haritalar üzerinden kolayca okuyabiliriz.',
    onScreenTexts: [
      'Mülkî idare il haritası: sınırlar ve komşular',
      'Kars komşuları: Ardahan, Erzurum, Ağrı, Ermenistan',
      'Fiziki harita: Aras, Kura, Allahuekber Dağları',
    ],
    highlights: ['mülkî idare il haritası', 'Kars', 'Allahuekber Dağları'],
    visualPayload: {
      mapVisual: {
        regionTitle: 'Kars ve Çevresi · Mülkî İdare & Fiziki Harita',
        eraLabel: 'Kuzeydoğu Anadolu',
        points: [
          { label: 'Ardahan (Kuzey)', lon: 42.7, lat: 41.11, role: 'origin' },
          { label: 'Erzurum (Batı)', lon: 41.27, lat: 39.9, role: 'milestone' },
          { label: 'Kars (Merkez)', lon: 43.09, lat: 40.6, role: 'capital' },
          { label: 'Ağrı (Güney)', lon: 43.05, lat: 39.72, role: 'milestone' },
        ],
        routeLabel: 'Aras ve Kura Nehirleri · Erzurum-Kars Platosu',
      },
    },
    params: DEFAULT_PARAMS,
    overlays: {
      titleText: 'Haritalardan Yararlanma: Kars',
      explanationText: 'Mülkî idare il haritası ve fiziki harita okuması',
      badgeText: 'HARİTA OKUMA',
    },
    elements: [],
    transitionIn: 'crossfade',
    transitionOut: 'crossfade',
    audioCue: { sfxPreset: 'none' },
    sourceVerification: { groundedInSource: true },
  },
  {
    id: 'scene-7-ozel-sinirlar',
    title: 'Kıtalar ve Ülkeler Arası Özel Durumlar',
    section: 'Alt Konu 3',
    mode: 'geography-env',
    animationType: 'dynamic-lesson-scene',
    startTime: 174,
    duration: 28,
    narrativeStyle: 'comparative-explanation',
    compositionArchetype: 'comparison-matrix',
    visualType: 'comparison',
    learningObjective: 'İstanbul, Çanakkale, Edirne ve Iğdır illerinin kıta ve sınır bakımından özel durumlarını ayırt eder.',
    keyInfo: 'İstanbul ve Çanakkale iki kıtada; Edirne iki, Iğdır ise üç ülkeyle kara sınırına sahiptir.',
    narrationText:
      'Harita incelemeleri illerin kıtalar ve ülkeler arasındaki özel durumlarını da ortaya koyar. İstanbul ve Çanakkale hem Asya hem Avrupa kıtasında toprağı bulunan illerdir. Batıdaki Edirne iki farklı ülkeyle kara sınırına sahiptir. Doğudaki Iğdır ise tam üç farklı ülkeyle kara sınırına sahip olmasıyla dikkat çeker. Haritalar bu eşsiz konum farklarını tek bakışta görmemizi sağlar.',
    onScreenTexts: [
      'İstanbul ve Çanakkale: Asya ve Avrupa kıtasında toprak',
      'Edirne: İki farklı ülkeyle kara sınırı',
      'Iğdır: Üç farklı ülkeyle kara sınırı',
    ],
    highlights: ['İstanbul ve Çanakkale', 'Edirne', 'Iğdır'],
    visualPayload: {
      comparisonVisual: {
        leftTitle: 'İl / Grup',
        rightTitle: 'Özel Konum Özelliği',
        rows: [
          {
            label: 'İstanbul & Çanakkale',
            left: 'İki Kıtalı İller',
            right: 'Hem Asya hem Avrupa kıtasında toprağı var',
          },
          {
            label: 'Edirne',
            left: 'Batı Sınırı',
            right: 'İki farklı ülkeyle kara sınırı bulunur',
          },
          {
            label: 'Iğdır',
            left: 'Doğu Sınırı',
            right: 'Üç farklı ülkeyle kara sınırı bulunur',
          },
        ],
      },
    },
    params: DEFAULT_PARAMS,
    overlays: {
      titleText: 'Özel Konumlu İllerimiz',
      explanationText: 'Kıtalar ve sınır komşuları bakımından karşılaştırma',
      badgeText: 'KARŞILAŞTIRMA',
    },
    elements: [],
    transitionIn: 'crossfade',
    transitionOut: 'crossfade',
    audioCue: { sfxPreset: 'none' },
    sourceVerification: { groundedInSource: true },
  },
  {
    id: 'scene-8-bilgi-kartlari-ozet',
    title: 'Bilgi Kartları, İstasyonlar ve Özet',
    section: 'Ders Sonu Özeti',
    mode: 'geography-env',
    animationType: 'dynamic-lesson-scene',
    startTime: 202,
    duration: 28,
    narrativeStyle: 'concept-visualization',
    compositionArchetype: 'concept-infographic',
    visualType: 'summary_recap',
    learningObjective: 'Bir ilin göreceli konum özelliklerini bilgi kartları ve istasyon çalışmalarıyla özetler.',
    keyInfo: 'Bilgi kartları ve öykü, şiir, slogan, resim istasyonları ilin tüm özelliklerini sergiler.',
    narrationText:
      'Öğrendiklerimizi nasıl düzenli hâle getirebiliriz? İlin göreceli konum özelliklerini derlemek için bilgi kartları hazırlanır. Bu kartlarda komşu iller, yeryüzü şekilleri, su kaynakları, tarihî yerler ve doğal güzellikler bölümleri yer alır. Toplanan bu bilgiler öykü, şiir, slogan ve resim istasyonlarında görselleştirilerek özetlenir. Bu etkinlikler sayesinde bir ilin tüm coğrafi ve beşerî özellikleri bir arada sergilenir.',
    onScreenTexts: [
      'Bilgi kartları: komşu iller, yeryüzü şekilleri, su kaynakları',
      'Tarihî yerler ve doğal güzellikler bölümleri',
      'Öykü, şiir, slogan ve resim istasyonlarında özet',
    ],
    highlights: ['bilgi kartları', 'istasyonlarında', 'coğrafi ve beşerî'],
    visualPayload: {
      infographicVisual: {
        centerConcept: 'Bilgi Kartları ve İstasyon Çalışmaları',
        pillars: [
          { title: 'Bilgi Kartı Başlıkları', detail: 'Komşu iller, yeryüzü şekilleri, su kaynakları' },
          { title: 'Kültür ve Doğa', detail: 'Tarihî yerler ve doğal güzellikler' },
          { title: 'İstasyon Etkinlikleri', detail: 'Öykü, şiir, slogan ve resim ile görselleştirme' },
        ],
      },
    },
    params: DEFAULT_PARAMS,
    overlays: {
      titleText: 'Ders Özeti & İstasyon Çalışmaları',
      explanationText: 'Bilgi kartlarıyla ilin göreceli konumunu özetleme',
      badgeText: 'ÖZET',
    },
    elements: [],
    transitionIn: 'crossfade',
    transitionOut: 'crossfade',
    audioCue: { sfxPreset: 'none' },
    sourceVerification: { groundedInSource: true },
  },
  {
    id: 'scene-9-quiz',
    title: 'Pekiştirme Sorusu',
    section: 'Ölçme ve Değerlendirme',
    mode: 'geography-env',
    animationType: 'dynamic-lesson-scene',
    startTime: 230,
    duration: 28,
    narrativeStyle: 'interactive-problem-solving',
    compositionArchetype: 'interactive-quiz',
    visualType: 'quiz_check',
    learningObjective: 'Mülkî idare ve fiziki haritalar ile illerin göreceli konum özelliklerini doğru eşleştirir.',
    keyInfo: 'Üç farklı ülkeyle kara sınırına sahip olan ilimiz Iğdır, iki kıtada toprağı olanlar İstanbul ve Çanakkale illeridir.',
    narrationText:
      'Şimdi öğrendiklerimizi kısa bir soruyla pekiştirelim. Harita incelemelerine göre hem üç farklı ülkeyle kara sınırına sahip olan ilimiz hangisidir? Seçenekler: A şıkkı Edirne, B şıkkı Kars, C şıkkı Iğdır, D şıkkı Ağrı. Doğru cevabımız C şıkkı Iğdır! Edirne iki farklı ülkeyle kara sınırına sahipken, doğudaki Iğdır tam üç farklı ülkeyle kara sınırına sahiptir. Tebrikler!',
    onScreenTexts: [
      'Soru: Üç farklı ülkeyle kara sınırı olan il hangisidir?',
      'A) Edirne   B) Kars   C) Iğdır   D) Ağrı',
      'Doğru Cevap: C) Iğdır',
    ],
    highlights: ['üç farklı ülkeyle', 'Iğdır', 'Edirne'],
    reinforcementQuestion: {
      question: 'Harita incelemelerine göre üç farklı ülkeyle kara sınırına sahip olan ilimiz hangisidir?',
      options: ['Edirne', 'Kars', 'Iğdır', 'Ağrı'],
      correctIndex: 2,
      explanation: 'Edirne iki farklı ülkeyle kara sınırına sahipken Iğdır üç farklı ülkeyle kara sınırına sahiptir.',
    },
    params: DEFAULT_PARAMS,
    overlays: {
      titleText: 'Pekiştirme Sorusu',
      explanationText: 'Doğru seçeneği belirle ve kontrol et',
      badgeText: 'PEKİŞTİRME',
    },
    elements: [],
    transitionIn: 'crossfade',
    transitionOut: 'dip-to-black',
    audioCue: {
      sfxPreset: 'chime',
      sfxUrl: '/studio/audio/sfx/chime.wav',
      sfxVolume: 0.32,
      sfxAtSec: 17.3,
    },
    sourceVerification: { groundedInSource: true },
  },
];

async function main() {
  const speechKey = process.env.AZURE_SPEECH_KEY;
  const speechRegion = process.env.AZURE_SPEECH_REGION;
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_SERVICE_KEY;

  if (!speechKey || !speechRegion) {
    throw new Error('AZURE_SPEECH_KEY veya AZURE_SPEECH_REGION eksik');
  }
  if (!supabaseUrl || !supabaseKey) {
    throw new Error('Supabase env degiskenleri eksik');
  }

  fs.mkdirSync(AUDIO_PROJECT_DIR, { recursive: true });

  const voicedScenes: SceneDefinition[] = [];
  for (const scene of SCENES) {
    const rawText = (scene.narrationText || '').trim();
    const sentences = splitTurkishSentences(rawText);
    const buffers: Uint8Array[] = [];
    const sentenceTimings: SentenceTiming[] = [];
    let cursorSec = 0;

    console.log(`[TTS] ${scene.id} (${sentences.length} cümle)...`);

    for (let i = 0; i < sentences.length; i++) {
      const sText = sentences[i];
      const leadMs = i === 0 ? 250 : 120;
      const tailMs = i === sentences.length - 1 ? 450 : 180;
      const mp3 = await synthesizeAzureSentence(sText, leadMs, tailMs, speechKey, speechRegion);
      const dur = Number(mp3DurationSeconds(mp3).toFixed(2));
      buffers.push(mp3);
      sentenceTimings.push({
        index: i,
        text: sText,
        startSec: Number(cursorSec.toFixed(2)),
        endSec: Number((cursorSec + dur).toFixed(2)),
        timingMode: 'measured',
      });
      cursorSec += dur;
    }

    const totalDur = Number(Math.max(4, cursorSec).toFixed(2));
    const combined = Buffer.concat(buffers);
    const outFile = path.join(AUDIO_PROJECT_DIR, `${scene.id}.mp3`);
    fs.writeFileSync(outFile, combined);

    const textHash = crypto.createHash('sha1').update(rawText).digest('hex').slice(0, 12);
    const syncCues: SceneSyncCue[] = (scene.onScreenTexts || []).map((txt, idx) => {
      const matched = sentenceTimings[Math.min(idx, sentenceTimings.length - 1)];
      return {
        id: `cue-${scene.id}-${idx + 1}`,
        text: txt,
        triggerPhrase: scene.highlights?.[idx],
        startSec: matched ? matched.startSec : Number(((totalDur / Math.max(1, scene.onScreenTexts?.length || 1)) * idx).toFixed(2)),
        endSec: matched ? matched.endSec : Number(((totalDur / Math.max(1, scene.onScreenTexts?.length || 1)) * (idx + 1)).toFixed(2)),
        action: idx === 0 ? 'focus' : 'reveal',
        timingMode: 'measured',
      };
    });

    const updatedScene: SceneDefinition = {
      ...scene,
      duration: totalDur,
      sceneAudio: {
        url: `/studio/audio/projects/${PROJECT_ID}/${scene.id}.mp3`,
        durationSec: totalDur,
        voice: VOICE,
        provider: 'azure',
        textHash,
        timingSource: 'measured',
        sentenceTimings,
        generatedAt: new Date().toISOString(),
      },
      syncCues,
      audioCue:
        scene.visualType === 'quiz_check'
          ? {
              sfxPreset: 'chime',
              sfxUrl: '/studio/audio/sfx/chime.wav',
              sfxVolume: 0.32,
              sfxAtSec: Number((totalDur * 0.62).toFixed(2)),
              narrationStartSec: 0,
              narrationEndSec: totalDur,
            }
          : {
              sfxPreset: 'none',
              narrationStartSec: 0,
              narrationEndSec: totalDur,
            },
    };

    voicedScenes.push(updatedScene);
    console.log(`  -> ${scene.id}: ${totalDur}s (${outFile})`);
  }

  const alignedScenes = recalculateSceneTimeline(voicedScenes);
  const totalDurationSec = Number(
    alignedScenes.reduce((sum, s) => sum + s.duration, 0).toFixed(2)
  );

  const project: StudioProject = {
    project: {
      id: PROJECT_ID,
      title: 'Yaşadığı İlin Göreceli Konumu',
      grade: 5,
      subject: 'Sosyal Bilgiler',
      unit: 'Evimiz Dünya',
      topic: 'Yaşadığı İlin Göreceli Konumu',
      narrativeMode: 'geography-env',
      aspectRatio: '16:9',
      fps: 30,
      width: 1920,
      height: 1080,
      outcomes: [
        'Yaşadığı ilin göreceli konumunu, yönleri ve harita özelliklerini belirleyebilme',
      ],
      sourceUrl:
        'https://www.derstakip.net/5-sinif/sosyal-bilgiler/evimiz-dunya/yasadigi-ilin-goreceli-konumu',
      renderQuality: 'hd-1080p',
      status: 'draft',
      topicId: 744,
      updatedAt: new Date().toISOString(),
    },
    audio: {
      mode: 'tts',
      durationInSeconds: totalDurationSec,
      volume: 1,
      ssmlText: '',
      bookmarks: alignedScenes.map((s) => ({
        id: `bm-${s.id}`,
        timeSec: s.startTime,
        sceneId: s.id,
        label: s.title,
      })),
      musicTrack: {
        enabled: false,
        volume: 0,
      },
      sfxMasterVolume: 0.32,
      timingSource: 'measured',
    },
    scenes: alignedScenes,
  };

  const validation = validateScenePlan(project);
  if (!validation.success) {
    console.error('validateScenePlan FAILED:', JSON.stringify(validation.error.format(), null, 2));
    process.exit(1);
  }
  console.log(`[Validate] validateScenePlan PASSED! Toplam süre: ${totalDurationSec}s (${alignedScenes.length} sahne)`);

  const sb = createClient(supabaseUrl, supabaseKey);
  const { error: upsertErr } = await sb.from('studio_video_projects').upsert(
    {
      id: PROJECT_ID,
      title: project.project.title,
      grade: 5,
      subject: 'Sosyal Bilgiler',
      unit: 'Evimiz Dünya',
      topic: 'Yaşadığı İlin Göreceli Konumu',
      topic_id: 744,
      status: 'draft',
      project_json: project,
      updated_at: new Date().toISOString(),
    },
    { onConflict: 'id' }
  );

  if (upsertErr) {
    console.error('Supabase upsert error:', upsertErr);
    process.exit(1);
  }

  console.log(`[Supabase] '${PROJECT_ID}' status='draft' olarak kaydedildi.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
