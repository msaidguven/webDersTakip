import type { PreviewNarrationSegment } from './types';

/**
 * Builds the canonical JSON payload used to hash preview TTS cache keys across
 * the server API route, browser players, and CLI synthesis scripts.
 */
export function buildPreviewTtsHashPayload(params: {
  voice: string;
  rate: string;
  style?: string;
  text: string;
  segments?: PreviewNarrationSegment[];
}): string {
  const validSegments = Array.isArray(params.segments)
    ? params.segments.filter((s) => typeof s?.text === 'string' && s.text.trim().length > 0)
    : [];
  const normalizedSegments = validSegments.map((s) => ({
    text: s.text.trim(),
    pauseAfterSec: Number(s.pauseAfterSec || 0),
  }));
  const joinedText =
    normalizedSegments.length > 0
      ? normalizedSegments.map((s) => s.text).join(' ')
      : params.text.trim();

  const hasHistoricalAbbrev = /(?<![\p{L}])(?:M\.?Ö\.?|M\.?S\.?)(?=\s|$|[.,;:!?])/u.test(
    joinedText
  );
  const hasOptionLetterCue =
    /(?<![\p{L}\d])[ABCD][:)](?=\s|$)/u.test(joinedText) ||
    /(?<![\p{L}\d])[ABCD]\s+(?:seçene\p{L}+|şıkk\p{L}+)/u.test(joinedText) ||
    /cevap[:,;]?\s+[ABCD](?=$|[\s.,;:!?])/iu.test(joinedText);
  const hasRomanOrdinal =
    /(?<![\p{L}\d.])(?:XX|XIX|XVIII|XVII|XVI|XV|XIV|XIII|XII|XI|X|IX|VIII|VII|VI|V|IV|III|II|I)\.(?=\s|$|[,;:!?)"'”’])/u.test(
      joinedText
    );
  const hasMalazgirt = /(?<![\p{L}])Malazgirt(?![\p{L}])/u.test(joinedText);
  const hasTanecik = /(?<![\p{L}])tanecik/iu.test(joinedText);
  const hasPolygonAbcd = /(?<![\p{L}\d])ABCD(?![\p{L}\d])/u.test(joinedText);
  const hasTurkishAcronym =
    /(?<![\p{L}\d])(?:TBMM|BMM|KKTC|BTK|PDF|ODP|ETS|PCR|CD)(?![\p{L}\d])/u.test(joinedText) ||
    /(?<![\p{L}\d])SI(?=\s+(?:birim|sistem))/u.test(joinedText) ||
    /(?<![\p{L}\d])NH(?=\s+üç(?![\p{L}\d]))/u.test(joinedText) ||
    /(?<![\p{L}\d])AB(?=\s+(?:ve|kan|grubu))/u.test(joinedText);

  const baseLexicon =
    hasHistoricalAbbrev && hasOptionLetterCue
      ? 'v9-mo-ms-optp'
      : hasOptionLetterCue
        ? 'v9-optp'
        : hasHistoricalAbbrev
          ? 'v2-mo-ms'
          : undefined;
  const withRoman = hasRomanOrdinal
    ? baseLexicon
      ? `${baseLexicon.replace(/^v\d+/, 'v4')}-rom`
      : 'v4-rom'
    : baseLexicon;
  const withMalazgirt = hasMalazgirt
    ? withRoman
      ? `${withRoman.replace(/^v\d+/, 'v5')}-mlz`
      : 'v5-mlz'
    : withRoman;
  const withTanecik = hasTanecik
    ? withMalazgirt
      ? `${withMalazgirt.replace(/^v\d+/, 'v6')}-tnc`
      : 'v6-tnc'
    : withMalazgirt;
  const withAbcd = hasPolygonAbcd
    ? withTanecik
      ? `${withTanecik.replace(/^v\d+/, 'v7')}-abcd`
      : 'v7-abcd'
    : withTanecik;
  const lexicon = hasTurkishAcronym
    ? withAbcd
      ? `${withAbcd.replace(/^v\d+/, 'v8')}-acr`
      : 'v8-acr'
    : withAbcd;

  return JSON.stringify({
    v: 1,
    ...(lexicon ? { lexicon } : {}),
    voice: params.voice,
    rate: params.rate,
    ...(params.style ? { style: params.style } : {}),
    text: normalizedSegments.length > 0 ? '' : params.text.trim(),
    segments: normalizedSegments,
  });
}
