'use client';

// Video izleme ilerlemesi hook'u:
// - Girişli kullanıcılar: public.student_video_progress (RLS ile kendi satırı)
// - Misafirler: localStorage ('dt_video_progress_v1:<videoId>')
// Özellikler: kaldığı yerden devam (resumePositionSec) + tamamlandı ("İzledin") durumu.
import { useCallback, useEffect, useRef, useState } from 'react';
import { useAuth } from '@/app/src/context/AuthContext';

const LOCAL_PREFIX = 'dt_video_progress_v1:';
const SAVE_INTERVAL_MS = 10_000;
const MIN_RESUME_SEC = 15;
const COMPLETE_RATIO = 0.9;
const END_MARGIN_SEC = 10;

interface StoredProgress {
  lastPositionSec: number;
  durationSec: number;
  completed: boolean;
  updatedAt: string;
}

function readLocal(videoId: string): StoredProgress | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(`${LOCAL_PREFIX}${videoId}`);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<StoredProgress>;
    if (typeof parsed.lastPositionSec !== 'number' || !Number.isFinite(parsed.lastPositionSec)) {
      return null;
    }
    return {
      lastPositionSec: Math.max(0, parsed.lastPositionSec),
      durationSec: typeof parsed.durationSec === 'number' ? Math.max(0, parsed.durationSec) : 0,
      completed: Boolean(parsed.completed),
      updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

function writeLocal(videoId: string, progress: StoredProgress) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(`${LOCAL_PREFIX}${videoId}`, JSON.stringify(progress));
  } catch {
    // depolama kotası doluysa sessiz geç
  }
}

export function useVideoWatchProgress({
  videoId,
  durationSec,
  currentTimeSec,
  isPlaying,
  enabled = true,
}: {
  videoId: string;
  durationSec: number;
  currentTimeSec: number;
  isPlaying: boolean;
  enabled?: boolean;
}) {
  const { user, supabase } = useAuth();
  const [loaded, setLoaded] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [resumePromptSec, setResumePromptSec] = useState<number | null>(null);

  const lastSavedAtRef = useRef(0);
  const lastSavedSecRef = useRef(-1);
  const completedRef = useRef(false);
  const durationRef = useRef(durationSec);
  const currentTimeRef = useRef(currentTimeSec);
  const userIdRef = useRef<string | null>(user?.id ?? null);

  useEffect(() => {
    durationRef.current = durationSec;
  }, [durationSec]);

  useEffect(() => {
    currentTimeRef.current = currentTimeSec;
  }, [currentTimeSec]);

  useEffect(() => {
    userIdRef.current = user?.id ?? null;
  }, [user?.id]);

  // Başlangıçta mevcut ilerlemeyi yükle (girişlide DB, misafirde localStorage)
  useEffect(() => {
    if (!enabled || !videoId) return;
    let cancelled = false;

    const applyProgress = (pos: number, completedFlag: boolean, storedDuration: number) => {
      if (cancelled) return;
      completedRef.current = completedFlag;
      setCompleted(completedFlag);
      const effDuration = Math.max(durationRef.current, storedDuration);
      if (
        !completedFlag &&
        pos >= MIN_RESUME_SEC &&
        (effDuration <= 0 || pos < effDuration - END_MARGIN_SEC)
      ) {
        setResumePromptSec(pos);
      } else {
        setResumePromptSec(null);
      }
      setLoaded(true);
    };

    if (user?.id) {
      supabase
        .from('student_video_progress')
        .select('last_position_sec, duration_sec, completed')
        .eq('user_id', user.id)
        .eq('video_id', videoId)
        .maybeSingle()
        .then(
          ({ data }) => {
            if (cancelled) return;
            if (data) {
              applyProgress(
                Number(data.last_position_sec ?? 0),
                Boolean(data.completed),
                Number(data.duration_sec ?? 0),
              );
            } else {
              const local = readLocal(videoId);
              if (local) {
                applyProgress(local.lastPositionSec, local.completed, local.durationSec);
              } else {
                setLoaded(true);
              }
            }
          },
          () => {
            if (!cancelled) setLoaded(true);
          },
        );
    } else {
      const local = readLocal(videoId);
      const rafId = requestAnimationFrame(() => {
        if (local) {
          applyProgress(local.lastPositionSec, local.completed, local.durationSec);
        } else {
          setLoaded(true);
        }
      });
      return () => {
        cancelled = true;
        cancelAnimationFrame(rafId);
      };
    }

    return () => {
      cancelled = true;
    };
  }, [enabled, videoId, user?.id, supabase]);

  const persistProgress = useCallback(
    async (posSec: number, force = false, markCompleted = false) => {
      if (!enabled || !videoId) return;
      const safeDuration = Math.max(0, durationRef.current);
      const safePos = Math.max(0, Math.min(safeDuration > 0 ? safeDuration : posSec, posSec));
      const now = Date.now();
      const reachedEnd =
        markCompleted ||
        (safeDuration > 0 && (safePos / safeDuration >= COMPLETE_RATIO || safePos >= safeDuration - 2));
      const nextCompleted = completedRef.current || reachedEnd;

      if (
        !force &&
        !reachedEnd &&
        now - lastSavedAtRef.current < SAVE_INTERVAL_MS &&
        Math.abs(safePos - lastSavedSecRef.current) < 5
      ) {
        return;
      }

      if (!force && safePos < 2 && !nextCompleted) return;

      lastSavedAtRef.current = now;
      lastSavedSecRef.current = safePos;

      const watchedPct =
        safeDuration > 0
          ? Math.min(100, Math.max(0, Math.round((safePos / safeDuration) * 100)))
          : nextCompleted
            ? 100
            : 0;
      const isoNow = new Date().toISOString();

      if (nextCompleted && !completedRef.current) {
        completedRef.current = true;
        setCompleted(true);
        setResumePromptSec(null);
      }

      writeLocal(videoId, {
        lastPositionSec: safePos,
        durationSec: safeDuration,
        completed: nextCompleted,
        updatedAt: isoNow,
      });

      const uid = userIdRef.current;
      if (uid) {
        await supabase.from('student_video_progress').upsert(
          {
            user_id: uid,
            video_id: videoId,
            last_position_sec: safePos,
            duration_sec: safeDuration,
            watched_percentage: nextCompleted ? 100 : watchedPct,
            completed: nextCompleted,
            last_watched_at: isoNow,
            completed_at: nextCompleted ? isoNow : null,
            updated_at: isoNow,
          },
          { onConflict: 'user_id,video_id' },
        );
      }
    },
    [enabled, videoId, supabase],
  );

  // Oynatırken periyodik kayıt
  useEffect(() => {
    if (!enabled || !isPlaying) return;
    const id = window.setInterval(() => {
      void persistProgress(currentTimeRef.current, false, false);
    }, SAVE_INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [enabled, isPlaying, persistProgress]);

  // Duraklatınca anında kaydet
  const prevPlayingRef = useRef(isPlaying);
  useEffect(() => {
    if (prevPlayingRef.current && !isPlaying && enabled) {
      void persistProgress(currentTimeRef.current, true, false);
    }
    prevPlayingRef.current = isPlaying;
  }, [isPlaying, enabled, persistProgress]);

  // Sona ulaşınca veya %90'ı geçince tamamlandı olarak işaretle
  useEffect(() => {
    if (!enabled || completedRef.current || durationSec <= 0) return;
    if (currentTimeSec / durationSec >= COMPLETE_RATIO) {
      void persistProgress(currentTimeSec, true, true);
    }
  }, [enabled, currentTimeSec, durationSec, persistProgress]);

  const dismissResumePrompt = useCallback(() => {
    setResumePromptSec(null);
  }, []);

  return {
    loaded,
    completed,
    resumePromptSec,
    dismissResumePrompt,
    saveNow: persistProgress,
  };
}
