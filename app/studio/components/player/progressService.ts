import type { StudentLearningNote, StudentVideoProgressRecord } from './types';

const STORAGE_PREFIX = 'derstakip_video_progress_v1:';

function getStorageKey(videoId: string): string {
  return `${STORAGE_PREFIX}${videoId}`;
}

export function loadLocalVideoProgress(videoId: string): StudentVideoProgressRecord | null {
  if (typeof window === 'undefined' || !videoId) return null;
  try {
    const raw = window.localStorage.getItem(getStorageKey(videoId));
    if (!raw) return null;
    const parsed = JSON.parse(raw) as StudentVideoProgressRecord;
    if (!parsed || typeof parsed.lastPosition !== 'number') return null;
    return parsed;
  } catch {
    return null;
  }
}

export function saveLocalVideoProgress(record: StudentVideoProgressRecord): void {
  if (typeof window === 'undefined' || !record.videoId) return;
  try {
    window.localStorage.setItem(getStorageKey(record.videoId), JSON.stringify(record));
  } catch {
    // localStorage quota or private mode - ignore silently
  }
}

export async function fetchServerVideoProgress(
  videoId: string
): Promise<{ authenticated: boolean; progress: StudentVideoProgressRecord | null }> {
  if (!videoId) return { authenticated: false, progress: null };
  try {
    const res = await fetch(`/api/studio/progress?videoId=${encodeURIComponent(videoId)}`, {
      method: 'GET',
      credentials: 'same-origin',
      cache: 'no-store',
    });
    if (!res.ok) return { authenticated: false, progress: null };
    const json = (await res.json()) as {
      authenticated?: boolean;
      progress?: StudentVideoProgressRecord | null;
    };
    return {
      authenticated: Boolean(json.authenticated),
      progress: json.progress ?? null,
    };
  } catch {
    return { authenticated: false, progress: null };
  }
}

export async function persistServerVideoProgress(
  record: StudentVideoProgressRecord
): Promise<boolean> {
  if (!record.videoId) return false;
  try {
    const res = await fetch('/api/studio/progress', {
      method: 'POST',
      credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        videoId: record.videoId,
        lastPositionSec: record.lastPosition,
        durationSec: record.duration,
        watchedPercentage: record.watchedPercentage,
        completedSceneIds: record.completedSceneIds,
        completed: record.completed,
        notes: record.notes,
      }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

/**
 * Yerel ve sunucu ilerlemesini birleştirir:
 * - Başka cihazdan devam edildiğinde veya yerel kayıt yoksa sunucu verisi öne geçer.
 * - Yerel kayıt daha güncel bir `lastWatchedAt` zamanına sahipse yerel konum korunur,
 *   ancak tamamlanma (`completed`) ve tamamlanan sahne listesi her zaman birleşim (union) olarak korunur.
 */
export function mergeVideoProgress(
  local: StudentVideoProgressRecord | null,
  server: StudentVideoProgressRecord | null
): StudentVideoProgressRecord | null {
  if (!local && !server) return null;
  if (!local) return server;
  if (!server) return local;

  const localTs = Date.parse(local.lastWatchedAt || '') || 0;
  const serverTs = Date.parse(server.lastWatchedAt || '') || 0;
  const preferServer = serverTs >= localTs;

  const mergedNotesMap = new Map<string, StudentLearningNote>();
  for (const n of server.notes || []) mergedNotesMap.set(n.id, n);
  for (const n of local.notes || []) mergedNotesMap.set(n.id, n);

  return {
    studentId: server.studentId || local.studentId,
    videoId: server.videoId || local.videoId,
    lastPosition: preferServer ? server.lastPosition : local.lastPosition,
    duration: Math.max(server.duration || 0, local.duration || 0),
    watchedPercentage: Math.max(server.watchedPercentage || 0, local.watchedPercentage || 0),
    completedSceneIds: Array.from(
      new Set([...(server.completedSceneIds || []), ...(local.completedSceneIds || [])])
    ),
    completed: Boolean(server.completed || local.completed),
    lastWatchedAt: preferServer ? server.lastWatchedAt : local.lastWatchedAt,
    completedAt: server.completedAt || local.completedAt,
    notes: Array.from(mergedNotesMap.values()),
  };
}
