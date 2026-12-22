import { getPublicStorageUrl } from '@/app/src/lib/r2PublicUrl';

export const NARRATION_BUCKET = 'topic-narration';

export const narrationManifestPath = (topicId: number) => `topics/${topicId}.json`;
export const narrationAudioPath = (hash: string) => `audio/${hash.slice(0, 2)}/${hash}.mp3`;

export function narrationPublicUrl(path: string): string {
  return getPublicStorageUrl(NARRATION_BUCKET, path);
}
