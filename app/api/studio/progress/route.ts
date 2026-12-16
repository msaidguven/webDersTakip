import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/utils/supabase/server';

interface ProgressPayload {
  videoId?: unknown;
  lastPositionSec?: unknown;
  durationSec?: unknown;
  watchedPercentage?: unknown;
  completedSceneIds?: unknown;
  completed?: unknown;
  notes?: unknown;
}

function clampNumber(val: unknown, min: number, max: number, fallback = 0): number {
  if (typeof val !== 'number' || !Number.isFinite(val)) return fallback;
  return Math.max(min, Math.min(max, val));
}

export async function GET(request: NextRequest) {
  try {
    const videoId = request.nextUrl.searchParams.get('videoId')?.trim();
    if (!videoId) {
      return NextResponse.json({ error: 'videoId parametresi gerekli.' }, { status: 400 });
    }

    const supabase = await createClient();
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json({ authenticated: false, progress: null });
    }

    const { data, error } = await supabase
      .from('student_video_progress')
      .select(
        'user_id, video_id, last_position_sec, duration_sec, watched_percentage, completed_scene_ids, completed, last_watched_at, completed_at, notes'
      )
      .eq('user_id', user.id)
      .eq('video_id', videoId)
      .maybeSingle();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    if (!data) {
      return NextResponse.json({ authenticated: true, progress: null });
    }

    return NextResponse.json({
      authenticated: true,
      progress: {
        studentId: data.user_id,
        videoId: data.video_id,
        lastPosition: Number(data.last_position_sec) || 0,
        duration: Number(data.duration_sec) || 0,
        watchedPercentage: Number(data.watched_percentage) || 0,
        completedSceneIds: Array.isArray(data.completed_scene_ids) ? data.completed_scene_ids : [],
        completed: Boolean(data.completed),
        lastWatchedAt: data.last_watched_at,
        completedAt: data.completed_at ?? undefined,
        notes: Array.isArray(data.notes) ? data.notes : [],
      },
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'İlerleme okunamadı.' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient();
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json({ error: 'Oturum açmanız gerekiyor.' }, { status: 401 });
    }

    const body = (await request.json()) as ProgressPayload;
    const videoId = typeof body.videoId === 'string' ? body.videoId.trim() : '';
    if (!videoId || videoId.length > 200) {
      return NextResponse.json({ error: 'Geçersiz videoId.' }, { status: 400 });
    }

    const durationSec = clampNumber(body.durationSec, 0, 86400, 0);
    const lastPositionSec = clampNumber(
      body.lastPositionSec,
      0,
      durationSec > 0 ? durationSec : 86400,
      0
    );
    const watchedPercentage = Math.round(clampNumber(body.watchedPercentage, 0, 100, 0));
    const completed = Boolean(body.completed) || watchedPercentage >= 95;
    const completedSceneIds = Array.isArray(body.completedSceneIds)
      ? body.completedSceneIds.filter((x): x is string => typeof x === 'string').slice(0, 200)
      : [];
    const notes = Array.isArray(body.notes) ? body.notes.slice(0, 200) : undefined;

    const nowIso = new Date().toISOString();

    const { data: existing } = await supabase
      .from('student_video_progress')
      .select('completed, completed_at, watched_percentage, completed_scene_ids')
      .eq('user_id', user.id)
      .eq('video_id', videoId)
      .maybeSingle();

    const mergedCompleted = Boolean(existing?.completed) || completed;
    const mergedPercentage = Math.max(
      Number(existing?.watched_percentage) || 0,
      watchedPercentage
    );
    const mergedSceneIds = Array.from(
      new Set([
        ...(Array.isArray(existing?.completed_scene_ids) ? existing.completed_scene_ids : []),
        ...completedSceneIds,
      ])
    );

    const row: Record<string, unknown> = {
      user_id: user.id,
      video_id: videoId,
      last_position_sec: Number(lastPositionSec.toFixed(2)),
      duration_sec: Number(durationSec.toFixed(2)),
      watched_percentage: mergedPercentage,
      completed_scene_ids: mergedSceneIds,
      completed: mergedCompleted,
      last_watched_at: nowIso,
      completed_at: existing?.completed_at || (mergedCompleted ? nowIso : null),
      updated_at: nowIso,
    };

    if (notes !== undefined) {
      row.notes = notes;
    }

    const { error: upsertError } = await supabase
      .from('student_video_progress')
      .upsert(row, { onConflict: 'user_id,video_id' });

    if (upsertError) {
      return NextResponse.json({ error: upsertError.message }, { status: 500 });
    }

    return NextResponse.json({
      ok: true,
      progress: {
        studentId: user.id,
        videoId,
        lastPosition: row.last_position_sec,
        duration: row.duration_sec,
        watchedPercentage: row.watched_percentage,
        completedSceneIds: mergedSceneIds,
        completed: mergedCompleted,
        lastWatchedAt: nowIso,
        completedAt: row.completed_at ?? undefined,
      },
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'İlerleme kaydedilemedi.' },
      { status: 500 }
    );
  }
}
