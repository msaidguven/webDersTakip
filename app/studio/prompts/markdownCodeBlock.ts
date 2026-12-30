export const DEFAULT_PROMPT_FENCE_LENGTH = 4;

export interface WrapMarkdownCodeBlockOptions {
  /** Dil etiketi (ör. 'markdown', 'text'). Boş bırakılırsa etiketsiz açılır. */
  language?: string;
  /** Varsayılan minimum dış kod bloğu backtick sayısı (varsayılan: 4). */
  minFenceLength?: number;
}

export interface MarkdownCodeBlockValidationResult {
  valid: boolean;
  fenceLength: number;
  language: string;
  innerTripleFenceCount: number;
  errors: string[];
}

export interface ValidateMarkdownCodeBlockOptions {
  /** Beklenen dil etiketi (verilirse açılış satırıyla karşılaştırılır). */
  expectedLanguage?: string;
  /** Minimum dış kod bloğu backtick sayısı (varsayılan: 4). */
  minFenceLength?: number;
}

/**
 * Uzun Codex/video promptlarının dış Markdown kod bloğu içinde bozulmadan
 * üretilmesi için tüm prompt şablonlarında paylaşılan tek kaynak kural metni.
 */
export const MARKDOWN_OUTPUT_FENCE_RULE =
  'Tüm çıktıyı tek bir dış Markdown kod bloğu içinde ver: varsayılan olarak en baştaki ilk satırda 4 backtick + dil etiketi (````markdown), en sondaki son satırda yalnızca 4 backtick (````) kullan. ' +
  'Dış bloğun öncesine veya sonrasına ön açıklama, selamlama, özet ya da sohbet ekleme; promptun hiçbir bölümü dış kod bloğunun dışında kalmamalıdır. ' +
  'İçerideki tüm kod, JSON ve komut örneklerinde 3 backtick (```) kullan ve her iç kod bloğunu eksiksiz açıp kapat. ' +
  'İçerikte 4 veya daha fazla ardışık backtick gerekiyorsa dış kod bloğunun uzunluğunu içerikteki en uzun ardışık backtick dizisinden en az 1 fazla olacak şekilde dinamik artır (ör. içeride 4 backtick varsa dış blok 5 backtick olsun).';

/**
 * Metindeki en uzun ardışık backtick (`) dizisinin uzunluğunu döndürür.
 */
export function getMaxBacktickRun(content: string): number {
  let maxRun = 0;
  let currentRun = 0;

  for (let i = 0; i < content.length; i += 1) {
    if (content.charCodeAt(i) === 96) {
      currentRun += 1;
      if (currentRun > maxRun) {
        maxRun = currentRun;
      }
    } else {
      currentRun = 0;
    }
  }

  return maxRun;
}

/**
 * İçerikte mevcut backtick dizilerine bakarak dış kod bloğu uzunluğunu belirler.
 * Kullanıcı deneyimi için varsayılan en az 4 backtick korunur; dinamik artış
 * yalnızca içerik 4+ ardışık backtick barındırdığında devreye girer.
 */
export function getOuterFenceLength(
  content: string,
  minLength: number = DEFAULT_PROMPT_FENCE_LENGTH,
): number {
  const safeMin = Math.max(3, Math.floor(minLength));
  const maxRun = getMaxBacktickRun(content);
  return maxRun >= safeMin ? maxRun + 1 : safeMin;
}

function normalizeContent(content: string): string {
  return content.replace(/\r\n?/g, '\n').replace(/^\n+|\n+$/g, '');
}

/**
 * Verilen prompt metnini tek, bölünemez bir dış Markdown kod bloğu içine sarar.
 * Dış kod bloğu her zaman en son aşamada eklenir ve uzunluğu dinamik güvence altına alınır.
 */
export function wrapPromptInMarkdownCodeBlock(
  content: string,
  options: WrapMarkdownCodeBlockOptions = {},
): string {
  const language = (options.language ?? 'markdown').trim();
  const minFenceLength = options.minFenceLength ?? DEFAULT_PROMPT_FENCE_LENGTH;
  const normalized = normalizeContent(content);
  const fenceLength = getOuterFenceLength(normalized, minFenceLength);
  const fence = '`'.repeat(fenceLength);
  const opening = language ? `${fence}${language}` : fence;

  return normalized ? `${opening}\n${normalized}\n${fence}` : `${opening}\n${fence}`;
}

/**
 * Sarılmış bir Markdown prompt kod bloğunun bütünlüğünü doğrular:
 * - İlk satır >= minFenceLength backtick ile açılır
 * - Son satır en az aynı sayıda backtick ile ve ek metin olmadan kapanır
 * - Ara satırların hiçbiri dış bloğu erken kapatabilecek bir fence oluşturmaz
 * - İçerideki 3 backtick kod blokları çift hâlde (açık/kapalı) dengelidir
 */
export function validateMarkdownCodeBlock(
  wrapped: string,
  options: ValidateMarkdownCodeBlockOptions = {},
): MarkdownCodeBlockValidationResult {
  const errors: string[] = [];
  const minFenceLength = options.minFenceLength ?? DEFAULT_PROMPT_FENCE_LENGTH;
  const normalized = wrapped.replace(/\r\n?/g, '\n');

  if (!normalized.trim()) {
    return {
      valid: false,
      fenceLength: 0,
      language: '',
      innerTripleFenceCount: 0,
      errors: ['Çıktı boş.'],
    };
  }

  const lines = normalized.split('\n');
  const firstLine = lines[0];
  const lastLine = lines[lines.length - 1];

  const openMatch = firstLine.match(/^(`{3,})([A-Za-z0-9_+-]*)[ \t]*$/);
  if (!openMatch) {
    return {
      valid: false,
      fenceLength: 0,
      language: '',
      innerTripleFenceCount: 0,
      errors: ['İlk satır geçerli bir Markdown kod bloğu açılışı değil.'],
    };
  }

  const fenceLength = openMatch[1].length;
  const language = openMatch[2] ?? '';

  if (fenceLength < minFenceLength) {
    errors.push(`Dış kod bloğu en az ${minFenceLength} backtick olmalı (bulunan: ${fenceLength}).`);
  }

  if (options.expectedLanguage !== undefined && language !== options.expectedLanguage) {
    errors.push(`Beklenen dil etiketi "${options.expectedLanguage}", bulunan "${language}".`);
  }

  if (lines.length < 2) {
    errors.push('Dış kod bloğu kapanış satırı eksik.');
  } else {
    const closeMatch = lastLine.match(/^(`{3,})[ \t]*$/);
    if (!closeMatch) {
      errors.push('Son satır geçerli bir Markdown kod bloğu kapanışı değil; dışarıda metin kalmış olabilir.');
    } else if (closeMatch[1].length < fenceLength) {
      errors.push(`Kapanış fence uzunluğu (${closeMatch[1].length}) açılış uzunluğundan (${fenceLength}) kısa.`);
    }
  }

  const interiorLines = lines.length >= 2 ? lines.slice(1, -1) : [];
  let innerTripleFenceCount = 0;
  let inInnerBlock = false;
  let innerBlockLength = 0;

  for (let i = 0; i < interiorLines.length; i += 1) {
    const line = interiorLines[i];
    const lineNumber = i + 2; // 1-indexed wrapped output line
    const fenceLineMatch = line.match(/^[ ]{0,3}(`{3,})(.*)$/);
    if (!fenceLineMatch) continue;

    const runLen = fenceLineMatch[1].length;
    const rest = fenceLineMatch[2].trim();

    if (runLen >= fenceLength && rest === '') {
      errors.push(`Satır ${lineNumber} dış kod bloğunu erken kapatıyor (${runLen} backtick).`);
      continue;
    }

    if (runLen >= fenceLength) {
      errors.push(`Satır ${lineNumber} dış kod bloğu uzunluğunda veya daha uzun bir fence içeriyor (${runLen} backtick).`);
      continue;
    }

    // İç kod bloklarının dengesini kontrol et
    if (!inInnerBlock) {
      innerTripleFenceCount += 1;
      inInnerBlock = true;
      innerBlockLength = runLen;
    } else if (runLen >= innerBlockLength && rest === '') {
      innerTripleFenceCount += 1;
      inInnerBlock = false;
      innerBlockLength = 0;
    }
  }

  if (inInnerBlock) {
    errors.push('İçeride açılan bir kod bloğu (```) kapatılmamış.');
  }

  return {
    valid: errors.length === 0,
    fenceLength,
    language,
    innerTripleFenceCount,
    errors,
  };
}
