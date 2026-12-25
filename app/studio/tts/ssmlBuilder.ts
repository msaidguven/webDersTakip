import { DOMParser } from '@xmldom/xmldom';
import { splitTurkishSentences } from '../engine/sceneGenerator';
import { applyPronunciationRules } from './pronunciationLexicon';
import type {
  AzureTurkishVoiceId,
  PedagogicalPauseKind,
  SsmlBookmarkCue,
  SsmlBuildOptions,
  SsmlBuildResult,
  VoiceProfile,
} from './types';

export const SSML_VERSION = 'v2-phase5';

export const AZURE_TURKISH_VOICES: Record<AzureTurkishVoiceId, VoiceProfile> = {
  'tr-TR-AhmetNeural': {
    id: 'tr-TR-AhmetNeural',
    label: 'Ahmet Öğretmen (Sıcak & Akıcı Erkek)',
    gender: 'male',
    styleDescription: 'Belgesel ve sınıf içi anlatım için dengeli, net vurgu',
    defaultRate: '-6%',
    defaultPitch: '-1%',
  },
  'tr-TR-EmelNeural': {
    id: 'tr-TR-EmelNeural',
    label: 'Emel Öğretmen (Net & Samimi Kadın)',
    gender: 'female',
    styleDescription: 'İlköğretim ve ortaokul dersleri için berrak telaffuz',
    defaultRate: '-4%',
    defaultPitch: '0%',
  },
  'tr-TR-Elif:MAI-Voice-2.1': {
    id: 'tr-TR-Elif:MAI-Voice-2.1',
    label: 'Elif HD (Kadın · Doğal TR)',
    gender: 'female',
    styleDescription: 'Yeni nesil MAI-Voice-2.1 NeuralHD Türkçe kadın anlatıcı',
    defaultRate: '0%',
    defaultPitch: '0%',
  },
  'tr-TR-Aydin:MAI-Voice-2.1': {
    id: 'tr-TR-Aydin:MAI-Voice-2.1',
    label: 'Aydın HD (Erkek · Doğal TR)',
    gender: 'male',
    styleDescription: 'Yeni nesil MAI-Voice-2.1 NeuralHD Türkçe erkek anlatıcı',
    defaultRate: '0%',
    defaultPitch: '0%',
  },
  'tr-TR-Grant:MAI-Voice-2.1': {
    id: 'tr-TR-Grant:MAI-Voice-2.1',
    label: 'Grant HD (Erkek · Eğitsel TR)',
    gender: 'male',
    styleDescription: 'Eğitsel ve anlatıcı tonunda MAI-Voice-2.1 NeuralHD',
    defaultRate: '0%',
    defaultPitch: '0%',
  },
  'tr-TR-Harper:MAI-Voice-2.1': {
    id: 'tr-TR-Harper:MAI-Voice-2.1',
    label: 'Harper HD (Kadın · Anlatıcı TR)',
    gender: 'female',
    styleDescription: 'Sesli kitap ve akıcı anlatım tonunda MAI-Voice-2.1 NeuralHD',
    defaultRate: '0%',
    defaultPitch: '0%',
  },
  'en-US-Ava:DragonHDOmniLatestNeural': {
    id: 'en-US-Ava:DragonHDOmniLatestNeural',
    label: 'Ava DragonHD Omni (Kadın · Çok Dilli)',
    gender: 'female',
    styleDescription: 'İngilizce terimlerin sık geçtiği dersler için yüksek kaliteli DragonHD Omni ses',
    defaultRate: '0%',
    defaultPitch: '0%',
  },
  'en-US-Andrew:DragonHDOmniLatestNeural': {
    id: 'en-US-Andrew:DragonHDOmniLatestNeural',
    label: 'Andrew DragonHD Omni (Erkek · Çok Dilli)',
    gender: 'male',
    styleDescription: 'İngilizce terimlerin sık geçtiği dersler için yüksek kaliteli DragonHD Omni ses',
    defaultRate: '0%',
    defaultPitch: '0%',
  },
  'en-US-AvaMultilingualNeural': {
    id: 'en-US-AvaMultilingualNeural',
    label: 'Ava (Çok Dilli Kadın)',
    gender: 'female',
    styleDescription: 'İngilizce teknik terimlerin sık geçtiği dersler için akıcı çok dilli ses',
    defaultRate: '-8%',
    defaultPitch: '0%',
  },
  'en-US-AndrewMultilingualNeural': {
    id: 'en-US-AndrewMultilingualNeural',
    label: 'Andrew (Çok Dilli Erkek)',
    gender: 'male',
    styleDescription: 'İngilizce teknik terimlerin sık geçtiği dersler için doğal çok dilli ses',
    defaultRate: '-8%',
    defaultPitch: '0%',
  },
};

export const PEDAGOGICAL_PAUSE_MS: Record<PedagogicalPauseKind, number> = {
  'topic-shift': 420,
  'concept-emphasis': 220,
  'question-think': 650,
  reinforcement: 340,
  'section-transition': 500,
};

const MAX_SSML_CHUNK_CHARS = 2400;

export function escapeSsmlText(text: string): string {
  return (text || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function sanitizeBookmarkMark(mark: string): string {
  const cleaned = (mark || '')
    .trim()
    .replace(/[^a-zA-Z0-9_-]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, 64);
  return cleaned || 'bm_mark';
}

export function validateSsmlXml(ssml: string): { valid: boolean; errors: string[] } {
  const errors: string[] = [];
  if (!ssml || !ssml.trim()) {
    return { valid: false, errors: ['SSML içeriği boş.'] };
  }

  const parseErrors: string[] = [];
  const parser = new DOMParser({
    onError: (level: string, msg: string) => {
      if (level === 'error' || level === 'fatalError') {
        parseErrors.push(msg);
      }
    },
  });

  const doc = parser.parseFromString(ssml, 'application/xml');
  if (parseErrors.length > 0) {
    errors.push(`XML ayrıştırma hatası: ${parseErrors[0]}`);
  }

  const root = doc?.documentElement;
  if (!root || root.tagName !== 'speak') {
    errors.push('Kök eleman <speak> olmalıdır.');
  }

  // Bookmark benzersizlik ve isim kontrolü
  const bookmarkNodes = doc?.getElementsByTagName('bookmark');
  const seen = new Set<string>();
  if (bookmarkNodes) {
    for (let i = 0; i < bookmarkNodes.length; i++) {
      const node = bookmarkNodes.item(i);
      const mark = node?.getAttribute('mark') || '';
      if (!mark) {
        errors.push('Boş mark özniteliğine sahip <bookmark/> tespit edildi.');
      } else if (!/^[a-zA-Z0-9_-]{1,64}$/.test(mark)) {
        errors.push(`Geçersiz bookmark adı: "${mark}".`);
      } else if (seen.has(mark)) {
        errors.push(`Yinelenen bookmark adı: "${mark}".`);
      } else {
        seen.add(mark);
      }
    }
  }

  return { valid: errors.length === 0, errors };
}

function escapeRegExp(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function buildPauseTag(kind: PedagogicalPauseKind): string {
  return `<break time="${PEDAGOGICAL_PAUSE_MS[kind]}ms"/>`;
}

/**
 * Tek bir cümleye pedagojik duraklama, vurgu ve bookmark yer imleri yerleştirerek
 * geçerli SSML iç parçası (XML fragment) üretir.
 */
function renderSentenceToSsmlFragment(params: {
  sentence: string;
  isFirst: boolean;
  isLast: boolean;
  isMultilingual: boolean;
  autoPauses: boolean;
  emphasisWords: string[];
  pendingBookmarks: SsmlBookmarkCue[];
  usedMarks: Set<string>;
  declaredBookmarks: string[];
  pauseBudgetRemaining: { count: number };
}): string {
  const {
    sentence,
    isFirst,
    isMultilingual,
    autoPauses,
    emphasisWords,
    pendingBookmarks,
    usedMarks,
    declaredBookmarks,
    pauseBudgetRemaining,
  } = params;

  const trimmed = sentence.trim();
  if (!trimmed) return '';

  // Placeholder token'ları kullanarak XML escaping öncesi güvenli yerleştirme yapıyoruz
  const tokens: { key: string; xml: string }[] = [];
  let working = trimmed;

  const pushToken = (xml: string): string => {
    const key = `__SSML_TOK_${tokens.length}__`;
    tokens.push({ key, xml });
    return key;
  };

  // 1. Satır içi [[bookmark:id]] etiketlerini işle
  working = working.replace(/\[\[bookmark:([a-zA-Z0-9_-]+)\]\]/g, (_m, rawMark: string) => {
    const mark = sanitizeBookmarkMark(rawMark);
    if (usedMarks.has(mark)) return '';
    usedMarks.add(mark);
    declaredBookmarks.push(mark);
    return pushToken(`<bookmark mark="${mark}"/>`);
  });

  // 2. Hedef cümledeki eşleşen SsmlBookmarkCue'ları ilgili kelimenin hemen önüne yerleştir
  const matchedInSentence: { index: number; cueIdx: number; cue: SsmlBookmarkCue; matchLen: number; prefixSpace: string; matchedPhrase: string }[] = [];
  for (let i = 0; i < pendingBookmarks.length; i++) {
    const cue = pendingBookmarks[i];
    if (!cue.beforePhrase) continue;
    const pattern = new RegExp(`(^|\\s)(${escapeRegExp(cue.beforePhrase)})`, 'iu');
    const match = pattern.exec(working);
    if (match) {
      matchedInSentence.push({
        index: match.index ?? 0,
        cueIdx: i,
        cue,
        matchLen: match[0].length,
        prefixSpace: match[1],
        matchedPhrase: match[2],
      });
    }
  }

  // Metin sırasına göre artan sırada bookmark'ları kaydet; string değişimini sondan başa yap
  matchedInSentence.sort((a, b) => a.index - b.index);
  const toSpliceIndices: number[] = [];
  for (const hit of matchedInSentence) {
    const mark = sanitizeBookmarkMark(hit.cue.mark);
    if (!usedMarks.has(mark)) {
      usedMarks.add(mark);
      declaredBookmarks.push(mark);
    }
    toSpliceIndices.push(hit.cueIdx);
  }
  for (let i = matchedInSentence.length - 1; i >= 0; i--) {
    const hit = matchedInSentence[i];
    const mark = sanitizeBookmarkMark(hit.cue.mark);
    const pausePrefix =
      autoPauses && pauseBudgetRemaining.count > 0 && hit.index > 0
        ? (pauseBudgetRemaining.count--, buildPauseTag('concept-emphasis'))
        : '';
    const tok = pushToken(`${pausePrefix}<bookmark mark="${mark}"/>`);
    working =
      working.slice(0, hit.index) +
      hit.prefixSpace +
      tok +
      hit.matchedPhrase +
      working.slice(hit.index + hit.matchLen);
  }
  toSpliceIndices
    .sort((a, b) => b - a)
    .forEach((idx) => pendingBookmarks.splice(idx, 1));

  // 3. Önemli kavramlara <emphasis level="moderate"> uygula (yalnızca ilk geçişte, doğal kalsın)
  for (const word of emphasisWords) {
    const cleanWord = word.trim();
    if (cleanWord.length < 3) continue;
    const regex = new RegExp(`(^|\\s)(${escapeRegExp(cleanWord)})(?=$|[\\s.,;:!?])`, 'iu');
    const m = regex.exec(working);
    if (m && !m[2].includes('__SSML_TOK_')) {
      const innerTokens: { key: string; xml: string }[] = [];
      const innerWorking = applyPronunciationRules({
        text: m[2],
        isMultilingual,
        pushToken: (xml) => {
          const key = `__SSML_INNER_${innerTokens.length}__`;
          innerTokens.push({ key, xml });
          return key;
        },
      });
      let innerXml = escapeSsmlText(innerWorking);
      for (const it of innerTokens) innerXml = innerXml.replace(it.key, it.xml);
      const tok = pushToken(`<emphasis level="moderate">${innerXml}</emphasis>`);
      working =
        working.slice(0, m.index) +
        m[1] +
        tok +
        working.slice(m.index + m[0].length);
    }
  }

  // 3.5. Yabancı terim telaffuz kurallarını uygula (Emel/Ahmet: <sub alias>, Ava/Andrew: <lang>)
  working = applyPronunciationRules({
    text: working,
    isMultilingual,
    pushToken,
  });

  // 4. Metni XML escape et ve token'ları geri koy
  let fragment = escapeSsmlText(working);
  for (const t of tokens) {
    fragment = fragment.replace(t.key, t.xml);
  }

  // 5. Pedagojik duraklamalar (robotik olmaması için bütçe kontrollü)
  let prefixPause = '';
  if (autoPauses && !isFirst && pauseBudgetRemaining.count > 0) {
    if (/^(öncelikle|şimdi|ikinci olarak|üçüncü olarak|özetle|dikkat edelim|unutmayalım|peki)/iu.test(trimmed)) {
      pauseBudgetRemaining.count--;
      prefixPause = buildPauseTag('topic-shift');
    } else if (/^(buna göre|sonuç olarak|yani|kısacası)/iu.test(trimmed)) {
      pauseBudgetRemaining.count--;
      prefixPause = buildPauseTag('reinforcement');
    }
  }

  let suffixPause = '';
  if (autoPauses && !params.isLast && pauseBudgetRemaining.count > 0) {
    if (trimmed.endsWith('?')) {
      pauseBudgetRemaining.count--;
      suffixPause = buildPauseTag('question-think');
    }
  }

  return `${prefixPause}${fragment}${suffixPause}`;
}

function isHdVoice(voice: string): boolean {
  return voice.includes(':');
}

function isMultilingualVoice(voice: string): boolean {
  return /MultilingualNeural$/i.test(voice) || (/DragonHD/i.test(voice) && !voice.startsWith('tr-TR-'));
}

function wrapVoiceSsml(params: {
  innerXml: string;
  voice: AzureTurkishVoiceId;
  rate: string;
  pitch: string;
  style?: string;
  leadingSilenceMs: number;
  tailingSilenceMs: number;
}): string {
  // HD / MAI-Voice sesleri doğal duraklamalara sahiptir; <mstts:silence> eklenmez.
  const silence = isHdVoice(params.voice)
    ? ''
    : `<mstts:silence type="Leading-exact" value="${Math.max(0, Math.round(params.leadingSilenceMs))}ms"/>` +
      `<mstts:silence type="Tailing-exact" value="${Math.max(0, Math.round(params.tailingSilenceMs))}ms"/>`;
  const useDefaultProsody = isHdVoice(params.voice) && params.rate === '0%' && params.pitch === '0%';
  const prosodyBlock = useDefaultProsody
    ? params.innerXml
    : `<prosody rate="${escapeSsmlText(params.rate)}" pitch="${escapeSsmlText(params.pitch)}">` +
      `${params.innerXml}` +
      `</prosody>`;
  const styledBlock = params.style?.trim()
    ? `<mstts:express-as style="${escapeSsmlText(params.style.trim())}">${prosodyBlock}</mstts:express-as>`
    : prosodyBlock;
  // Çok dilli seslerde (Ava/Andrew vb.) Türkçe tarih ve özel isimlerin doğru okunması için
  // <voice> içinde açıkça <lang xml:lang="tr-TR"> kullanılır.
  const body = isMultilingualVoice(params.voice)
    ? `<lang xml:lang="tr-TR">${styledBlock}</lang>`
    : styledBlock;
  return (
    `<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xmlns:mstts="https://www.w3.org/2001/mstts" xml:lang="tr-TR">` +
    `<voice name="${escapeSsmlText(params.voice)}">` +
    `${silence}` +
    `${body}` +
    `</voice>` +
    `</speak>`
  );
}

/**
 * Pedagojik duraklamalar, vurgu, ses hızı/perdesi ve SSML <bookmark> etiketleriyle
 * doğrulanmış Azure Neural TTS SSML dokümanı (ve uzun metinler için güvenli parçalar) üretir.
 */
export function buildPedagogicalSsml(options: SsmlBuildOptions): SsmlBuildResult {
  const voice: AzureTurkishVoiceId = options.voice ?? 'tr-TR-AhmetNeural';
  const profile = AZURE_TURKISH_VOICES[voice] ?? AZURE_TURKISH_VOICES['tr-TR-AhmetNeural'];
  const rate = options.rate ?? profile.defaultRate;
  const pitch = options.pitch ?? profile.defaultPitch;
  const leadingSilenceMs = options.leadingSilenceMs ?? 120;
  const tailingSilenceMs = options.tailingSilenceMs ?? 250;
  const autoPauses = options.autoPedagogicalPauses !== false;

  const cleanPlainText = (options.text || '')
    .replace(/\[\[bookmark:([a-zA-Z0-9_-]+)\]\]/g, '')
    .replace(/\s+/g, ' ')
    .trim();

  const rawSentences = splitTurkishSentences(options.text || '');
  const sentences = rawSentences.length > 0 ? rawSentences : [options.text || ''];
  const pendingBookmarks = [...(options.bookmarks ?? [])];
  const usedMarks = new Set<string>();
  const declaredBookmarks: string[] = [];

  // En fazla cümle sayısının yarısı kadar ek duraklama ekleyerek robotik anlatımı önle
  const pauseBudgetRemaining = { count: Math.max(1, Math.ceil(sentences.length * 0.6)) };

  const fragments: string[] = [];
  if (options.sceneStartBookmark) {
    const startMark = sanitizeBookmarkMark(options.sceneStartBookmark);
    usedMarks.add(startMark);
    declaredBookmarks.push(startMark);
    fragments.push(`<bookmark mark="${startMark}"/>`);
  }

  const isMultilingual = isMultilingualVoice(voice);
  sentences.forEach((sentence, idx) => {
    const frag = renderSentenceToSsmlFragment({
      sentence,
      isFirst: idx === 0,
      isLast: idx === sentences.length - 1,
      isMultilingual,
      autoPauses,
      emphasisWords: options.emphasisWords ?? [],
      pendingBookmarks,
      usedMarks,
      declaredBookmarks,
      pauseBudgetRemaining,
    });
    if (frag) fragments.push(frag);
  });

  // Eğer beforePhrase ile eşleşmeyen kalan bookmark'lar varsa cümle sonuna ekle
  for (const leftover of pendingBookmarks) {
    const mark = sanitizeBookmarkMark(leftover.mark);
    if (!usedMarks.has(mark)) {
      usedMarks.add(mark);
      declaredBookmarks.push(mark);
      fragments.push(`<bookmark mark="${mark}"/>`);
    }
  }

  // Uzun metinleri Azure limitlerine takılmamak için cümle sınırlarından parçala
  const chunks: string[] = [];
  let currentInner = '';
  for (let i = 0; i < fragments.length; i++) {
    const piece = fragments[i];
    const candidate = currentInner ? `${currentInner} ${piece}` : piece;
    if (candidate.length > MAX_SSML_CHUNK_CHARS && currentInner.length > 0) {
      chunks.push(
        wrapVoiceSsml({
          innerXml: currentInner,
          voice,
          rate,
          pitch,
          style: options.style,
          leadingSilenceMs: chunks.length === 0 ? leadingSilenceMs : 0,
          tailingSilenceMs: 120,
        })
      );
      currentInner = piece;
    } else {
      currentInner = candidate;
    }
  }
  if (currentInner || chunks.length === 0) {
    chunks.push(
      wrapVoiceSsml({
        innerXml: currentInner,
        voice,
        rate,
        pitch,
        style: options.style,
        leadingSilenceMs: chunks.length === 0 ? leadingSilenceMs : 0,
        tailingSilenceMs,
      })
    );
  }

  const fullSsml = wrapVoiceSsml({
    innerXml: fragments.join(' '),
    voice,
    rate,
    pitch,
    style: options.style,
    leadingSilenceMs,
    tailingSilenceMs,
  });

  const validation = validateSsmlXml(fullSsml);
  for (const chunk of chunks) {
    const chunkVal = validateSsmlXml(chunk);
    if (!chunkVal.valid) {
      validation.valid = false;
      validation.errors.push(...chunkVal.errors);
    }
  }

  return {
    ssml: fullSsml,
    chunks,
    declaredBookmarks,
    plainText: cleanPlainText,
    validation,
  };
}
