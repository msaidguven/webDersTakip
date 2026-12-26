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
    /(?<![\p{L}\d])[BCD]:(?=\s|$)/u.test(joinedText) ||
    /(?<![\p{L}\d])[BCD]\s+(?:seçene\p{L}+|şıkk\p{L}+)/u.test(joinedText) ||
    /cevap\s+[BCD](?=$|[\s.,;:!?])/iu.test(joinedText);

  const lexicon =
    hasHistoricalAbbrev && hasOptionLetterCue
      ? 'v3-mo-ms-opt'
      : hasOptionLetterCue
        ? 'v3-opt'
        : hasHistoricalAbbrev
          ? 'v2-mo-ms'
          : undefined;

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
